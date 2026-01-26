import { motion } from "framer-motion";
import { SiWhatsapp } from "react-icons/si";

const WHATSAPP_NUMBER = "+27607008521";
const WHATSAPP_MESSAGE = "Hello! I would like to make an enquiry about Irina Studio.";

export function WhatsAppButton() {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        position: 'fixed',
        bottom: '1.5rem',
        right: '1.5rem',
        zIndex: 50,
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
        backgroundColor: '#25D366',
        color: 'white',
        borderRadius: '9999px',
        paddingLeft: '1.25rem',
        paddingRight: '1rem',
        paddingTop: '0.75rem',
        paddingBottom: '0.75rem',
        boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.15), 0 8px 10px -6px rgba(0, 0, 0, 0.1)',
        textDecoration: 'none',
      }}
      initial={{ scale: 0, opacity: 0, x: 100 }}
      animate={{ scale: 1, opacity: 1, x: 0 }}
      transition={{ delay: 1.2, type: "spring", stiffness: 150, damping: 15 }}
      whileHover={{ scale: 1.03, boxShadow: '0 15px 30px -5px rgba(0, 0, 0, 0.2)' }}
      whileTap={{ scale: 0.97 }}
      data-testid="button-whatsapp"
    >
      <span style={{ fontSize: '0.875rem', fontWeight: 500, whiteSpace: 'nowrap' }}>
        Chat with us
      </span>
      <div style={{ position: 'relative' }}>
        <SiWhatsapp style={{ width: '1.25rem', height: '1.25rem' }} />
        <span 
          style={{
            position: 'absolute',
            top: '-4px',
            right: '-4px',
            width: '10px',
            height: '10px',
            backgroundColor: 'white',
            borderRadius: '9999px',
            animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
          }}
        />
      </div>
    </motion.a>
  );
}
