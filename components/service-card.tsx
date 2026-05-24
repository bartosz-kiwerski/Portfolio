"use client"

import type { ReactNode } from "react"
import { motion } from "framer-motion"

interface ServiceCardProps {
  icon: ReactNode
  title: string
  description: string
}

export default function ServiceCard({ icon, title, description }: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
      className="group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-slate-900/80 to-slate-900/40 p-8 shadow-lg shadow-black/20 backdrop-blur-sm hover:border-cyan-400/30 transition-all duration-300"
    >
      {/* Gradient background effect */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-br from-cyan-500/10 to-violet-500/10 pointer-events-none"></div>

      {/* Animated background orb */}
      <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-cyan-500/10 blur-3xl group-hover:bg-cyan-500/20 transition-all duration-300"></div>

      {/* Content */}
      <div className="relative z-10">
        {/* Icon container */}
        <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/20 to-violet-500/20 p-3 ring-1 ring-cyan-400/30 group-hover:ring-cyan-400/60 group-hover:bg-cyan-500/30 transition-all duration-300">
          {icon}
        </div>

        {/* Title */}
        <h3 className="mb-4 text-xl font-bold text-white group-hover:text-cyan-300 transition-colors duration-300">
          {title}
        </h3>

        {/* Description */}
        <p className="text-slate-400 group-hover:text-slate-300 transition-colors duration-300 leading-relaxed">
          {description}
        </p>

        {/* Animated arrow */}
        <motion.div
          initial={{ x: 0, opacity: 0 }}
          whileHover={{ x: 4, opacity: 1 }}
          className="mt-6 inline-block text-cyan-400/50 group-hover:text-cyan-400 transition-colors"
        >
          <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </motion.div>
      </div>

      {/* Border animation on hover */}
      <div className="absolute inset-0 rounded-2xl border border-transparent group-hover:border-cyan-400/20 group-hover:shadow-lg group-hover:shadow-cyan-500/20 transition-all duration-300 pointer-events-none"></div>
    </motion.div>
  )
}
