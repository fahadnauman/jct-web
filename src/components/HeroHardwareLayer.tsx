"use client";

import {
  motion,
  type MotionValue,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import Image from "next/image";
import { type ReactNode, useEffect } from "react";

interface StageToolProps {
  className: string;
  smoothX: MotionValue<number>;
  smoothY: MotionValue<number>;
  parallaxXRange: [number, number];
  parallaxYRange: [number, number];
  rotateXRange: [number, number];
  rotateYRange: [number, number];
  zDepth: number;
  originX?: number;
  originY?: number;
  enterDelay: number;
  floatY: [number, number, number];
  floatRotate: [number, number, number];
  floatDuration: number;
  floatPhase?: number;
  interactiveHover?: boolean;
  children: ReactNode;
}

const WAVE_SHADOW =
  "drop-shadow(0 24px 28px rgba(24, 23, 21, 0.15)) drop-shadow(0 8px 12px rgba(24, 23, 21, 0.08))";

const TOOL_SHADOW_TURQ =
  "drop-shadow(0 24px 22px rgba(24, 23, 21, 0.25)) drop-shadow(0 8px 14px rgba(0, 158, 142, 0.18))";

const TOOL_SHADOW_DUAL =
  "drop-shadow(0 28px 26px rgba(24, 23, 21, 0.28)) drop-shadow(-6px 10px 16px rgba(0, 158, 142, 0.14)) drop-shadow(6px 10px 16px rgba(250, 204, 21, 0.16))";

const TOOL_SHADOW_WARM =
  "drop-shadow(0 22px 20px rgba(24, 23, 21, 0.24)) drop-shadow(0 8px 12px rgba(250, 204, 21, 0.18))";

const ACCENT_SHADOW =
  "drop-shadow(0 16px 16px rgba(24, 23, 21, 0.22)) drop-shadow(0 5px 8px rgba(24, 23, 21, 0.12))";

const COLLISION_EASE = [0.06, 0.92, 0.16, 1] as const;

const FEATHER_MASK =
  "linear-gradient(90deg, transparent 0%, black 16%, black 84%, transparent 100%)";

const TILE_INDICES = [0, 1, 2, 3] as const;

function WaveTileFourPack() {
  return (
    <div className="flex w-[2560px] shrink-0">
      {TILE_INDICES.map((idx) => (
        <div key={idx} className="h-[287px] w-[640px] shrink-0">
          <Image
            src="/images/hero-paint/wave-flow-tile.png"
            alt=""
            width={1048}
            height={470}
            priority
            draggable={false}
            className="h-full w-full select-none object-fill"
          />
        </div>
      ))}
    </div>
  );
}

function StageTool({
  className,
  smoothX,
  smoothY,
  parallaxXRange,
  parallaxYRange,
  rotateXRange,
  rotateYRange,
  zDepth,
  originX = 0,
  originY = 0,
  enterDelay,
  floatY,
  floatRotate,
  floatDuration,
  floatPhase = 0.5,
  interactiveHover = false,
  children,
}: StageToolProps) {
  const x = useTransform(smoothX, [-0.5, 0.5], parallaxXRange);
  const y = useTransform(smoothY, [-0.5, 0.5], parallaxYRange);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], rotateYRange);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], rotateXRange);

  return (
    <motion.div
      style={{
        x,
        y,
        rotateX,
        rotateY,
        translateZ: zDepth,
        transformStyle: "preserve-3d",
      }}
      className={`absolute will-change-transform select-none ${
        interactiveHover
          ? "pointer-events-auto cursor-pointer"
          : "pointer-events-none"
      } ${className}`}
    >
      {/* Phase 2 (1.0s-2.0s): emerge along the wave curve, 0.07s micro-stagger */}
      <motion.div
        initial={{
          opacity: 0,
          scale: 0.72,
          x: originX,
          y: originY,
        }}
        animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
        transition={{
          type: "spring",
          stiffness: 138,
          damping: 20,
          mass: 0.9,
          delay: enterDelay,
        }}
        whileHover={
          interactiveHover
            ? {
                y: -8,
                scale: 1.04,
                transition: { type: "spring", stiffness: 260, damping: 20 },
              }
            : undefined
        }
        className="w-full will-change-transform"
      >
        <motion.div
          animate={{
            y: floatY,
            rotate: floatRotate,
          }}
          transition={{
            duration: floatDuration,
            delay: enterDelay + floatPhase,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="w-full"
        >
          {children}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

/**
 * Hero stage:
 * - 0.0s-1.2s: Feathered upper-left & lower-right liquid streams collide with
 *   zero vertical seam and a subtle crest swell (0.97 -> 1.03 -> 1.0).
 * - 1.2s+ forever: Seamless dual-track diagonal liquid paint flow (42s linear
 *   meditative glide + 9s perpendicular sinusoidal undulation), mirrored in RTL
 *   and elevated cleanly above the bottom-right paragraph.
 */
export function HeroHardwareLayer({ ariaLabel }: { ariaLabel?: string }) {
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const smoothX = useSpring(pointerX, {
    stiffness: 82,
    damping: 22,
    mass: 0.9,
  });
  const smoothY = useSpring(pointerY, {
    stiffness: 82,
    damping: 22,
    mass: 0.9,
  });

  // Back plane (diagonal paint river): subtle inverse 3D tilt
  const waveX = useTransform(smoothX, [-0.5, 0.5], [10, -10]);
  const waveY = useTransform(smoothY, [-0.5, 0.5], [8, -8]);
  const waveRotateX = useTransform(smoothY, [-0.5, 0.5], [-2.5, 2.5]);
  const waveRotateY = useTransform(smoothX, [-0.5, 0.5], [3, -3]);

  useEffect(() => {
    const handlePointerMove = (event: PointerEvent) => {
      const nx = event.clientX / window.innerWidth - 0.5;
      const ny = event.clientY / window.innerHeight - 0.5;
      pointerX.set(nx);
      pointerY.set(ny);
    };

    const handlePointerLeave = () => {
      pointerX.set(0);
      pointerY.set(0);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerleave", handlePointerLeave, { passive: true });
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, [pointerX, pointerY]);

  return (
    <>
      {/* ====================================================================
          Full-Viewport Rotated Diagonal Paint River (z-10)
          Elevated pivot (top 27%-32%) keeps bottom-right paragraph 100% clear.
          Mirrored automatically via rtl:-scale-x-100 for Arabic (dir="rtl").
         ==================================================================== */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
        style={{ perspective: "1200px" }}
      >
        <motion.div
          style={{
            x: waveX,
            y: waveY,
            rotateX: waveRotateX,
            rotateY: waveRotateY,
            translateZ: -36,
            transformStyle: "preserve-3d",
          }}
          className="absolute inset-0 will-change-transform"
        >
          {/* RTL mirror wrapper flips top-left->bottom-right into top-right->bottom-left */}
          <div dir="ltr" className="relative h-full w-full rtl:-scale-x-100">
            {/* Pivot elevated at top-[26%] (mobile) / top-[31.5%] (desktop) */}
            <div className="absolute left-1/2 top-[26%] -translate-x-1/2 -translate-y-1/2 scale-[0.62] sm:top-[30%] sm:scale-[0.82] lg:top-[31.5%] lg:scale-100">
              {/* Diagonal track angle: top-left -> bottom-right */}
              <div className="rotate-[18deg]">
                {/* Impact liquid crest swell (0.95s-1.25s: 0.97 -> 1.03 -> 1.0) */}
                <motion.div
                  initial={{ scale: 0.97 }}
                  animate={{ scale: [0.97, 0.97, 1.03, 1.0] }}
                  transition={{
                    duration: 1.26,
                    times: [0, 0.74, 0.89, 1],
                    ease: "easeInOut",
                  }}
                  style={{ filter: WAVE_SHADOW }}
                  className="will-change-transform"
                >
                  {/* Gentle perpendicular sinusoidal wave undulation (9s loop) */}
                  <motion.div
                    animate={{ y: [-8, 8, -8] }}
                    transition={{
                      duration: 9,
                      delay: 1.2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="relative h-[287px] w-[2560px] will-change-transform"
                  >
                    {/* --------------------------------------------------------
                        Phase 1 (0.0s-1.2s): Two feathered incoming streams
                        Both share exact tile coordinates [-1280..+1280] at x=0
                        with soft 16%-84% gradient masks (zero vertical seam).
                       -------------------------------------------------------- */}
                    <motion.div
                      initial={{ opacity: 1 }}
                      animate={{ opacity: 0 }}
                      transition={{
                        delay: 1.28,
                        duration: 0.24,
                        ease: "easeOut",
                      }}
                      className="pointer-events-none absolute inset-0"
                    >
                      {/* Upper-left incoming stream (-48vw along 18deg = -45vw, -15vw) */}
                      <motion.div
                        initial={{ x: "-48vw", opacity: 0 }}
                        animate={{ x: "0vw", opacity: 1 }}
                        transition={{ duration: 1.15, ease: COLLISION_EASE }}
                        style={{
                          maskImage: FEATHER_MASK,
                          WebkitMaskImage: FEATHER_MASK,
                        }}
                        className="absolute left-0 top-0 h-[287px] w-[1800px] overflow-hidden will-change-transform"
                      >
                        <WaveTileFourPack />
                      </motion.div>

                      {/* Lower-right incoming stream (+48vw along 18deg = +45vw, +15vw) */}
                      <motion.div
                        initial={{ x: "48vw", opacity: 0 }}
                        animate={{ x: "0vw", opacity: 1 }}
                        transition={{ duration: 1.15, ease: COLLISION_EASE }}
                        style={{
                          maskImage: FEATHER_MASK,
                          WebkitMaskImage: FEATHER_MASK,
                        }}
                        className="absolute left-[760px] top-0 h-[287px] w-[1800px] overflow-hidden will-change-transform"
                      >
                        <div className="-ml-[760px]">
                          <WaveTileFourPack />
                        </div>
                      </motion.div>
                    </motion.div>

                    {/* --------------------------------------------------------
                        Phase 2 (1.2s+ Forever): Seamless dual-track diagonal flow
                        Pixel-locked to the collided streams at x="-50%", then
                        glides calmly top-left -> bottom-right (42s linear loop).
                       -------------------------------------------------------- */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{
                        delay: 1.0,
                        duration: 0.26,
                        ease: "easeInOut",
                      }}
                      className="pointer-events-none absolute inset-0 overflow-visible"
                    >
                      <motion.div
                        initial={{ x: "-50%" }}
                        animate={{ x: "0%" }}
                        transition={{
                          delay: 1.2,
                          duration: 42,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                        className="flex w-[5120px] will-change-transform"
                      >
                        <WaveTileFourPack />
                        <WaveTileFourPack />
                      </motion.div>
                    </motion.div>
                  </motion.div>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* ====================================================================
          Hardware Sculpture & Wholesale Accents (z-20)
          All 8 pieces ride above the flowing paint (6s-9s staggered floats)
          with generous open clearance above the bottom-right paragraph.
         ==================================================================== */}
      <div
        role={ariaLabel ? "img" : undefined}
        aria-label={ariaLabel}
        aria-hidden={ariaLabel ? undefined : true}
        className="pointer-events-none absolute inset-x-0 top-[10.5%] z-20 h-[34%] overflow-visible sm:top-[11%] sm:h-[46%] lg:top-[11.5%] lg:h-[50%]"
        style={{ perspective: "1200px" }}
      >
        <div
          aria-hidden="true"
          className="relative mx-auto h-full w-full max-w-[1280px]"
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* Upper-left path: brass gate valve + steel 90-degree elbow */}
          <StageTool
            className="start-[1%] top-[6%] z-10 hidden w-[14.5%] md:block"
            smoothX={smoothX}
            smoothY={smoothY}
            parallaxXRange={[-12, 12]}
            parallaxYRange={[-9, 9]}
            rotateXRange={[5, -5]}
            rotateYRange={[-6, 6]}
            zDepth={14}
            enterDelay={1.28}
            floatY={[-5, 5, -5]}
            floatRotate={[-1.2, 1.2, -1.2]}
            floatDuration={6.6}
            floatPhase={0.1}
          >
            <Image
              src="/images/hero-hardware/accent-valve-elbow.png"
              alt=""
              width={813}
              height={583}
              priority
              draggable={false}
              style={{ filter: ACCENT_SHADOW }}
              className="h-auto w-full object-contain"
            />
          </StageTool>

          {/* Upper-left path: two crossed steel twist drill bits */}
          <StageTool
            className="start-[15%] top-[1%] z-10 hidden w-[8.5%] md:block"
            smoothX={smoothX}
            smoothY={smoothY}
            parallaxXRange={[-14, 14]}
            parallaxYRange={[-10, 10]}
            rotateXRange={[5, -5]}
            rotateYRange={[-7, 7]}
            zDepth={22}
            enterDelay={1.35}
            floatY={[5, -5, 5]}
            floatRotate={[1.4, -1.4, 1.4]}
            floatDuration={7.3}
            floatPhase={0.9}
          >
            <Image
              src="/images/hero-hardware/accent-drill-bits.png"
              alt=""
              width={875}
              height={889}
              priority
              draggable={false}
              style={{ filter: ACCENT_SHADOW }}
              className="h-auto w-full object-contain"
            />
          </StageTool>

          {/* Lower-right path (nudged up ~55px for clean bottom-right clearance): hex pipe couplings */}
          <StageTool
            className="end-[2%] top-[43%] z-10 hidden w-[13.5%] md:block"
            smoothX={smoothX}
            smoothY={smoothY}
            parallaxXRange={[-14, 14]}
            parallaxYRange={[-10, 10]}
            rotateXRange={[5, -5]}
            rotateYRange={[-7, 7]}
            zDepth={18}
            enterDelay={1.42}
            floatY={[-5, 5, -5]}
            floatRotate={[-1.1, 1.1, -1.1]}
            floatDuration={8.1}
            floatPhase={0.5}
          >
            <Image
              src="/images/hero-hardware/accent-couplings.png"
              alt=""
              width={775}
              height={571}
              priority
              draggable={false}
              style={{ filter: ACCENT_SHADOW }}
              className="h-auto w-full object-contain"
            />
          </StageTool>

          {/* Lower-right path (nudged up ~65px for clean bottom-right clearance): bolt + steel washers */}
          <StageTool
            className="end-[18%] top-[61%] z-10 hidden w-[11.5%] md:block"
            smoothX={smoothX}
            smoothY={smoothY}
            parallaxXRange={[-16, 16]}
            parallaxYRange={[-11, 11]}
            rotateXRange={[6, -6]}
            rotateYRange={[-8, 8]}
            zDepth={26}
            enterDelay={1.49}
            floatY={[4, -5, 4]}
            floatRotate={[1.2, -1.2, 1.2]}
            floatDuration={8.7}
            floatPhase={1.4}
          >
            <Image
              src="/images/hero-hardware/accent-bolt-washers.png"
              alt=""
              width={694}
              height={391}
              priority
              draggable={false}
              style={{ filter: ACCENT_SHADOW }}
              className="h-auto w-full object-contain"
            />
          </StageTool>

          {/* Core 4-piece centerpiece anchored at center of flowing diagonal wave */}
          <div
            className="relative z-20 mx-auto h-full w-[310px] sm:w-[470px] md:w-[560px] lg:w-[630px]"
            style={{ transformStyle: "preserve-3d" }}
          >
            {/* 1. Center-right anchor: cordless impact drill */}
            <StageTool
              className="end-[13%] top-[4%] z-30 w-[36%] -rotate-3 sm:end-[14%] sm:top-[3%] sm:w-[35%]"
              smoothX={smoothX}
              smoothY={smoothY}
              parallaxXRange={[-34, 34]}
              parallaxYRange={[-22, 22]}
              rotateXRange={[12, -12]}
              rotateYRange={[-14, 14]}
              zDepth={70}
              originX={-24}
              originY={16}
              enterDelay={1.0}
              floatY={[-6, 6, -6]}
              floatRotate={[-1.1, 1.1, -1.1]}
              floatDuration={7.6}
              floatPhase={0.2}
              interactiveHover
            >
              <Image
                src="/images/hero-hardware/impact-drill.png"
                alt=""
                width={561}
                height={741}
                priority
                draggable={false}
                style={{ filter: TOOL_SHADOW_DUAL }}
                className="h-auto w-full object-contain"
              />
            </StageTool>

            {/* 2. Diagonal counterbalance: adjustable steel spanner */}
            <StageTool
              className="start-[18%] top-[18%] z-20 w-[41%] sm:start-[19%] sm:top-[16%] sm:w-[39%]"
              smoothX={smoothX}
              smoothY={smoothY}
              parallaxXRange={[-26, 26]}
              parallaxYRange={[-18, 18]}
              rotateXRange={[10, -10]}
              rotateYRange={[-12, 12]}
              zDepth={46}
              originX={28}
              originY={12}
              enterDelay={1.07}
              floatY={[6, -6, 6]}
              floatRotate={[1.1, -1.1, 1.1]}
              floatDuration={6.9}
              floatPhase={0.8}
              interactiveHover
            >
              <Image
                src="/images/hero-hardware/adjustable-wrench.png"
                alt=""
                width={806}
                height={689}
                priority
                draggable={false}
                style={{ filter: TOOL_SHADOW_TURQ }}
                className="h-auto w-full object-contain"
              />
            </StageTool>

            {/* 3. Grounded lower-center core: structural hex bolts & nut */}
            <StageTool
              className="bottom-[5%] start-[35%] z-40 w-[31%] sm:bottom-[5%] sm:start-[36%] sm:w-[29%]"
              smoothX={smoothX}
              smoothY={smoothY}
              parallaxXRange={[-40, 40]}
              parallaxYRange={[-26, 26]}
              rotateXRange={[13, -13]}
              rotateYRange={[-15, 15]}
              zDepth={92}
              originX={0}
              originY={-12}
              enterDelay={1.14}
              floatY={[-5, 5, -5]}
              floatRotate={[-1.2, 1.2, -1.2]}
              floatDuration={8.4}
              floatPhase={1.3}
              interactiveHover
            >
              <Image
                src="/images/hero-hardware/hex-bolts.png"
                alt=""
                width={846}
                height={578}
                priority
                draggable={false}
                style={{ filter: TOOL_SHADOW_WARM }}
                className="h-auto w-full object-contain"
              />
            </StageTool>

            {/* 4. Left crest integration: steel & brass L-shaped pipe elbows */}
            <StageTool
              className="start-[2%] top-[27%] z-10 w-[26%] -rotate-6 sm:start-[4%] sm:top-[25%] sm:w-[24%]"
              smoothX={smoothX}
              smoothY={smoothY}
              parallaxXRange={[-16, 16]}
              parallaxYRange={[-12, 12]}
              rotateXRange={[7, -7]}
              rotateYRange={[-8, 8]}
              zDepth={20}
              originX={56}
              originY={6}
              enterDelay={1.21}
              floatY={[-5, 5, -5]}
              floatRotate={[-1.0, 1.0, -1.0]}
              floatDuration={6.3}
              floatPhase={1.7}
            >
              <Image
                src="/images/hero-hardware/pipe-elbows.png"
                alt=""
                width={867}
                height={502}
                priority
                draggable={false}
                style={{ filter: TOOL_SHADOW_WARM }}
                className="h-auto w-full object-contain"
              />
            </StageTool>
          </div>
        </div>
      </div>
    </>
  );
}
