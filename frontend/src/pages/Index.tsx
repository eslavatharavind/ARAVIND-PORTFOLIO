import { useState } from 'react';
import { ArrowUpRight, Download, Github } from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import Stage3D from '@/components/Stage3D';
import SkillGlobe from '@/components/SkillGlobe';
import RollingWords from '@/components/RollingWords';
import Tilt from '@/components/Tilt';
import ContactForm from '@/components/ContactForm';
import { experience, profile, projects, skills } from '@/data/profile';

const external = { target: '_blank', rel: 'noopener noreferrer' };

const Index = () => {
  const [activeSkill, setActiveSkill] = useState(-1);

  return (
    <>
      <Stage3D />
      <SiteHeader />
      <main id="top">
        <section className="hero">
          <h1 data-stage="name">
            <span className="sr-only">Aravind Eslavath</span>
            <span className="name-line" aria-hidden="true">Aravind</span>
            <span className="name-line" aria-hidden="true">Eslavath</span>
          </h1>
          <div className="hero-foot">
            <p className="build">I build <RollingWords /></p>
            <div>
              <p className="lede">AI/GenAI engineer in Hyderabad, working with Python, FastAPI and React.</p>
              <div className="actions">
                <a className="btn btn-solid" href="#projects">See projects</a>
                <a className="btn" href={profile.resume} download><Download />Download resume</a>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="about">
          <Tilt><img className="portrait" src="/portrait.webp" alt="Aravind Eslavath seated in a teal armchair beside a window" width={960} height={1200} loading="lazy" /></Tilt>
          <div>
            <h2>About</h2>
            <p className="about-lede">I'm passionate about AI/ML and full-stack development, with a strong interest in practical GenAI applications and continuous learning.</p>
            <dl>
              <div>
                <dt>Education</dt>
                <dd><strong>B.Tech in Computer Science (CSE)</strong>Bharat Institute of Engineering & Technology, JNTUH affiliated<br />2021 – 2025, CGPA 6.9</dd>
              </div>
              <div>
                <dt>Content</dt>
                <dd><strong>10K+ followers</strong>I make content on AI and emerging technologies, simplifying complex topics for a broader audience.</dd>
              </div>
              <div>
                <dt>SQL</dt>
                <dd><strong>3-star rating on HackerRank</strong>For solving SQL problems and database query challenges.</dd>
              </div>
            </dl>
          </div>
        </section>

        <section id="projects" className="projects">
          <h2>Projects</h2>
          {projects.map((p) => (
            <article className="project" key={p.name}>
              <div className="project-text">
                <h3>{p.name}</h3>
                <p className="tagline">{p.tagline}</p>
                <ul className="points">{p.points.map((t) => <li key={t}>{t}</li>)}</ul>
                <p className="stack">{p.stack.join(', ')}</p>
                <div className="actions">
                  <a className="btn btn-solid" href={p.live} {...external} aria-label={`Open ${p.name} live site`}>Open live site<ArrowUpRight /></a>
                  <a className="btn" href={p.code} {...external} aria-label={`${p.name} code on GitHub`}><Github />Code</a>
                </div>
              </div>
              <a className="shot" href={p.live} {...external} tabIndex={-1} aria-hidden="true">
                <img src={p.image} alt="" width={1440} height={900} loading="lazy" />
              </a>
            </article>
          ))}
        </section>

        <section id="experience" className="experience">
          <h2>Experience</h2>
          {experience.map((job) => (
            <article className="job" key={job.company}>
              <div>
                <h3>{job.role}</h3>
                <p>{job.company}, {job.place}</p>
                <p>{job.dates}</p>
              </div>
              <div>
                <ul className="points">{job.points.map((t) => <li key={t}>{t}</li>)}</ul>
                {job.certificate && <a className="text-link" href={job.certificate} {...external}>View {job.company} certificate<ArrowUpRight /></a>}
              </div>
            </article>
          ))}
        </section>

        <section id="skills" className="skills">
          <div>
            <h2>Skills</h2>
            <ul className="skill-groups" onMouseLeave={() => setActiveSkill(-1)}>
              {skills.map((s, g) => (
                <li key={s.group} className={activeSkill === g ? 'on' : ''} onMouseEnter={() => setActiveSkill(g)}>
                  <button aria-pressed={activeSkill === g} onFocus={() => setActiveSkill(g)} onBlur={() => setActiveSkill(-1)} onClick={() => setActiveSkill(g)}>{s.group}</button>
                  <p>{s.items.join(', ')}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="stage" data-stage="globe"><SkillGlobe active={activeSkill} /></div>
        </section>

        <section id="contact" className="contact">
          <div>
            <h2>Contact</h2>
            <p>I'm open to GenAI and Python developer roles in Hyderabad: on-site, hybrid or remote. I can join immediately.</p>
            <ul className="contact-links">
              <li><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
              <li><a href={profile.phoneHref}>{profile.phone}</a></li>
              <li><a href={profile.whatsapp} {...external}>WhatsApp</a></li>
              <li><a href={profile.linkedin} {...external}>LinkedIn</a></li>
              <li><a href={profile.github} {...external}>GitHub</a></li>
            </ul>
          </div>
          <ContactForm />
        </section>
      </main>
      <footer className="site-footer">© {new Date().getFullYear()} Aravind Eslavath, Hyderabad, India</footer>
    </>
  );
};

export default Index;
