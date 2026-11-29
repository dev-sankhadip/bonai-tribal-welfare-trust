import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { galleryImages } from '../data/content.js';
import { PageIntro } from '../components/PageLayout.jsx';

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState(null);
  const closeRef = useRef(null);
  const activeImage = activeIndex === null ? null : galleryImages[activeIndex];

  useEffect(() => {
    if (activeIndex === null) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setActiveIndex(null);
      if (event.key === 'Tab') {
        const focusable = document.querySelectorAll(
          '.lightbox button:not([disabled])',
        );
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
      if (event.key === 'ArrowRight') {
        setActiveIndex((index) => (index + 1) % galleryImages.length);
      }
      if (event.key === 'ArrowLeft') {
        setActiveIndex((index) => (index - 1 + galleryImages.length) % galleryImages.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex]);

  return (
    <>
      <PageIntro
        eyebrow="A sense of place"
        title={<>Stories, landscapes<br />& <em>shared moments.</em></>}
        description="A visual introduction to the places and everyday connections that inspire community-led development."
      />
      <section className="gallery-section section-pad">
        <div className="container">
          <div className="gallery-disclaimer">
            Images across this website are illustrative stock photography, not documentary photographs of Trust activities.
          </div>
          <div className="gallery-grid">
            {galleryImages.map((image, index) => (
              <button
                type="button"
                className="gallery-tile"
                key={image.src}
                onClick={() => setActiveIndex(index)}
                aria-label={`View image: ${image.caption}`}
              >
                <img src={image.src} alt={image.alt} loading="lazy" decoding="async" />
                <span className="gallery-tile__caption">{image.caption}</span>
              </button>
            ))}
          </div>
        </div>
      </section>
      {activeImage && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Image gallery"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setActiveIndex(null);
          }}
        >
          <button
            ref={closeRef}
            className="lightbox__close"
            type="button"
            aria-label="Close image"
            onClick={() => setActiveIndex(null)}
          >
            <X size={23} />
          </button>
          <button
            className="lightbox__previous"
            type="button"
            aria-label="Previous image"
            onClick={() => setActiveIndex((activeIndex - 1 + galleryImages.length) % galleryImages.length)}
          >
            <ArrowLeft size={22} />
          </button>
          <figure className="lightbox__figure">
            <img src={activeImage.src} alt={activeImage.alt} />
            <figcaption>{activeImage.caption} <span>{activeIndex + 1} / {galleryImages.length}</span></figcaption>
          </figure>
          <button
            className="lightbox__next"
            type="button"
            aria-label="Next image"
            onClick={() => setActiveIndex((activeIndex + 1) % galleryImages.length)}
          >
            <ArrowRight size={22} />
          </button>
        </div>
      )}
    </>
  );
}
