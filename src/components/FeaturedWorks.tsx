import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { translations } from '../translations';
import type { Lang } from '../translations';

interface Project {
  id: number;
  title: string;
  bgColor: string;
  logo: string;
  cover?: boolean;
}

const projects: Project[] = [
  { id: 9, title: 'Frame Agent', bgColor: '#1b1a10', logo: '/frameagent/icon.jpg', cover: true },
  { id: 4, title: 'İbraş', bgColor: '#1a0a00', logo: '/logo/4.png' },
  { id: 8, title: 'Unity Asset Store', bgColor: '#101010', logo: '/logo/UnityAssetStore.png' },
  { id: 7, title: 'Molecube', bgColor: '#141400', logo: '/logo/Molecube.png' },
  { id: 6, title: 'Célenoir', bgColor: '#0a0a1a', logo: '/logo/Celenoir.png' },
  { id: 5, title: 'Takeover', bgColor: '#1a000a', logo: '/logo/Takeover.png' },
  { id: 3, title: 'Bionluk', bgColor: '#0a0b14', logo: '/logo/3.png' },
  { id: 2, title: 'Gamestein', bgColor: '#0d0014', logo: '/logo/2.png' },
  { id: 1, title: 'UES', bgColor: '#0a0a1a', logo: '/logo/1.png' },
];

const FRAME_AGENT_LINKS = {
  appStore: 'https://apps.apple.com/app/frame-agent-hidden-objects/id6814467983',
  googlePlay: 'https://play.google.com/store/apps/details?id=com.articgamestudio.frameagent',
  web: 'https://playgama.com/game/frame-agent-hidden-object-puzzle',
};

const projectLinks: Record<number, string> = {
  8: "https://assetstore.unity.com/packages/3d/environments/urban/low-poly-farm-construction-pack-buildings-vehicles-326393",
  7: "https://www.instagram.com/molecube_design/",
  6: "https://www.celenoir.com/tum-urunler",
  5: "https://www.linkedin.com/company/takeover-technology/",
  2: "https://www.linkedin.com/company/gamestein/",
  4: "https://www.ibras.com/",
  3: "https://bionluk.com/hmcaltili",
  9: FRAME_AGENT_LINKS.appStore
};

function FrameAgentDetail({ lang }: { lang: Lang }) {
  const fa = translations[lang].work.frameAgent;
  return (
    <div className="fa-detail">
      <img src="/frameagent/icon.jpg" alt="Frame Agent" className="fa-icon" />
      <div className="fa-info">
        <span className="fa-tag">{fa.tag}</span>
        <p className="fa-desc">{fa.desc}</p>
        <ul className="fa-points">
          {fa.points.map((pt) => <li key={pt}>{pt}</li>)}
        </ul>
        <div className="fa-stores">
          <a href={FRAME_AGENT_LINKS.appStore} target="_blank" rel="noopener noreferrer" className="fa-store-btn">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M16.37 12.6c-.02-2.2 1.8-3.27 1.88-3.32-1.03-1.5-2.62-1.7-3.18-1.73-1.35-.14-2.64.8-3.33.8-.69 0-1.74-.78-2.87-.76-1.47.02-2.83.86-3.59 2.18-1.53 2.66-.39 6.6 1.1 8.76.73 1.05 1.6 2.24 2.74 2.2 1.1-.05 1.51-.71 2.84-.71 1.32 0 1.7.71 2.86.69 1.18-.02 1.93-1.07 2.65-2.13.84-1.22 1.18-2.4 1.2-2.47-.03-.01-2.3-.88-2.3-3.5zM14.2 6.13c.6-.73 1.01-1.75.9-2.76-.87.04-1.92.58-2.54 1.31-.56.65-1.05 1.68-.92 2.67.97.08 1.96-.49 2.56-1.22z"/></svg>
            {fa.appStore}
          </a>
          <a href={FRAME_AGENT_LINKS.googlePlay} target="_blank" rel="noopener noreferrer" className="fa-store-btn">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M3.6 2.2c-.2.2-.3.6-.3 1v17.6c0 .4.1.8.3 1l9.8-9.8L3.6 2.2zm10.6 10.6 2.9 2.9-11.6 6.6c-.3.2-.7.2-1 .1l9.7-9.6zm0-1.6L4.5 1.6c.3-.1.7-.1 1 .1l11.6 6.6-2.9 2.9zm3.8-2.2 3.3 1.9c.9.5.9 1.8 0 2.3L18 15.1 14.9 12 18 9z"/></svg>
            {fa.googlePlay}
          </a>
          <a href={FRAME_AGENT_LINKS.web} target="_blank" rel="noopener noreferrer" className="fa-store-btn fa-store-btn--ghost">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
            {fa.web}
          </a>
        </div>
      </div>
    </div>
  );
}

