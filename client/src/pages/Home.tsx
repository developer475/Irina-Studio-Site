import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SiInstagram } from "react-icons/si";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/Layout";
import heroMain from "@/assets/images/hero-main.png";
import yogaHero from "@assets/704720598_1773817071761.jpg";
import floatingDressHero from "@assets/Facetune_13-11-2025-19-52-04_1770704092436.jpg";

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: "easeOut" },
};

const stagger = {
  animate: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

export default function Home() {
  return (
    <Layout>
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroMain})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/50" />
        </div>

        <motion.div
          className="relative z-10 text-center px-4 max-w-4xl mx-auto"
          initial="initial"
          animate="animate"
          variants={stagger}
        >
          <motion.h1
            className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-white tracking-wide leading-tight"
            variants={fadeInUp}
          >
            Irina Studio
          </motion.h1>
          <motion.p
            className="mt-6 text-lg sm:text-xl text-white/90 font-light tracking-wide max-w-2xl mx-auto"
            variants={fadeInUp}
          >
            A coastal space for movement, art, and feminine expression
          </motion.p>
          <motion.div
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
            variants={fadeInUp}
          >
            <Link href="/contact">
              <Button
                size="lg"
                className="min-w-[180px] bg-white/90 text-foreground hover:bg-white"
                data-testid="button-hero-contact"
              >
                Get in Touch
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
        >
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
            <motion.div
              className="w-1 h-2 bg-white/70 rounded-full"
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </section>

      <section className="py-20 sm:py-28 px-4 bg-background">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2
            className="font-serif text-3xl sm:text-4xl md:text-5xl text-foreground"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            A Coastal Lifestyle Brand
          </motion.h2>
          <motion.p
            className="mt-6 text-muted-foreground text-lg leading-relaxed max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Irina Studio is a coastal lifestyle brand where movement meets art,
            wellness meets beauty, and home meets creativity. We celebrate
            balance, femininity, and calm luxury through yoga and fine-art
            photography.
          </motion.p>
        </div>
      </section>

      <section className="py-16 sm:py-24 px-4 bg-card">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            <motion.div
              className="group relative overflow-hidden rounded-md"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <Link href="/irina-house">
                <div className="cursor-pointer">
                  <div className="aspect-[4/5] overflow-hidden rounded-md">
                    <img
                      src={yogaHero}
                      alt="Irina House Yoga Studio"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="mt-6">
                    <h3
                      className="font-serif text-2xl sm:text-3xl text-foreground"
                      data-testid="text-yoga-title"
                    >
                      Irina House
                    </h3>
                    <p className="mt-2 text-muted-foreground">Yoga Studio</p>
                    <p className="mt-4 text-muted-foreground leading-relaxed">
                      A sanctuary for wellness and movement. Discover balance,
                      strength, and inner peace through our mindful yoga
                      practice.
                    </p>
                    <div className="mt-6 flex items-center text-primary font-medium">
                      <span>Explore</span>
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>

            <motion.div
              className="group relative overflow-hidden rounded-md"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <Link href="/irina-floating-dress">
                <div className="cursor-pointer">
                  <div className="aspect-[4/5] overflow-hidden rounded-md">
                    <img
                      src={floatingDressHero}
                      alt="Irina Floating Dress Photography"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="mt-6">
                    <h3
                      className="font-serif text-2xl sm:text-3xl text-foreground"
                      data-testid="text-photography-title"
                    >
                      Irina Floating Dress
                    </h3>
                    <p className="mt-2 text-muted-foreground">Photography</p>
                    <p className="mt-4 text-muted-foreground leading-relaxed">
                      Fine-art photography that captures ethereal beauty and
                      feminine elegance through the art of floating dress
                      imagery.
                    </p>
                    <div className="mt-6 flex items-center text-primary font-medium">
                      <span>Explore</span>
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28 px-4 bg-background">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2
            className="font-serif text-3xl sm:text-4xl text-foreground"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            Follow Our Journey
          </motion.h2>
          <motion.p
            className="mt-4 text-muted-foreground"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Join us on Instagram for inspiration and behind-the-scenes moments
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <a
              href="https://www.instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 mt-8 text-foreground hover:text-primary transition-colors"
              data-testid="link-instagram-home"
            >
              <SiInstagram className="h-6 w-6" />
              <span className="font-medium">@irinastudio</span>
            </a>
          </motion.div>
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
            Ready to Begin?
          </motion.h2>
          <motion.p
            className="mt-4 text-muted-foreground max-w-xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Whether you're seeking wellness through yoga or artistic expression
            through photography, we'd love to hear from you.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Link href="/contact">
              <Button
                size="lg"
                className="mt-8"
                data-testid="button-cta-contact"
              >
                Get in Touch
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
