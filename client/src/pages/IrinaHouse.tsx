import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Waves, Sun, Coffee, Flower2, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/Layout";
import heroImg from "@assets/704720598_1773817071761.jpg";
import img1 from "@assets/427437507_1773818619436.jpg";
import img2 from "@assets/449291016_1773818619438.jpg";
import img3 from "@assets/545588686_1773818640486.jpg";
import img4 from "@assets/449292917_1773818935205.jpg";
import img5 from "@assets/545588685_1773818987272.jpg";

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: "easeOut" }
};

const features = [
  {
    icon: Waves,
    title: "Ocean Views",
    description: "Wake up to the sound of waves and breathtaking views of the South Coast coastline from your private guest house."
  },
  {
    icon: Sun,
    title: "Two Private Guest Houses",
    description: "Choose between a spacious 2-bedroom guest house or a cosy 1-bedroom unit — both beautifully furnished and fully self-catering."
  },
  {
    icon: Coffee,
    title: "Relaxed Coastal Living",
    description: "Enjoy the pool, lush gardens, and outdoor spaces — everything you need for a peaceful holiday by the sea."
  }
];

export default function IrinaHouse() {
  const whatsappUrl = `https://wa.me/27607008521?text=${encodeURIComponent("Hello! I would like to enquire about booking a stay at Irina House.")}`;
  const bookingUrl = "https://www.booking.com/Share-IeWwu3C";

  return (
    <Layout>
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImg})` }}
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
            Coastal Guest Houses · South Coast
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
            Your private coastal retreat — where relaxation meets the ocean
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
            <h2 className="font-serif text-3xl sm:text-4xl text-foreground" data-testid="text-welcome-heading">
              Welcome to Irina House
            </h2>
            <p className="mt-6 text-muted-foreground text-lg leading-relaxed max-w-2xl mx-auto">
              Nestled along the beautiful South Coast, Irina House offers two private, 
              self-catering guest houses — a spacious 2-bedroom unit and a cosy 1-bedroom 
              unit — perfect for couples, families, or anyone looking for a 
              peaceful escape by the sea.
            </p>
            <p className="mt-4 text-muted-foreground text-lg leading-relaxed max-w-2xl mx-auto">
              Enjoy ocean views, a sparkling pool, lush gardens, and the warm 
              hospitality of coastal living. Whether you're here for a weekend 
              getaway or a longer holiday, our guest houses are your home away 
              from home — calm, comfortable, and just steps from the coast.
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
            data-testid="text-features-heading"
          >
            What Awaits You
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                className="text-center p-8 bg-background rounded-md shadow-sm"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                data-testid={`card-feature-${index}`}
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
            data-testid="text-gallery-heading"
          >
            The Property
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-6">
            {[img1, img2, img3].map((image, index) => (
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
                  alt={`Irina House guest accommodation ${index + 1}`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  data-testid={`img-property-${index + 1}`}
                />
              </motion.div>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-6 mt-6">
            {[img4, img5].map((image, index) => (
              <motion.div
                key={`room-${index}`}
                className="aspect-[4/3] overflow-hidden rounded-md"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.15 }}
              >
                <img 
                  src={image} 
                  alt={`Irina House interior ${index + 1}`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  data-testid={`img-interior-${index + 1}`}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24 px-4 bg-card">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 text-primary mb-6">
              <Flower2 className="h-6 w-6" />
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl text-foreground" data-testid="text-yoga-heading">
              Complimentary Yoga
            </h2>
            <p className="mt-4 text-muted-foreground text-lg leading-relaxed max-w-2xl mx-auto">
              As a guest at Irina House, you're welcome to enjoy complimentary yoga sessions 
              during your stay. Start your morning with gentle movement and ocean air — 
              the perfect way to unwind on holiday.
            </p>
            <p className="mt-3 text-muted-foreground italic">
              Available by arrangement — just let us know when you book.
            </p>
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
            data-testid="text-booking-heading"
          >
            Book Your Stay
          </motion.h2>
          <motion.p 
            className="mt-4 text-muted-foreground max-w-xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Ready for a coastal escape? Book your guest house directly 
            or get in touch to plan your perfect stay.
          </motion.p>
          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <a href={bookingUrl} target="_blank" rel="noopener noreferrer" data-testid="link-booking">
              <Button size="lg" data-testid="button-house-booking">
                <Calendar className="mr-2 h-4 w-4" />
                Book on Booking.com
              </Button>
            </a>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" data-testid="link-house-whatsapp">
              <Button size="lg" variant="outline" data-testid="button-house-whatsapp">
                WhatsApp to Book
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </a>
            <Link href="/contact">
              <Button size="lg" variant="ghost" data-testid="button-house-enquire">
                Enquire Now
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
