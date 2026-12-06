const ZONES = [
  {
    id: 'a',
    label: 'A区画',
    booths: [
      { no: 1, vendors: [
        { name: 'フリマ', item: '', day: '19' },
        { name: 'ちょこんと占い庵', item: '', day: '20' },
      ] },
      { no: 2, vendors: [
        { name: 'フリマ', item: '', day: '19' },
        { name: 'カイロプラクティック', item: '', day: '20' },
      ] },
      { no: 3, vendors: [
        { name: 'フリマ', item: '', day: '19' },
        { name: '0922', item: 'イラスト・シーグラス', day: '20' },
      ] },
      { no: 4, vendors: [
        { name: 'フリマ', item: '', day: '19' },
        { name: '陰陽五行', item: 'バランス占い・耳つぼ・アクセサリー', day: '20' },
      ] },
      { no: 5, vendors: [
        { name: 'フリマ', item: '', day: '19' },
        { name: 'フリマ', item: '', day: '20' },
      ] },
      { no: 6, vendors: [
        { name: 'フリマ', item: '', day: '19' },
        { name: 'siamiel', item: 'はちみつ酵母', day: '20' },
      ] },
      { no: 7, vendors: [
        { name: 'フリマ', item: '', day: '19' },
        { name: 'フリマ', item: '', day: '20' },
      ] },
      // 個人の出店者は名前を載せず「フリマ」と表記する
      { no: 8, vendors: [
        { name: 'フリマ', item: '', day: '19' },
        { name: 'フリマ', item: '', day: '20' },
      ] },
      { no: 9, vendors: [{ name: 'フリマ', item: '', day: 'both' }] },
      { no: 10, vendors: [{ name: 'fortuelove ラム', item: '占い・水引アクセサリー', day: 'both' }] },
    ],
  },
  {
    id: 'b',
    label: 'B区画',
    booths: [
      { no: 1, vendors: [
        { name: 'momo', item: '米粉パン・焼菓子', day: '19' },
        { name: 'Ryomaパン工房', item: '手作りパン・カツサンド', day: '20' },
      ] },
      { no: 2, vendors: [] },
      { no: 3, vendors: [{ name: 'LOOSE NEEDLE', item: 'レザークラフト', day: 'both' }] },
      { no: 4, vendors: [
        { name: 'Soluine', item: '子供服・フィギュアほか', day: '19' },
        { name: 'Nalu', item: 'ハンドメイド帽子・ビーニー', day: '20' },
      ] },
      { no: 5, vendors: [
        { name: 'カワサキ', item: 'バイク', day: '19' },
        { name: 'OPUS.Bakery', item: 'パン', day: '20' },
      ] },
      { no: 6, vendors: [] },
      { no: 7, vendors: [{ name: '温もりサロン Akari', item: '', day: 'both' }] },
      { no: 8, vendors: [
        { name: 'フリマ', item: '', day: '19' },
        { name: '気まぐれパン屋かのん', item: '', day: '20' },
      ] },
      { no: 9, vendors: [] },
      { no: 10, vendors: [{ name: 'PROSTOCK', item: 'アメリカン雑貨', day: 'both' }], note: 'C-10と2ブース' },
    ],
  },
  {
    id: 'c',
    label: 'C区画',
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
        { name: '中川屋', item: 'シフォン・玉子とお惣菜', day: '19' },
        { name: '7/8 CLOTHING', item: 'ヴィンテージ古着', day: '20' },
      ] },
      { no: 9, vendors: [] },
      { no: 10, vendors: [{ name: 'PROSTOCK', item: 'アメリカン雑貨', day: 'both' }], note: 'B-10と2ブース' },
    ],
  },
  {
    id: 'outdoor',
    label: '屋外ブース',
    prefix: '屋外',
    booths: [
      { no: 1, vendors: [{ name: 'フリマ', item: '', day: 'both' }] },
      { no: 2, vendors: [
        { name: 'フリマ', item: '', day: '19' },
        { name: 'ハーレーバイク展示', item: '', day: '20' },
      ] },
      { no: 3, vendors: [
        { name: 'フリマ', item: '', day: '19' },
        { name: 'カワサキ', item: '', day: '20' },
      ] },
    ],
  },
];

