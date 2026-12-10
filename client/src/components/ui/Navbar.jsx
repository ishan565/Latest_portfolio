import { useEffect, useRef, useState } from 'react';
import { heroContent, navLinks } from '../../data/constants';
import { HiMenuAlt3, HiX } from 'react-icons/hi';

export default function Navbar() {
  const [active, setActive] = useState('');
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);

  useEffect(() => {
    function update() {
      const current = navLinks.filter(link => {
        const section = document.getElementById(link.id);
        return section && section.getBoundingClientRect().top <= 170;
      }).at(-1);
      setActive(current?.id || '');
    }
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  useEffect(() => {
    if (!open) return;
    function closeOnEscape(event) {
      if (event.key === 'Escape') {
        setOpen(false);
        toggle.current?.focus();
      }
    }
    const desktop = window.matchMedia('(min-width: 768px)');
    const close = () => setOpen(false);
    desktop.addEventListener('change', close);
    window.addEventListener('keydown', closeOnEscape);
    return () => {
      desktop.removeEventListener('change', close);
      window.removeEventListener('keydown', closeOnEscape);
    };
  }, [open]);

  return (
    <nav aria-label="Main navigation" className="site-nav glass">
      <a className="wordmark" aria-label="Ishan Gupta, home" href="#top" onClick={() => setOpen(false)}>ig<span>.</span></a>
      <button ref={toggle} className="nav-toggle" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="site-links" onClick={() => setOpen(!open)}>
        {open ? <HiX/> : <HiMenuAlt3/>}
      </button>
      <div id="site-links" className={open ? 'site-links expanded' : 'site-links'}>
        {navLinks.map(({ id, title }) => <a className="nav-link" key={id} href={'#' + id} aria-current={active === id ? 'location' : undefined} onClick={() => setOpen(false)}>{title}</a>)}
        <a className="nav-download" href={heroContent.resumeUrl} download onClick={() => setOpen(false)}>Résumé</a>
      </div>
    </nav>
  );
}
