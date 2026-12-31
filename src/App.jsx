import React, { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
  Phone,
  Plus,
} from 'lucide-react';
import AmbientCanvas from './components/AmbientCanvas';
import SpotlightAura from './components/SpotlightAura';
import CountUp from './components/CountUp';
import Navbar from './components/Navbar';
import SignalText from './components/SignalText';
import ProjectVisual from './components/ProjectVisual';
import JourneyVisual from './components/JourneyVisual';
import ProjectModal from './components/ProjectModal';
import CertificatesModal from './components/CertificatesModal';
import InteractiveSkills from './components/InteractiveSkills';
import { LaserGrid, SpotSurface } from './components/SpotlightPrimitives';
import { GithubIcon, LinkedinIcon } from './components/BrandIcons';
import { fetchCertificateFeed, mergeCertificates } from './utils/certSync';
import {
  ACHIEVEMENTS,
  CERT_FEED_URL,
  CERTIFICATES,
  EXPERTISE,
  IMPACT_METRICS,
  JOURNEY,
  JOURNEY_FILTERS,
  MARQUEE_ITEMS,
  PERSONAL,
  PROJECT_FILTERS,
  PROJECTS,
  PROOF_STRIP,
  SKILL_GROUPS,
} from './data/resume';

export default function App() {
  const motionEnabled = true;
  const [activeSection, setActiveSection] = useState('top');
  const [scrollPct, setScrollPct] = useState(0);
  const [activeFilter, setActiveFilter] = useState('all');
  const [journeyFilter, setJourneyFilter] = useState('all');
  const [openExpertise, setOpenExpertise] = useState(EXPERTISE[0].id);
  const [selectedProject, setSelectedProject] = useState(null);
  const [certsOpen, setCertsOpen] = useState(false);
  const [customCerts, setCustomCerts] = useState(() => {
    try {
      const saved = localStorage.getItem('shubham_custom_certs');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [certPhotos, setCertPhotos] = useState(() => {
    try {
      const saved = localStorage.getItem('shubham_cert_photos');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });
  const [feedUrl, setFeedUrl] = useState(() => {
    try {
      return localStorage.getItem('shubham_cert_feed_url') || '';
    } catch {
      return '';
    }
  });
  const [syncedCerts, setSyncedCerts] = useState([]);
  const [syncStatus, setSyncStatus] = useState('');

  const allCertificates = mergeCertificates([customCerts, syncedCerts, CERTIFICATES]);

  const syncCertificatesFromFeed = async (overrideUrl) => {
    const activeUrl = (overrideUrl !== undefined ? overrideUrl : feedUrl) || CERT_FEED_URL;
    if (!activeUrl) return;
    setSyncStatus('Syncing feed...');
    try {
      const remote = await fetchCertificateFeed(activeUrl);
      setSyncedCerts(remote);
      setSyncStatus(
        remote.length > 0
          ? `Synced ${remote.length} item(s) from feed.`
          : 'Feed connected (0 external items yet).'
      );
    } catch (err) {
      setSyncStatus(`Sync failed: ${err.message}`);
    }
  };

  useEffect(() => {
    syncCertificatesFromFeed(feedUrl || CERT_FEED_URL);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSaveFeedUrl = (url) => {
    setFeedUrl(url);
    try {
      if (url) localStorage.setItem('shubham_cert_feed_url', url);
      else localStorage.removeItem('shubham_cert_feed_url');
    } catch {
      // ignore
    }
  };

  const handleAttachCertPhoto = (id, dataUrl) => {
    setCertPhotos((prev) => {
      const next = { ...prev, [id]: dataUrl };
      try {
        localStorage.setItem('shubham_cert_photos', JSON.stringify(next));
      } catch {
        // storage quota fallback
      }
      return next;
    });
    showToast('Certificate photo saved');
  };

  const handleAddCertificates = (certs) => {
    const projectedTotal = mergeCertificates([certs, customCerts, syncedCerts, CERTIFICATES]).length;
    setCustomCerts((prev) => {
      const next = mergeCertificates([certs, prev]);
      try {
        localStorage.setItem('shubham_custom_certs', JSON.stringify(next));
      } catch {
        // storage quota fallback
      }
      return next;
    });
    showToast(`Certificates updated — ${projectedTotal} total`);
  };

  const handleDeleteCertificate = (id) => {
    setCustomCerts((prev) => {
      const next = prev.filter((c) => c.id !== id);
      try {
        localStorage.setItem('shubham_custom_certs', JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
    showToast('Certificate removed');
  };
  const [portraitOffset, setPortraitOffset] = useState({ x: 0, y: 0 });
  const [copied, setCopied] = useState('');
  const [toast, setToast] = useState('');
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [formMsg, setFormMsg] = useState('');

  const visibleProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.filterGroup === activeFilter);

  const visibleJourney =
    journeyFilter === 'all'
      ? JOURNEY
      : JOURNEY.filter((j) => j.filterGroup === journeyFilter);

  // Subtle hero portrait parallax on pointer move
  useEffect(() => {
    const onMove = (e) => {
      if (!motionEnabled) return;
      const nx = (e.clientX / window.innerWidth - 0.5) * 16;
      const ny = (e.clientY / window.innerHeight - 0.5) * 11;
      setPortraitOffset({ x: nx, y: ny });
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [motionEnabled]);

  // Scroll progress + active section spy matching exact scroll sequence
  useEffect(() => {
    const ids = ['top', 'about', 'work', 'expertise', 'impact', 'skills', 'journey', 'contact'];
    const onScroll = () => {
      const total = Math.max(document.body.scrollHeight - window.innerHeight, 1);
      setScrollPct((window.scrollY / total) * 100);

      let current = 'top';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.38) {
          current = id;
        }
      }
      setActiveSection(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Bulletproof scroll reveal (works on load, fast scroll, anchor jump & HMR)
  useEffect(() => {
    const checkReveals = () => {
      const els = document.querySelectorAll('.reveal:not(.visible)');
      const vh = window.innerHeight || document.documentElement.clientHeight;
      els.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < vh + 120) {
          el.classList.add('visible');
        }
      });
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: '0px 0px 100px 0px' }
    );

    const els = document.querySelectorAll('.reveal');
    els.forEach((el) => io.observe(el));
    checkReveals();

    window.addEventListener('scroll', checkReveals, { passive: true });
    window.addEventListener('resize', checkReveals, { passive: true });
    const safety = setTimeout(checkReveals, 350);

    return () => {
      io.disconnect();
      window.removeEventListener('scroll', checkReveals);
      window.removeEventListener('resize', checkReveals);
      clearTimeout(safety);
    };
  }, [activeFilter, journeyFilter, openExpertise]);

  const showToast = (text) => {
    setToast(text);
    setTimeout(() => setToast(''), 2200);
  };

  const copyValue = async (val, label) => {
    try {
      await navigator.clipboard.writeText(val);
      setCopied(label);
      showToast(`${label} copied`);
      setTimeout(() => setCopied(''), 1800);
    } catch {
      showToast(val);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) {
      setFormMsg('Please fill in your name, email, and message.');
      return;
    }
    const subject = encodeURIComponent(`Hello from ${formState.name} — Portfolio Inquiry`);
    const body = encodeURIComponent(
      `Name: ${formState.name}\nEmail: ${formState.email}\n\n${formState.message}`
    );
    window.location.href = `mailto:${PERSONAL.email}?subject=${subject}&body=${body}`;
    setFormMsg('Opening your mail app to send the message.');
    setFormState({ name: '', email: '', message: '' });
  };

  return (
    <>
      <div className="scroll-line" style={{ width: `${scrollPct}%` }} aria-hidden="true" />
      <AmbientCanvas motionEnabled={motionEnabled} />
      <SpotlightAura motionEnabled={motionEnabled} />
      <div className="grain-overlay" aria-hidden="true" />

      <div className="site-shell">
        <Navbar activeSection={activeSection} />

        <main>
          {/* HERO */}
          <section id="top" className="hero">
            <div className="hero-grid-lines" aria-hidden="true" />
            <div className="hero-glow" aria-hidden="true" />

            <div
              className="hero-portrait-layer"
              style={{
                transform: motionEnabled
                  ? `translate3d(${portraitOffset.x}px, ${portraitOffset.y}px, 0)`
                  : 'none',
              }}
              aria-hidden="true"
            >
              <div className="hero-portrait-frame">
                <img src="/profile.jpg" alt="" className="hero-portrait-img" loading="eager" />
                <div className="hero-portrait-vignette" />
              </div>
            </div>

            <div className="hero-topline hero-topline-end">
              <span className="hero-topline-left">
                <i className="eyebrow-dot" />
                {PERSONAL.toplineRight}
              </span>
            </div>

            <div className="hero-content">
              <span className="hero-kicker">{PERSONAL.kicker}</span>

              <h1 className="hero-title">
                <span className="line-mask">
                  <span className="reveal-line">
                    <em>
                      {PERSONAL.firstName} {PERSONAL.lastName}
                    </em>
                  </span>
                </span>
              </h1>

              <div className="hero-description">
                <p>{PERSONAL.heroLead}</p>

                <div className="hero-actions">
                  <a href="#work" className="pill-link signal-trigger">
                    <SignalText>Explore my work</SignalText>
                    <ArrowDown size={15} />
                  </a>
                  <a href="#contact" className="text-link signal-trigger">
                    <SignalText>Start a conversation</SignalText>
                    <ArrowUpRight size={15} />
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* PROOF STRIP WITH LASER-SEAM GLOW & ANIMATED COUNTERS */}
          <section aria-label="Career highlights">
            <LaserGrid className="proof-laser" motionEnabled={motionEnabled}>
              {PROOF_STRIP.map((item) => (
                <SpotSurface
                  key={item.label}
                  className="proof-cell-fx"
                  tilt={6}
                  motionEnabled={motionEnabled}
                >
                  <div className="proof-value">
                    <CountUp
                      end={item.end}
                      decimals={item.decimals}
                      prefix={item.prefix}
                      suffix={item.suffix}
                    />
                  </div>
                  <p className="proof-label">{item.label}</p>
                </SpotSurface>
              ))}
            </LaserGrid>
          </section>

          {/* KINETIC MARQUEE TICKER */}
          <div className="marquee-band" aria-hidden="true">
            <div className="marquee-track">
              {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
                <span key={i} className="marquee-item">
                  <span>{item}</span>
                  <span className="marquee-sep" />
                </span>
              ))}
            </div>
          </div>

          {/* ABOUT CHAPTER */}
          <section id="about" className="chapter">
            <div className="chapter-head reveal">
              <div>
                <span className="eyebrow eyebrow-accent">01 / ABOUT</span>
                <h2 className="chapter-title">
                  Hardware is the starting point. <em>Impact</em> is the point.
                </h2>
              </div>
              <p className="chapter-note">
                Blending industrial automation, applied AI, data analytics, and clean web
                interfaces into dependable real-world systems.
              </p>
            </div>

            <div className="about-grid reveal">
              <div className="about-copy">
                <p className="about-lead">
                  I&apos;m Shubham — an Artificial Intelligence &amp; Data Science undergraduate
                  who enjoys building systems that actually run on factory floors, smartphones,
                  dashboards, and browsers alike.
                </p>
                <p className="about-body">
                  I completed my first industrial internship at Lauritz Knudsen (Schneider
                  Electric India Pvt. Ltd.), building an automated MCB Calibration System using
                  Arduino and Web Serial API (~85% accuracy), followed by my Data Analytics
                  internship at Nirmiti Electromech Private Limited (August – 31 December 2026)
                  focused on Excel, SQL, Python, and manufacturing dashboards.
                </p>
                <p className="about-body">
                  On <strong>4 January 2027</strong>, I&apos;m returning to Lauritz Knudsen
                  (Schneider Electric India Pvt. Ltd.) for a <strong>6-month internship</strong>.
                  Alongside that, my final-year team project <strong>CaneIQ</strong> brings
                  offline AI leaf-disease detection, Google Earth Engine NDVI satellite analysis,
                  and a multilingual chatbot to sugarcane growers.
                </p>

                <LaserGrid className="about-pillars-fx" motionEnabled={motionEnabled}>
                  <SpotSurface className="pillar-fx" tilt={6} motionEnabled={motionEnabled}>
                    <div className="pillar-k">EXPERIENCE</div>
                    <div className="pillar-v">3 Industrial Internships</div>
                  </SpotSurface>
                  <SpotSurface className="pillar-fx" tilt={6} motionEnabled={motionEnabled}>
                    <div className="pillar-k">ACADEMICS</div>
                    <div className="pillar-v">9.14 CGPA (2023–27)</div>
                  </SpotSurface>
                  <SpotSurface className="pillar-fx" tilt={6} motionEnabled={motionEnabled}>
                    <div className="pillar-k">BASED IN</div>
                    <div className="pillar-v">Nashik, India</div>
                  </SpotSurface>
                </LaserGrid>
              </div>

              <SpotSurface
                className="about-portrait-fx"
                tilt={9}
                motionEnabled={motionEnabled}
              >
                <img
                  src="/profile.jpg"
                  alt={PERSONAL.name}
                  loading="lazy"
                  style={{
                    width: '100%',
                    aspectRatio: '4 / 4.6',
                    objectFit: 'cover',
                    objectPosition: 'center 14%',
                    display: 'block',
                    filter: 'contrast(1.04) saturate(0.92)',
                  }}
                />
                <div className="about-portrait-meta">
                  <strong>{PERSONAL.name}</strong>
                  <span>B.E. AI &amp; DS</span>
                </div>
              </SpotSurface>
            </div>
          </section>

          {/* SELECTED WORK WITH INTERACTIVE FILTERS */}
          <section id="work" className="chapter">
            <div className="chapter-head reveal">
              <div>
                <span className="eyebrow eyebrow-accent">02 / SELECTED WORK</span>
                <h2 className="chapter-title">
                  Ideas are a start. This is the <em>work.</em>
                </h2>
              </div>
              <p className="chapter-note">
                Featuring our Final Year AI project <strong>CaneIQ</strong> along with industrial
                automation, ERP web apps, and embedded IoT builds.
              </p>
            </div>

            <div className="filter-bar reveal" role="tablist" aria-label="Filter projects">
              {PROJECT_FILTERS.map((f) => {
                const count =
                  f.id === 'all'
                    ? PROJECTS.length
                    : PROJECTS.filter((p) => p.filterGroup === f.id).length;
                return (
                  <button
                    key={f.id}
                    role="tab"
                    aria-selected={activeFilter === f.id}
                    className={`filter-pill ${activeFilter === f.id ? 'active' : ''}`}
                    onClick={() => setActiveFilter(f.id)}
                  >
                    {f.label} ({count})
                  </button>
                );
              })}
            </div>

            <div className="work-list">
              {visibleProjects.map((project) => (
                <SpotSurface
                  as="article"
                  key={project.id}
                  className={`work-row-fx reveal visible ${
                    project.featured ? 'work-row-featured' : ''
                  }`}
                  motionEnabled={motionEnabled}
                  onClick={() => setSelectedProject(project)}
                  tabIndex={0}
                  role="button"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedProject(project);
                    }
                  }}
                >
                  <div className="work-row-inner">
                    <div className="work-index">{project.index}</div>

                    <div className="work-info">
                      <div className="work-meta-line">
                        {project.featured && (
                          <span className="featured-badge">★ FINAL YEAR PROJECT</span>
                        )}
                        <span>{project.category}</span>
                        <span>·</span>
                        <span>{project.year}</span>
                        <span className="work-metric-pill">{project.metric}</span>
                      </div>

                      <h3 className="work-title">{project.title}</h3>
                      <p className="work-summary">{project.summary}</p>

                      <div className="work-tags">
                        {project.stack.map((tech) => (
                          <span key={tech} className="work-tag">
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="work-row-actions">
                        {project.hasLinks && project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="work-demo-pill signal-trigger"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <span className="eyebrow-dot" style={{ width: 6, height: 6 }} />
                            <SignalText>{project.liveLabel || 'Live Demo'}</SignalText>
                            <ArrowUpRight size={14} />
                          </a>
                        )}
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="work-repo-link"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <GithubIcon size={14} /> {project.githubLabel || 'GitHub'} ↗
                          </a>
                        )}
                        <span className="work-cta signal-trigger" style={{ marginTop: 0 }}>
                          <SignalText>Case study</SignalText>
                          <ArrowUpRight size={15} />
                        </span>
                      </div>
                    </div>

                    <SpotSurface
                      className="work-visual-tilt"
                      tilt={10}
                      motionEnabled={motionEnabled}
                    >
                      <ProjectVisual
                        type={project.visualType}
                        code={project.index}
                        footer={project.metric.toUpperCase()}
                      />
                    </SpotSurface>
                  </div>
                </SpotSurface>
              ))}
            </div>
          </section>

          {/* EXPERTISE ACCORDION */}
          <section id="expertise" className="chapter">
            <div className="chapter-head reveal">
              <div>
                <span className="eyebrow eyebrow-accent">03 / EXPERTISE</span>
                <h2 className="chapter-title">
                  How I work. From circuit to <em>insight.</em>
                </h2>
              </div>
              <p className="chapter-note">
                Three disciplines connected by one habit: understand the system deeply, then make
                it simpler and more reliable.
              </p>
            </div>

            <div className="expertise-list reveal">
              {EXPERTISE.map((exp) => {
                const isOpen = openExpertise === exp.id;
                return (
                  <SpotSurface
                    key={exp.id}
                    className={`expertise-item expertise-item-fx ${isOpen ? 'open' : ''}`}
                    motionEnabled={motionEnabled}
                  >
                    <h3>
                      <button
                        className="expertise-trigger"
                        onClick={() => setOpenExpertise(isOpen ? '' : exp.id)}
                        aria-expanded={isOpen}
                        style={{ paddingInline: '12px' }}
                      >
                        <div>
                          <span className="expertise-eyebrow">{exp.index}</span>
                          <span className="expertise-title">{exp.title}</span>
                        </div>
                        <span className="expertise-icon" aria-hidden="true">
                          <Plus size={18} />
                        </span>
                      </button>
                    </h3>

                    <div className="expertise-body">
                      <div className="expertise-body-inner">
                        <div className="expertise-content" style={{ paddingInline: '12px' }}>
                          <p className="expertise-desc">{exp.description}</p>
                          <div>
                            <ul className="editorial-bullets">
                              {exp.bullets.map((b, i) => (
                                <li key={i}>{b}</li>
                              ))}
                            </ul>
                            <div className="work-tags">
                              {exp.tags.map((t) => (
                                <span key={t} className="work-tag">
                                  {t}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </SpotSurface>
                );
              })}
            </div>
          </section>

          {/* IMPACT STAGE */}
          <section id="impact" className="chapter impact-stage">
            <div className="reveal">
              <span className="eyebrow eyebrow-accent">04 / IMPACT</span>
              <h2 className="chapter-title">
                Reach is a number. Reliability <em>lasts.</em>
              </h2>
            </div>

            <SpotSurface
              className="impact-lead-fx reveal"
              motionEnabled={motionEnabled}
            >
              <div className="impact-lead">
                <div className="impact-big-value">
                  <CountUp end={85} prefix="~" suffix="" />
                  <em>%</em>
                </div>
                <div className="impact-lead-copy">
                  <h3>Automated calibration accuracy.</h3>
                  <p>
                    Delivered on the MCB Auto Calibration System at Lauritz Knudsen (Schneider
                    Electric India Pvt. Ltd.) using optimized Arduino stepper control and a live Web
                    Serial API workflow — leading into my upcoming 6-month return internship from 4
                    January 2027.
                  </p>
                </div>
              </div>
            </SpotSurface>

            <div className="reveal">
              <LaserGrid className="impact-laser impact-laser-4" motionEnabled={motionEnabled}>
                {IMPACT_METRICS.map((m) => (
                  <SpotSurface
                    key={m.label}
                    className="impact-cell-fx"
                    tilt={6}
                    motionEnabled={motionEnabled}
                  >
                    <div className="impact-sub-num">
                      <CountUp end={m.end} decimals={m.decimals} suffix={m.suffix} />
                    </div>
                    <div className="impact-sub-label">{m.label}</div>
                    <p className="impact-sub-detail">{m.detail}</p>
                  </SpotSurface>
                ))}
                <SpotSurface
                  className="impact-cell-fx ach-cert-trigger"
                  tilt={6}
                  motionEnabled={motionEnabled}
                  onClick={() => setCertsOpen(true)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setCertsOpen(true);
                    }
                  }}
                >
                  <div className="impact-sub-num">
                    <CountUp end={allCertificates.length} decimals={0} />
                  </div>
                  <div className="impact-sub-label">Verified Certifications ↗</div>
                  <p className="impact-sub-detail">
                    Click to inspect credentials or sync new LinkedIn certificates
                  </p>
                </SpotSurface>
              </LaserGrid>
            </div>
          </section>

          {/* SKILLS MATRIX */}
          <section id="skills" className="chapter">
            <div className="chapter-head reveal">
              <div>
                <span className="eyebrow eyebrow-accent">05 / CAPABILITIES</span>
                <h2 className="chapter-title">
                  Tools change. <em>Fundamentals</em> stay.
                </h2>
              </div>
              <p className="chapter-note">
                Core languages, ML libraries, embedded hardware, cloud platforms, and developer
                tooling across my internships and CaneIQ.
              </p>
            </div>

            <div className="reveal">
              <InteractiveSkills groups={SKILL_GROUPS} motionEnabled={motionEnabled} />
            </div>
          </section>

          {/* JOURNEY & ACHIEVEMENTS — MATCHING SELECTED WORK STYLE */}
          <section id="journey" className="chapter">
            <div className="chapter-head reveal">
              <div>
                <span className="eyebrow eyebrow-accent">06 / JOURNEY</span>
                <h2 className="chapter-title">
                  Started with curiosity. Kept building <em>forward.</em>
                </h2>
              </div>
              <p className="chapter-note">
                Three industrial internships across Schneider Electric (Lauritz Knudsen) and
                Nirmiti Electromech, backed by a 9.14 CGPA in AI &amp; Data Science.
              </p>
            </div>

            <div className="filter-bar reveal" role="tablist" aria-label="Filter journey milestones">
              {JOURNEY_FILTERS.map((f) => {
                const count =
                  f.id === 'all'
                    ? JOURNEY.length
                    : JOURNEY.filter((j) => j.filterGroup === f.id).length;
                return (
                  <button
                    key={f.id}
                    role="tab"
                    aria-selected={journeyFilter === f.id}
                    className={`filter-pill ${journeyFilter === f.id ? 'active' : ''}`}
                    onClick={() => setJourneyFilter(f.id)}
                  >
                    {f.label} ({count})
                  </button>
                );
              })}
            </div>

            <div className="work-list">
              {visibleJourney.map((item) => (
                <SpotSurface
                  as="article"
                  key={`${item.title}-${item.period}`}
                  className={`work-row-fx reveal visible ${
                    item.featured ? 'work-row-featured' : ''
                  }`}
                  motionEnabled={motionEnabled}
                >
                  <div className="work-row-inner">
                    <div className="work-index">{item.index}</div>

                    <div className="work-info">
                      <div className="work-meta-line">
                        {item.featured && (
                          <span className="featured-badge">★ UPCOMING · 6 MO</span>
                        )}
                        <span>{item.tag}</span>
                        <span>·</span>
                        <span>{item.period}</span>
                        {!item.featured && (
                          <span
                            className={`status-chip ${
                              item.statusType === 'done' ? 'status-chip-done' : ''
                            }`}
                            style={{ marginTop: 0 }}
                          >
                            {item.status}
                          </span>
                        )}
                      </div>

                      <h3 className="work-title">{item.title}</h3>
                      <div className="journey-org" style={{ margin: '0 0 4px' }}>
                        {item.org}
                      </div>

                      <ul className="editorial-bullets" style={{ marginBottom: 4 }}>
                        {item.points.map((pt, i) => (
                          <li key={i}>{pt}</li>
                        ))}
                      </ul>

                      <div className="work-tags">
                        {item.tags.map((t) => (
                          <span key={t} className="work-tag">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    <SpotSurface
                      className="work-visual-tilt"
                      tilt={10}
                      motionEnabled={motionEnabled}
                    >
                      <JourneyVisual
                        type={item.visualType}
                        code={item.index}
                        status={item.status}
                        footer={item.visualFooter}
                      />
                    </SpotSurface>
                  </div>
                </SpotSurface>
              ))}
            </div>

            <div className="reveal">
              <LaserGrid className="ach-laser" motionEnabled={motionEnabled}>
                {ACHIEVEMENTS.map((a) => (
                  <SpotSurface
                    key={a.title}
                    className={`ach-cell-fx ${a.isCertTrigger ? 'ach-cert-trigger' : ''}`}
                    tilt={7}
                    motionEnabled={motionEnabled}
                    onClick={a.isCertTrigger ? () => setCertsOpen(true) : undefined}
                    role={a.isCertTrigger ? 'button' : undefined}
                    tabIndex={a.isCertTrigger ? 0 : undefined}
                    onKeyDown={
                      a.isCertTrigger
                        ? (e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              setCertsOpen(true);
                            }
                          }
                        : undefined
                    }
                  >
                    <div className="ach-item-title">
                      <span>{a.title}</span>
                      {a.isCertTrigger && <ArrowUpRight size={13} />}
                    </div>
                    <p className="ach-item-desc">
                      {a.isCertTrigger
                        ? `${allCertificates.length} verified credentials across NPTEL (IIT Madras), JPMorganChase, Tata Group, Cognizant, CodeWithHarry & WsCube Tech.`
                        : a.detail}
                    </p>
                    {a.isCertTrigger && (
                      <span className="ach-cert-cta">
                        VIEW {allCertificates.length} CERTIFICATES ↗
                      </span>
                    )}
                  </SpotSurface>
                ))}
              </LaserGrid>
            </div>
          </section>

          {/* CONTACT & EDITORIAL FOOTER */}
          <section id="contact" className="chapter contact-chapter">
            <div className="reveal">
              <span className="eyebrow eyebrow-accent">
                <i className="eyebrow-dot" />
                07 / LET&apos;S CONNECT
              </span>

              <h2 className="contact-headline">
                Something great starts with a <em>hello.</em>
              </h2>

              <div className="contact-hero-bar">
                <a href={`mailto:${PERSONAL.email}`} className="contact-big-email signal-trigger">
                  <SignalText>{PERSONAL.email}</SignalText>
                  <ArrowUpRight size={28} style={{ flexShrink: 0 }} />
                </a>

                <span className="contact-loc-pill">
                  <MapPin size={13} style={{ color: 'var(--accent)' }} />
                  {PERSONAL.location}
                </span>
              </div>
            </div>

            <div className="contact-layout-fx reveal">
              {/* 2x2 Laser-Seam Contact Channels Grid */}
              <LaserGrid className="contact-laser-grid" motionEnabled={motionEnabled}>
                <SpotSurface className="contact-tile" tilt={7} motionEnabled={motionEnabled}>
                  <span className="contact-tile-idx">01</span>
                  <div className="contact-tile-top">
                    <span className="contact-tile-icon">
                      <Mail size={16} />
                    </span>
                    <button
                      type="button"
                      className="mini-action"
                      onClick={() => copyValue(PERSONAL.email, 'Email')}
                    >
                      {copied === 'Email' ? <Check size={12} /> : <Copy size={12} />}
                      {copied === 'Email' ? 'COPIED' : 'COPY'}
                    </button>
                  </div>
                  <div className="contact-tile-label">Direct Email</div>
                  <a href={`mailto:${PERSONAL.email}`} className="contact-tile-val">
                    {PERSONAL.email}
                  </a>
                </SpotSurface>

                <SpotSurface className="contact-tile" tilt={7} motionEnabled={motionEnabled}>
                  <span className="contact-tile-idx">02</span>
                  <div className="contact-tile-top">
                    <span className="contact-tile-icon">
                      <Phone size={16} />
                    </span>
                    <button
                      type="button"
                      className="mini-action"
                      onClick={() => copyValue(PERSONAL.phone, 'Phone')}
                    >
                      {copied === 'Phone' ? <Check size={12} /> : <Copy size={12} />}
                      {copied === 'Phone' ? 'COPIED' : 'COPY'}
                    </button>
                  </div>
                  <div className="contact-tile-label">Phone / Call</div>
                  <a href={`tel:${PERSONAL.phone}`} className="contact-tile-val">
                    {PERSONAL.phone}
                  </a>
                </SpotSurface>

                <SpotSurface
                  as="a"
                  href={PERSONAL.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-tile"
                  tilt={7}
                  motionEnabled={motionEnabled}
                >
                  <span className="contact-tile-idx">03</span>
                  <div className="contact-tile-top">
                    <span className="contact-tile-icon">
                      <LinkedinIcon size={16} />
                    </span>
                    <span className="mini-action">
                      OPEN <ArrowUpRight size={12} />
                    </span>
                  </div>
                  <div className="contact-tile-label">LinkedIn</div>
                  <div className="contact-tile-val">{PERSONAL.linkedinLabel}</div>
                </SpotSurface>

                <SpotSurface
                  as="a"
                  href={PERSONAL.github}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-tile"
                  tilt={7}
                  motionEnabled={motionEnabled}
                >
                  <span className="contact-tile-idx">04</span>
                  <div className="contact-tile-top">
                    <span className="contact-tile-icon">
                      <GithubIcon size={16} />
                    </span>
                    <span className="mini-action">
                      OPEN <ArrowUpRight size={12} />
                    </span>
                  </div>
                  <div className="contact-tile-label">GitHub</div>
                  <div className="contact-tile-val">{PERSONAL.githubLabel}</div>
                </SpotSurface>
              </LaserGrid>

              {/* Spotlight Interactive Message Card */}
              <SpotSurface className="contact-form-panel" motionEnabled={motionEnabled}>
                <div className="contact-panel-head">
                  <span className="eyebrow eyebrow-accent">
                    <i className="eyebrow-dot" /> SEND A MESSAGE
                  </span>
                  <span className="contact-panel-hint">FAST REPLY</span>
                </div>

                <form className="contact-form-fx" onSubmit={handleSubmit}>
                  <div className="editorial-form-row">
                    <div className="fx-field">
                      <label htmlFor="c-name">Your Name</label>
                      <input
                        id="c-name"
                        type="text"
                        placeholder="Rohan Patil"
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      />
                    </div>
                    <div className="fx-field">
                      <label htmlFor="c-email">Email Address</label>
                      <input
                        id="c-email"
                        type="email"
                        placeholder="you@company.com"
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="fx-field">
                    <label htmlFor="c-message">Message</label>
                    <textarea
                      id="c-message"
                      placeholder="Tell me about your role, project, or collaboration idea..."
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    />
                  </div>

                  <div className="contact-submit-row">
                    <button type="submit" className="pill-link signal-trigger">
                      <SignalText>Send message</SignalText>
                      <ArrowUpRight size={15} />
                    </button>
                    {formMsg && <span className="form-msg">{formMsg}</span>}
                  </div>
                </form>
              </SpotSurface>
            </div>

            {/* Cursor-Illuminated Signature Showcase */}
            <SpotSurface className="footer-sig-band" motionEnabled={motionEnabled}>
              <div className="footer-sig-text" aria-hidden="true">
                <em>
                  {PERSONAL.firstName} {PERSONAL.lastName}
                </em>
              </div>
            </SpotSurface>

            {/* Professional Multi-Column Architectural Footer */}
            <footer className="pro-footer">
              <div className="pro-footer-grid">
                <div className="pro-footer-brand">
                  <div className="wordmark" style={{ fontSize: '1.05rem', marginBottom: 10 }}>
                    <span className="wordmark-dot" />
                    <span>{PERSONAL.name}</span>
                  </div>
                  <p className="pro-footer-bio">
                    B.E. AI &amp; Data Science undergraduate engineering practical systems across
                    industrial automation, embedded IoT, analytics, and modern web software.
                  </p>
                </div>

                <div className="pro-footer-col">
                  <div className="pro-footer-heading">Navigation</div>
                  <div className="pro-footer-links">
                    <a href="#about" className="signal-trigger">
                      <SignalText>About</SignalText>
                    </a>
                    <a href="#work" className="signal-trigger">
                      <SignalText>Selected Work</SignalText>
                    </a>
                    <a href="#expertise" className="signal-trigger">
                      <SignalText>Expertise</SignalText>
                    </a>
                    <a href="#skills" className="signal-trigger">
                      <SignalText>Capabilities</SignalText>
                    </a>
                    <a href="#journey" className="signal-trigger">
                      <SignalText>Journey</SignalText>
                    </a>
                    <button
                      type="button"
                      className="pro-footer-link-btn signal-trigger"
                      onClick={() => setCertsOpen(true)}
                    >
                      <SignalText>Certifications ({allCertificates.length})</SignalText>
                    </button>
                  </div>
                </div>

                <div className="pro-footer-col">
                  <div className="pro-footer-heading">Connect</div>
                  <div className="pro-footer-links">
                    <a
                      href={PERSONAL.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="signal-trigger"
                    >
                      <SignalText>LinkedIn ↗</SignalText>
                    </a>
                    <a
                      href={PERSONAL.github}
                      target="_blank"
                      rel="noreferrer"
                      className="signal-trigger"
                    >
                      <SignalText>GitHub ↗</SignalText>
                    </a>
                    <a href={`mailto:${PERSONAL.email}`} className="signal-trigger">
                      <SignalText>Email</SignalText>
                    </a>
                    <a href="#top" className="footer-top-pill signal-trigger">
                      <SignalText>Back to top ↑</SignalText>
                    </a>
                  </div>
                </div>
              </div>

              <div className="pro-footer-legal">
                <span>© {new Date().getFullYear()} {PERSONAL.name}. All rights reserved.</span>
                <span>Nashik &amp; Ahmednagar, Maharashtra · India</span>
              </div>
            </footer>
          </section>
        </main>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <CertificatesModal
        open={certsOpen}
        onClose={() => setCertsOpen(false)}
        certificates={allCertificates}
        certPhotos={certPhotos}
        feedUrl={feedUrl}
        syncStatus={syncStatus}
        onSaveFeedUrl={handleSaveFeedUrl}
        onSyncNow={syncCertificatesFromFeed}
        onAttachPhoto={handleAttachCertPhoto}
        onAddCertificates={handleAddCertificates}
        onDeleteCertificate={handleDeleteCertificate}
      />
      {toast && <div className="toast">{toast}</div>}
    </>
  );
}