const DAY_LABEL = { '19': '19日', '20': '20日', both: '両日' };

// 会場の並び(上が奥・下が国道166号線側)。B・C区画は、ここに挙げた番号のすぐ下に横向きの通路がある
const CROSS_AISLE_BELOW = [9, 6, 3];
const ZONE_COLUMN = { a: 1, b: 3, c: 4 };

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

function boothId(zone, booth) {
  return `${zone.prefix || zone.id.toUpperCase()}-${booth.no}`;
}

function boothNode(zone, booth) {
  const cell = el('div', `booth zone-${zone.id}${booth.vendors.length ? '' : ' is-empty'}`);
  cell.appendChild(el('span', 'booth-no', boothId(zone, booth)));
  booth.vendors.forEach((v) => cell.appendChild(vendorNode(v)));
  if (booth.note) cell.appendChild(el('span', 'booth-note', booth.note));
  return cell;
}

function place(node, column, row) {
  node.style.gridColumn = column;
  node.style.gridRow = row;
  return node;
}

const map = document.getElementById('boothMap');
const lists = document.getElementById('zoneLists');

// 行の並びを作る: 1行目は区画名、その下に10番→1番(B・C区画は途中に通路)
const rowTracks = ['auto'];
const rowOfBooth = {};
const crossAisleRows = [];
for (let no = 10; no >= 1; no -= 1) {
  rowTracks.push('minmax(48px, auto)');
  rowOfBooth[no] = rowTracks.length;
  if (CROSS_AISLE_BELOW.includes(no)) {
    rowTracks.push('24px');
    crossAisleRows.push(rowTracks.length);
  }
}
const firstBoothRow = 2;
const lastBoothRow = rowTracks.length;
// 区画の下: 1番の下の余白(B-1と同じ高さ)・出入口・国道・道の駅
rowTracks.push('auto', 'auto', '44px', '44px');
const spacerRow = lastBoothRow + 1;
const accessRow = lastBoothRow + 2;
const roadRow = lastBoothRow + 3;
const stationRow = lastBoothRow + 4;
map.style.gridTemplateRows = rowTracks.join(' ');
// 屋外ブースはC-1より一段下(1番の下の余白の高さ)に下端をそろえる
map.style.setProperty('--outdoor-rows', `${rowOfBooth[1]} / ${spacerRow + 1}`);
// 駐車場はC-3の高さまで。その下〜国道までは何も置かない空きスペース(屋外ブースは国道寄り)
map.style.setProperty('--parking-rows', `${firstBoothRow} / ${rowOfBooth[3] + 1}`);

const aisle = place(el('div', 'map-aisle map-aisle-main', '通路'), 2, `${firstBoothRow} / ${lastBoothRow + 1}`);
map.appendChild(aisle);
crossAisleRows.forEach((row) => map.appendChild(place(el('div', 'map-aisle map-aisle-cross', '通路'), '3 / 5', row)));

// 会場の右側: 奥に倉庫、その手前が駐車場
map.appendChild(place(el('div', 'map-warehouse', '倉庫'), 5, 1));
const parking = el('div', 'map-parking');
parking.appendChild(el('span', 'map-parking-label', '駐車場'));
map.appendChild(parking);

const gate = el('div', 'map-gate', '出入口');
gate.style.gridRow = accessRow;
map.appendChild(gate);

const road = place(el('div', 'map-road'), '1 / -1', roadRow);
road.appendChild(el('span', 'road-dir', '← 至 奈良'));
road.appendChild(el('span', 'road-name', '国道166号線'));
road.appendChild(el('span', 'road-dir', '松阪市街 →'));
map.appendChild(road);
// 国道上の出入口の位置(赤白しま)。上の「出入口」看板と同じ列・同じ幅でそろえる
const roadGate = el('div', 'map-road-gate');
roadGate.style.gridRow = roadRow;
roadGate.setAttribute('aria-hidden', 'true');
map.appendChild(roadGate);
const station = place(el('div', 'map-station'), '1 / -1', stationRow);
station.appendChild(el('span', 'station-name', '道の駅飯高駅(国道の向かい側)'));
map.appendChild(station);

