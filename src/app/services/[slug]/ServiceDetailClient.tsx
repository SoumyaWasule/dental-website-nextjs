"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Service } from "@/lib/services-data";
import {
  staggerContainerVariants,
  fadeUpVariants,
  benefitItemVariants,
  professionalEase,
} from "@/lib/animations";

interface Props {
  service: Service;
}

export default function ServiceDetailClient({ service }: Props) {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4, ease: professionalEase }}
      className="min-h-screen bg-white"
    >
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 bg-gradient-to-br from-slate-900 via-slate-800 to-teal-900 overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          <Image
            src={service.image}
            alt={service.title}
            fill
            className="object-cover opacity-30"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/70 via-slate-900/50 to-slate-900/90" />
        </div>

        {/* Content */}
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          animate="visible"
          className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
        >
          {/* Back Link */}
          <motion.div variants={fadeUpVariants}>
            <Link
              href="/#services"
              className="inline-flex items-center gap-2 text-teal-300 hover:text-teal-200 transition-colors mb-8 text-sm font-medium"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
              Back to Services
            </Link>
          </motion.div>

          {/* Icon */}
          <motion.div
            variants={fadeUpVariants}
            className="w-20 h-20 mx-auto mb-6 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center text-4xl"
          >
            {service.icon}
          </motion.div>

          {/* Title */}
          <motion.h1
            variants={fadeUpVariants}
            className="text-4xl md:text-5xl lg:text-6xl font-serif font-semibold text-white mb-4"
          >
            {service.title}
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={fadeUpVariants}
            className="text-xl md:text-2xl text-teal-200/90 font-light"
          >
            {service.heroSubtitle}
          </motion.p>
        </motion.div>
      </section>

      {/* Content Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={staggerContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid md:grid-cols-2 gap-12 items-start"
          >
            {/* Description */}
            <motion.div variants={fadeUpVariants}>
              <h2 className="text-2xl md:text-3xl font-serif font-semibold text-slate-900 mb-6">
                About This Service
              </h2>
              <p className="text-slate-600 leading-relaxed text-lg">
                {service.fullDescription}
              </p>
            </motion.div>

            {/* Benefits */}
            <motion.div variants={fadeUpVariants}>
              <h2 className="text-2xl md:text-3xl font-serif font-semibold text-slate-900 mb-6">
                Key Benefits
              </h2>
              <motion.ul
                variants={staggerContainerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="space-y-4"
              >
                {service.benefits.map((benefit, index) => (
                  <motion.li
                    key={index}
                    variants={benefitItemVariants}
                    className="flex items-start gap-3"
                  >
                    <span className="flex-shrink-0 w-6 h-6 bg-teal-100 rounded-full flex items-center justify-center mt-0.5">
                      <svg
                        className="w-4 h-4 text-teal-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </span>
                    <span className="text-slate-600">{benefit}</span>
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20 bg-gradient-to-br from-teal-50 to-white">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: professionalEase }}
          className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-serif font-semibold text-slate-900 mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-lg text-slate-600 mb-8">
            Schedule your {service.title.toLowerCase()} appointment today and take the first step towards a healthier smile.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/#contact"
              className="inline-flex items-center justify-center px-8 py-4 bg-teal-600 text-white font-semibold rounded-full hover:bg-teal-700 transition-colors duration-300 shadow-lg shadow-teal-600/25"
            >
              Book Online
            </Link>
            <Link
              href="tel:+1234567890"
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-teal-600 font-semibold rounded-full border-2 border-teal-600 hover:bg-teal-50 transition-colors duration-300"
            >
              Call Us Now
            </Link>
          </div>
        </motion.div>
      </section>
    </motion.main>
  );
}
