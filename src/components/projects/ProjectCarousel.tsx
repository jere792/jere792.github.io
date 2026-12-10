import { useCallback, useEffect, useRef, useState } from 'react';
import { useLang } from '@/i18n/useLang';

interface Props {
  images: string[];
  title: string;
}

const copy = {
  es: { hint: 'Usa ← → o las miniaturas para navegar' },
  en: { hint: 'Use ← → or the thumbnails to navigate' },
};

export default function ProjectCarousel({ images, title }: Props) {
  const lang = useLang();
  const [index, setIndex] = useState(0);
  const [zoom, setZoom] = useState(false);
  const stripRef = useRef<HTMLDivElement>(null);

  const next = useCallback(
    () => setIndex((current) => (current + 1) % images.length),
    [images.length],
  );
  const prev = useCallback(
    () => setIndex((current) => (current === 0 ? images.length - 1 : current - 1)),
    [images.length],
  );

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') next();
      if (event.key === 'ArrowLeft') prev();
      if (event.key === 'Escape') setZoom(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [next, prev]);

  useEffect(() => {
    const strip = stripRef.current;
    if (!strip) return;
    const active = strip.querySelector<HTMLElement>(`[data-index="${index}"]`);
    active?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  }, [index]);

  if (images.length === 0) return null;

  return (
    <>
      <div className="pd-carousel">
        <div className="pd-stage">
          <img
            src={images[index]}
            alt={`${title} ${index + 1}`}
            onClick={() => setZoom(true)}
          />

          {images.length > 1 && (
            <>
              <button className="pd-nav prev" onClick={prev} aria-label="Imagen anterior">
                <i className="pi pi-chevron-left"></i>
              </button>
              <button className="pd-nav next" onClick={next} aria-label="Imagen siguiente">
                <i className="pi pi-chevron-right"></i>
              </button>
            </>
          )}

          <span className="pd-counter">
            {index + 1} / {images.length}
          </span>

          <button
            className="pd-expand"
            onClick={() => setZoom(true)}
            aria-label="Ver a pantalla completa"
          >
            <i className="pi pi-expand"></i>
          </button>
        </div>

        {images.length > 1 && (
          <div className="pd-strip" ref={stripRef}>
            {images.map((img, i) => (
              <button
                key={img}
                type="button"
                data-index={i}
                className={`pd-strip-item ${i === index ? 'active' : ''}`}
                onClick={() => setIndex(i)}
                aria-label={`Ver imagen ${i + 1} de ${images.length}`}
                aria-current={i === index ? 'true' : undefined}
              >
                <img src={img} alt="" loading="lazy" />
              </button>
            ))}
          </div>
        )}
      </div>

      {zoom && (
        <div className="lightbox-overlay" onClick={() => setZoom(false)}>
          <div className="lightbox-container" onClick={(event) => event.stopPropagation()}>
            <button
              className="close-corner-btn visible"
              onClick={() => setZoom(false)}
              aria-label="Cerrar galería"
            >
              <i className="pi pi-times"></i>
            </button>

            {images.length > 1 && (
              <>
                <button className="nav-corner-btn left visible" onClick={prev} aria-label="Imagen anterior">
                  <i className="pi pi-chevron-left"></i>
                </button>
                <button className="nav-corner-btn right visible" onClick={next} aria-label="Imagen siguiente">
                  <i className="pi pi-chevron-right"></i>
                </button>
              </>
            )}

            <div className="lightbox-image-container">
              <img src={images[index]} alt={`${title} ${index + 1}`} />
            </div>

            <div className="lightbox-controls visible">
              <div className="controls-left">
                <h3>{title}</h3>
              </div>
              <div className="controls-center">
                <span className="pd-zoom-hint">{copy[lang].hint}</span>
              </div>
              <div className="controls-right">
                <span className="counter">
                  {index + 1} / {images.length}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
