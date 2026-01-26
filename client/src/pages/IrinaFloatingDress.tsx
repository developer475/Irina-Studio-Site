import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Camera, Star, Wand2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/Layout";
import floatingDressHero from "@/assets/images/floating-dress-hero.png";
import floatingDress1 from "@/assets/images/floating-dress-1.png";
import floatingDress2 from "@/assets/images/floating-dress-2.png";
import floatingDress3 from "@/assets/images/floating-dress-3.png";

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: "easeOut" }
};

const features = [
  {
    icon: Camera,
    title: "Fine Art Photography",
    description: "Each session is a carefully crafted artistic experience, capturing ethereal beauty through professional imagery."
  },
  {
    icon: Star,
    title: "Premium Experience",
    description: "From consultation to final gallery, enjoy a luxurious and personalized photography journey."
  },
  {
    icon: Wand2,
    title: "Artistic Direction",
    description: "Expert guidance on styling, poses, and expression to bring your vision to life."
  }
];

const galleryImages = [floatingDress1, floatingDress2, floatingDress3];

export default function IrinaFloatingDress() {
  const whatsappUrl = `https://wa.me/27607008521?text=${encodeURIComponent("Hello! I would like to enquire about a floating dress photoshoot.")}`;

  return (
    <Layout>
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${floatingDressHero})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/60" />
        </div>
        
        <motion.div 
          className="relative z-10 text-center px-4 max-w-4xl mx-auto"
          initial="initial"
          animate="animate"
        >
          <motion.p 
            className="text-white/80 text-sm tracking-widest uppercase mb-4"
            variants={fadeInUp}
          >
            Photography
          </motion.p>
          <motion.h1 
            className="font-serif text-5xl sm:text-6xl md:text-7xl text-white tracking-wide"
            variants={fadeInUp}
          >
            Irina Floating Dress
          </motion.h1>
          <motion.p 
            className="mt-6 text-lg text-white/90 font-light max-w-xl mx-auto"
            variants={fadeInUp}
          >
            Fine art photography that captures ethereal beauty and timeless elegance
          </motion.p>
        </motion.div>
      </section>

      <section className="py-20 sm:py-28 px-4 bg-background">
        <div className="max-w-4xl mx-auto">
          <motion.div 
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-serif text-3xl sm:text-4xl text-foreground">
              The Art of Floating Dress
            </h2>
            <p className="mt-6 text-muted-foreground text-lg leading-relaxed max-w-2xl mx-auto">
              Floating dress photography is a unique art form that captures the 
              poetry of movement, the grace of flowing fabric, and the timeless 
              beauty of the feminine form. Each image tells a story of elegance, 
              freedom, and artistic expression.
            </p>
            <p className="mt-4 text-muted-foreground text-lg leading-relaxed max-w-2xl mx-auto">
              Our sessions are designed to be an empowering experience, where 
              you become the muse and together we create stunning visual poetry 
              that you'll treasure forever.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 sm:py-24 px-4 bg-card">
        <div className="max-w-6xl mx-auto">
          <motion.h2 
            className="font-serif text-3xl sm:text-4xl text-foreground text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            The Experience
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                className="text-center p-8"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
              >
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 text-primary mb-6">
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="font-serif text-xl text-foreground mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24 px-4 bg-background">
        <div className="max-w-6xl mx-auto">
          <motion.h2 
            className="font-serif text-3xl sm:text-4xl text-foreground text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            Portfolio
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-6">
            {galleryImages.map((image, index) => (
              <motion.div
                key={index}
                className="aspect-[3/4] overflow-hidden rounded-md"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.15 }}
              >
                <img 
                  src={image} 
                  alt={`Floating dress photography ${index + 1}`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  data-testid={`img-portfolio-${index + 1}`}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28 px-4 bg-primary/5">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2 
            className="font-serif text-3xl sm:text-4xl text-foreground"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            Book Your Photoshoot
          </motion.h2>
          <motion.p 
            className="mt-4 text-muted-foreground max-w-xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Ready to create something beautiful? Let's discuss your vision 
            and plan an unforgettable photography experience.
          </motion.p>
          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              <Button size="lg" data-testid="button-photo-whatsapp">
                WhatsApp Enquiry
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </a>
            <Link href="/contact">
              <Button size="lg" variant="outline" data-testid="button-photo-book">
                Book a Photoshoot
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
