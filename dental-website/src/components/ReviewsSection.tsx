"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useCallback } from "react";
import Image from "next/image";

// Professional easing curve matching the rest of the site
const professionalEase = [0.4, 0, 0.2, 1];

// Review data
const reviews = [
  {
    id: 1,
    text: "I've always been anxious about dental visits, but the team here made me feel completely at ease. The cleaning was thorough and painless. I actually look forward to my appointments now!",
    name: "Sarah Mitchell",
    location: "Chicago, IL",
    service: "Dental Cleaning",
    rating: 5,
  },
  {
    id: 2,
    text: "Dr. Chen and the staff are absolutely wonderful. They explained every step of my Invisalign treatment and the results exceeded my expectations. My smile has never looked better!",
    name: "Michael Rodriguez",
    location: "Evanston, IL",
    service: "Invisalign Treatment",
    rating: 5,
  },
  {
    id: 3,
    text: "After years of hiding my smile, I finally got porcelain veneers here. The transformation is incredible! The attention to detail and personalized care made all the difference.",
    name: "Jennifer Adams",
    location: "Oak Park, IL",
    service: "Porcelain Veneers",
    rating: 5,
  },
  {
    id: 4,
    text: "Brought my whole family here and couldn't be happier. They're great with kids and the office is so modern and clean. Highly recommend for anyone looking for a new dentist!",
    name: "David Thompson",
    location: "Lincoln Park, IL",
    service: "Family Dentistry",
    rating: 5,
  },
  {
    id: 5,
    text: "I needed an emergency extraction and they fit me in the same day. The procedure was quick and the recovery was smooth. Grateful for their professionalism and compassion.",
    name: "Emily Chen",
    location: "Wicker Park, IL",
    service: "Tooth Extraction",
    rating: 5,
  },
];

// Animation variants
const sectionVariants = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: professionalEase,
    },
  },
};

const contentVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: professionalEase,
      delay: 0.2,
    },
  },
};

const reviewVariants = {
  initial: { opacity: 0, y: 20 },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: professionalEase,
    },
  },
  exit: {
    opacity: 0,
    y: -20,
    transition: {
      duration: 0.4,
      ease: professionalEase,
    },
  },
};

// Star component
function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1">
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          className={`w-5 h-5 ${
            i < rating ? "text-amber-400" : "text-slate-600"
          }`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

// Navigation Arrow Button
function NavButton({
  direction,
  onClick,
}: {
  direction: "prev" | "next";
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 transition-colors duration-300 flex items-center justify-center group"
      aria-label={direction === "prev" ? "Previous review" : "Next review"}
    >
      <svg
        className={`w-5 h-5 text-white group-hover:text-teal-300 transition-colors ${
          direction === "prev" ? "rotate-180" : ""
        }`}
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M9 5l7 7-7 7"
        />
      </svg>
    </button>
  );
}

// Pagination Dots
function PaginationDots({
  total,
  current,
  onSelect,
}: {
  total: number;
  current: number;
  onSelect: (index: number) => void;
}) {
  return (
    <div className="flex gap-2 mt-8">
      {[...Array(total)].map((_, i) => (
        <button
          key={i}
          onClick={() => onSelect(i)}
          className={`w-2 h-2 rounded-full transition-all duration-300 ${
            i === current
              ? "bg-teal-400 w-6"
              : "bg-white/30 hover:bg-white/50"
          }`}
          aria-label={`Go to review ${i + 1}`}
        />
      ))}
    </div>
  );
}

export default function ReviewsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % reviews.length);
  }, []);

  const goToPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  }, []);

  const goToIndex = useCallback((index: number) => {
    setCurrentIndex(index);
    setIsAutoPlaying(false);
    // Resume auto-play after 10 seconds of inactivity
    setTimeout(() => setIsAutoPlaying(true), 10000);
  }, []);

  // Auto-advance every 6 seconds
  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(goToNext, 6000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, goToNext]);

  const currentReview = reviews[currentIndex];

  return (
    <section className="relative overflow-hidden">
      <motion.div
        className="grid lg:grid-cols-2 min-h-[600px]"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={sectionVariants}
      >
        {/* Left: Image Side */}
        <div className="relative h-[400px] lg:h-auto overflow-hidden">
          <motion.div
            className="absolute inset-0"
            initial={{ scale: 1.1 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: professionalEase }}
          >
            <Image
              src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=1200"
              alt="Happy patient with a beautiful smile"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            {/* Subtle overlay for depth */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-slate-900/20 lg:to-slate-900/40" />
          </motion.div>
        </div>

        {/* Right: Review Content Side */}
        <div className="bg-slate-900 text-white px-8 py-16 lg:px-16 lg:py-20 flex flex-col justify-center">
          <motion.div variants={contentVariants}>
            {/* Heading Area */}
            <div className="mb-10">
              <h2 className="font-serif text-4xl lg:text-5xl font-light mb-4 text-white">
                What Our Patients Say
              </h2>
              <p className="text-teal-400 text-lg flex items-center gap-2">
                <span className="inline-flex">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className="w-4 h-4 text-amber-400"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </span>
                Over 200 five-star reviews on Google
              </p>
            </div>

            {/* Divider */}
            <div className="w-16 h-px bg-teal-500/50 mb-10" />

            {/* Review Card with AnimatePresence for smooth transitions */}
            <div className="min-h-[200px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentReview.id}
                  variants={reviewVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                >
                  {/* Star Rating */}
                  <div className="mb-6">
                    <StarRating rating={currentReview.rating} />
                  </div>

                  {/* Review Text */}
                  <blockquote className="text-xl lg:text-2xl font-light leading-relaxed text-slate-100 mb-8">
                    &ldquo;{currentReview.text}&rdquo;
                  </blockquote>

                  {/* Reviewer Info */}
                  <div className="flex flex-col">
                    <span className="text-white font-medium text-lg">
                      {currentReview.name}
                    </span>
                    <span className="text-slate-400 text-sm">
                      {currentReview.location} • {currentReview.service}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-10">
              <PaginationDots
                total={reviews.length}
                current={currentIndex}
                onSelect={goToIndex}
              />

              <div className="flex gap-3">
                <NavButton direction="prev" onClick={goToPrev} />
                <NavButton direction="next" onClick={goToNext} />
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