function ScratchReveal({ claySrc, textureSrc, lang }: { claySrc: string, textureSrc: string, lang: Lang }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isCompleted, setIsCompleted] = useState(false);
  const objectPixelsRef = useRef<number[]>([]);
  const t = translations[lang];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = new Image();
    img.src = claySrc;
    img.onload = () => {
      const { naturalWidth: w, naturalHeight: h } = img;
      canvas.width = 1000;
      canvas.height = 1000;

      let sx, sy, sWidth, sHeight;
      const imageAspect = w / h;
      const targetAspect = 1;

      if (imageAspect > targetAspect) {
        sHeight = h;
        sWidth = h * targetAspect;
        sx = (w - sWidth) / 2;
        sy = 0;
      } else {
        sWidth = w;
        sHeight = w / targetAspect;
        sx = 0;
        sy = (h - sHeight) / 2;
      }

      ctx.drawImage(img, sx, sy, sWidth, sHeight, 0, 0, 1000, 1000);

      const clayData = ctx.getImageData(0, 0, 1000, 1000).data;
      const objectIndices: number[] = [];

      for (let i = 0; i < clayData.length; i += 40) {
        const r = clayData[i];
        const g = clayData[i + 1];
        const b = clayData[i + 2];
        if (r + g + b > 50) {
          objectIndices.push(i + 3);
        }
      }
      objectPixelsRef.current = objectIndices;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
    };
  }, [claySrc]);

  const checkCompletion = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
    try {
      const imageData = ctx.getImageData(0, 0, width, height).data;
      const objectIndices = objectPixelsRef.current;
      if (objectIndices.length === 0) return;

      let transparentObjectCount = 0;
      for (const index of objectIndices) {
        if (imageData[index] < 150) {
          transparentObjectCount++;
        }
      }

      const percentage = (transparentObjectCount / objectIndices.length) * 100;
      if (percentage > 80 && !isCompleted) {
        setIsCompleted(true);
        ctx.clearRect(0, 0, width, height);
      }
    } catch (err) {
      console.warn("Canvas check error:", err);
    }
  };

  const handleMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (isCompleted) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    let x, y;

    if ('touches' in e) {
      x = e.touches[0].clientX - rect.left;
      y = e.touches[0].clientY - rect.top;
    } else {
      x = (e as React.MouseEvent).clientX - rect.left;
      y = (e as React.MouseEvent).clientY - rect.top;
    }

    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x * scaleX, y * scaleY, 60, 0, Math.PI * 2);
    ctx.fill();

    checkCompletion(ctx, canvas.width, canvas.height);
  };

  return (
    <div className={`scratch-reveal-container ${isCompleted ? 'completed' : ''}`} style={{ position: 'relative', width: '100%', aspectRatio: '1/1', overflow: 'hidden', borderRadius: '12px' }}>
      <img src={textureSrc} alt="Texture" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />

      {!isCompleted && (
        <canvas
          ref={canvasRef}
          onMouseMove={handleMove}
          onTouchMove={handleMove}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            cursor: 'crosshair',
            touchAction: 'none'
          }}
        />
      )}

      <div className="scratch-hint-wrapper">
        <motion.div
          key={isCompleted ? "thanks" : "hint"}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className={`scratch-hint ${isCompleted ? 'completed-text' : ''}`}
        >
          {isCompleted ? t.work.thanks : t.work.colorize}
        </motion.div>
      </div>
    </div>
  );
}

