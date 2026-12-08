import { useState } from 'react';

interface Props {
  label?: string;
}

export default function ComingSoonDemo({ label = 'Ver demo' }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button type="button" className="project-link link-video" onClick={() => setOpen(true)}>
        <i className="pi pi-play-circle"></i>
        {label}
      </button>

      {open && (
        <div className="modal-overlay" onClick={() => setOpen(false)}>
          <div
            className="modal-card"
            role="dialog"
            aria-modal="true"
            aria-label="Demo próximamente"
            onClick={(event) => event.stopPropagation()}
          >
            <button className="modal-close" onClick={() => setOpen(false)} aria-label="Cerrar">
              <i className="pi pi-times"></i>
            </button>

            <div className="modal-icon info">
              <i className="pi pi-clock"></i>
            </div>

            <h3 className="modal-title">Demo próximamente</h3>
            <p className="modal-subtitle">Estamos preparando el recorrido en video</p>
            <p className="modal-desc">
              Mientras tanto, puedes ver las capturas del sistema en la galería o escribirme para
              coordinar una demostración en vivo.
            </p>

            <button className="modal-btn info" onClick={() => setOpen(false)}>
              Entendido
            </button>
          </div>
        </div>
      )}
    </>
  );
}
