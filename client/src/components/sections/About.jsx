import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { aboutContent } from '../../data/constants';
import { HiExternalLink } from 'react-icons/hi';

const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.15, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

export default function About() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });
  const EduIcon = aboutContent.education.icon;

  return (
    <section id="about" ref={sectionRef} className="section-padding grid-bg relative overflow-hidden">
      {/* Background orbs */}

      <div className="w-full max-w-[100rem] mx-auto relative">
        {/* Section heading */}
        <motion.div variants={fadeUp} initial="hidden" animate={isInView ? 'visible' : 'hidden'} className="mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold">
            About <span className="gradient-text">Me</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12 lg:gap-20 items-start">
          {/* Profile image with tilt */}
          <motion.div variants={fadeUp} initial="hidden" animate={isInView ? 'visible' : 'hidden'} custom={1} className="lg:col-span-2 flex flex-col items-center lg:items-start gap-8">
            <img src="/profile.jpg" alt="Ishan Gupta" loading="lazy"
              className="w-full max-w-sm aspect-[4/5] object-cover object-top rounded-md" />


            {/* Education card */}
            <motion.div variants={fadeUp} initial="hidden" animate={isInView ? 'visible' : 'hidden'} custom={3} className="w-full max-w-sm glass rounded-xl p-5 border border-rule hover:border-graphite transition-all duration-500">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-lg bg-sand flex items-center justify-center flex-shrink-0">
                  <EduIcon className="text-xl text-graphite" />
                </div>
                <div>
                  <h4 className="text-ink font-semibold text-sm">{aboutContent.education.degree}</h4>
                  <p className="text-graphite text-sm">{aboutContent.education.institution}</p>
                  <p className="text-graphite text-sm mt-0.5">{aboutContent.education.location}</p>
                </div>
              </div>
            </motion.div>

            {/* Certifications */}
            <motion.div variants={fadeUp} initial="hidden" animate={isInView ? 'visible' : 'hidden'} custom={4} className="w-full max-w-sm space-y-3">
              <h4 className="text-sm font-mono text-graphite uppercase tracking-wider">Certifications</h4>
              {aboutContent.certifications.map((cert, i) => {
                const CertIcon = cert.icon;
                return (
                  <a
                    key={i}
                    href={cert.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 glass rounded-lg px-4 py-3 border border-rule hover:border-graphite hover:bg-sand transition-all duration-300 group"
                  >
                    <CertIcon className="text-lg text-graphite flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-ink text-sm font-medium break-words">{cert.title}</p>
                      <p className="text-graphite text-sm">{cert.issuer}</p>
                    </div>
                    <HiExternalLink className="text-graphite group-hover:text-graphite transition-colors flex-shrink-0" />
                  </a>
                );
              })}
            </motion.div>
          </motion.div>

          {/* Right column — Bio + Stats + CP + Coursework */}
          <div className="lg:col-span-3 space-y-6">
            {aboutContent.bio.map((paragraph, i) => (
              <motion.p key={i} variants={fadeUp} initial="hidden" animate={isInView ? 'visible' : 'hidden'} custom={i + 2} className="text-graphite text-base md:text-lg leading-relaxed">
                {paragraph}
              </motion.p>
            ))}

            {/* Coding Profiles */}
            <motion.div variants={fadeUp} initial="hidden" animate={isInView ? 'visible' : 'hidden'} custom={6} className="pt-6">
              <h4 className="text-sm font-mono text-graphite uppercase tracking-wider mb-4">Coding Profiles</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {aboutContent.codingProfiles.map((profile, i) => {
                  const Icon = profile.icon;
                  return (
                    <motion.a
                      key={profile.platform}
                      href={profile.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      initial={{ opacity: 0, y: 20 }}
                      animate={isInView ? { opacity: 1, y: 0 } : {}}
                      transition={{ delay: 0.9 + i * 0.1, duration: 0.5 }}
                      className="glass rounded-xl px-4 py-4 border border-rule hover:border-graphite transition-all duration-300 group hover:-translate-y-1 hover:shadow-lg flex items-center gap-3"
                      style={{ '--profile-color': profile.color }}
                    >
                      <div
                        className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:scale-110"
                        style={{ backgroundColor: `${profile.color}15` }}
                      >
                        <Icon className="text-xl transition-colors duration-300" style={{ color: profile.color }} />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-ink font-semibold text-sm">{profile.stat}</span>
                        </div>
                        <p className="text-graphite text-sm break-words">{profile.platform} · {profile.detail}</p>
                      </div>
                    </motion.a>
                  );
                })}
              </div>
            </motion.div>

            {/* Coursework */}
            <motion.div variants={fadeUp} initial="hidden" animate={isInView ? 'visible' : 'hidden'} custom={7} className="pt-6">
              <h4 className="text-sm font-mono text-graphite uppercase tracking-wider mb-4">Relevant Coursework</h4>
              <div className="flex flex-wrap gap-2">
                {aboutContent.coursework.map((course, i) => (
                  <motion.span
                    key={course}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 1.2 + i * 0.06, duration: 0.4 }}
                    className="px-3 py-1.5 glass rounded-lg text-sm text-graphite border border-rule hover:border-graphite hover:text-graphite transition-all duration-300 cursor-default"
                  >
                    {course}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