ZONES.forEach((zone) => {
  const column = ZONE_COLUMN[zone.id];
  const descending = [...zone.booths].sort((x, y) => y.no - x.no);
  if (zone.id === 'outdoor') {
    // 屋外ブースは国道のそば(C区画の右下)に横並び
    const outdoor = el('div', 'map-outdoor');
    outdoor.appendChild(el('span', 'map-outdoor-label', zone.label));
    const outdoorRow = el('div', 'map-outdoor-row');
    zone.booths.forEach((booth) => outdoorRow.appendChild(boothNode(zone, booth)));
    outdoor.appendChild(outdoorRow);
    map.appendChild(outdoor);
  } else if (zone.id === 'a') {
    map.appendChild(place(el('div', `zone-label zone-${zone.id}`, zone.label), column, 1));
    // A区画は通路で区切られない1本の列なので、縦に10ブース並べた帯として置く
    const strip = place(el('div', 'zone-strip'), column, `${firstBoothRow} / ${lastBoothRow + 1}`);
    descending.forEach((booth) => strip.appendChild(boothNode(zone, booth)));
    map.appendChild(strip);
  } else {
    map.appendChild(place(el('div', `zone-label zone-${zone.id}`, zone.label), column, 1));
    descending.forEach((booth) => map.appendChild(place(boothNode(zone, booth), column, rowOfBooth[booth.no])));
    if (zone.id === 'b') {
      // A-1・B-1・C-1の下の余白。B-1の見えない複製を置いて、同じ高さを確保する
      const spacer = place(boothNode(zone, zone.booths.find((b) => b.no === 1)), column, spacerRow);
      spacer.classList.add('map-spacer');
      spacer.setAttribute('aria-hidden', 'true');
      map.appendChild(spacer);
    }
  }

  const card = el('div', `zone-card zone-${zone.id}`);
  card.appendChild(el('h2', 'zone-card-title', zone.label));
  const ul = el('ul', 'zone-card-list');

  zone.booths.forEach((booth) => {
    const id = boothId(zone, booth);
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

// スマホ: 配置図をタップすると「全体表示(画面幅に縮小)」と「拡大(横スクロール)」を切り替える
const mapFrame = map.parentElement;
const zoomHint = document.querySelector('.map-zoom-hint');
const phoneQuery = window.matchMedia('(max-width: 760px)');
const MAP_PHONE_WIDTH = 1000; // css/booth-map.css のスマホ用 .booth-map の幅と同じ値
let lastToggle = 0;

function updateFit() {
  const fit = phoneQuery.matches && mapFrame.classList.contains('is-fit');
  if (fit) {
    const style = getComputedStyle(mapFrame);
    const available = mapFrame.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
    map.style.zoom = available / MAP_PHONE_WIDTH;
  } else {
    map.style.zoom = '';
  }
  if (zoomHint) {
    zoomHint.textContent = fit
      ? '※全体を表示中です。見たい場所をタップすると拡大します'
      : '※左右にスクロールできます。タップすると全体を表示します';
  }
}

mapFrame.addEventListener('click', (event) => {
  if (!phoneQuery.matches || event.target.closest('a')) return;
  // ダブルタップでも1回分の切り替えになるようにする
  const now = Date.now();
  if (now - lastToggle < 400) return;
  lastToggle = now;

  // タップした場所が切り替え後も指の下に来るよう、位置を合わせる
  const before = map.getBoundingClientRect();
  const fx = (event.clientX - before.left) / before.width;
  const fy = (event.clientY - before.top) / before.height;
  mapFrame.classList.toggle('is-fit');
  updateFit();
  const after = map.getBoundingClientRect();
  mapFrame.scrollLeft += after.left + fx * after.width - event.clientX;
  window.scrollBy(0, after.top + fy * after.height - event.clientY);
});

phoneQuery.addEventListener('change', updateFit);
window.addEventListener('resize', updateFit);
updateFit();
