"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import TimelineEnhanced from "./timeline-enhanced"

const skillsData = {
  Languages: [
    { name: "Python", proficiency: 95 },
    { name: "TypeScript", proficiency: 90 },
    { name: "Java", proficiency: 85 },
    { name: "JavaScript", proficiency: 85 },
    { name: "SQL", proficiency: 80 },
    { name: "C#", proficiency: 75 },
    { name: "C++", proficiency: 70 },
    { name: "Bash", proficiency: 70 },
  ],
  "Frameworks & Libraries": [
    { name: "FastAPI", proficiency: 90 },
    { name: "NestJS", proficiency: 85 },
    { name: "React.js", proficiency: 90 },
    { name: "Vue.js", proficiency: 85 },
    { name: "Spring Boot", proficiency: 80 },
    { name: "TensorFlow", proficiency: 75 },
    { name: "PyTorch", proficiency: 70 },
  ],
  "LLM & GenAI": [
    { name: "OpenAI API", proficiency: 90 },
    { name: "LangChain", proficiency: 85 },
    { name: "LlamaIndex", proficiency: 80 },
    { name: "Hugging Face", proficiency: 80 },
    { name: "RAG", proficiency: 85 },
    { name: "Embeddings", proficiency: 80 },
  ],
  "APIs & Web Services": [
    { name: "REST", proficiency: 95 },
    { name: "GraphQL", proficiency: 85 },
    { name: "WebSockets", proficiency: 80 },
    { name: "gRPC", proficiency: 75 },
    { name: "JWT/OAuth2", proficiency: 85 },
  ],
  Databases: [
    { name: "PostgreSQL", proficiency: 90 },
    { name: "MongoDB", proficiency: 85 },
    { name: "Redis", proficiency: 80 },
    { name: "Elasticsearch", proficiency: 75 },
    { name: "SQL Server", proficiency: 80 },
    { name: "DynamoDB", proficiency: 70 },
  ],
  "Cloud & DevOps": [
    { name: "AWS", proficiency: 85 },
    { name: "Docker", proficiency: 90 },
    { name: "Kubernetes", proficiency: 80 },
    { name: "Terraform", proficiency: 75 },
    { name: "GitHub Actions", proficiency: 85 },
  ],
}

