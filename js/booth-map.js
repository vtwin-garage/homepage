const ZONES = [
  {
    id: 'a',
    label: 'A区画',
    row: 1,
    booths: [
      { no: 1, vendors: [{ name: 'ちえみん', item: '占い', day: '20' }] },
      { no: 2, vendors: [{ name: 'カイロプラクティック', item: '', day: '20' }] },
      { no: 3, vendors: [{ name: '0922', item: 'イラスト・ジブラス', day: '20' }] },
      { no: 4, vendors: [{ name: '陰陽五行', item: 'バランス占い・耳つぼ・アクセサリー', day: '20' }] },
      { no: 5, vendors: [{ name: 'カワサキ', item: '', day: '20' }] },
      { no: 6, vendors: [{ name: 'はちみつ', item: '酵母パン屋', day: '20' }] },
      { no: 7, vendors: [{ name: '浦てん', item: 'フリマ', day: '20' }] },
      { no: 8, vendors: [
        { name: '浄徳', item: '古着・雑貨', day: '19' },
        { name: '嶋', item: '古本・レコード', day: '20' },
      ] },
      { no: 9, vendors: [{ name: '岩城', item: '薬膳・フリマ', day: 'both' }] },
      { no: 10, vendors: [{ name: 'fortuelove', item: 'クロッシェ・水引アクセサリー', day: 'both' }] },
    ],
  },
  {
    id: 'b',
    label: 'B区画',
    row: 3,
    booths: [
      { no: 1, vendors: [
        { name: 'momo', item: '米粉パン・焼菓子', day: '19' },
        { name: 'Ryoma', item: 'パン工房', day: '20' },
      ] },
      { no: 2, vendors: [] },
      { no: 3, vendors: [{ name: 'LOOSE NEEDLE', item: 'レザークラフト', day: 'both' }] },
      { no: 4, vendors: [
        { name: 'Soul The', item: '古着・クラフト', day: '19' },
        { name: 'nalu', item: '帽子', day: '20' },
      ] },
      { no: 5, vendors: [
        { name: 'カワサキ', item: '', day: '19' },
        { name: 'オーパス', item: 'ベーカリー', day: '20' },
      ] },
      { no: 6, vendors: [] },
      { no: 7, vendors: [{ name: '温もりサロン AKaLT', item: '', day: 'both' }] },
      { no: 8, vendors: [
        { name: '岩崎 花明', item: 'フリマ', day: '19' },
        { name: '気まぐれパン屋かのん', item: '', day: '20' },
      ] },
      { no: 9, vendors: [] },
      { no: 10, vendors: [{ name: 'PROSTOCK', item: 'アメリカン雑貨', day: 'both' }], note: 'C-10と2ブース' },
    ],
  },
  {
    id: 'c',
    label: 'C区画',
    row: 4,
    booths: [
      { no: 1, vendors: [{ name: 'Roots', item: 'ストリートウェア', day: 'both' }] },
      { no: 2, vendors: [] },
      { no: 3, vendors: [{ name: 'GRIN WEAR', item: 'アパレル', day: 'both' }] },
      { no: 4, vendors: [
        { name: 'みいとのおこめ', item: '', day: '19' },
        { name: '木琴堂', item: 'パン', day: '20' },
      ] },
      { no: 5, vendors: [
        { name: 'ハーレー', item: '', day: '19' },
        { name: 'Good Luck', item: 'ヴィンテージ古着', day: '20' },
      ] },
      { no: 6, vendors: [] },
      { no: 7, vendors: [{ name: 'Coffee Cubed spot', item: '', day: 'both' }] },
      { no: 8, vendors: [
        { name: '中川屋', item: '雑貨', day: '19' },
        { name: '7/8 CLOTH STREET', item: 'ヴィンテージ古着', day: '20' },
      ] },
      { no: 9, vendors: [] },
      { no: 10, vendors: [{ name: 'PROSTOCK', item: 'アメリカン雑貨', day: 'both' }], note: 'B-10と2ブース' },
    ],
  },
];

const DAY_LABEL = { '19': '19日', '20': '20日', both: '両日' };

// スマホでは図を時計回りに90°回すので、上段のA区画が右端・下段のC区画が左端になる
const MOBILE_COLUMN = { 1: 4, 3: 2, 4: 1 };

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function vendorNode(vendor) {
  const wrap = el('div', 'booth-vendor');
  wrap.appendChild(el('span', `day-chip day-${vendor.day}`, DAY_LABEL[vendor.day]));
  if (vendor.insta) {
    const link = el('a', 'vendor-name vendor-insta', vendor.name);
    link.href = vendor.insta;
    link.target = '_blank';
    link.rel = 'noopener';
    link.setAttribute('aria-label', `${vendor.name}のInstagram投稿を見る`);
    wrap.appendChild(link);
  } else {
    wrap.appendChild(el('span', 'vendor-name', vendor.name));
  }
  if (vendor.item) wrap.appendChild(el('span', 'vendor-item', vendor.item));
  return wrap;
}

const map = document.getElementById('boothMap');
const lists = document.getElementById('zoneLists');

ZONES.forEach((zone) => {
  const zoneLabel = el('div', `zone-label zone-${zone.id}`, zone.label);
  zoneLabel.style.setProperty('--zone-pos', zone.row);
  zoneLabel.style.setProperty('--zone-pos-m', MOBILE_COLUMN[zone.row]);
  zoneLabel.style.setProperty('--booth-pos', 1);
  map.appendChild(zoneLabel);

  const card = el('div', `zone-card zone-${zone.id}`);
  card.appendChild(el('h2', 'zone-card-title', zone.label));
  const ul = el('ul', 'zone-card-list');

  zone.booths.forEach((booth) => {
    const id = `${zone.id.toUpperCase()}-${booth.no}`;
    const cell = el('div', `booth zone-${zone.id}${booth.vendors.length ? '' : ' is-empty'}`);
    cell.style.setProperty('--zone-pos', zone.row);
    cell.style.setProperty('--zone-pos-m', MOBILE_COLUMN[zone.row]);
    cell.style.setProperty('--booth-pos', booth.no + 1);
    cell.appendChild(el('span', 'booth-no', id));
    booth.vendors.forEach((v) => cell.appendChild(vendorNode(v)));
    if (booth.note) cell.appendChild(el('span', 'booth-note', booth.note));
    map.appendChild(cell);

    if (booth.vendors.length) {
      const li = el('li', 'zone-card-item');
      li.appendChild(el('span', 'booth-no', id));
      const body = el('div', 'zone-card-vendors');
      booth.vendors.forEach((v) => body.appendChild(vendorNode(v)));
      if (booth.note) body.appendChild(el('span', 'booth-note', booth.note));
      li.appendChild(body);
      ul.appendChild(li);
    }
  });

  card.appendChild(ul);
  lists.appendChild(card);
});
