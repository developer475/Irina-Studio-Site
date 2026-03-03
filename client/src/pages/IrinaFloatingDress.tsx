import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/Layout";

import imgHero from "@assets/Facetune_13-11-2025-19-52-04_1770704092436.jpg";
import img9424 from "@assets/IMG_9424_1770703977706.jpg";
import img9396 from "@assets/IMG_9396_1770703985709.jpg";
import img9362 from "@assets/IMG_9362_1770703994539.jpg";
import img4065 from "@assets/IMG_4065_1770704004303.jpg";
import img4063 from "@assets/IMG_4063_1770704015969.png";
import img4061 from "@assets/IMG_4061_1770704028293.jpg";
import img4060 from "@assets/IMG_4060_1770704044080.png";
import img4023 from "@assets/IMG_4023_1770704054700.png";
import img3853 from "@assets/IMG_3853_1770704092437.jpg";
import img3893 from "@assets/IMG_3893_1770704092438.jpg";
import img3915 from "@assets/IMG_3915_1770704092438.jpg";
import img3954 from "@assets/IMG_3954_1770704092439.jpg";
import img3970 from "@assets/IMG_3970_1770704092440.jpg";
import img4017 from "@assets/IMG_4017_1770704092440.png";
import img4019 from "@assets/IMG_4019_1770704092441.png";

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: "easeOut" }
};

const galleryImages = [
  { src: img4017, alt: "Floating dress above the clouds at sunset" },
  { src: img4019, alt: "Floating dress silhouette with golden moon reflection" },
  { src: img9396, alt: "Purple flowing dress on coastal rocks" },
  { src: img4065, alt: "Red dress surrounded by roses" },
  { src: img3893, alt: "Red flowing dress by the ocean" },
  { src: img9362, alt: "Black dress under the bridge by crashing waves" },
  { src: img4063, alt: "Joyful moment in red dress with white peonies" },
  { src: img3853, alt: "Red dress dancing on beach rocks" },
  { src: img4023, alt: "Red dress flowing in desert sunset" },
  { src: img9424, alt: "Black dress draped over coastal rocks" },
  { src: img3915, alt: "Red dress caught by the wind on the beach" },
  { src: img4061, alt: "Red dress laid among white flowers" },
  { src: img3954, alt: "Red dress by the ocean with trailing fabric" },
  { src: img3970, alt: "Red flowing dress with ocean waves behind" },
  { src: img4060, alt: "Red dress among crimson flowers" },
  { src: imgHero, alt: "Teal dress on coastal rocks by the sea" },
];

