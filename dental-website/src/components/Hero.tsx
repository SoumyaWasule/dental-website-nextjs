"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

/**
 * Hero Component - Premium Dental Landing
 *
 * Animation Timing (matches reference GIF):
 * - Video starts playing FIRST
 * - Then after video is ready:
 *   - 0.0s → Overlay fades in
 *   - 0.3s → Headline fades in + slides up
 *   - 0.7s → Subtitle fades in + slides up
 *   - 0.9s → Description fades in
 *   - 1.1s → Buttons fade in + slide up
 *   - 1.5s → Scroll indicator appears
 *
 * Layering (bottom to top):
 * 1. Background video (z-0)
 * 2. Dark overlay (z-10)
 * 3. Content (z-20)
 */

// Professional easing curve - smooth and calm
const smoothEasing = [0.4, 0, 0.2, 1];

// Animation variants with precise timing - delays start AFTER video is ready
const overlayVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.6,
      delay: 0,
      ease: smoothEasing,
    },
  },
};

const headlineVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      delay: 0.3,
      ease: smoothEasing,
    },
  },
};

const subtitleVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      delay: 0.7,
      ease: smoothEasing,
    },
  },
};

const descriptionVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      delay: 0.9,
      ease: smoothEasing,
    },
  },
};

const buttonsVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      delay: 1.1,
      ease: smoothEasing,
    },
  },
};

const scrollIndicatorVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 0.7,
    transition: {
      duration: 0.6,
      delay: 1.5,
      ease: smoothEasing,
    },
  },
};

export default function Hero() {
  const [videoError, setVideoError] = useState(false);
  const [animationReady, setAnimationReady] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Start animations after a short delay to let video start playing first
  useEffect(() => {
    const video = videoRef.current;

    // Try to play video immediately
    if (video) {
      video.muted = true; // Ensure muted for autoplay

      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Autoplay was prevented - that's okay, video will show anyway
          console.log("Autoplay prevented");
        });
      }
    }

    // Start animations after 500ms delay - gives video time to start
    const animationTimer = setTimeout(() => {
      setAnimationReady(true);
    }, 500);

    return () => clearTimeout(animationTimer);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* ==================== LAYER 1: Background Video ==================== */}
      <div className="absolute inset-0 z-0">
        {/* Video Background */}
        {!videoError && (
          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            onError={() => setVideoError(true)}
            className="absolute inset-0 w-full h-full object-cover"
            style={{ backgroundColor: 'black' }}
          >
            <source src="/videos/Video_Generation_Request_Fulfilled.mp4" type="video/mp4" />
          </video>
        )}

        {/* Fallback Gradient (shown only on video error) */}
        <div
          className={`absolute inset-0 bg-gradient-to-br from-teal-900 via-teal-800 to-slate-900 transition-opacity duration-500 ${
            videoError ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
        >
          {/* Animated gradient orbs for fallback */}
          <div className="absolute inset-0 overflow-hidden">
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.5, 0.3],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -top-40 -right-40 w-80 h-80 bg-teal-500/30 rounded-full blur-3xl"
            />
            <motion.div
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.2, 0.4, 0.2],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1,
              }}
              className="absolute -bottom-40 -left-40 w-96 h-96 bg-teal-600/20 rounded-full blur-3xl"
            />
          </div>
        </div>
      </div>

      {/* ==================== LAYER 2: Dark Overlay ==================== */}
      <motion.div
        variants={overlayVariants}
        initial="hidden"
        animate={animationReady ? "visible" : "hidden"}
        className="absolute inset-0 z-10 bg-gradient-to-b from-black/60 via-black/40 to-black/70"
      />

      {/* ==================== LAYER 3: Hero Content ==================== */}
      <div className="relative z-20 text-center text-white px-4 sm:px-6 max-w-4xl mx-auto mt-16">
        {/* Headline */}
        <motion.h1
          variants={headlineVariants}
          initial="hidden"
          animate={animationReady ? "visible" : "hidden"}
          className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold leading-tight mb-6 drop-shadow-lg"
          style={{ textShadow: '2px 2px 8px rgba(0,0,0,0.7)' }}
        >
          <span className="text-white" style={{ textShadow: '2px 2px 12px rgba(0,0,0,0.9)' }}>Your Smile,</span>
          <br />
          <span className="text-teal-300 drop-shadow-lg" style={{ textShadow: '2px 2px 12px rgba(0,0,0,0.9)' }}>Our Passion</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          variants={subtitleVariants}
          initial="hidden"
          animate={animationReady ? "visible" : "hidden"}
          className="text-lg sm:text-xl md:text-2xl text-white/90 mb-4 max-w-2xl mx-auto"
        >
          Experience gentle, personalized dental care in a calm and welcoming
          environment.
        </motion.p>

        {/* Description */}
        <motion.p
          variants={descriptionVariants}
          initial="hidden"
          animate={animationReady ? "visible" : "hidden"}
          className="text-base sm:text-lg text-white/70 mb-10 max-w-xl mx-auto"
        >
          At Smile Haven Dental, we combine advanced technology with
          compassionate care to give you the healthy, beautiful smile you
          deserve.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={buttonsVariants}
          initial="hidden"
          animate={animationReady ? "visible" : "hidden"}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <Link
            href="#contact"
            className="inline-flex items-center justify-center px-8 py-4 text-base font-medium text-white bg-teal-600 rounded-lg transition-all duration-300 hover:bg-teal-700 hover:shadow-lg hover:-translate-y-0.5 w-full sm:w-auto"
          >
            Book Appointment
          </Link>
          <Link
            href="#services"
            className="inline-flex items-center justify-center px-8 py-4 text-base font-medium text-white border-2 border-white rounded-lg transition-all duration-300 hover:bg-white hover:text-teal-700 w-full sm:w-auto"
          >
            Our Services
          </Link>
        </motion.div>
      </div>

      {/* ==================== Scroll Indicator ==================== */}
      <motion.div
        variants={scrollIndicatorVariants}
        initial="hidden"
        animate={animationReady ? "visible" : "hidden"}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white z-20"
      >
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center pt-2">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 2,
            }}
            className="w-1.5 h-3 bg-white rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
}
