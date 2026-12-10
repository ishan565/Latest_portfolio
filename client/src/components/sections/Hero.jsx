import { HiDownload, HiCollection } from 'react-icons/hi';
import { heroContent } from '../../data/constants';
import LossLandscape from './LossLandscape';
import './hero.css';

export default function Hero() {
  return (
    <section className="intro" aria-labelledby="intro-title">
      <div className="intro-layout">
        <div className="intro-copy">
          <p className="intro-role">Software engineering <span>/</span> Applied ML</p>
          <h1 id="intro-title">Ishan <em>Gupta</em></h1>
          <p className="intro-bio">At Cvent, I wrote Python services that brought a 10-hour workflow down to 45 minutes. Now I build tools like TalentTrail that show the reasoning behind a model’s answer.</p>
          <div className="intro-links">
            <a className="work-link" href="#projects"><HiCollection aria-hidden="true"/> Explore my work</a>
            <a className="resume-link" href={heroContent.resumeUrl} download><HiDownload aria-hidden="true"/> Download résumé</a>
          </div>
          <a className="intro-contact" href="#contact">Get in touch</a>
        </div>
        <LossLandscape/>
      </div>
    </section>
  );
}
