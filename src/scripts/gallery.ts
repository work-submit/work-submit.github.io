// Gallery lightbox + per-story photo carousels (ported from the inline script in gallery.html).
export function initGallery(): void {
  const lightbox = document.querySelector<HTMLDialogElement>('.gallery-lightbox');
  if (!lightbox) return;
  const lightboxImage = lightbox.querySelector('img')!;
  const closeLightbox = lightbox.querySelector<HTMLButtonElement>('.gallery-lightbox__close')!;

  document.querySelectorAll<HTMLElement>('[data-gallery-image]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      lightboxImage.src = trigger.dataset.galleryImage || '';
      lightboxImage.alt = trigger.dataset.galleryAlt || '';
      lightbox.showModal();
    });
  });
  closeLightbox.addEventListener('click', () => lightbox.close());
  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) lightbox.close();
  });

  document.querySelectorAll<HTMLElement>('[data-carousel]').forEach((carousel) => {
    const slides = Array.from(carousel.querySelectorAll<HTMLElement>('.gallery-carousel__slide'));
    const current = carousel.querySelector<HTMLElement>('[data-carousel-current]');
    let activeIndex = 0;
    let timer: number | undefined;

    const showSlide = (index: number) => {
      activeIndex = (index + slides.length) % slides.length;
      slides.forEach((slide, slideIndex) => slide.classList.toggle('is-active', slideIndex === activeIndex));
      if (current) current.textContent = String(activeIndex + 1);
    };
    const restartTimer = () => {
      window.clearInterval(timer);
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      timer = window.setInterval(() => showSlide(activeIndex + 1), 5000);
    };
    carousel.querySelector('[data-carousel-prev]')?.addEventListener('click', () => {
      showSlide(activeIndex - 1);
      restartTimer();
    });
    carousel.querySelector('[data-carousel-next]')?.addEventListener('click', () => {
      showSlide(activeIndex + 1);
      restartTimer();
    });
    carousel.addEventListener('mouseenter', () => window.clearInterval(timer));
    carousel.addEventListener('mouseleave', restartTimer);
    restartTimer();
  });
}
