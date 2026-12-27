import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Projects.css';

gsap.registerPlugin(ScrollTrigger);

const recentBuilds = [
  {
    id: 'velobrowser',
    repoName: 'VeloBrowser',
    kickerPrefix: 'WINDOWS',
    kicker: 'WINDOWS · v1.1.0',
    title: 'VeloBrowser',
    category: 'Desktop',
    swatch: 'vermilion',
    description:
      'Lightweight native Windows browser (.NET 10 WPF + WebView2) with tab sleep, ad/popup blocking, custom DoH DNS, search engine switching, and incognito mode.',
    tech: ['.NET 10', 'WPF', 'WebView2', 'C#'],
    repoUrl: 'https://github.com/mrinmoyp0/VeloBrowser',
    releaseUrl: 'https://github.com/mrinmoyp0/VeloBrowser/releases/tag/v1.1.0',
    releaseLabel: 'Download .EXE',
  },
  {
    id: 'veloide',
    repoName: 'VeloIDE',
    kickerPrefix: 'ANDROID IDE',
    kicker: 'ANDROID IDE · v1.0.3',
    title: 'VeloIDE',
    category: 'Android',
    swatch: 'indigo',
    description:
      'Adaptive Android tablet & phone IDE with VeloBrowser Liquid-Glass UI, on-demand downloadable language runtimes, stylus/Jetpack Ink coding, and terminal + graphical output.',
    tech: ['Kotlin', 'Jetpack Compose', 'Jetpack Ink', 'Android'],
    repoUrl: 'https://github.com/mrinmoyp0/VeloIDE',
    releaseUrl: 'https://github.com/mrinmoyp0/VeloIDE/releases/tag/v1.0.3',
    releaseLabel: 'Download .APK',
  },
  {
    id: 'slatenote',
    repoName: 'SlateNote',
    kickerPrefix: 'TABLET INK',
    kicker: 'TABLET INK · v2.4.1',
    title: 'SlateNote',
    category: 'Android',
    swatch: 'emerald',
    description:
      'Android tablet note-taking app engineered for Moto Pad 70 Pro & Moto Pen Pro, powered by Jetpack Ink low-latency rendering and a clean VeloBrowser home layout.',
    tech: ['Kotlin', 'Jetpack Ink', 'Compose', 'Low-Latency'],
    repoUrl: 'https://github.com/mrinmoyp0/SlateNote',
    releaseUrl: 'https://github.com/mrinmoyp0/SlateNote/releases/tag/v2.4.1',
    releaseLabel: 'Download .APK',
  },
  {
    id: 'geolens',
    repoName: 'GeoLens',
    kickerPrefix: 'GPS CAMERA',
    kicker: 'GPS CAMERA · v1.7.1',
    title: 'GeoLens',
    category: 'Android',
    swatch: 'amber',
    description:
      'Native Android GPS Map Camera built with CameraX/Camera2, Fused GPS, live satellite map overlay, and real-time EXIF & video coordinate stamping (iOS build also available).',
    tech: ['Kotlin', 'CameraX', 'Fused GPS', 'EXIF'],
    repoUrl: 'https://github.com/mrinmoyp0/GeoLens',
    releaseUrl: 'https://github.com/mrinmoyp0/GeoLens/releases/tag/v1.7.1',
    releaseLabel: 'Download .APK',
  },
  {
    id: 'leafdesk',
    kicker: 'LATEX IDE · v3.0.1',
    title: 'LeafDesk',
    category: 'Desktop',
    swatch: 'espresso',
    description:
      'Windows-native collaborative LaTeX IDE with real-time CRDT editing, native TeX compilation, SyncTeX, inline comments, track changes, and peer-to-peer internet sharing.',
    tech: ['Electron', 'TypeScript', 'CRDT', 'SyncTeX'],
    repoUrl: null,
    releaseUrl: null,
    statusLabel: 'Desktop Build',
  },
  {
    id: 'socialdock',
    kicker: 'WINDOWS APP · v1.1.0',
    title: 'SocialDock',
    category: 'Desktop',
    swatch: 'rose',
    description:
      'Unified Windows desktop client for Facebook, Instagram, and WhatsApp featuring instant icon switching and an Android-style mobile viewport mode.',
    tech: ['Electron', 'TypeScript', 'Vitest'],
    repoUrl: null,
    releaseUrl: null,
    statusLabel: 'Desktop Build',
  },
  {
    id: 'offline-ludo',
    kicker: 'STREAMLIT GAME',
    title: 'Offline Ludo',
    category: 'Web & Games',
    swatch: 'vermilion',
    description:
      'Interactive offline Ludo board game built with Streamlit and custom HTML/CSS/JS board and 3D dice cube components.',
    tech: ['Python', 'Streamlit', 'Custom JS'],
    repoUrl: 'https://github.com/mrinmoyp0/offline-ludo-streamlit',
    releaseUrl: null,
  },
  {
    id: 'playground-chess',
    kicker: 'STREAMLIT GAME',
    title: 'Chess Playground',
    category: 'Web & Games',
    swatch: 'emerald',
    description:
      'Interactive Streamlit playground featuring a custom-built chess board component with responsive move handling and tests.',
    tech: ['Python', 'Streamlit', 'Pytest'],
    repoUrl: 'https://github.com/mrinmoyp0/Playground',
    releaseUrl: null,
  },
];

