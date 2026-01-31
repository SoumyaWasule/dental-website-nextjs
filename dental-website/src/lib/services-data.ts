export interface Service {
  id: number;
  slug: string;
  title: string;
  description: string;
  image: string;
  icon: string;
  heroSubtitle: string;
  fullDescription: string;
  benefits: string[];
}

export const services: Service[] = [
  {
    id: 1,
    slug: "dental-cleanings",
    title: "Dental Cleanings",
    description:
      "Professional cleanings to maintain optimal oral health and prevent disease.",
    image:
      "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=600",
    icon: "🪥",
    heroSubtitle: "Professional Care for a Healthier Smile",
    fullDescription:
      "Our professional dental cleaning services go beyond what you can achieve at home. Using advanced techniques and equipment, our skilled hygienists remove plaque, tartar, and stains to keep your teeth and gums healthy. Regular cleanings are essential for preventing gum disease, cavities, and maintaining fresh breath.",
    benefits: [
      "Removes plaque and tartar buildup",
      "Prevents gum disease and cavities",
      "Freshens breath and polishes teeth",
      "Early detection of dental issues",
      "Personalized oral hygiene advice",
    ],
  },
  {
    id: 2,
    slug: "tooth-extractions",
    title: "Tooth Extractions",
    description:
      "Safe and gentle tooth removal when necessary for your oral health.",
    image:
      "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=600",
    icon: "🦷",
    heroSubtitle: "Gentle & Comfortable Tooth Removal",
    fullDescription:
      "Sometimes a tooth extraction is the best option for your oral health. Whether due to severe decay, infection, or crowding, our experienced team ensures a comfortable and stress-free extraction experience. We use modern anesthesia techniques and provide comprehensive aftercare instructions for quick recovery.",
    benefits: [
      "Minimally invasive techniques",
      "Advanced pain management",
      "Quick recovery protocols",
      "Prevention of infection spread",
      "Comprehensive aftercare support",
    ],
  },
  {
    id: 3,
    slug: "dental-fillings",
    title: "Dental Fillings",
    description:
      "Restore damaged teeth with natural-looking, durable filling materials.",
    image:
      "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?q=80&w=600",
    icon: "✨",
    heroSubtitle: "Restore Your Teeth to Their Natural Beauty",
    fullDescription:
      "Our dental fillings restore teeth damaged by decay or trauma back to their normal function and shape. We use tooth-colored composite materials that blend seamlessly with your natural teeth, providing both durability and aesthetics. The procedure is quick, comfortable, and long-lasting.",
    benefits: [
      "Natural tooth-colored materials",
      "Durable and long-lasting results",
      "Preserves natural tooth structure",
      "Quick and comfortable procedure",
      "Prevents further decay",
    ],
  },
  {
    id: 4,
    slug: "dental-x-rays",
    title: "Dental X-Rays",
    description:
      "Advanced digital imaging for accurate diagnosis and treatment planning.",
    image:
      "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=600",
    icon: "📷",
    heroSubtitle: "Advanced Imaging for Precise Diagnosis",
    fullDescription:
      "Our state-of-the-art digital X-ray technology provides detailed images of your teeth, bones, and soft tissues with minimal radiation exposure. These images are essential for detecting hidden dental issues, planning treatments, and monitoring your oral health over time.",
    benefits: [
      "Low radiation digital technology",
      "Instant image results",
      "Detects hidden dental problems",
      "Essential for treatment planning",
      "Monitors oral health changes",
    ],
  },
  {
    id: 5,
    slug: "invisalign-clear-aligners",
    title: "Invisalign Clear Aligners",
    description:
      "Straighten your teeth discreetly with custom clear aligner treatment.",
    image:
      "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?q=80&w=600",
    icon: "😁",
    heroSubtitle: "Achieve Your Perfect Smile Discreetly",
    fullDescription:
      "Invisalign clear aligners offer a virtually invisible way to straighten your teeth without traditional metal braces. Custom-made for your unique smile, these removable aligners gradually shift your teeth into the desired position. Enjoy the freedom to eat, brush, and floss normally throughout your treatment.",
    benefits: [
      "Nearly invisible appearance",
      "Removable for eating and cleaning",
      "Comfortable custom fit",
      "Fewer office visits required",
      "Predictable treatment timeline",
    ],
  },
  {
    id: 6,
    slug: "porcelain-veneers",
    title: "Porcelain Veneers",
    description:
      "Transform your smile with custom-crafted porcelain veneers.",
    image:
      "https://images.unsplash.com/photo-1606265752439-1f18756aa5fc?q=80&w=600",
    icon: "💎",
    heroSubtitle: "The Ultimate Smile Transformation",
    fullDescription:
      "Porcelain veneers are thin, custom-made shells designed to cover the front surface of your teeth. They can dramatically improve your smile by correcting discoloration, chips, gaps, or misshapen teeth. Our expertly crafted veneers look natural and can last for many years with proper care.",
    benefits: [
      "Natural-looking results",
      "Stain-resistant material",
      "Corrects multiple cosmetic issues",
      "Minimal tooth preparation",
      "Long-lasting durability",
    ],
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}

export function getAllServiceSlugs(): string[] {
  return services.map((service) => service.slug);
}
