// Research Highlights carousel (ported from static/js/featured-results.js).
// Auto-advances every 5s, pauses while a video is playing; arrows + dots switch slides.
export function initFeaturedCarousel(): void {
  const section = document.querySelector<HTMLElement>('.featured-results');
  if (!section) return;

  const track = section.querySelector<HTMLElement>('.featured-track');
  const slides = Array.from(section.querySelectorAll<HTMLElement>('.featured-slide'));
  const dots = Array.from(section.querySelectorAll<HTMLButtonElement>('[data-featured-dot]'));
  const prev = section.querySelector<HTMLButtonElement>('.featured-prev');
  const next = section.querySelector<HTMLButtonElement>('.featured-next');
  const videos = Array.from(section.querySelectorAll<HTMLVideoElement>('video'));
  const playButtons = Array.from(section.querySelectorAll<HTMLButtonElement>('[data-featured-play-index]'));
  if (!track || !slides.length) return;

  let activeIndex = 0;
  let featuredTimer: number | null = null;

  const clearTimer = () => {
    if (featuredTimer) {
      window.clearTimeout(featuredTimer);
      featuredTimer = null;
    }
  };

  const isVideoPlaying = () => videos.some((video) => !video.paused && !video.ended);

  const updateFeatured = (index: number) => {
    activeIndex = (index + slides.length) % slides.length;
    track.style.transform = `translateX(${-100 * activeIndex}%)`;
    dots.forEach((dot, dotIndex) => {
      dot.classList.toggle('is-active', dotIndex === activeIndex);
      dot.setAttribute('aria-current', dotIndex === activeIndex ? 'true' : 'false');
    });
    videos.forEach((video) => {
      if (Number(video.dataset.featuredMediaIndex) !== activeIndex) video.pause();
    });
  };

  const restartTimer = () => {
    clearTimer();
    if (isVideoPlaying()) return;
    featuredTimer = window.setTimeout(() => {
      if (isVideoPlaying()) {
        clearTimer();
        return;
      }
      updateFeatured(activeIndex + 1);
      restartTimer();
    }, 5000);
  };

  prev?.addEventListener('click', () => {
    updateFeatured(activeIndex - 1);
    restartTimer();
  });
  next?.addEventListener('click', () => {
    updateFeatured(activeIndex + 1);
    restartTimer();
  });
  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      updateFeatured(Number(dot.dataset.featuredDot));
      restartTimer();
    });
  });
  playButtons.forEach((button) => {
    button.addEventListener('click', (event) => {
      event.preventDefault();
      event.stopPropagation();
      const video = section.querySelector<HTMLVideoElement>(
        `video[data-featured-media-index="${button.dataset.featuredPlayIndex}"]`,
      );
      if (!video) return;
      if (video.paused || video.ended) {
        clearTimer();
        video.play().catch(() => restartTimer());
      } else {
        video.pause();
      }
    });
  });
  videos.forEach((video) => {
    const media = video.closest('.featured-media');
    video.addEventListener('play', () => {
      media?.classList.add('is-playing');
      clearTimer();
    });
    video.addEventListener('pause', () => {
      media?.classList.remove('is-playing');
      restartTimer();
    });
    video.addEventListener('ended', () => {
      media?.classList.remove('is-playing');
      restartTimer();
    });
  });

  updateFeatured(0);
  restartTimer();
}
