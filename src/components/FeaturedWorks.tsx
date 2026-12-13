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
  category: '2d' | '3d' | 'graphic';
  media?: Media[];
}

interface Media {
  src: string;
  type: 'image' | 'video';
  poster?: string;
  wide?: boolean;
  ratio: string; // CSS aspect-ratio, yerleşim yüklenmeden önce sabit kalsın
}

const g = (name: string, ratio = '4 / 5'): Media => ({ src: `/graphic/${name}.jpg`, type: 'image', ratio });
const gv = (name: string, ratio = '9 / 16'): Media => ({ src: `/graphic/${name}.mp4`, type: 'video', poster: `/graphic/${name}.jpg`, ratio });
const gw = (name: string): Media => ({ ...g(name, '1600 / 667'), wide: true });

type Filter = 'all' | '2d' | '3d' | 'graphic';

const projects: Project[] = [
  { id: 9, title: 'Frame Agent', bgColor: '#1b1a10', logo: '/frameagent/icon.jpg', cover: true, category: '2d' },
  { id: 4, title: 'İbraş', bgColor: '#1a0a00', logo: '/logo/4.png', category: '3d' },
  { id: 8, title: 'Unity Asset Store', bgColor: '#101010', logo: '/logo/UnityAssetStore.png', category: '3d' },
  { id: 7, title: 'Molecube', bgColor: '#141400', logo: '/logo/Molecube.png', category: '3d' },
  { id: 6, title: 'Célenoir', bgColor: '#0a0a1a', logo: '/logo/Celenoir.png', category: '3d' },
  { id: 5, title: 'Takeover', bgColor: '#1a000a', logo: '/logo/Takeover.png', category: '3d' },
  { id: 3, title: 'Bionluk', bgColor: '#0a0b14', logo: '/logo/3.png', category: '3d' },
  { id: 2, title: 'Gamestein', bgColor: '#0d0014', logo: '/logo/2.png', category: '3d' },
  { id: 1, title: 'UES', bgColor: '#0a0a1a', logo: '/logo/1.png', category: '3d' },
  // Graphic design
  { id: 10, title: 'Skylux Lounge', bgColor: '#111', logo: '/graphic/covers/skylux.jpg', cover: true, category: 'graphic',
    media: [gv('skylux-1'), gv('skylux-2'), gv('skylux-3'), gv('skylux-4')] },
  { id: 11, title: 'Prusa Muhallebicisi', bgColor: '#111', logo: '/graphic/covers/prusa.jpg', cover: true, category: 'graphic',
    media: [g('prusa-1'), gv('prusa-video', '4 / 5')] },
  { id: 12, title: 'Enna Suits Hotel', bgColor: '#111', logo: '/graphic/covers/enna.jpg', cover: true, category: 'graphic',
    media: [gw('enna-1'), gw('enna-2'), gv('enna-video')] },
  { id: 13, title: 'Bursa Balıkçısı', bgColor: '#111', logo: '/graphic/covers/bursa-balikcisi.jpg', cover: true, category: 'graphic',
    media: [g('bursa-balikcisi-1'), gv('bursa-balikcisi-video')] },
  { id: 14, title: 'Krizpi', bgColor: '#111', logo: '/graphic/covers/krizpi.jpg', cover: true, category: 'graphic',
    media: [g('krizpi-1'), g('krizpi-2')] },
  { id: 15, title: 'Özolgun Çiftliği', bgColor: '#111', logo: '/graphic/covers/ozolgun.jpg', cover: true, category: 'graphic',
    media: [g('ozolgun-1')] },
  { id: 16, title: 'Yeşil Panjurlu Villa', bgColor: '#111', logo: '/graphic/covers/yesil-panjurlu.jpg', cover: true, category: 'graphic',
    media: [g('yesil-panjurlu-1', '9 / 16')] },
];

