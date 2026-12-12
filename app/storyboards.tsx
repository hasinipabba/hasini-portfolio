"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

export function DetectiveStoryboard() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const prefersReduced = useReducedMotion();
  const [step, setStep] = useState<number>(prefersReduced ? 3 : 0);

  useEffect(() => {
    if (prefersReduced) {
      setStep(3);
      return;
    }
    if (!inView) return;

    setStep(1);
    const cueTimer = window.setTimeout(() => setStep(2), 450);
    const verifyTimer = window.setTimeout(() => setStep(3), 950);

    return () => {
      window.clearTimeout(cueTimer);
      window.clearTimeout(verifyTimer);
    };
  }, [inView, prefersReduced]);

  return (
    <div ref={ref} className="cover detective storyboard" aria-hidden="true">
      <span className="cover-index mono">01</span>
      <div className="sb-detective">
        <div className="sb-reports">
          <motion.div
            className="sb-mini-card"
            initial={prefersReduced ? false : { x: -16, opacity: 0.7 }}
            animate={step >= 1 ? { x: 0, opacity: 1 } : { x: -16, opacity: 0.7 }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="sb-tag mono">LOST</span>
            <span className="sb-item">Blue Flask</span>
            <div className="sb-cues">
              <span className={step >= 2 ? "sb-cue is-lit" : "sb-cue"}>IMG</span>
              <span className={step >= 2 ? "sb-cue is-lit" : "sb-cue"}>DESC</span>
            </div>
          </motion.div>

          <motion.div
            className="sb-match-link mono"
            animate={{ opacity: step >= 2 ? 1 : 0.25, scale: step >= 2 ? 1 : 0.9 }}
            transition={{ duration: 0.24 }}
          >
            ↔
          </motion.div>

          <motion.div
            className="sb-mini-card"
            initial={prefersReduced ? false : { x: 16, opacity: 0.7 }}
            animate={step >= 1 ? { x: 0, opacity: 1 } : { x: 16, opacity: 0.7 }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="sb-tag is-found mono">FOUND</span>
            <span className="sb-item">Zone B · 3:05</span>
            <div className="sb-cues">
              <span className={step >= 2 ? "sb-cue is-lit" : "sb-cue"}>TIME</span>
              <span className={step >= 2 ? "sb-cue is-lit" : "sb-cue"}>LOC</span>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="sb-verify mono"
          initial={prefersReduced ? false : { opacity: 0, y: 6 }}
          animate={step >= 3 ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        >
          <span>VERIFY CLUES 2/3</span>
          <strong>CODE: 7K9M2P</strong>
        </motion.div>
      </div>
    </div>
  );
}

export function SignalStoryboard() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const prefersReduced = useReducedMotion();

  return (
    <div ref={ref} className="cover signal storyboard" aria-hidden="true">
      <span className="cover-index mono">02</span>
      <div className="cover-art" />
      <motion.span
        className="sb-pulse-ring"
        animate={
          prefersReduced
            ? { scale: 1, opacity: 0.35 }
            : inView
              ? { scale: [0.75, 1.35], opacity: [0.65, 0] }
              : { scale: 0.75, opacity: 0 }
        }
        transition={
          prefersReduced
            ? undefined
            : { duration: 2.2, repeat: Infinity, ease: "easeOut" }
        }
      />
      <motion.div
        className="sb-signal-center"
        initial={prefersReduced ? false : { opacity: 0, scale: 0.96 }}
        animate={inView || prefersReduced ? { opacity: 1, scale: 1 } : undefined}
        transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
      >
        <span className="cover-title">
          <span>LAST</span>
          <span>SIGNAL</span>
        </span>
        <span className="sb-signal-sub mono">41 NASA MISSIONS · 17 3D MODELS</span>
      </motion.div>
    </div>
  );
}

export function InventraStoryboard() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const prefersReduced = useReducedMotion();
  const [step, setStep] = useState<number>(prefersReduced ? 3 : 0);

  useEffect(() => {
    if (prefersReduced) {
      setStep(3);
      return;
    }
    if (!inView) return;

    setStep(1);
    const labelTimer = window.setTimeout(() => setStep(2), 450);
    const formTimer = window.setTimeout(() => setStep(3), 900);

    return () => {
      window.clearTimeout(labelTimer);
      window.clearTimeout(formTimer);
    };
  }, [inView, prefersReduced]);

  return (
    <div ref={ref} className="cover inventra storyboard" aria-hidden="true">
      <span className="cover-index mono">03</span>
      <div className="cover-art" />
      <div className="sb-inventra">
        <div className="sb-barcode-box">
          <div className="sb-bars">
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
          </div>
          {!prefersReduced && (
            <motion.span
              className="sb-scan-beam"
              initial={{ x: "-10%" }}
              animate={step >= 1 ? { x: "110%" } : { x: "-10%" }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            />
          )}
          <div className="sb-label-chips mono">
            <span className={step >= 2 ? "sb-chip is-lit" : "sb-chip"}>BATCH</span>
            <span className={step >= 2 ? "sb-chip is-lit" : "sb-chip"}>MFG</span>
            <span className={step >= 2 ? "sb-chip is-lit" : "sb-chip"}>EXP</span>
          </div>
        </div>

        <motion.div
          className="sb-ocr-form mono"
          initial={prefersReduced ? false : { opacity: 0.45, y: 4 }}
          animate={step >= 3 ? { opacity: 1, y: 0 } : { opacity: 0.45, y: 4 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        >
          <div>
            <span>B:</span>
            <strong>{step >= 3 ? "B408" : "—"}</strong>
          </div>
          <div>
            <span>MFG:</span>
            <strong>{step >= 3 ? "01/26" : "—"}</strong>
          </div>
          <div>
            <span>EXP:</span>
            <strong>{step >= 3 ? "12/26" : "—"}</strong>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
