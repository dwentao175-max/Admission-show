'use client';

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'motion/react';
import { ArrowRight, Check, GraduationCap, LibraryBig, ListChecks, UsersRound } from 'lucide-react';
import { useTypewriter } from '@/hooks/useTypewriter';
import { cn } from '@/lib/utils';

const VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260601_110537_3a579fa0-7bbc-4d94-9d25-0e816c7840f5.mp4';

const serviceOptions = [
  { label: 'CV 评估', icon: GraduationCap, href: '/assessment' },
  { label: '院校定位', icon: LibraryBig, href: '/schools' },
  { label: '申请追踪', icon: ListChecks, href: '/tracker' },
  { label: '社区互助', icon: UsersRound, href: '/community' },
];

const heroSerifStyle = {
  fontFamily:
    '"Source Han Serif HC", "Source Han Serif", "Source Han Serif SC", "Noto Serif CJK SC", "Songti SC", serif',
  textWrap: 'balance',
} satisfies CSSProperties;

const balancedTextStyle = {
  textWrap: 'balance',
} satisfies CSSProperties;

export function InteractiveHero() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const secondaryVideoRef = useRef<HTMLVideoElement | null>(null);
  const videoX = useMotionValue(0);
  const videoY = useMotionValue(0);
  const smoothVideoX = useSpring(videoX, { stiffness: 70, damping: 22, mass: 0.4 });
  const smoothVideoY = useSpring(videoY, { stiffness: 70, damping: 22, mass: 0.4 });
  const [services, setServices] = useState<string[]>(['CV 评估']);
  const [activeVideo, setActiveVideo] = useState<'primary' | 'secondary'>('primary');
  const { displayed, done } = useTypewriter('留学申请\n有据可循', 42, 500);

  useEffect(() => {
    const primary = videoRef.current;
    const secondary = secondaryVideoRef.current;
    if (!primary || !secondary) return;

    const videos = [primary, secondary];
    videos.forEach((video) => {
      video.muted = true;
      video.playbackRate = 0.82;
    });

    let active = primary;
    let standby = secondary;
    let frame = 0;
    let swapTimer: number | null = null;
    let swapping = false;

    const playVideo = (video: HTMLVideoElement) => {
      video.play().catch(() => {
        // Autoplay policies can still block; the first frame remains as a stable fallback.
      });
    };

    const queueSeamlessSwap = () => {
      if (swapping) return;
      if (!Number.isFinite(active.duration) || active.duration <= 1.4) return;
      if (active.duration - active.currentTime > 1.15) return;

      swapping = true;
      standby.currentTime = 0;
      playVideo(standby);
      setActiveVideo(active === primary ? 'secondary' : 'primary');

      swapTimer = window.setTimeout(() => {
        active.pause();
        active.currentTime = 0;
        [active, standby] = [standby, active];
        swapping = false;
      }, 980);
    };

    const tick = () => {
      queueSeamlessSwap();
      frame = window.requestAnimationFrame(tick);
    };

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        playVideo(active);
      }
    };
    const handlePrimaryCanPlay = () => playVideo(primary);

    if (primary.readyState >= 2) {
      playVideo(primary);
    } else {
      primary.addEventListener('canplay', handlePrimaryCanPlay, { once: true });
    }
    frame = window.requestAnimationFrame(tick);
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      window.cancelAnimationFrame(frame);
      if (swapTimer) window.clearTimeout(swapTimer);
      primary.removeEventListener('canplay', handlePrimaryCanPlay);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  const toggleService = (service: string) => {
    setServices((current) =>
      current.includes(service)
        ? current.filter((item) => item !== service)
        : [...current, service]
    );
  };

  const firstSelected = serviceOptions.find((option) => services.includes(option.label));

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (window.innerWidth < 1024) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const progressX = (event.clientX - rect.left) / rect.width - 0.5;
    const progressY = (event.clientY - rect.top) / rect.height - 0.5;
    videoX.set(progressX * 24);
    videoY.set(progressY * 10);
  };

  const handlePointerLeave = () => {
    videoX.set(0);
    videoY.set(0);
  };

  return (
    <section
      className="relative flex min-h-screen flex-col overflow-hidden bg-white text-neutral-950 lg:block"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <motion.div
        style={{ x: smoothVideoX, y: smoothVideoY }}
        className="order-last relative aspect-square w-full overflow-hidden bg-neutral-50 pointer-events-none will-change-transform md:aspect-video lg:absolute lg:inset-0 lg:z-0 lg:order-none lg:h-full lg:aspect-auto lg:bg-transparent"
      >
        <video
          ref={videoRef}
          muted
          playsInline
          preload="auto"
          className={cn(
            'absolute inset-0 h-full w-full object-cover object-right transition-opacity duration-1000 ease-linear lg:object-right-bottom',
            activeVideo === 'primary' ? 'opacity-100' : 'opacity-0'
          )}
        >
          <source src={VIDEO_URL} type="video/mp4" />
        </video>
        <video
          ref={secondaryVideoRef}
          muted
          playsInline
          preload="auto"
          className={cn(
            'absolute inset-0 h-full w-full object-cover object-right transition-opacity duration-1000 ease-linear lg:object-right-bottom',
            activeVideo === 'secondary' ? 'opacity-100' : 'opacity-0'
          )}
        >
          <source src={VIDEO_URL} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-white via-white/30 to-white/10 lg:bg-gradient-to-r lg:from-white lg:via-white/80 lg:to-white/10" />
      </motion.div>

      <div className="relative z-10 order-first flex w-full flex-col bg-white pb-8 lg:order-none lg:min-h-screen lg:bg-transparent lg:pb-0">
        <main id="spade-hero" className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-6 py-28 sm:px-8 lg:px-10">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1
                className="mb-8 w-full whitespace-pre-wrap text-5xl font-medium leading-[1.12] tracking-normal text-black select-none md:text-6xl lg:text-[76px]"
                style={heroSerifStyle}
              >
                {displayed}
                {!done && (
                  <span className="ml-[2px] inline-block h-[1.1em] w-[2px] animate-blink bg-black align-middle" />
                )}
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <p
                className="mb-14 max-w-2xl text-lg font-normal leading-relaxed text-[#5A635A] md:text-xl"
                style={balancedTextStyle}
              >
                从材料评估、院校筛选到申请进度，
                <br className="hidden sm:block" />
                集中整理每一步需要的信息与记录。
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="max-w-3xl"
            >
              <h2 className="mb-2 text-2xl font-medium tracking-normal text-black" style={balancedTextStyle}>
                选择当前任务
              </h2>
              <p className="mb-8 text-[#738273] opacity-85">按你所在阶段进入对应页面</p>

              <div className="flex flex-wrap gap-3">
                {serviceOptions.map(({ label, icon: Icon }) => {
                  const active = services.includes(label);
                  return (
                    <motion.button
                      key={label}
                      type="button"
                      whileTap={{ scale: 0.98 }}
                      onClick={() => toggleService(label)}
                      className={cn(
                        'inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium tracking-tight transition-all md:text-base',
                        active
                          ? 'bg-[#1C2E1E] text-white shadow-md shadow-emerald-950/5'
                          : 'border border-[#F1F3F1] bg-white text-[#1C2E1E] hover:bg-[#F1F3F1]/55'
                      )}
                    >
                      <Icon className="size-4" />
                      {label}
                      <AnimatePresence>
                        {active && (
                          <motion.span
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0, opacity: 0 }}
                            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                            className="inline-flex size-5 items-center justify-center rounded-full bg-white/15"
                          >
                            <Check className="size-3.5" />
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </motion.button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                {services.length === 0 ? (
                  <motion.p
                    key="empty"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 0.5, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    className="mt-5 text-xs italic text-[#5A635A]"
                  >
                    请先选择一个任务。
                  </motion.p>
                ) : (
                  <motion.div
                    key="active"
                    initial={{ opacity: 0, height: 0, y: 8 }}
                    animate={{ opacity: 1, height: 'auto', y: 0 }}
                    exit={{ opacity: 0, height: 0, y: -8 }}
                    transition={{ type: 'spring', stiffness: 220, damping: 24 }}
                    className="mt-6 overflow-hidden"
                  >
                    <div className="flex flex-col gap-4 rounded-2xl border border-[#EEF1ED] bg-[#FAFBF9] p-4 sm:flex-row sm:items-center sm:justify-between">
                      <p className="text-sm text-[#4F5D4F]">
                        已选择：<span className="text-[#1C2E1E]">{services.join('、')}</span>
                      </p>
                      <Link
                        href={firstSelected?.href ?? '/assessment'}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#4D6D47] hover:opacity-70"
                      >
                        进入页面
                        <ArrowRight className="size-3.5" />
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </main>
      </div>
    </section>
  );
}