const researchProjects = [
  {
    id: '01',
    title: 'Resource Allocation in Ultra-Dense Networks',
    description:
      'Designed and implemented a novel algorithm using Deep Q-Network (DQN), Federated Learning, and Game Theory to optimize resource allocation and improve QoE.',
    tech: ['Python', 'DQN', 'Federated Learning', 'Game Theory'],
  },
  {
    id: '02',
    title: 'Explainable AI Routing Protocol for WSN',
    description:
      'Developed a secure and energy-efficient routing protocol for Wireless Sensor Networks with Explainable AI integration for trustworthiness.',
    tech: ['Python', 'Machine Learning', 'XAI', 'WSN'],
  },
  {
    id: '03',
    title: 'Population Data Analysis & Visualization',
    description:
      'Analyzed large-scale population datasets using Pandas and NumPy, and built interactive visualizations with Matplotlib and Seaborn.',
    tech: ['Python', 'Pandas', 'NumPy', 'Seaborn'],
  },
  {
    id: '04',
    title: 'Full-Stack Music Player',
    description:
      'Built a responsive full-stack music player with playlist management and user authentication.',
    tech: ['HTML', 'CSS', 'JavaScript', 'PHP', 'SQL'],
  },
];

const categories = ['All', 'Android', 'Desktop', 'Web & Games'];

const RELEASE_CACHE_KEY = 'velo_profile_gh_releases_v1';
const RELEASE_CACHE_TTL_MS = 10 * 60 * 1000;

