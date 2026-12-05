const menu = document.querySelector('.menu-toggle');
const header = document.querySelector('.catalog-header');
const quickNav = document.querySelector('.quick-nav');

function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
  header.classList.toggle('menu-open', open);
  quickNav.hidden = !open;
}

menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') === 'false'));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});

const photo = document.querySelector('#part-photo');
if (photo) {
  const preview = document.querySelector('#photo-preview');
  const status = document.querySelector('#photo-status');
  let previewUrl;

  photo.addEventListener('change', () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    preview.hidden = true;
    preview.removeAttribute('src');
    const [file] = photo.files;
    if (!file) {
      status.textContent = '';
      return;
    }
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      status.textContent = 'Выберите файл JPG, PNG или WebP.';
      return;
    }
    previewUrl = URL.createObjectURL(file);
    preview.src = previewUrl;
    status.textContent = 'Открываю фото…';
  });

  preview.addEventListener('load', () => {
    preview.hidden = false;
    status.textContent = 'Проверьте, что номер и маркировка читаются.';
  });
  preview.addEventListener('error', () => {
    preview.hidden = true;
    status.textContent = 'Фото не удалось открыть. Выберите другой файл.';
  });
}