export default function AboutMe() {
  return (
    <section id="about" className="py-16 bg-gradient-to-b from-black to-gray-900 relative">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-violet-500/5 rounded-full blur-3xl"></div>
      </div>
      <div className="container px-4 mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="space-y-16"
        >
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] items-start">
            <div className="space-y-8">
              <div className="max-w-2xl">
                <h2 className="section-heading">
                  <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-violet-500">
                    About Me
                  </span>
                </h2>
                <p className="mt-6 text-lg leading-8 text-slate-300">
                  Senior Software Developer with 8+ years of experience delivering enterprise-grade applications, scalable platform architectures, and modern web solutions.
                </p>
                <p className="mt-4 text-slate-400">
                  I build production-ready systems using TypeScript, React, Node.js, Spring Boot, and cloud-native infrastructure, focusing on reliability, performance, and clean delivery.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="glass-card p-6">
                  <p className="text-sm uppercase tracking-[0.24em] text-cyan-300">Name</p>
                  <p className="mt-3 text-white">Bartosz Kiwerski</p>
                </div>
                <div className="glass-card p-6">
                  <p className="text-sm uppercase tracking-[0.24em] text-cyan-300">Location</p>
                  <p className="mt-3 text-white">Warsaw, Mazowieckie, Poland</p>
                </div>
                <div className="glass-card p-6">
                  <p className="text-sm uppercase tracking-[0.24em] text-cyan-300">Phone</p>
                  <p className="mt-3 text-white">Available on request</p>
                </div>
                <div className="glass-card p-6">
                  <p className="text-sm uppercase tracking-[0.24em] text-cyan-300">Email</p>
                  <p className="mt-3 text-white">bartoszkiwerski@outlook.com</p>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <div className="glass-card p-6 text-center">
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Clean Code</p>
                  <p className="mt-3 text-white font-semibold">Maintainable systems</p>
                </div>
                <div className="glass-card p-6 text-center">
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-400">System Design</p>
                  <p className="mt-3 text-white font-semibold">Reliable architectures</p>
                </div>
                <div className="glass-card p-6 text-center">
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-400">AI Integrations</p>
                  <p className="mt-3 text-white font-semibold">Smart automation</p>
                </div>
                <div className="glass-card p-6 text-center">
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Scalability</p>
                  <p className="mt-3 text-white font-semibold">High-performance apps</p>
                </div>
              </div>
            </div>

            <div className="glass-card p-6">
              <div className="glass-panel overflow-hidden rounded-[1.75rem] border border-white/10 bg-slate-900/80">
                <div className="relative h-[420px] w-full">
                  <Image src="/logo.png" alt="Profile image" fill className="object-cover" />
                </div>
              </div>

              <div className="mt-6 grid gap-4">
                <div className="glass-card p-6">
                  <p className="text-sm uppercase tracking-[0.24em] text-cyan-300">What I Do</p>
                  <div className="mt-5 space-y-4">
                    <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                      <p className="text-white font-semibold">Backend Development</p>
                      <p className="text-slate-400 text-sm mt-2">Building resilient APIs and services for modern platforms.</p>
                    </div>
                    <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                      <p className="text-white font-semibold">AI & Machine Learning</p>
                      <p className="text-slate-400 text-sm mt-2">Designing intelligent systems and automation workflows.</p>
                    </div>
                    <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                      <p className="text-white font-semibold">Cloud & DevOps</p>
                      <p className="text-slate-400 text-sm mt-2">Deploying scalable applications on cloud-native infrastructure.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-16">
            <div>
              <h3 className="section-heading mb-12">
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-violet-500">
                  Professional Journey
                </span>
              </h3>
              <TimelineEnhanced />
            </div>

            <div>
              <h3 className="section-heading mb-8">
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-violet-500">
                  Education & Certifications
                </span>
              </h3>
              <div className="grid gap-6 lg:grid-cols-2 mb-12">
                <div className="glass-card p-6">
                  <p className="text-sm uppercase tracking-[0.24em] text-cyan-300">Education</p>
                  <div className="mt-4 space-y-5 text-slate-300">
                    <div>
                      <p className="font-semibold text-white">WIT Academy</p>
                      <p className="text-sm text-slate-400">Master of Engineering - MEng, Information Technology Project Management</p>
                      <p className="text-xs uppercase tracking-[0.3em] text-slate-500 mt-2">2019 – 2021</p>
                    </div>
                    <div>
                      <p className="font-semibold text-white">Polish-Japanese Academy of Information Technology</p>
                      <p className="text-sm text-slate-400">Bachelor of Engineering - BE, Computer Science</p>
                      <p className="text-xs uppercase tracking-[0.3em] text-slate-500 mt-2">2015 – 2019</p>
                    </div>
                  </div>
                </div>
                <div className="glass-card p-6">
                  <p className="text-sm uppercase tracking-[0.24em] text-cyan-300">Certifications</p>
                  <div className="mt-4 space-y-5 text-slate-300">
                    <div>
                      <p className="font-semibold text-white">RxJS, NgRx</p>
                      <p className="text-sm text-slate-400">Bottega IT Minds</p>
                      <p className="text-xs uppercase tracking-[0.3em] text-slate-500 mt-2">Issued Jun 2019</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="section-heading mb-8">
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-violet-500">
                  Skills & Expertise
                </span>
              </h3>
              <div className="grid gap-8 md:grid-cols-3">
                {Object.entries(skillsData).map(([category, skills]) => (
                  <motion.div
                    key={category}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="glass-card p-6 hover:border-cyan-400/50 transition-all duration-300"
                  >
                    <h4 className="text-xl font-semibold text-cyan-300 mb-4">{category}</h4>
                    <div className="space-y-3">
                      {skills.map((skill) => (
                        <SkillBar key={skill.name} name={skill.name} proficiency={skill.proficiency} />
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

interface SkillBarProps {
  name: string
  proficiency: number
}

function SkillBar({ name, proficiency }: SkillBarProps) {
  return (
    <div className="mb-4">
      <div className="flex justify-between text-sm text-slate-300 mb-2">
        <span>{name}</span>
        <span>{proficiency}%</span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
        <div className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-violet-500" style={{ width: `${proficiency}%` }} />
      </div>
    </div>
  )
}

