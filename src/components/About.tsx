"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const stats = [
  { number: "15+", label: "Years Experience" },
  { number: "5000+", label: "Happy Patients" },
  { number: "98%", label: "Satisfaction Rate" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.4, 0, 0.2, 1],
    },
  },
};

export default function About() {
  return (
    <section id="about" className="py-20 md:py-28 lg:py-32 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
            className="relative"
          >
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-br from-teal-100 to-teal-50">
              <Image
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=800"
                alt="Our modern dental office"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            {/* Decorative accent */}
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-teal-500/20 rounded-2xl -z-10" />
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-teal-600/10 rounded-2xl -z-10" />
          </motion.div>

          {/* Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            <motion.span variants={itemVariants} className="inline-block text-sm font-medium uppercase tracking-widest text-teal-600 mb-4">
              About Our Practice
            </motion.span>

            <motion.h2 variants={itemVariants} className="text-3xl md:text-4xl lg:text-5xl font-serif font-semibold text-slate-900 leading-tight mb-6">
              Trusted Dental Care
              <br />
              Since 2010
            </motion.h2>

            <motion.p
              variants={itemVariants}
              className="text-slate-600 text-lg leading-relaxed mb-4"
            >
              We believe that every patient deserves exceptional dental care in
              a comfortable, stress-free environment. Our team of experienced
              professionals is dedicated to providing personalized treatments
              that meet your unique needs.
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="text-slate-600 text-lg leading-relaxed mb-8"
            >
              From routine cleanings to advanced cosmetic procedures, we use the
              latest technology and techniques to ensure the best possible
              outcomes for your oral health.
            </motion.p>

            {/* Stats */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap gap-8 py-8 border-y border-slate-200 mb-8"
            >
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <span className="block font-serif text-4xl font-bold text-teal-600 mb-1">
                    {stat.number}
                  </span>
                  <span className="text-sm text-slate-500">
                    {stat.label}
                  </span>
                </div>
              ))}
            </motion.div>

            <motion.div variants={itemVariants}>
              <Link href="#contact" className="btn-primary">
                Meet Our Team
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
