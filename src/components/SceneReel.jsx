import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sparkles, ChevronDown } from 'lucide-react';
import { SCENE_CHAPTERS } from '../data/weddingData';

gsap.registerPlugin(ScrollTrigger);

export function SceneReel() {
  const wrapRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
      const container = wrapRef.current;
      if (!container) return;
      const slides = gsap.utils.toArray('.reel-slide', container);
      const count = slides.length;
      if (count <= 1) return;

      // Giant background parallax watermark glides opposite direction across all scenes
      gsap.fromTo(
        '.reel-ghost-type',
        { xPercent: 8 },
        {
          xPercent: -42,
          ease: 'none',
          scrollTrigger: {
            trigger: container,
            start: 'top top',
            end: () => `+=${(count - 1) * 1200}`,
            scrub: 0.7,
          },
        }
      );

      slides.forEach((slide, i) => {
        if (i === 0) {
          gsap.set(slide, { opacity: 1, scale: 1, xPercent: 0, rotateY: 0, zIndex: 5, clipPath: 'inset(0% 0% 0% 0%)' });
        } else {
          gsap.set(slide, {
            opacity: 0,
            scale: 0.86,
            xPercent: 18,
            rotateY: -14,
            zIndex: i,
            clipPath: 'inset(0% 0% 0% 100%)',
          });
        }
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: 'top top',
          end: () => `+=${(count - 1) * 1200}`,
          pin: true,
          scrub: 0.85,
          anticipatePin: 1,
          onUpdate: (self) => {
            const idx = Math.min(count - 1, Math.max(0, Math.round(self.progress * (count - 1))));
            setActiveIdx(idx);
          },
        },
      });

      for (let i = 0; i < count - 1; i++) {
        const curr = slides[i];
        const next = slides[i + 1];
        const currImg = curr.querySelector('.reel-media img');
        const nextImg = next.querySelector('.reel-media img');
        const currCopy = curr.querySelector('.reel-copy');
        const nextCopy = next.querySelector('.reel-copy');

        tl.to(curr, {
          opacity: 0,
          scale: 1.07,
          xPercent: -14,
          rotateY: 12,
          clipPath: 'inset(0% 100% 0% 0%)',
          duration: 1,
          ease: 'power2.inOut',
        })
          .to(currImg, { scale: 1.22, rotate: -1.5, duration: 1, ease: 'none' }, '<')
          .to(currCopy, { y: -36, opacity: 0, duration: 0.65, ease: 'power2.in' }, '<')
          .fromTo(
            next,
            {
              opacity: 0,
              scale: 0.86,
              xPercent: 16,
              rotateY: -14,
              zIndex: 6 + i,
              clipPath: 'inset(0% 0% 0% 100%)',
            },
            {
              opacity: 1,
              scale: 1,
              xPercent: 0,
              rotateY: 0,
              clipPath: 'inset(0% 0% 0% 0%)',
              duration: 1,
              ease: 'power2.inOut',
            },
            '<0.1'
          )
          .fromTo(nextImg, { scale: 1.22, rotate: 1.5 }, { scale: 1.02, rotate: 0, duration: 1, ease: 'power2.out' }, '<')
          .fromTo(nextCopy, { y: 42, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }, '<0.22');
      }

      tl.to({}, { duration: 0.35 });
    });

    mm.add('(max-width: 899px) and (prefers-reduced-motion: no-preference)', () => {
      const container = wrapRef.current;
      if (!container) return;
      gsap.utils.toArray('.reel-slide', container).forEach((slide) => {
        const img = slide.querySelector('.reel-media img');
        gsap.fromTo(
          slide,
          { y: 46, opacity: 0.2 },
          {
            y: 0,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: { trigger: slide, start: 'top 88%', end: 'top 42%', scrub: 0.6 },
          }
        );
        if (img) {
          gsap.fromTo(
            img,
            { yPercent: -7, scale: 1.12 },
            {
              yPercent: 7,
              scale: 1.02,
              ease: 'none',
              scrollTrigger: { trigger: slide, start: 'top bottom', end: 'bottom top', scrub: true },
            }
          );
        }
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section className="scene-reel" id="scenes" ref={wrapRef} aria-label="3D animatic wedding scenes">
      <div className="reel-bg-orb orb-a" aria-hidden="true" />
      <div className="reel-bg-orb orb-b" aria-hidden="true" />
      <div className="reel-ghost-type" aria-hidden="true">
        Betrothal &nbsp;✦&nbsp; The Bride &nbsp;✦&nbsp; The Groom &nbsp;✦&nbsp; Muhurtham &nbsp;✦&nbsp; Forever
      </div>

      <div className="reel-chrome">
        <div className="reel-brand">
          <Sparkles size={14} /> 3D Animatic Storyboard · Scroll Scene by Scene
        </div>
        <div className="reel-dots" aria-label="Scene progress">
          {SCENE_CHAPTERS.map((ch, idx) => (
            <span
              key={ch.id}
              className={`reel-dot ${idx === activeIdx ? 'is-active' : ''}`}
              title={ch.kicker}
            >
              <b>{ch.index}</b>
            </span>
          ))}
        </div>
      </div>

      <div className="reel-stage">
        {SCENE_CHAPTERS.map((scene, idx) => (
          <article
            key={scene.id}
            className={`reel-slide ${idx === activeIdx ? 'is-current' : ''}`}
            style={{ '--scene-accent': scene.accent }}
          >
            <div className="reel-frame">
              <div className="reel-media">
                <img
                  src={scene.image}
                  alt={scene.title}
                  style={{ objectPosition: scene.position }}
                  loading="lazy"
                />
                <span className="reel-badge">
                  <Sparkles size={11} /> {scene.badge}
                </span>
                <div className="reel-frame-border" aria-hidden="true" />
                <div className="reel-sheen" aria-hidden="true" />
              </div>

              <div className="reel-copy">
                <div className="reel-index">{scene.index} / 05</div>
                <div className="reel-kicker">{scene.kicker}</div>
                <h2 className="reel-title">{scene.title}</h2>
                <div className="reel-sub">{scene.subtitle}</div>
                <p className="reel-desc">{scene.description}</p>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="reel-hint" aria-hidden="true">
        <span>Scroll to peel into the next 3D scene</span>
        <ChevronDown size={15} />
      </div>
    </section>
  );
}
