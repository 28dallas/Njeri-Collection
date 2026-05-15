document.addEventListener('DOMContentLoaded', () => {
  const filterButtons = document.querySelectorAll('.gallery-filter button');
  const cards = Array.from(document.querySelectorAll('.gallery-card'));
  const lightbox = document.getElementById('galleryLightbox');
  const lightboxImage = document.getElementById('lightboxImage');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxDescription = document.getElementById('lightboxDescription');
  const closeButton = document.querySelector('.gallery-lightbox-close');
  const prevButton = document.querySelector('.gallery-lightbox-prev');
  const nextButton = document.querySelector('.gallery-lightbox-next');
  let activeIndex = 0;

  const visibleCards = () => cards.filter(card => !card.closest('.col-md-6')?.classList.contains('d-none'));

  const currentVisibleCards = () => visibleCards();

  const setLightboxImage = (index) => {
    const card = currentVisibleCards()[index];
    if (!card) return;
    const img = card.querySelector('img');
    const title = card.querySelector('.card-title')?.textContent || '';
    const description = card.querySelector('.card-text')?.textContent || '';
    lightboxImage.src = img?.src || '';
    lightboxImage.alt = title;
    lightboxTitle.textContent = title;
    lightboxDescription.textContent = description;
  };

  if (filterButtons.length > 0) {
    filterButtons.forEach(button => {
      button.addEventListener('click', () => {
        const filter = button.dataset.filter;
        filterButtons.forEach(btn => btn.classList.toggle('active', btn === button));
        cards.forEach(card => {
          const category = card.dataset.category || 'all';
          const visible = filter === 'all' || category === filter;
          card.closest('.col-md-6')?.classList.toggle('d-none', !visible);
        });
      });
    });
  }

  function openLightbox(index) {
    if (!lightbox) return;
    const visible = currentVisibleCards();
    activeIndex = Math.max(0, Math.min(index, visible.length - 1));
    setLightboxImage(activeIndex);
    lightbox.classList.remove('d-none');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.add('d-none');
    document.body.style.overflow = '';
  }

  function showNext() {
    const visible = currentVisibleCards();
    if (visible.length === 0) return;
    activeIndex = (activeIndex + 1) % visible.length;
    setLightboxImage(activeIndex);
  }

  function showPrevious() {
    const visible = currentVisibleCards();
    if (visible.length === 0) return;
    activeIndex = (activeIndex - 1 + visible.length) % visible.length;
    setLightboxImage(activeIndex);
  }

  cards.forEach((card, index) => {
    card.addEventListener('click', () => {
      const visible = currentVisibleCards();
      activeIndex = visible.indexOf(card);
      if (activeIndex === -1) {
        activeIndex = 0;
      }
      openLightbox(activeIndex);
    });
  });

  if (prevButton) {
    prevButton.addEventListener('click', event => {
      event.stopPropagation();
      showPrevious();
    });
  }

  if (nextButton) {
    nextButton.addEventListener('click', event => {
      event.stopPropagation();
      showNext();
    });
  }

  if (lightbox) {
    lightbox.addEventListener('click', event => {
      if (event.target === lightbox || event.target.classList.contains('gallery-lightbox-backdrop') || event.target === closeButton) {
        closeLightbox();
      }
    });

    document.addEventListener('keydown', event => {
      if (lightbox.classList.contains('d-none')) return;
      if (event.key === 'Escape') {
        closeLightbox();
      }
      if (event.key === 'ArrowRight') {
        showNext();
      }
      if (event.key === 'ArrowLeft') {
        showPrevious();
      }
    });
  }
});