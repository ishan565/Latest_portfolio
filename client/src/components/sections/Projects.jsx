import { useEffect, useRef, useState } from 'react';
import { HiChevronLeft, HiChevronRight, HiCode, HiExternalLink, HiPlus, HiX } from 'react-icons/hi';
import { projects } from '../../data/constants';

const controlClass = 'grid h-11 w-11 shrink-0 place-items-center rounded-full border border-graphite bg-sheet text-ink hover:border-graphite hover:bg-sand disabled:pointer-events-none disabled:opacity-30 focus-visible:outline-ink';

function ProjectDialog({ project, onDismiss }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  const hasGitHub = project.github && project.github !== '#';
  const source = hasGitHub && /^https:\/\/github\.com\/[^/?#]+\/[^/?#]+/.test(project.github);

  return (
    <dialog
      ref={dialogRef}
      data-lenis-prevent
      aria-labelledby="project-dialog-title"
      onCancel={(event) => { event.preventDefault(); onDismiss(); }}
      onClick={(event) => {
        if (event.target !== dialogRef.current) return;
        const rect = dialogRef.current.getBoundingClientRect();
        if (event.clientX < rect.left || event.clientX >= rect.right || event.clientY < rect.top || event.clientY >= rect.bottom) onDismiss();
      }}
      className="m-auto max-h-[88dvh] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto overscroll-contain rounded-2xl border border-rule bg-sheet text-ink shadow-2xl backdrop:bg-black/80 backdrop:backdrop-blur-sm"
    >
      <div className="sticky top-0 z-10 flex h-0 justify-end">
        <button type="button" onClick={onDismiss} aria-label="Close project details" className={controlClass + ' mr-3 mt-3'}>
          <HiX size={20} />
        </button>
      </div>
      <img src={project.image} alt={project.imageAlt || ''} className="w-full max-h-[45dvh] bg-paper object-contain" />
      <div className="space-y-6 p-6 sm:p-8">
        <div>
          <h3 id="project-dialog-title" className="font-display text-3xl font-bold tracking-tight text-ink">{project.title}</h3>
          <p className="mt-3 leading-relaxed text-graphite">{project.longDescription || project.description}</p>
        </div>
        {project.highlights?.length > 0 && (
          <div>
            <h4 className="mb-3 font-semibold text-ink">Implementation highlights</h4>
            <ul className="grid gap-2 sm:grid-cols-2">
              {project.highlights.map((item) => <li key={item} className="border-l-2 border-rule pl-3 text-sm leading-relaxed text-graphite">{item}</li>)}
            </ul>
          </div>
        )}
        <ul aria-label="Technologies" className="flex flex-wrap gap-2">
          {project.tags.map((tag) => <li key={tag} className="rounded-md border border-rule bg-paper px-2.5 py-1 font-mono text-sm text-graphite">{tag}</li>)}
        </ul>
        {(hasGitHub || (project.live && project.live !== '#')) && (
          <div className="flex flex-wrap gap-3 border-t border-rule pt-5">
            {hasGitHub && <a className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-sm font-semibold text-paper hover:bg-graphite" target="_blank" rel="noreferrer" href={project.github}><HiCode />{source ? 'Source code' : 'GitHub profile'}</a>}
            {project.live && project.live !== '#' && <a className="inline-flex items-center gap-2 rounded-full border border-rule px-4 py-2.5 text-sm font-semibold text-ink hover:border-graphite" target="_blank" rel="noreferrer" href={project.live}><HiExternalLink />Live demo</a>}
          </div>
        )}
      </div>
    </dialog>
  );
}

export default function Projects() {
  const railRef = useRef(null);
  const [selected, setSelected] = useState(null);
  const [bounds, setBounds] = useState({ start: true, end: false });

  useEffect(() => {
    const rail = railRef.current;
    function measure() {
      const start = rail.scrollLeft < 2;
      const end = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 2;
      setBounds((last) => last.start === start && last.end === end ? last : { start, end });
    }
    const observer = new ResizeObserver(measure);
    observer.observe(rail);
    rail.addEventListener('scroll', measure, { passive: true });
    measure();
    return () => {
      observer.disconnect();
      rail.removeEventListener('scroll', measure);
    };
  }, []);

  function navigate(direction) {
    const rail = railRef.current;
    const starts = Array.from(rail.children, (card) => card.offsetLeft);
    const left = direction > 0
      ? starts.find((value) => value > rail.scrollLeft + 2) ?? rail.scrollWidth
      : starts.reverse().find((value) => value < rail.scrollLeft - 2) ?? 0;
    rail.scrollTo({ left, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  }

  return (
    <section id="projects" aria-labelledby="projects-heading" className="section-padding relative overflow-hidden">
      <div className="mx-auto max-w-[100rem]">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <h2 id="projects-heading" className="font-display text-4xl font-bold tracking-tight text-ink md:text-5xl lg:text-6xl">Selected <span className="text-graphite">projects</span></h2>
          <div className="flex items-center gap-2">
            <span className="mr-2 font-mono text-sm text-graphite">{projects.length} projects</span>
            <button type="button" className={controlClass} disabled={bounds.start} aria-controls="project-carousel" aria-label="Previous project" onClick={() => navigate(-1)}><HiChevronLeft size={20} /></button>
            <button type="button" className={controlClass} disabled={bounds.end} aria-controls="project-carousel" aria-label="Next project" onClick={() => navigate(1)}><HiChevronRight size={20} /></button>
          </div>
        </div>
        <ul id="project-carousel" ref={railRef} aria-label="Project carousel" className="scrollbar-hide relative flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain py-2 sm:gap-6">
          {projects.map((project) => (
            <li key={project.title} className="glass group relative flex w-[90%] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-rule transition-colors hover:border-graphite focus-within:border-graphite sm:w-[60%] lg:w-[43%] 2xl:w-[35%]">
              <div className="aspect-[1.85/1] overflow-hidden border-b border-rule bg-sand">
                <img src={project.image} loading="lazy" decoding="async" alt={project.imageAlt || ''} className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.025]" />
              </div>
              <div className="flex flex-1 flex-col p-5 md:p-6">
                <p className="mb-2 font-mono text-sm leading-relaxed text-graphite">{project.category || project.tags.slice(0, 2).join(' / ')}</p>
                <h3 className="font-display text-2xl font-semibold leading-tight tracking-tight text-ink">{project.title}</h3>
                <p className="my-3 flex-1 leading-relaxed text-graphite">{project.description}</p>
                <div className="mt-3 flex items-center justify-between gap-3 border-t border-rule pt-3">
                  <button type="button" onClick={() => setSelected(project)} aria-haspopup="dialog" aria-label={'View details for ' + project.title} className="inline-flex min-h-10 items-center gap-2 text-left text-sm font-semibold text-ink after:absolute after:inset-0">
                  Project details <HiPlus aria-hidden="true" size={17} />
                  </button>
                  {project.live && project.live !== '#' && (
                    <a className="relative z-10 inline-flex min-h-10 items-center gap-2 text-sm underline underline-offset-4" href={project.live} target="_blank" rel="noreferrer" aria-label={'Open ' + project.title + ' live demo'}>Live demo <HiExternalLink aria-hidden="true"/></a>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
      {selected && <ProjectDialog project={selected} onDismiss={() => setSelected(null)} />}
    </section>
  );
}
