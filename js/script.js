document.getElementById('year').textContent = new Date().getFullYear();

const navToggle = document.getElementById('navToggle');
const siteNav = document.getElementById('siteNav');

navToggle.addEventListener('click', () => {
  const isOpen = siteNav.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', isOpen);
});

siteNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    siteNav.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// トップの背景写真: 表示するたびに並び順・角度・位置・動きの速さをランダムにする
const heroPhotos = document.getElementById('heroPhotos');
if (heroPhotos) {
  const photos = [...heroPhotos.querySelectorAll('.hero-photo')];
  const sources = photos.map((img) => img.getAttribute('src'));
  for (let i = sources.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [sources[i], sources[j]] = [sources[j], sources[i]];
  }
  const random = (min, max) => min + Math.random() * (max - min);
  photos.forEach((img, i) => {
    img.src = sources[i];
    img.style.setProperty('--rot', `${random(-10, 10).toFixed(1)}deg`);
    img.style.setProperty('--dx', `${random(-14, 14).toFixed(0)}px`);
    img.style.setProperty('--dy', `${random(-14, 14).toFixed(0)}px`);
    img.style.setProperty('--dur', `${random(5, 8).toFixed(1)}s`);
    img.style.setProperty('--delay', `${random(0, 1.2).toFixed(2)}s`);
  });
}
