"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { MessageCircle } from "lucide-react"

export function WhatsAppButton() {
  return (
    <motion.div
      className="fixed bottom-6 right-6 z-50"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ 
        delay: 1,
        type: "spring",
        stiffness: 200,
        damping: 15
      }}
    >
      {/* Pulse ring animation */}
      <motion.div
        className="absolute inset-0 rounded-full bg-[#25D366]"
        animate={{
          scale: [1, 1.5, 1.5],
          opacity: [0.5, 0, 0]
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeOut"
        }}
      />
      
      {/* Second pulse ring with delay */}
      <motion.div
        className="absolute inset-0 rounded-full bg-[#25D366]"
        animate={{
          scale: [1, 1.5, 1.5],
          opacity: [0.5, 0, 0]
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeOut",
          delay: 1
        }}
      />
      
      <Link
        href="https://wa.me/5511999999999?text=Olá! Gostaria de mais informações sobre os serviços de contabilidade."
        target="_blank"
        aria-label="Contato via WhatsApp"
      >
        <motion.div
          className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg"
          whileHover={{ 
            scale: 1.1,
            boxShadow: "0 10px 30px -10px rgba(37, 211, 102, 0.5)"
          }}
          whileTap={{ scale: 0.9 }}
          animate={{
            y: [0, -5, 0]
          }}
          transition={{
            y: {
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }
          }}
        >
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{
              duration: 0.5,
              repeat: Infinity,
              repeatDelay: 3
            }}
          >
            <MessageCircle className="h-7 w-7" fill="currentColor" />
          </motion.div>
        </motion.div>
      </Link>
      
      {/* Tooltip */}
      <motion.div
        className="absolute right-full mr-3 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-lg bg-foreground px-3 py-2 text-sm text-background shadow-lg"
        initial={{ opacity: 0, x: 10 }}
        animate={{ opacity: [0, 1, 1, 0], x: [10, 0, 0, 10] }}
        transition={{
          duration: 4,
          repeat: Infinity,
          repeatDelay: 5,
          times: [0, 0.1, 0.9, 1]
        }}
      >
        Precisa de ajuda?
        <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-full border-8 border-transparent border-l-foreground" />
      </motion.div>
    </motion.div>
  )
}
