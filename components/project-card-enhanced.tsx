"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { ArrowUpRight } from "lucide-react"

interface ProjectCardProps {
  title: string
  description: string
  image: string
  tags?: string[]
  stacks?: string[]
  site?: string
  url?: string
}

export default function ProjectCardEnhanced({
  title,
  description,
  image,
  tags = [],
  stacks = [],
  site = "#",
  url = "#",
}: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
      className="group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-slate-900/80 to-slate-900/40 shadow-lg shadow-black/20 backdrop-blur-sm hover:border-cyan-400/30 transition-all duration-300"
    >
      {/* Image container */}
      <div className="relative h-56 overflow-hidden border-b border-white/10">
        <Image
          src={image}
          alt={title}
          fill
          sizes="(min-width: 1024px) 33vw, 100vw"
          className="object-cover group-hover:scale-110 transition-transform duration-500"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-slate-900/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

        {/* View button on hover */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileHover={{ opacity: 1, scale: 1 }}
          className="absolute inset-0 flex items-center justify-center"
        >
        </motion.div>
      </div>

      {/* Content container */}
      <div className="p-6">
        {/* Title */}
        <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-300 transition-colors duration-300">
          {title}
        </h3>

        {/* Description */}
        <p className="text-slate-400 group-hover:text-slate-300 transition-colors duration-300 text-sm leading-relaxed mb-4">
          {description}
        </p>

        {/* Tech Stacks */}
        {stacks.length > 0 && (
          <div className="mb-4">
            <p className="text-xs uppercase tracking-wider text-slate-500 font-semibold mb-2">Tech Stack</p>
            <div className="flex flex-wrap gap-1.5">
              {stacks.map((stack, idx) => (
                <span
                  key={idx}
                  className="inline-block rounded-full border border-violet-400/30 bg-violet-500/10 px-2.5 py-1 text-xs font-medium text-violet-200 hover:border-violet-400/60 hover:bg-violet-500/20 transition-all"
                >
                  {stack}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Tags */}
        {tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {tags.map((tag, idx) => (
              <motion.span
                key={idx}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className="inline-block rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-200 hover:border-cyan-400/60 hover:bg-cyan-500/20 transition-all"
              >
                {tag}
              </motion.span>
            ))}
          </div>
        )}
      </div>

      {/* Gradient hover effect */}
      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-br from-cyan-500/10 to-violet-500/10 pointer-events-none"></div>
    </motion.div>
  )
}