interface FeaturedWorksProps {
  lang: Lang;
}

export function FeaturedWorks({ lang }: FeaturedWorksProps) {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [gamesteinCategory, setGamesteinCategory] = useState<'buildings' | 'fruits' | 'characters'>('buildings');
  const [isMobile, setIsMobile] = useState(false);
  const [mobileStackIndex, setMobileStackIndex] = useState(0);
  const justDraggedRef = useRef(false);

  const t = translations[lang];

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedProject]);

  const goTo = (i: number) => setMobileStackIndex(Math.max(0, Math.min(projects.length - 1, i)));

  const handleCardClick = (project: Project, index: number) => {
    if (justDraggedRef.current) return;
    if (isMobile && index !== mobileStackIndex) {
      goTo(index);
      return;
    }
    setSelectedProject(project);
  };

  const handleMobileStackDrag = (_event: unknown, info: { offset: { x: number } }) => {
    if (!isMobile) return;
    justDraggedRef.current = true;
    setTimeout(() => { justDraggedRef.current = false; }, 80);
    const threshold = 40;
    if (info.offset.x < -threshold && mobileStackIndex < projects.length - 1) {
      setMobileStackIndex(prev => prev + 1);
    } else if (info.offset.x > threshold && mobileStackIndex > 0) {
      setMobileStackIndex(prev => prev - 1);
    }
  };

  return (
    <>
      <section id="work" className="featured-works-section">
        <div className="featured-works-container">
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="featured-works-title"
          >
            {t.work.title}
          </motion.h2>

          <div className={`card-stack-wrapper ${isMobile ? 'mobile-stack' : ''}`}>
            {projects.map((project, index) => {
              const isCurrent = index === mobileStackIndex;
              const isPast = index < mobileStackIndex;
              const diff = index - mobileStackIndex;

              return (
                <motion.div
                  key={project.id}
                  drag={isMobile ? "x" : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  onDragEnd={handleMobileStackDrag}
                  initial={!isMobile ? { opacity: 0, x: -60, rotateZ: -15, rotateY: -20 } : false}
                  whileInView={!isMobile ? { opacity: 1, x: 0, rotateZ: -10, rotateY: -15 } : {}}
                  animate={isMobile ? {
                    x: diff * 20,
                    scale: isCurrent ? 1 : 0.9,
                    opacity: isPast ? 0 : 1 - (Math.abs(diff) * 0.15),
                    zIndex: projects.length - index + (isCurrent ? 100 : 0),
                    rotateZ: isCurrent ? -5 : -10,
                  } : {}}
                  transition={{ duration: 0.5, delay: isMobile ? 0 : index * 0.08 }}
                  viewport={{ once: true }}
                  className={`stack-card ${isCurrent ? 'current' : ''} ${project.cover ? 'cover-card' : ''}`}
                  style={{
                    backgroundColor: project.bgColor,
                    marginLeft: !isMobile ? (index === 0 ? 0 : '-60px') : '0',
                    zIndex: projects.length - index,
                    cursor: 'pointer',
                    position: isMobile ? 'absolute' : 'relative',
                  }}
                  onClick={() => handleCardClick(project, index)}
                >
                  <div className="card-shine" />
                  {project.cover ? (
                    <img src={project.logo} alt={project.title} className="card-cover-img" draggable={false} />
                  ) : (
                    <div className="card-logo-wrapper">
                      <img src={project.logo} alt={project.title} className="card-logo" draggable={false} />
                    </div>
                  )}
                  <div className="card-title-pill">
                    <span>{project.title}</span>
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M15 3h6v6" /><path d="M9 21H3v-6" /><path d="M21 3l-7 7" /><path d="M3 21l7-7" />
                    </svg>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {isMobile && (
            <div className="stack-pager">
              <button
                className="stack-arrow"
                onClick={() => goTo(mobileStackIndex - 1)}
                disabled={mobileStackIndex === 0}
                aria-label="Previous"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6" /></svg>
              </button>
              <div className="stack-pager-center">
                <button className="stack-current-title" onClick={() => setSelectedProject(projects[mobileStackIndex])}>
                  {projects[mobileStackIndex].title}
                  <span className="stack-open-label">{t.work.open} ↗</span>
                </button>
                <div className="stack-dots">
                  {projects.map((p, i) => (
                    <button
                      key={p.id}
                      className={`stack-dot ${i === mobileStackIndex ? 'active' : ''}`}
                      onClick={() => goTo(i)}
                      aria-label={p.title}
                    />
                  ))}
                </div>
              </div>
              <button
                className="stack-arrow"
                onClick={() => goTo(mobileStackIndex + 1)}
                disabled={mobileStackIndex === projects.length - 1}
                aria-label="Next"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6" /></svg>
              </button>
            </div>
          )}
        </div>
      </section>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="render-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              className="render-modal-content"
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="render-modal-header">
                {projectLinks[selectedProject.id] ? (
                  <a href={projectLinks[selectedProject.id]} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none', color: 'inherit' }}>
                    <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      {selectedProject.title}
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" />
                      </svg>
                    </h3>
                  </a>
                ) : (
                  <h3>{selectedProject.title}</h3>
                )}
                <button className="render-modal-close" onClick={() => setSelectedProject(null)}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line>
                  </svg>
                </button>
              </div>

              {selectedProject.id === 2 && (
                <div className="render-category-tabs">
                  {[
                    { id: 'buildings', label: t.work.categories.buildings, icon: 'M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z' },
                    { id: 'fruits', label: t.work.categories.fruits, icon: 'M12 22c4.97 0 9-3.582 9-8s-4.03-8-9-8-9 3.582-9 8 4.03 8 9 8z M12 6V2' },
                    { id: 'characters', label: t.work.categories.characters, icon: 'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2 M12 3a4 4 0 1 0 0 8 4 4 0 1 0 0-8z' }
                  ].map((cat) => (
                    <button key={cat.id} className={`category-tab ${gamesteinCategory === cat.id ? 'active' : ''}`} onClick={() => setGamesteinCategory(cat.id as 'buildings' | 'fruits' | 'characters')}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d={cat.icon} />
                      </svg>
                      {cat.label}
                    </button>
                  ))}
                </div>
              )}

              {selectedProject.id === 9 && <FrameAgentDetail lang={lang} />}

              {selectedProject.id !== 9 && (
              <div className={`render-cards-grid ${selectedProject?.id === 5 ? 'grid-3x2' : ''}`}>
                {selectedProject.id === 1 && Array.from({ length: 11 }, (_, i) => i + 1).map((num) => (
                  <div key={`ues-${num}`} className="render-card hover-swap-card molecube-card">
                    <img src={`/renders/ues/${num}clay.png`} alt={`UES Clay ${num}`} className="render-card-img img-hover" />
                    <img src={`/renders/ues/${num}texture.png`} alt={`UES Texture ${num}`} className="render-card-img img-default" />
                  </div>
                ))}

                {selectedProject.id === 6 && <ScratchReveal claySrc="/renders/clay.png" textureSrc="/renders/texture.png" lang={lang} />}

                {selectedProject.id === 4 && [1, 2, 3].map((num) => (
                  <div key={`ibras-${num}`} className="render-card hover-swap-card molecube-card">
                    <img src={`/renders/ibras/${num}clay.png`} alt={`İbraş Clay ${num}`} className="render-card-img img-hover" />
                    <img src={`/renders/ibras/${num}texture.png`} alt={`İbraş Texture ${num}`} className="render-card-img img-default" />
                  </div>
                ))}

                {selectedProject.id === 2 && (
                  <>
                    {gamesteinCategory === 'buildings' && Array.from({ length: 16 }, (_, i) => i + 12).map((num) => (
                      <div key={`gs-buildings-${num}`} className="render-card molecube-card hover-swap-card">
                        <img src={`/renders/gamestein/buildings/${num}clay.png`} alt={`Building Clay ${num}`} className="render-card-img img-hover" />
                        <img src={`/renders/gamestein/buildings/${num}texture.png`} alt={`Building Texture ${num}`} className="render-card-img img-default" />
                      </div>
                    ))}
                    {gamesteinCategory === 'fruits' && Array.from({ length: 10 }, (_, i) => i + 1).map((num) => (
                      <div key={`gs-fruits-${num}`} className="render-card molecube-card hover-swap-card">
                        <img src={`/renders/gamestein/fruits/f${num}clay.png`} alt={`Fruit Clay ${num}`} className="render-card-img img-hover" />
                        <img src={`/renders/gamestein/fruits/f${num}texture.png`} alt={`Fruit Texture ${num}`} className="render-card-img img-default" />
                      </div>
                    ))}
                    {gamesteinCategory === 'characters' && [
                      { title: "Michi(Gamestein)", id: "710b17560c004022bf272d69eae0cc69" },
                      { title: "Mano(Gamestein)", id: "60ccfedcd1184282aa75bbde7702403a" }
                    ].map((model) => (
                      <div key={model.id} className="render-card molecube-card" style={{ cursor: 'default' }}>
                        <iframe title={model.title} src={`https://sketchfab.com/models/${model.id}/embed?autostart=1&preload=1`} allowFullScreen allow="autoplay; fullscreen; xr-spatial-tracking; web-share" style={{ width: '100%', height: '100%', border: 'none' }} />
                      </div>
                    ))}
                  </>
                )}

                {selectedProject.id === 3 && [1, 2, 3, 4, 5].map((num) => (
                  <div key={`bionluk-${num}`} className="render-card molecube-card hover-swap-card">
                    <img src={`/renders/bionluk/${num}clay.png`} alt={`Bionluk Clay ${num}`} className="render-card-img img-hover" />
                    <img src={`/renders/bionluk/${num}texture.png`} alt={`Bionluk Texture ${num}`} className="render-card-img img-default" />
                  </div>
                ))}

                {selectedProject.id === 5 && [
                  { name: 'pistol', tex: '_texture', clay: '_clay' },
                  { name: 'magazine_out', tex: '', clay: '_clay' },
                  { name: 'rifle', tex: '_texture', clay: '_clay' },
                  { name: 'meat', tex: '_texture', clay: '_clay' },
                  { name: 'fridge', tex: '_texture', clay: '_clay' },
                  { name: 'corner', tex: '_texture', clay: '_clay' }
                ].map((item) => (
                  <div key={`takeover-${item.name}`} className="render-card molecube-card hover-swap-card">
                    <img src={`/renders/takeover/${item.name}${item.clay}.png`} alt={`${item.name} Clay`} className="render-card-img img-hover" />
                    <img src={`/renders/takeover/${item.name}${item.tex}.png`} alt={`${item.name} Texture`} className="render-card-img img-default" />
                  </div>
                ))}

                {selectedProject.id === 7 && ['batman', 'fc', 'harry', 'starwars'].map((name) => (
                  <div key={`molecube-${name}`} className="render-card molecube-card hover-swap-card">
                    <img src={`/renders/Molecube/${name}_clay.png`} alt={`${name} Clay`} className="render-card-img img-hover" />
                    <img src={`/renders/Molecube/${name}.png`} alt={`${name} Texture`} className="render-card-img img-default" />
                  </div>
                ))}

                {selectedProject.id === 8 && [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((num) => (
                  <div key={`unity-${num}`} className="render-card">
                    <img src={`/renders/unity/${num}.png`} alt={`Unity Render ${num}`} className="render-card-img" />
                  </div>
                ))}
              </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}