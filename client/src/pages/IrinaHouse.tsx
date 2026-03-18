import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Heart, Sparkles, Leaf, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/Layout";
import yogaHero from "@assets/704720598_1773817071761.jpg";
import yoga1 from "@assets/427437507_1773818619436.jpg";
import yoga2 from "@assets/449291016_1773818619438.jpg";
import yoga3 from "@assets/545588686_1773818640486.jpg";
import userYoga1 from "@assets/449292917_1773818935205.jpg";
import userYoga2 from "@assets/545588685_1773818987272.jpg";

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: "easeOut" }
};

const offerings = [
  {
    icon: Heart,
    title: "Vinyasa Flow",
    description: "Dynamic, breath-synchronized movement that builds strength and flexibility while calming the mind."
  },
  {
    icon: Sparkles,
    title: "Restorative Yoga",
    description: "Gentle, nurturing practice focused on deep relaxation and healing through supported postures."
  },
  {
    icon: Leaf,
    title: "Mindfulness & Meditation",
    description: "Cultivate inner peace and awareness through guided meditation and breathing practices."
  }
];

export default function IrinaHouse() {
  const whatsappUrl = `https://wa.me/27607008521?text=${encodeURIComponent("Hello! I would like to enquire about yoga classes at Irina House.")}`;
  const bookingUrl = "https://www.booking.com/Share-IeWwu3C";

  return (
    <Layout>
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${yogaHero})` }}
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
            Yoga Studio
          </motion.p>
          <motion.h1 
            className="font-serif text-5xl sm:text-6xl md:text-7xl text-white tracking-wide"
            variants={fadeInUp}
          >
            Irina House
          </motion.h1>
          <motion.p 
            className="mt-6 text-lg text-white/90 font-light max-w-xl mx-auto"
            variants={fadeInUp}
          >
            A sanctuary for wellness, connection, and inner peace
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
              The Philosophy
            </h2>
            <p className="mt-6 text-muted-foreground text-lg leading-relaxed max-w-2xl mx-auto">
              At Irina House, we believe in the transformative power of mindful movement. 
              Our practice honors the connection between body, breath, and spirit, 
              creating a space where you can explore your inner strength and find 
              moments of stillness in our busy world.
            </p>
            <p className="mt-4 text-muted-foreground text-lg leading-relaxed max-w-2xl mx-auto">
              Every class is an invitation to move with intention, breathe with awareness, 
              and connect with the feminine energy that resides within all of us.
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
            Our Offerings
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-8">
            {offerings.map((offering, index) => (
              <motion.div
                key={offering.title}
                className="text-center p-8 bg-background rounded-md shadow-sm"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
              >
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 text-primary mb-6">
                  <offering.icon className="h-6 w-6" />
                </div>
                <h3 className="font-serif text-xl text-foreground mb-3">{offering.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{offering.description}</p>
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
            The Space
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-6">
            {[yoga1, yoga2, yoga3].map((image, index) => (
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
                  alt={`Irina House yoga studio ${index + 1}`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </motion.div>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-6 mt-6">
            {[userYoga1, userYoga2].map((image, index) => (
              <motion.div
                key={`user-${index}`}
                className="aspect-[4/3] overflow-hidden rounded-md"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.15 }}
              >
                <img 
                  src={image} 
                  alt={`Irina House yoga experience ${index + 1}`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </motion.div>
            ))}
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
            Begin Your Journey
          </motion.h2>
          <motion.p 
            className="mt-4 text-muted-foreground max-w-xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Ready to experience the transformative power of yoga? 
            Reach out to learn more about our classes and schedule, or book your stay with us.
          </motion.p>
          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <a href={bookingUrl} target="_blank" rel="noopener noreferrer">
              <Button size="lg" data-testid="button-yoga-booking">
                <Calendar className="mr-2 h-4 w-4" />
                Book on Booking.com
              </Button>
            </a>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              <Button size="lg" variant="outline" data-testid="button-yoga-whatsapp">
                WhatsApp to Book
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </a>
            <Link href="/contact">
              <Button size="lg" variant="ghost" data-testid="button-yoga-enquire">
                Enquire Now
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
