"use client"

import { motion } from "framer-motion"
import { Calendar, MapPin, Briefcase, ChevronRight } from "lucide-react"

interface TimelineItem {
  id: number
  company: string
  role: string
  period: string
  location: string
  type: string
  skills: string[]
  highlights: string[]
}

const timelineData: TimelineItem[] = [
  {
    id: 1,
    company: "EG A/S",
    role: "Senior Software Developer",
    period: "Nov 2024 – Present",
    location: "Warsaw, Poland",
    type: "Self-employed",
    skills: ["TypeScript", "React.js", "NestJS", "AWS", "Microservices", "AI"],
    highlights: [
      "Lead delivery of enterprise-grade applications and platform enhancements",
      "Design scalable backend services with cloud-native infrastructure",
      "Mentor engineering teams and improve development workflows",
    ],
  },
  {
    id: 2,
    company: "EG A/S",
    role: "Software Developer",
    period: "Jan 2022 – Nov 2024",
    location: "Warsaw, Poland",
    type: "Self-employed",
    skills: ["Java", "Spring Boot", "React.js", "Docker", "SQL", "CI/CD"],
    highlights: [
      "Delivered full-stack solutions for client-facing platforms",
      "Developed REST APIs and optimized data access layers",
      "Implemented automated deployments and testing pipelines",
    ],
  },
  {
    id: 3,
    company: "EG A/S",
    role: "Junior Software Developer",
    period: "Mar 2020 – Dec 2021",
    location: "Warsaw, Poland",
    type: "Self-employed",
    skills: ["JavaScript", "Node.js", "React", "PostgreSQL", "NoSQL", "Agile"],
    highlights: [
      "Supported development of web applications and backend services",
      "Collaborated with clients on product requirements and feature delivery",
      "Contributed to code quality and continuous improvement efforts",
    ],
  },
  {
    id: 4,
    company: "KMD Poland",
    role: "Junior Full Stack Developer",
    period: "Oct 2018 – Mar 2020",
    location: "Warsaw, Poland",
    type: "Self-employed",
    skills: ["Java", "Angular", "Spring", "REST", "SQL", "Git"],
    highlights: [
      "Developed internal tools and customer-facing web applications",
      "Worked closely with senior engineers on architecture design",
      "Improved application performance and operational stability",
    ],
  },
  {
    id: 5,
    company: "KMD Poland",
    role: "Entry Level Full Stack Developer",
    period: "Apr 2018 – Sep 2018",
    location: "Warsaw, Poland",
    type: "Full-time",
    skills: ["HTML", "CSS", "JavaScript", "Angular", "Bootstrap", "SQL"],
    highlights: [
      "Delivered front-end features and assisted with QA tasks",
      "Learned full-stack development practices in a professional setting",
      "Contributed to team projects and agile delivery processes",
    ],
  },
]

export default function TimelineEnhanced() {
  return (
    <div className="w-full">
      <div className="relative">
        {/* Vertical center line for two-column timeline */}
        <div className="absolute left-1/2 hidden h-full w-[2px] -translate-x-1/2 bg-gradient-to-b from-cyan-400 via-blue-500 to-violet-500 md:block transform-gpu"></div>

        <div className="space-y-12">
          {timelineData.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true, margin: "-100px" }}
              className={`relative flex flex-col gap-6 md:${index % 2 === 0 ? "flex-row" : "flex-row-reverse"}`}
            >
                {/* Timeline dot (visible on md+) */}
                <div className="absolute left-1/2 top-8 hidden -translate-x-1/2 md:block z-10">
                  <motion.div
                    initial={{ scale: 0.5, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="relative"
                  >
                    <div className="absolute inset-0 animate-pulse rounded-full bg-cyan-400/50 blur-md h-4 w-4"></div>
                    <div className="h-4 w-4 rounded-full border-2 border-cyan-400 bg-slate-900"></div>
                  </motion.div>
                </div>

              {/* Content card (full width stacked) */}
              <div className="w-full">
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.3 }}
                  className="group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-slate-900/80 to-slate-900/40 p-6 shadow-lg shadow-black/20 backdrop-blur-sm hover:border-cyan-400/30 transition-all duration-300"
                >
                  {/* Gradient background effect */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-br from-cyan-500/10 to-violet-500/10 pointer-events-none"></div>

                  {/* Content */}
                  <div className="relative z-10 space-y-4">
                    {/* Header with status badge */}
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <Briefcase className="h-5 w-5 text-cyan-400 flex-shrink-0" />
                          <h3 className="text-xl font-bold text-white">{item.role}</h3>
                        </div>
                        <p className="text-cyan-300 font-semibold">{item.company}</p>
                      </div>
                      <span className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold whitespace-nowrap ${
                        item.type === "Freelancer"
                          ? "bg-amber-500/20 text-amber-300 border border-amber-500/30"
                          : "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                      }`}>
                        <span className={`h-2 w-2 rounded-full ${
                          item.type === "Freelancer" ? "bg-amber-400" : "bg-emerald-400"
                        }`}></span>
                        {item.type}
                      </span>
                    </div>

                    {/* Meta information */}
                    <div className="space-y-2 border-t border-white/10 pt-4">
                      <div className="flex items-center gap-2 text-sm text-slate-300">
                        <Calendar className="h-4 w-4 text-cyan-400/60 flex-shrink-0" />
                        <span>{item.period}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-slate-300">
                        <MapPin className="h-4 w-4 text-cyan-400/60 flex-shrink-0" />
                        <span>{item.location}</span>
                      </div>
                    </div>

                    {/* Highlights */}
                    <div className="space-y-2 border-t border-white/10 pt-4">
                      <p className="text-xs uppercase tracking-widest text-cyan-400/80 font-semibold">Key Achievements</p>
                      <ul className="space-y-2">
                        {item.highlights.map((highlight, idx) => (
                          <motion.li
                            key={idx}
                            initial={{ opacity: 0, x: -10 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.3, delay: 0.2 + idx * 0.1 }}
                            viewport={{ once: true }}
                            className="flex items-start gap-3 text-sm text-slate-300 group/item"
                          >
                            <span className="mt-1 h-1.5 w-1.5 min-w-fit rounded-full bg-cyan-400/60 group-hover/item:bg-cyan-400 transition-colors"></span>
                            <span>{highlight}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </div>

                    {/* Skills */}
                    <div className="border-t border-white/10 pt-4">
                      <p className="mb-3 text-xs uppercase tracking-widest text-cyan-400/80 font-semibold">Tech Stack</p>
                      <div className="flex flex-wrap gap-2">
                        {item.skills.map((skill, idx) => (
                          <motion.span
                            key={idx}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.3, delay: 0.3 + idx * 0.05 }}
                            className="inline-block rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-200 hover:border-cyan-400/60 hover:bg-cyan-500/20 transition-all"
                          >
                            {skill}
                          </motion.span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Hover arrow */}
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 opacity-0 transition-all group-hover:right-6 group-hover:opacity-100">
                    <ChevronRight className="h-5 w-5 text-cyan-400/50" />
                  </div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
