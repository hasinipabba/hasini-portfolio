"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const CURTAIN_KEY = "hasini-curtain-seen";
const REPLAY_EVENT = "hasini-replay-intro";

export function OpeningCurtain({ name }: { name: string }) {
  const prefersReduced = useReducedMotion();
  const [stage, setStage] = useState<
    "idle" | "loading" | "hola" | "start" | "lift" | "done"
  >("idle");
  const [runId, setRunId] = useState(0);

  useEffect(() => {
    const onReplay = () => {
      try {
        window.sessionStorage.removeItem(CURTAIN_KEY);
      } catch {
        // Ignore storage errors.
      }
      setRunId((n) => n + 1);
    };

    window.addEventListener(REPLAY_EVENT, onReplay);
    return () => window.removeEventListener(REPLAY_EVENT, onReplay);
  }, []);

  useEffect(() => {
    if (prefersReduced) {
      setStage("done");
      return;
    }

    let seen = false;
    try {
      seen = window.sessionStorage.getItem(CURTAIN_KEY) === "1";
    } catch {
      seen = false;
    }

    if (seen) {
      setStage("done");
      return;
    }

    try {
      window.sessionStorage.setItem(CURTAIN_KEY, "1");
    } catch {
      // Ignore storage errors in restricted environments.
    }

    setStage("loading");

    const holaTimer = window.setTimeout(() => setStage("hola"), 580);
    const startTimer = window.setTimeout(() => setStage("start"), 1020);
    const liftTimer = window.setTimeout(() => setStage("lift"), 1340);
    const doneTimer = window.setTimeout(() => setStage("done"), 1720);

    return () => {
      window.clearTimeout(holaTimer);
      window.clearTimeout(startTimer);
      window.clearTimeout(liftTimer);
      window.clearTimeout(doneTimer);
    };
  }, [prefersReduced, runId]);

  const handleSkip = () => {
    try {
      window.sessionStorage.setItem(CURTAIN_KEY, "1");
    } catch {
      // Ignore storage errors.
    }
    setStage("done");
  };

  if (stage === "idle" || stage === "done") {
    return null;
  }

  return (
    <AnimatePresence>
      <div className="curtain-root" role="dialog" aria-label={`Intro animation for ${name}`}>
        <motion.div
          className="curtain-layer curtain-yellow"
          initial={{ y: 0 }}
          animate={stage === "lift" ? { y: "-100%" } : { y: 0 }}
          transition={{ duration: 0.34, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.div
          className="curtain-layer curtain-green"
          initial={{ y: 0 }}
          animate={stage === "lift" ? { y: "-100%" } : { y: 0 }}
          transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
        >
          <button
            type="button"
            className="curtain-skip pixel-font"
            onClick={handleSkip}
          >
            SKIP
          </button>

          <div className="curtain-pixel-stage">
            {stage === "loading" && (
              <motion.div
                key="loading"
                className="pixel-loader"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.18 }}
              >
                <p className="pixel-font pixel-status">LOADING...</p>
                <div className="pixel-bar" aria-hidden="true">
                  {[0, 1, 2, 3, 4, 5].map((block) => (
                    <motion.span
                      key={block}
                      className="pixel-block"
                      initial={{ opacity: 0.15, scaleY: 0.7 }}
                      animate={{ opacity: 1, scaleY: 1 }}
                      transition={{ duration: 0.1, delay: block * 0.075 }}
                    />
                  ))}
                </div>
              </motion.div>
            )}

            {(stage === "hola" || stage === "start" || stage === "lift") && (
              <motion.div
                key="hola"
                className="pixel-greeting"
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="pixel-font pixel-hola">HOLA!</p>
                {(stage === "start" || stage === "lift") && (
                  <motion.button
                    type="button"
                    className="pixel-font pixel-start"
                    onClick={handleSkip}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.16 }}
                  >
                    ▶ START
                  </motion.button>
                )}
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

export function ReplayIntroButton() {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();

  if (prefersReduced || (pathname !== "/" && pathname !== "")) {
    return null;
  }

  return (
    <button
      type="button"
      className="replay-btn mono"
      onClick={() => window.dispatchEvent(new CustomEvent(REPLAY_EVENT))}
    >
      Replay intro
    </button>
  );
}

export function HeroStage({
  role,
  name,
  tagline,
}: {
  role: string;
  name: string;
  tagline: string;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <section className="wrap hero text-center" aria-labelledby="name">
      <p className="mono hero-role">{role}</p>
      <div className="hero-title-wrap">
        <h1 id="name" className="hero-heading">
          {!prefersReduced && (
            <motion.span
              className="hero-shadow"
              aria-hidden="true"
              initial={{ x: 0, y: 0, opacity: 0 }}
              animate={{ x: 5, y: 5, opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              {name}
            </motion.span>
          )}
          <span className="hero-face">{name}</span>
        </h1>
      </div>

      <div className="tagline-mask">
        <motion.p
          className="tagline"
          initial={prefersReduced ? false : { y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.36, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        >
          {tagline}
        </motion.p>
      </div>

      <motion.div
        className="actions flex flex-wrap justify-center"
        initial={prefersReduced ? false : { y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.32, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
      >
        <Link className="press primary" href="/projects">
          View Projects
        </Link>
        <Link className="press" href="/contact">
          Get in Touch
        </Link>
      </motion.div>
    </section>
  );
}

export function PageIntroMotion({
  children,
  className,
  ariaLabelledBy,
}: {
  children: ReactNode;
  className?: string;
  ariaLabelledBy?: string;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.section
      className={className}
      aria-labelledby={ariaLabelledBy}
      initial={prefersReduced ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.section>
  );
}

export function ScrollRevealCard({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className: string;
  delay?: number;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.article
      className={className}
      initial={prefersReduced ? false : { y: 12 }}
      whileInView={prefersReduced ? undefined : { y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.34, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.article>
  );
}

export function MotionBlock({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={prefersReduced ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
