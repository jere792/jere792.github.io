import { useState, useEffect, useCallback, useRef } from 'react';
import {
  PROJECT_SECTIONS,
  TYPE_LABELS,
  CATEGORY_LABELS,
  type Project,
  type ProjectCategory,
  type ProjectSection,
  type ProjectType,
} from '@/data/projects';
import { useLang } from '@/i18n/useLang';
import { projectsEn, datesEn } from '@/i18n/projects';

const TYPE_LABELS_EN: Record<ProjectType, string> = {
  erp: 'ERP',
  landing: 'Landing',
  ecommerce: 'E-commerce',
  'app-mobile': 'App Mobile',
  web: 'Web',
};

const CATEGORY_LABELS_EN: Record<ProjectCategory, string> = {
  business: 'Business',
  personal: 'Personal',
  university: 'University',
};

type ProjectWithContext = Project & {
  category: ProjectCategory;
  categoryLabel: string;
};

const getProjectTypes = (project: Project): ProjectType[] => {
  const types = [project.type, ...(project.types ?? [])];
  return types.filter((value, index) => types.indexOf(value) === index);
};

export function ProjectsPage() {
  const lang = useLang();
  const typeLabels = lang === 'en' ? TYPE_LABELS_EN : TYPE_LABELS;
  const categoryLabel = (category: ProjectCategory) =>
    (lang === 'en' ? CATEGORY_LABELS_EN : CATEGORY_LABELS)[category];
  const projectDescription = (project: Project) =>
    lang === 'en' ? (projectsEn[project.id]?.description ?? project.description) : project.description;
  const projectDate = (date: string) => (lang === 'en' ? (datesEn[date] ?? date) : date);

  const [lightboxProject, setLightboxProject] = useState<Project | null>(null);
  const [showControls, setShowControls] = useState(true);
  const [showComingSoonModal, setShowComingSoonModal] = useState(false);
  const [activeType, setActiveType] = useState<ProjectType | 'all'>('all');
  const controlsTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [sections] = useState<ProjectSection[]>(() =>
    PROJECT_SECTIONS.map((section) => ({
      ...section,
      projects: section.projects.map((project) => ({
        ...project,
        currentImageIndex: project.currentImageIndex ?? 0,
      })),
    })),
  );

  const allProjects: ProjectWithContext[] = sections.flatMap((section) =>
    section.projects.map((project) => ({
      ...project,
      category: section.category,
      categoryLabel: CATEGORY_LABELS[section.category],
    })),
  );

  const filteredProjects =
    activeType === 'all'
      ? allProjects
      : allProjects.filter((project) => getProjectTypes(project).includes(activeType));

  const filterOptions: Array<{ value: ProjectType | 'all'; label: string }> = [
    { value: 'all', label: lang === 'en' ? 'All' : 'Todos' },
    ...Object.entries(typeLabels).map(([value, label]) => ({
      value: value as ProjectType,
      label,
    })),
  ];

  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get('highlight');
    if (!id) return;

    const highlightTimeout = setTimeout(() => {
      const el = document.getElementById('project-' + id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        el.classList.add('highlighted');
        setTimeout(() => el.classList.remove('highlighted'), 2000);
      }
    }, 300);

    return () => clearTimeout(highlightTimeout);
  }, []);

  const openVideoOrModal = useCallback((url: string) => {
    if (!url || url === 'https://...' || url.trim() === '') {
      setShowComingSoonModal(true);
    } else {
      window.open(url, '_blank');
    }
  }, []);

  const getCurrentImage = useCallback((project: Project) => {
    return project.images[project.currentImageIndex || 0];
  }, []);

  const nextImage = useCallback((project: Project) => {
    if (project.currentImageIndex !== undefined && project.images.length > 1) {
      project.currentImageIndex = (project.currentImageIndex + 1) % project.images.length;
    }
  }, []);

  const prevImage = useCallback((project: Project) => {
    if (project.currentImageIndex !== undefined && project.images.length > 1) {
      project.currentImageIndex =
        project.currentImageIndex === 0
          ? project.images.length - 1
          : project.currentImageIndex - 1;
    }
  }, []);

  const startControlsTimer = useCallback(() => {
    clearControlsTimer();
    controlsTimeout.current = setTimeout(() => {
      setShowControls(false);
    }, 1500);
  }, []);

  const clearControlsTimer = useCallback(() => {
    if (controlsTimeout.current) {
      clearTimeout(controlsTimeout.current);
      controlsTimeout.current = null;
    }
  }, []);

  const openLightbox = useCallback((project: Project) => {
    setLightboxProject({ ...project });
    setShowControls(true);
    startControlsTimer();
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxProject(null);
    setShowControls(true);
    clearControlsTimer();
  }, []);

  useEffect(() => {
    if (!lightboxProject) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeLightbox();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxProject, closeLightbox]);

  const resetControlsTimer = useCallback(() => {
    if (showControls) {
      startControlsTimer();
    }
  }, [showControls, startControlsTimer]);

  const showControlsTemporarily = useCallback(() => {
    setShowControls(true);
    resetControlsTimer();
  }, [resetControlsTimer]);

  // Force re-render for the lightbox carousel
  const [, setTick] = useState(0);
  const forceUpdate = () => setTick((t) => t + 1);

  return (
    <div className="projects-container">
      <div className="code-editor">
        <div className="line-numbers">
          {Array.from({ length: 120 }, (_, i) => (
            <span key={i}>{i + 1}</span>
          ))}
        </div>
        <div className="code-content">
          <header className="projects-header">
            <h1 className="page-title">{lang === 'en' ? '# Projects' : '# Proyectos'}</h1>
          </header>

          <div className="projects-toolbar">
            <div className="projects-filters">
              {filterOptions.map((option) => (
                <button
                  key={option.value}
                  className={`filter-btn ${activeType === option.value ? 'active' : ''}`}
                  onClick={() => setActiveType(option.value)}
                >
                  {option.label}
                </button>
              ))}
            </div>
            <span className="projects-count">
              {filteredProjects.length} {lang === 'en' ? 'projects' : 'proyectos'}
            </span>
          </div>

          <div className="projects-grid-modern">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                id={`project-${project.id}`}
                className={`project-tile tile-${project.type} category-${project.category}`}
              >
                <a
                  className="tile-detail-link"
                  href={`/projects/${project.id}/`}
                  aria-label={`Ver detalle de ${project.title}`}
                ></a>
                <div
                  className={`tile-media ${project.images.length === 0 ? 'tile-media-empty' : ''}`}
                >
                  {project.images.length > 0 ? (
                    <>
                      <img
                        src={getCurrentImage(project)}
                        alt=""
                        aria-hidden="true"
                        className="tile-bg"
                        loading="lazy"
                      />
                      <img
                        src={getCurrentImage(project)}
                        alt={project.title}
                        className="tile-img"
                        onLoad={(e) =>
                          e.currentTarget.classList.toggle(
                            'is-portrait',
                            e.currentTarget.naturalHeight > e.currentTarget.naturalWidth,
                          )
                        }
                        loading="lazy"
                      />
                    </>
                  ) : (
                    <div className="image-placeholder">
                      <i className="pi pi-image"></i>
                      <span>
                        {lang === 'en'
                          ? 'Reference images coming soon'
                          : 'Imágenes referenciales próximamente'}
                      </span>
                    </div>
                  )}
                  <span className={`tile-type type-${project.type}`}>
                    {getProjectTypes(project)
                      .map((type) => typeLabels[type])
                      .join(' · ')}
                  </span>
                  <span className="tile-category">{categoryLabel(project.category)}</span>
                  {project.images.length > 1 && (
                    <span className="tile-photo-count">
                      <i className="pi pi-images"></i> {project.images.length}
                    </span>
                  )}
                </div>

                <div className="tile-body">
                  <div className="tile-meta">
                    <span>{project.client}</span>
                    <span>{projectDate(project.date)}</span>
                  </div>
                  <h2 className="tile-title">{project.title}</h2>
                  <p className="tile-desc">{projectDescription(project)}</p>

                  <div className="tech-badges">
                    {project.technologies.slice(0, 5).map((tech) => (
                      <span key={tech} className="tech-badge">
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 5 && (
                      <span className="tech-badge">+{project.technologies.length - 5}</span>
                    )}
                  </div>

                  {(project.liveUrl || project.videoUrl || project.images.length > 0) && (
                    <div className="tile-actions">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-link link-live"
                          onClick={(event) => event.stopPropagation()}
                        >
                          <i className="pi pi-external-link"></i>
                          {lang === 'en' ? 'View project' : 'Ver proyecto'}
                        </a>
                      )}
                      {project.videoUrl && (
                        <button
                          className="project-link link-video"
                          onClick={(event) => {
                            event.stopPropagation();
                            openVideoOrModal(project.videoUrl!);
                          }}
                        >
                          <i className="pi pi-play-circle"></i>
                          {lang === 'en' ? 'View demo' : 'Ver demo'}
                        </button>
                      )}
                      {project.images.length > 0 && (
                        <button
                          className="project-link link-gallery"
                          onClick={(event) => {
                            event.stopPropagation();
                            openLightbox(project);
                          }}
                        >
                          <i className="pi pi-images"></i>
                          {lang === 'en' ? 'View images' : 'Ver imágenes'}
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="projects-empty">
              <i className="pi pi-search"></i>
              <p>{lang === 'en' ? 'No projects in this category.' : 'No hay proyectos en esta categoría.'}</p>
            </div>
          )}
        </div>
      </div>

      <div className="status-bar">
        <div className="status-left">
          <span>
            <i className="pi pi-check-circle"></i> TypeScript
          </span>
          <span>
            <i className="pi pi-code"></i> UTF-8
          </span>
        </div>
        <div className="status-right">
          <span>{filteredProjects.length} {lang === 'en' ? 'projects' : 'proyectos'}</span>
        </div>
      </div>

      {lightboxProject && (
        <div
          className="lightbox-overlay"
          onClick={closeLightbox}
          onMouseMove={showControlsTemporarily}
        >
          <div className="lightbox-container" onClick={(e) => e.stopPropagation()}>
            <button
              className={`close-corner-btn ${showControls ? 'visible' : ''}`}
              onClick={(e) => {
                closeLightbox();
                e.stopPropagation();
              }}
            >
              <i className="pi pi-times"></i>
            </button>
            {lightboxProject.images.length > 1 && (
              <>
                <button
                  className={`nav-corner-btn left ${showControls ? 'visible' : ''}`}
                  onClick={(e) => {
                    prevImage(lightboxProject);
                    resetControlsTimer();
                    forceUpdate();
                    e.stopPropagation();
                  }}
                >
                  <i className="pi pi-chevron-left"></i>
                </button>
                <button
                  className={`nav-corner-btn right ${showControls ? 'visible' : ''}`}
                  onClick={(e) => {
                    nextImage(lightboxProject);
                    resetControlsTimer();
                    forceUpdate();
                    e.stopPropagation();
                  }}
                >
                  <i className="pi pi-chevron-right"></i>
                </button>
              </>
            )}
            <div className="lightbox-image-container">
              <img src={getCurrentImage(lightboxProject)} alt={lightboxProject.title} />
            </div>
            <div
              className={`lightbox-controls ${showControls ? 'visible' : ''}`}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="controls-left">
                <h3>{lightboxProject.title}</h3>
              </div>
              <div className="controls-center">
                {lightboxProject.images.length > 1 && (
                  <div className="thumbnail-strip">
                    {lightboxProject.images.map((img, idx) => (
                      <div
                        key={idx}
                        className={`thumbnail-item ${idx === lightboxProject.currentImageIndex ? 'active' : ''}`}
                        onClick={() => {
                          lightboxProject.currentImageIndex = idx;
                          resetControlsTimer();
                          forceUpdate();
                        }}
                      >
                        <img
                          src={img}
                          alt={`Preview ${idx + 1}`}
                          onLoad={(e) =>
                            e.currentTarget.classList.toggle(
                              'is-portrait',
                              e.currentTarget.naturalHeight > e.currentTarget.naturalWidth,
                            )
                          }
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <div className="controls-right">
                <span className="counter">
                  {(lightboxProject.currentImageIndex || 0) + 1} / {lightboxProject.images.length}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {showComingSoonModal && (
        <div className="modal-overlay" onClick={() => setShowComingSoonModal(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowComingSoonModal(false)}>
              <i className="pi pi-times"></i>
            </button>
            <div className="modal-icon">
              <i className="pi pi-video"></i>
            </div>
            <h3 className="modal-title">Demo en camino</h3>
            <p className="modal-subtitle">// video: proximamente</p>
            <p className="modal-desc">
              Este proyecto aún no tiene una demo grabada disponible.
              <br />
              Estará disponible próximamente.
            </p>
            <button className="modal-btn" onClick={() => setShowComingSoonModal(false)}>
              Entendido
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