const Projects = () => {
  const [builds, setBuilds] = useState(recentBuilds);
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const containerRef = useRef(null);

  const filteredBuilds =
    activeFilter === 'All'
      ? builds
      : builds.filter((item) => item.category === activeFilter);

  useEffect(() => {
    let cancelled = false;

    const applyReleaseMap = (releaseMap) => {
      if (cancelled || !releaseMap) return;
      setBuilds((prev) =>
        prev.map((item) => {
          const info = item.repoName ? releaseMap[item.repoName] : null;
          if (!info?.tag) return item;
          return {
            ...item,
            kicker: `${item.kickerPrefix} · ${info.tag}`,
            releaseUrl: info.url || item.releaseUrl,
          };
        })
      );
    };

    const loadLatestReleases = async () => {
      try {
        const cachedRaw = sessionStorage.getItem(RELEASE_CACHE_KEY);
        if (cachedRaw) {
          const cached = JSON.parse(cachedRaw);
          if (Date.now() - cached.ts < RELEASE_CACHE_TTL_MS) {
            applyReleaseMap(cached.data);
            return;
          }
        }
      } catch {
        // ignore storage errors
      }

      const repos = recentBuilds.filter((b) => b.repoName).map((b) => b.repoName);
      const entries = await Promise.all(
        repos.map(async (repo) => {
          try {
            const res = await fetch(
              `https://api.github.com/repos/mrinmoyp0/${repo}/releases/latest`,
              { headers: { Accept: 'application/vnd.github+json' } }
            );
            if (!res.ok) return [repo, null];
            const data = await res.json();
            return [repo, { tag: data.tag_name, url: data.html_url }];
          } catch {
            return [repo, null];
          }
        })
      );

      const releaseMap = Object.fromEntries(entries.filter(([, v]) => v !== null));
      if (Object.keys(releaseMap).length > 0) {
        applyReleaseMap(releaseMap);
        try {
          sessionStorage.setItem(
            RELEASE_CACHE_KEY,
            JSON.stringify({ ts: Date.now(), data: releaseMap })
          );
        } catch {
          // ignore storage errors
        }
      }
    };

    loadLatestReleases();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.glass-tile-anim',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.06,
          duration: 0.55,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.glass-stage',
            start: 'top 85%',
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="projects" className="projects-section section" ref={containerRef}>
      <div className="container">
        <div className="projects-top-bar">
          <div>
            <p className="section-kicker">[ RECENT BUILDS &amp; RELEASES ]</p>
            <h2 className="section-title">Featured Projects</h2>
          </div>

          <div className="filter-pills" role="tablist" aria-label="Filter projects">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeFilter === cat}
                className={`filter-pill ${activeFilter === cat ? 'active' : ''}`}
                onClick={() => setActiveFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="glass-stage">
          <div className="ambient-orbs" aria-hidden="true">
            <div className="ambient-orb orb-vermilion" />
            <div className="ambient-orb orb-emerald" />
            <div className="ambient-orb orb-indigo" />
          </div>

          <div className="tiles-grid">
            {filteredBuilds.map((project) => (
              <article
                key={project.id}
                role="button"
                tabIndex={0}
                className={`velo-tile swatch-${project.swatch} glass-tile-anim clickable-card`}
                onClick={() => setSelectedProject(project)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedProject(project);
                  }
                }}
              >
                <div className="tile-header">
                  <span className="tile-kicker">{project.kicker}</span>
                  <span className="tile-cat">{project.category}</span>
                </div>

                <div className="tile-body">
                  <h3 className="tile-title">{project.title}</h3>
                  <p className="tile-desc">{project.description}</p>
                  <div className="tile-tech-row">
                    {project.tech.map((t) => (
                      <span key={t} className="tile-tech-chip">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="tile-actions">
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="tile-link-btn"
                      onClick={(e) => e.stopPropagation()}
                    >
                      GitHub ↗
                    </a>
                  )}
                  {project.releaseUrl && (
                    <a
                      href={project.releaseUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="tile-link-btn primary"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {project.releaseLabel} ↓
                    </a>
                  )}
                  {!project.repoUrl && !project.releaseUrl && (
                    <span className="tile-status-badge">{project.statusLabel}</span>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="research-subblock">
          <div className="research-header">
            <p className="section-kicker">[ ACADEMIC &amp; ML SYSTEMS ]</p>
            <h3 className="research-heading">Research &amp; Earlier Projects</h3>
          </div>

          <div className="research-grid">
            {researchProjects.map((project) => (
              <div
                key={project.id}
                role="button"
                tabIndex={0}
                className="velo-glass research-card clickable-card"
                onClick={() =>
                  setSelectedProject({
                    ...project,
                    kicker: `RESEARCH · #${project.id}`,
                    category: 'Academic / ML',
                  })
                }
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedProject({
                      ...project,
                      kicker: `RESEARCH · #${project.id}`,
                      category: 'Academic / ML',
                    });
                  }
                }}
              >
                <span className="research-num">{project.id}</span>
                <h4 className="research-title">{project.title}</h4>
                <p className="research-desc">{project.description}</p>
                <div className="research-tech">
                  {project.tech.map((t) => (
                    <span key={t} className="studio-pill">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {selectedProject && (
        <div
          className="velo-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject.title}
          onClick={() => setSelectedProject(null)}
        >
          <div className="velo-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="velo-modal-top">
              <span className="section-kicker">{selectedProject.kicker}</span>
              <button
                type="button"
                className="velo-modal-close"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
              >
                ✕
              </button>
            </div>
            <h3 className="velo-modal-title">{selectedProject.title}</h3>
            <p className="velo-modal-desc">{selectedProject.description}</p>
            <div className="velo-modal-tech">
              {selectedProject.tech.map((t) => (
                <span key={t} className="studio-pill">
                  {t}
                </span>
              ))}
            </div>
            <div className="velo-modal-actions">
              {selectedProject.repoUrl && (
                <a
                  href={selectedProject.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-velo-outline"
                >
                  View GitHub Repo ↗
                </a>
              )}
              {selectedProject.releaseUrl && (
                <a
                  href={selectedProject.releaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-velo-primary"
                >
                  {selectedProject.releaseLabel} ↓
                </a>
              )}
              {!selectedProject.repoUrl && !selectedProject.releaseUrl && (
                <a
                  href="https://github.com/mrinmoyp0"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-velo-outline"
                >
                  GitHub Profile ↗
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;