const FRAME_AGENT_LINKS = {
  appStore: 'https://apps.apple.com/app/frame-agent-hidden-objects/id6814467983',
  googlePlay: 'https://play.google.com/store/apps/details?id=com.articgamestudio.frameagent',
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

function SwapCard({ clay, texture, alt }: { clay: string; texture: string; alt: string }) {
  const [showClay, setShowClay] = useState(false);
  return (
    <div
      className={`render-card hover-swap-card molecube-card ${showClay ? 'show-clay' : ''}`}
      onClick={() => setShowClay((v) => !v)}
    >
      <img src={clay} alt={`${alt} clay`} className="render-card-img img-hover" loading="lazy" decoding="async" />
      <img src={texture} alt={alt} className="render-card-img img-default" loading="lazy" decoding="async" />
      <span className="swap-badge">{showClay ? 'CLAY' : 'TEXTURE'}</span>
    </div>
  );
}

function MediaItem({ m, alt }: { m: Media; alt: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  if (m.type === 'image') {
    return (
      <div className={`media-item ${m.wide ? 'wide' : ''}`} style={{ aspectRatio: m.ratio }}>
        <img src={m.src} alt={alt} loading="lazy" decoding="async" />
      </div>
    );
  }
  return (
    <div className="media-item media-video" style={{ aspectRatio: m.ratio }} onClick={() => {
      const v = ref.current; if (!v) return;
      v.muted = !v.muted; setMuted(v.muted); if (v.paused) v.play();
    }}>
      <video ref={ref} src={m.src} poster={m.poster} autoPlay muted loop playsInline preload="metadata" />
      <span className="media-sound">{muted ? '🔇' : '🔊'}</span>
    </div>
  );
}

function FrameAgentDetail({ lang }: { lang: Lang }) {
  const fa = translations[lang].work.frameAgent;
  return (
    <div className="fa-detail">
      <img src="/frameagent/icon.jpg" alt="Frame Agent" className="fa-icon" />
      <div className="fa-info">
        <span className="fa-tag">{fa.tag}</span>
        <p className="fa-desc">{fa.desc}</p>
        <div className="fa-charts">
          <span className="fa-charts-title">🏆 {fa.chartsTitle}</span>
          <div className="fa-countries">
            {fa.countries.map((c) => <span key={c} className="fa-country">{c}</span>)}
          </div>
        </div>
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
  const [filter, setFilter] = useState<Filter>('all');
  const visible = filter === 'all' ? projects : projects.filter((p) => p.category === filter);

  const changeFilter = (f: Filter) => {
    setFilter(f);
    setMobileStackIndex(0);
  };

  const t = translations[lang];

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    if (!selectedProject) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setSelectedProject(null); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedProject]);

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

  const goTo = (i: number) => setMobileStackIndex(Math.max(0, Math.min(visible.length - 1, i)));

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
    if (info.offset.x < -threshold && mobileStackIndex < visible.length - 1) {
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

          <div className="work-filters" role="tablist">
            {([
              ['all', t.work.filters.all],
              ['2d', t.work.filters.twoD],
              ['3d', t.work.filters.threeD],
              ['graphic', t.work.filters.graphic],
            ] as [Filter, string][]).map(([key, label]) => (
              <button
                key={key}
                role="tab"
                aria-selected={filter === key}
                className={`work-filter ${filter === key ? 'active' : ''}`}
                onClick={() => changeFilter(key)}
              >
                {label}
              </button>
            ))}
          </div>

          {visible.length === 0 && (
            <p className="work-empty">{t.work.filters.soon}</p>
          )}

          {visible.length > 0 && (
          <div key={filter} className={`card-stack-wrapper ${isMobile ? 'mobile-stack' : ''}`}>
            {visible.map((project, index) => {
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
                    zIndex: visible.length - index + (isCurrent ? 100 : 0),
                    rotateZ: isCurrent ? -5 : -10,
                  } : {}}
                  transition={{ duration: 0.5, delay: isMobile ? 0 : index * 0.08 }}
                  viewport={{ once: true }}
                  className={`stack-card ${isCurrent ? 'current' : ''} ${project.cover ? 'cover-card' : ''}`}
                  style={{
                    backgroundColor: project.bgColor,
                    marginLeft: !isMobile ? (index === 0 ? 0 : '-60px') : '0',
                    zIndex: visible.length - index,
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
          )}

          {isMobile && visible.length > 0 && (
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
                <button className="stack-current-title" onClick={() => setSelectedProject(visible[mobileStackIndex])}>
                  {visible[mobileStackIndex].title}
                  <span className="stack-open-label">{t.work.open} ↗</span>
                </button>
                <div className="stack-dots">
                  {visible.map((p, i) => (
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
                disabled={mobileStackIndex === visible.length - 1}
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

              {selectedProject.media && (
                <div className="media-scroll">
                  <div className="media-grid">
                    {selectedProject.media.map((m) => <MediaItem key={m.src} m={m} alt={selectedProject.title} />)}
                  </div>
                </div>
              )}

              {selectedProject.id !== 9 && !selectedProject.media && (
              <>
              {[1, 2, 3, 4, 5, 7].includes(selectedProject.id) && !(selectedProject.id === 2 && gamesteinCategory === 'characters') && (
                <p className="render-swap-hint">{t.work.swapHint}</p>
              )}
              <div className={`render-cards-grid ${{
                5: 'grid-3x2',
                6: 'grid-single',
                7: 'grid-portrait',
                8: 'grid-wide',
              }[selectedProject.id] ?? ''} ${selectedProject.id === 2 && gamesteinCategory === 'characters' ? 'grid-models' : ''}`}>
                {selectedProject.id === 1 && Array.from({ length: 11 }, (_, i) => i + 1).map((num) => (
                  <SwapCard key={`ues-${num}`} clay={`/renders/ues/${num}clay.png`} texture={`/renders/ues/${num}texture.png`} alt={`UES ${num}`} />
                ))}

                {selectedProject.id === 6 && <ScratchReveal claySrc="/renders/clay.png" textureSrc="/renders/texture.png" lang={lang} />}

                {selectedProject.id === 4 && [1, 2, 3].map((num) => (
                  <SwapCard key={`ibras-${num}`} clay={`/renders/ibras/${num}clay.png`} texture={`/renders/ibras/${num}texture.png`} alt={`İbraş ${num}`} />
                ))}

                {selectedProject.id === 2 && (
                  <>
                    {gamesteinCategory === 'buildings' && Array.from({ length: 16 }, (_, i) => i + 12).map((num) => (
                      <SwapCard key={`gs-buildings-${num}`} clay={`/renders/gamestein/buildings/${num}clay.png`} texture={`/renders/gamestein/buildings/${num}texture.png`} alt={`Building ${num}`} />
                    ))}
                    {gamesteinCategory === 'fruits' && Array.from({ length: 10 }, (_, i) => i + 1).map((num) => (
                      <SwapCard key={`gs-fruits-${num}`} clay={`/renders/gamestein/fruits/f${num}clay.png`} texture={`/renders/gamestein/fruits/f${num}texture.png`} alt={`Fruit ${num}`} />
                    ))}
                    {gamesteinCategory === 'characters' && [
                      { title: "Michi(Gamestein)", id: "710b17560c004022bf272d69eae0cc69" },
                      { title: "Mano(Gamestein)", id: "60ccfedcd1184282aa75bbde7702403a" }
                    ].map((model) => (
                      <div key={model.id} className="render-card molecube-card sketchfab-card" style={{ cursor: 'default' }}>
                        <iframe title={model.title} src={`https://sketchfab.com/models/${model.id}/embed?autostart=1&preload=1`} allowFullScreen allow="autoplay; fullscreen; xr-spatial-tracking; web-share" style={{ width: '100%', height: '100%', border: 'none' }} />
                      </div>
                    ))}
                  </>
                )}

                {selectedProject.id === 3 && [1, 2, 3, 4, 5].map((num) => (
                  <SwapCard key={`bionluk-${num}`} clay={`/renders/bionluk/${num}clay.png`} texture={`/renders/bionluk/${num}texture.png`} alt={`Bionluk ${num}`} />
                ))}

                {selectedProject.id === 5 && [
                  { name: 'pistol', tex: '_texture', clay: '_clay' },
                  { name: 'magazine_out', tex: '', clay: '_clay' },
                  { name: 'rifle', tex: '_texture', clay: '_clay' },
                  { name: 'meat', tex: '_texture', clay: '_clay' },
                  { name: 'fridge', tex: '_texture', clay: '_clay' },
                  { name: 'corner', tex: '_texture', clay: '_clay' }
                ].map((item) => (
                  <SwapCard key={`takeover-${item.name}`} clay={`/renders/takeover/${item.name}${item.clay}.png`} texture={`/renders/takeover/${item.name}${item.tex}.png`} alt={item.name} />
                ))}

                {selectedProject.id === 7 && ['batman', 'fc', 'harry', 'starwars'].map((name) => (
                  <SwapCard key={`molecube-${name}`} clay={`/renders/Molecube/${name}_clay.png`} texture={`/renders/Molecube/${name}.png`} alt={name} />
                ))}

                {selectedProject.id === 8 && [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((num) => (
                  <div key={`unity-${num}`} className="render-card">
                    <img src={`/renders/unity/${num}.png`} alt={`Unity Render ${num}`} className="render-card-img" loading="lazy" decoding="async" />
                  </div>
                ))}
              </div>
              </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}