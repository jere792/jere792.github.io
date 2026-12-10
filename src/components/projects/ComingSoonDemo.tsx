import { useState } from 'react';
import { useLang } from '@/i18n/useLang';

interface Props {
  label?: string;
}

const copy = {
  es: {
    label: 'Ver demo',
    title: 'Demo próximamente',
    subtitle: 'Estamos preparando el recorrido en video',
    desc: 'Mientras tanto, puedes ver las capturas del sistema en la galería o escribirme para coordinar una demostración en vivo.',
    ok: 'Entendido',
  },
  en: {
    label: 'View demo',
    title: 'Demo coming soon',
    subtitle: 'We are preparing the video walkthrough',
    desc: 'Meanwhile, you can check the system screenshots in the gallery or contact me to arrange a live demo.',
    ok: 'Got it',
  },
};

export default function ComingSoonDemo({ label }: Props) {
  const lang = useLang();
  const c = copy[lang];
  const [open, setOpen] = useState(false);

  return (
    <>
      <button type="button" className="project-link link-video" onClick={() => setOpen(true)}>
        <i className="pi pi-play-circle"></i>
        {label ?? c.label}
      </button>

      {open && (
        <div className="modal-overlay" onClick={() => setOpen(false)}>
          <div
            className="modal-card"
            role="dialog"
            aria-modal="true"
            aria-label={c.title}
            onClick={(event) => event.stopPropagation()}
          >
            <button className="modal-close" onClick={() => setOpen(false)} aria-label="Close">
              <i className="pi pi-times"></i>
            </button>

            <div className="modal-icon info">
              <i className="pi pi-clock"></i>
            </div>

            <h3 className="modal-title">{c.title}</h3>
            <p className="modal-subtitle">{c.subtitle}</p>
            <p className="modal-desc">{c.desc}</p>

            <button className="modal-btn info" onClick={() => setOpen(false)}>
              {c.ok}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
