const viewer = document.querySelector('#visor');
const links = [...document.querySelectorAll('[data-photo]')];

if (viewer && typeof viewer.showModal === 'function' && links.length) {
  const photo = viewer.querySelector('img');
  const caption = viewer.querySelector('figcaption');
  const previous = viewer.querySelector('[data-prev]');
  const next = viewer.querySelector('[data-next]');
  let index = 0;
  let opener;

  function showPhoto(position) {
    index = (position + links.length) % links.length;
    const link = links[index];
    const description = link.querySelector('img').alt;
    photo.src = link.href;
    photo.alt = description;
    caption.textContent = (index + 1) + ' de ' + links.length + ' · ' + description;
  }

  links.forEach((link, position) => {
    link.addEventListener('click', (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      opener = link;
      showPhoto(position);
      viewer.showModal();
    });
  });
  previous.addEventListener('click', () => showPhoto(index - 1));
  next.addEventListener('click', () => showPhoto(index + 1));
  viewer.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      showPhoto(index + (event.key === 'ArrowLeft' ? -1 : 1));
    }
  });
  viewer.addEventListener('close', () => opener?.focus());
}
