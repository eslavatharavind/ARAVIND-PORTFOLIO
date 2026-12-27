import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { profile } from '@/data/profile';

const links = ['About', 'Projects', 'Experience', 'Skills', 'Contact'];

const SiteHeader = () => {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <a className="wordmark" href="#top">Aravind Eslavath</a>
      <button className="menu-toggle" aria-expanded={open} aria-controls="site-nav" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
        {open ? <X /> : <Menu />}
      </button>
      <nav id="site-nav" className={open ? 'open' : ''} onClick={() => setOpen(false)}>
        {links.map((l) => <a key={l} href={`#${l.toLowerCase()}`}>{l}</a>)}
        <a className="nav-resume" href={profile.resume} download>Resume</a>
      </nav>
    </header>
  );
};

export default SiteHeader;
