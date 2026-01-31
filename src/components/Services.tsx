"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

interface Service {
  id: number;
  title: string;
  slug: string;
  description: string;
  image: string;
  icon: string;
}

const services: Service[] = [
  {
    id: 1,
    title: "Dental Cleanings",
    slug: "dental-cleanings",
    description:
      "Professional cleanings to maintain optimal oral health and prevent disease.",
    image:
      "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=600",
    icon: "🪥",
  },
  {
    id: 2,
    title: "Tooth Extractions",
    slug: "tooth-extractions",
    description:
      "Safe and gentle tooth removal when necessary for your oral health.",
    image:
      "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=600",
    icon: "🦷",
  },
  {
    id: 3,
    title: "Dental Fillings",
    slug: "dental-fillings",
    description:
      "Restore damaged teeth with natural-looking, durable filling materials.",
    image:
      "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?q=80&w=600",
    icon: "✨",
  },
  {
    id: 4,
    title: "Dental X-Rays",
    slug: "dental-x-rays",
    description:
      "Advanced digital imaging for accurate diagnosis and treatment planning.",
    image:
      "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=600",
    icon: "📷",
  },
  {
    id: 5,
    title: "Invisalign Clear Aligners",
    slug: "invisalign-clear-aligners",
    description:
      "Straighten your teeth discreetly with custom clear aligner treatment.",
    image:
      "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?q=80&w=600",
    icon: "😁",
  },
  {
    id: 6,
    title: "Porcelain Veneers",
    slug: "porcelain-veneers",
    description:
      "Transform your smile with custom-crafted porcelain veneers.",
    image:
      "https://images.unsplash.com/photo-1606265752439-1f18756aa5fc?q=80&w=600",
    icon: "💎",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.4, 0, 0.2, 1],
    },
  },
};

export default function Services() {
  return (
    <section id="services" className="py-20 md:py-28 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
          className="text-center mb-16"
        >
          <span className="inline-block text-sm font-medium uppercase tracking-widest text-teal-600 mb-4">
            What We Offer
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-semibold text-slate-900 leading-tight mb-4">
            Our Dental Services
          </h2>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            Comprehensive dental care tailored to your individual needs
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

interface ServiceCardProps {
  service: Service;
}

function ServiceCard({ service }: ServiceCardProps) {
  return (
    <Link href={`/services/${service.slug}`}>
      <motion.div
        variants={cardVariants}
        whileHover={{ y: -8, transition: { duration: 0.3 } }}
        className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-500 border border-gray-100 cursor-pointer h-full"
      >
        {/* Image */}
        <div className="relative h-52 overflow-hidden bg-gradient-to-br from-teal-100 to-teal-50">
          <Image
            src={service.image}
            alt={service.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-110"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          {/* Icon Badge */}
          <div className="absolute top-4 right-4 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-2xl shadow-lg">
            {service.icon}
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <h3 className="font-serif text-xl font-semibold text-slate-900 mb-2 group-hover:text-teal-600 transition-colors duration-300">
            {service.title}
          </h3>
          <p className="text-slate-500 text-sm leading-relaxed mb-4">
            {service.description}
          </p>
          <span className="text-teal-600 text-sm font-medium inline-flex items-center gap-1 group/link">
            Learn More
            <svg
              className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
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
          </span>
        </div>
      </motion.div>
    </Link>
  );
}