export default function IrinaFloatingDress() {
  const whatsappUrl = `https://wa.me/27607008521?text=${encodeURIComponent("Hello! I would like to enquire about a floating dress photoshoot.")}`;

  return (
    <Layout>
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${imgHero})` }}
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
            Fine Art Photography
          </motion.p>
          <motion.h1 
            className="font-serif text-5xl sm:text-6xl md:text-7xl text-white tracking-wide"
            variants={fadeInUp}
          >
            Irina Floating Dress
          </motion.h1>
          <motion.p 
            className="mt-6 text-xl text-white/90 font-light max-w-xl mx-auto italic"
            variants={fadeInUp}
          >
            Where poetry meets the lens
          </motion.p>
        </motion.div>
      </section>

      <section className="py-16 sm:py-24 px-4 bg-background">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-serif text-3xl sm:text-4xl text-foreground">
              Portfolio
            </h2>
            <p className="mt-4 text-muted-foreground max-w-xl mx-auto italic">
              Each image tells a story of elegance, nature, and feminine expression
            </p>
          </motion.div>

          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
            {galleryImages.map((image, index) => (
              <motion.div
                key={index}
                className="break-inside-avoid overflow-hidden rounded-md"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: (index % 3) * 0.1 }}
              >
                <img 
                  src={image.src} 
                  alt={image.alt}
                  className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700"
                  loading={index < 6 ? "eager" : "lazy"}
                  data-testid={`img-portfolio-${index + 1}`}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28 px-4 bg-card">
        <div className="max-w-3xl mx-auto text-center">
          <motion.p 
            className="font-serif text-2xl sm:text-3xl text-foreground leading-relaxed italic"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            "Floating dress photography captures the poetry of movement, 
            the grace of flowing fabric, and the timeless beauty 
            of feminine expression."
          </motion.p>
        </div>
      </section>

      <section className="py-16 sm:py-24 px-4 bg-background">
        <div className="max-w-4xl mx-auto">
          <motion.div 
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-serif text-3xl sm:text-4xl text-foreground">
              The Experience
            </h2>
            <p className="mt-6 text-muted-foreground text-lg leading-relaxed max-w-2xl mx-auto">
              Each session is an empowering artistic journey. You become the muse 
              as we create stunning visual poetry together—images that capture 
              elegance, freedom, and the art of feminine expression.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 sm:py-24 px-4 bg-background">
        <div className="max-w-5xl mx-auto">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-primary text-sm tracking-widest uppercase mb-3" data-testid="text-packages-label">Flying Dress · South Coast</p>
            <h2 className="font-serif text-3xl sm:text-4xl text-foreground" data-testid="text-packages-heading">Our Packages</h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              className="bg-card rounded-md shadow-sm border border-border p-8 flex flex-col"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              data-testid="card-wow-package"
            >
              <p className="text-primary text-xs tracking-widest uppercase mb-2">Flying Dress</p>
              <h3 className="font-serif text-2xl sm:text-3xl text-foreground">WOW Package</h3>
              <p className="text-3xl font-serif text-primary mt-2 mb-4">R2 000</p>
              <p className="text-muted-foreground text-sm italic mb-6">All included — your complete Flying Dress Experience</p>
              <ul className="space-y-3 text-foreground text-sm flex-1">
                <li className="flex items-start gap-2"><span className="text-primary mt-0.5">✦</span> Use of Flying Dress</li>
                <li className="flex items-start gap-2"><span className="text-primary mt-0.5">✦</span> 20–25 professionally edited photos</li>
                <li className="flex items-start gap-2"><span className="text-primary mt-0.5">✦</span> WOW effect photos by AI ✨</li>
                <li className="flex items-start gap-2"><span className="text-primary mt-0.5">✦</span> GlamBot-style cinematic video</li>
                <li className="flex items-start gap-2"><span className="text-primary mt-0.5">✦</span> 1 cinematic video (with drone-style movement)</li>
                <li className="flex items-start gap-2"><span className="text-primary mt-0.5">✦</span> 1 slow-motion video with music</li>
                <li className="flex items-start gap-2"><span className="text-primary mt-0.5">✦</span> Professional posing & creative direction</li>
                <li className="flex items-start gap-2 text-muted-foreground"><span className="mt-0.5">✦</span> Makeup by Nargis (by appointment, not included)</li>
              </ul>
              <div className="mt-8 pt-6 border-t border-border">
                <p className="text-xs tracking-widest uppercase text-muted-foreground mb-3">Bookings</p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <a href="https://wa.me/27607008521?text=Hi%20Irina!%20I%27d%20like%20to%20book%20the%20WOW%20Package." target="_blank" rel="noopener noreferrer" className="flex-1" data-testid="link-wow-whatsapp">
                    <Button className="w-full" size="sm" data-testid="button-wow-whatsapp">
                      WhatsApp: 060 700 8521
                    </Button>
                  </a>
                  <a href="https://instagram.com/livax75" target="_blank" rel="noopener noreferrer" className="flex-1" data-testid="link-wow-instagram">
                    <Button className="w-full" variant="outline" size="sm" data-testid="button-wow-instagram">
                      @livax75
                    </Button>
                  </a>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="bg-card rounded-md shadow-sm border border-border p-8 flex flex-col"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              data-testid="card-birthday-package"
            >
              <p className="text-primary text-xs tracking-widest uppercase mb-2">Flying Dress · by Irina</p>
              <h3 className="font-serif text-2xl sm:text-3xl text-foreground">Birthday Photoshoot</h3>
              <div className="flex items-baseline gap-3 mt-2 mb-4">
                <p className="text-3xl font-serif text-primary">R1 500</p>
                <span className="text-muted-foreground text-sm">| 1 Hour</span>
              </div>
              <ul className="space-y-3 text-foreground text-sm flex-1">
                <li className="flex items-start gap-2"><span className="text-primary mt-0.5">✦</span> 20–25 edited high-resolution photos</li>
                <li className="flex items-start gap-2"><span className="text-primary mt-0.5">✦</span> Edited birthday song — a custom song created for your video</li>
                <li className="flex items-start gap-2"><span className="text-primary mt-0.5">✦</span> Choice of location (beach / garden / urban / home)</li>
                <li className="flex items-start gap-2"><span className="text-primary mt-0.5">✦</span> Creative direction matching your birthday theme</li>
              </ul>
              <p className="text-muted-foreground text-sm mt-4 italic">Delivery in 3–5 days</p>

              <div className="mt-8 pt-6 border-t border-border">
                <p className="text-xs tracking-widest uppercase text-muted-foreground mb-3">Bookings</p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <a href="https://wa.me/27607008521?text=Hi%20Irina!%20I%27d%20like%20to%20book%20the%20Birthday%20Photoshoot." target="_blank" rel="noopener noreferrer" className="flex-1" data-testid="link-birthday-whatsapp">
                    <Button className="w-full" size="sm" data-testid="button-birthday-whatsapp">
                      WhatsApp: 060 700 8521
                    </Button>
                  </a>
                  <a href="https://instagram.com/livax75" target="_blank" rel="noopener noreferrer" className="flex-1" data-testid="link-birthday-instagram">
                    <Button className="w-full" variant="outline" size="sm" data-testid="button-birthday-instagram">
                      @livax75
                    </Button>
                  </a>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-border">
                <p className="text-xs tracking-widest uppercase text-muted-foreground mb-2">Optional Add-on</p>
                <div className="bg-secondary/50 rounded-md p-4">
                  <p className="font-serif text-lg text-foreground">Professional Makeup by Nargis</p>
                  <p className="text-primary font-serif text-xl mt-1">R700</p>
                  <div className="flex flex-col sm:flex-row gap-2 mt-3">
                    <a href="https://wa.me/27791054286?text=Hi%20Nargis!%20I%27d%20like%20to%20book%20makeup%20for%20a%20birthday%20photoshoot." target="_blank" rel="noopener noreferrer" data-testid="link-nargis-whatsapp">
                      <Button variant="outline" size="sm" data-testid="button-nargis-whatsapp">
                        WhatsApp: 079 105 4286
                      </Button>
                    </a>
                    <a href="https://instagram.com/Nargismua" target="_blank" rel="noopener noreferrer" data-testid="link-nargis-instagram">
                      <Button variant="outline" size="sm" data-testid="button-nargis-instagram">
                        @Nargismua
                      </Button>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28 px-4 bg-accent/30">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2 
            className="font-serif text-3xl sm:text-4xl text-foreground"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            Create Something Beautiful
          </motion.h2>
          <motion.p 
            className="mt-4 text-muted-foreground max-w-xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Let's discuss your vision and plan an unforgettable photography experience.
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
