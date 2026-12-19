(() => {
  for (const gallery of document.querySelectorAll('.headwear-gallery, .photo-series')) {
    const slides = [...gallery.querySelectorAll('figure')];
    const strip = document.createElement('div');
    strip.className = gallery.classList.contains('photo-series') ? 'photo-thumbs' : 'headwear-thumbs';
    strip.setAttribute('role', 'group');
    strip.setAttribute('aria-label', 'Выбор фотографии');
    function select(index) {
      slides.forEach((slide, i) => {
        // Keep the entire sequence available to the shared full-screen viewer.
        slide.classList.toggle('is-current', i === index);
        strip.children[i].setAttribute('aria-pressed', String(i === index));
      });
    }
    slides.forEach((slide, i) => {
      const photo = slide.querySelector('img');
      const button = document.createElement('button');
      button.type = 'button';
      button.setAttribute('aria-label', photo.alt);
      const thumb = new Image();
      thumb.src = photo.src;
      thumb.alt = '';
      button.append(thumb);
      button.addEventListener('click', () => select(i));
      strip.append(button);
    });
    gallery.append(strip);
    select(0);
    gallery.classList.add('is-ready');
  }
})();
