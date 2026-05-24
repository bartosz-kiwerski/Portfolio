"use client"

import type { ChangeEvent, FormEvent } from "react"
import Image from 'next/image';
import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import {
  Github,
  Linkedin,
  Mail,
  FileText,
  Blocks,
  Cpu,
  Braces,
  MessageSquare,
  Layout,
  Palette,
  Server,
  UploadCloud,
  Database,
  Bell,
  Activity,
} from "lucide-react"
import { Link as ScrollLink } from "react-scroll"
import Navbar from "@/components/navbar"
import SocialIcon from "@/components/social-icon"
import { Button } from "@/components/ui/button"
import AboutMe from "@/components/about-me"
import Loading from "@/components/loading"
import InteractiveShapes from "@/components/InteractiveShapes"
import AnimatedBoxes from "@/components/AnimatedBoxes"
import Dynamic3DBackground from "@/components/dynamic-3d-background"
import ServiceCard from "@/components/service-card"
import ProjectCardEnhanced from "@/components/project-card-enhanced"
// Project screenshots: place your screenshots into `public/projects/`.
// Example filenames: /projects/project-1.png .. /projects/project-12.png
// Update these constants if you use different names.
const a1 = "/projects/project-1.png";
const a2 = "/projects/project-2.png";
const a3 = "/projects/project-3.png";
const a4 = "/projects/project-4.png";
const a5 = "/projects/project-5.png";
const a6 = "/projects/project-6.png";
const a7 = "/projects/project-7.png";
const a8 = "/projects/project-8.png";
const a9 = "/projects/project-9.png";
const a10 = "/projects/project-10.png";
const a11 = "/projects/project-11.png";
const a12 = "/projects/project-12.png";
export default function Home() {
  interface ContactFormData {
    name: string
    email: string
    message: string
  }

  const [mounted, setMounted] = useState(false)
  const [loading, setLoading] = useState(true)
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    message: "",
  })

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  useEffect(() => {
    setMounted(true)
    const timer = setTimeout(() => {
      setLoading(false)
    }, 2000) // Show loading for 2 seconds

    return () => clearTimeout(timer)
  }, [])

  if (!mounted) return null
  if (loading) return <Loading />

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const { name, email, message } = formData
    // Open user's email client with prefilled subject and body
    const to = "bartoszkiwerski@outlook.com" // change recipient if needed
    const subject = encodeURIComponent(`Portfolio contact from ${name}`)
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)
    const mailto = `mailto:${to}?subject=${subject}&body=${body}`
    window.location.href = mailto
  }
  const cardsData = [
    {
      id: 1,
      url: "https://github.com",
      title: "Enterprise AI Document Processing Platform",
      description: "A microservices-based platform for intelligent document extraction, OCR, and data analysis using machine learning. Features real-time processing, batch operations, and RESTful APIs for enterprise clients.",
      image: a12,
      site: "https://github.com",
      stacks: ["Python", "FastAPI", "OpenAI", "PostgreSQL", "Docker", "Redis", "AWS"],
      tags: ["AI/ML", "Microservices", "Enterprise"],
    },
    {
      id: 2,
      url: "https://github.com",
      title: "Real-Time Collaborative Code Editor",
      description: "A VS Code-like web-based IDE with real-time collaboration using WebSockets. Supports multiple programming languages, syntax highlighting, live preview, and integrated terminal for remote development.",
      image: a11,
      site: "https://github.com",
      stacks: ["TypeScript", "React", "WebSocket", "Monaco Editor", "Node.js", "Firebase"],
      tags: ["Real-time", "Collaboration", "Web IDE"],
    },
    {
      id: 3,
      url: "https://github.com",
      title: "SaaS Analytics Dashboard",
      description: "A comprehensive analytics platform with real-time data visualization, user behavior tracking, and predictive analytics. Includes role-based access, custom reports, and multi-tenant architecture.",
      image: a2,
      site: "https://github.com",
      stacks: ["React", "TypeScript", "Chart.js", "Node.js", "PostgreSQL", "AWS"],
      tags: ["SaaS", "Analytics", "Dashboard"],
    },
    {
      id: 4,
      url: "https://github.com",
      title: "AI-Powered E-Commerce Platform",
      description: "Full-stack e-commerce solution with AI-powered product recommendations, smart search, inventory management, and payment integration. Includes admin dashboard and customer analytics.",
      image: a3,
      site: "https://github.com",
      stacks: ["Next.js", "TypeScript", "Stripe", "MongoDB", "Tailwind CSS", "Redis"],
      tags: ["E-Commerce", "AI/ML", "Full-Stack"],
    },
    {
      id: 5,
      url: "https://github.com",
      title: "Microservices Event Streaming Platform",
      description: "High-performance event streaming platform using Apache Kafka for real-time data processing. Handles millions of events per second with fault-tolerant architecture and scalability.",
      image: a4,
      site: "https://github.com",
      stacks: ["Java", "Spring Boot", "Kafka", "Docker", "Kubernetes", "PostgreSQL"],
      tags: ["Microservices", "Event Streaming", "DevOps"],
    },
    {
      id: 6,
      url: "https://github.com",
      title: "Healthcare Patient Management System",
      description: "HIPAA-compliant web application for managing patient records, appointments, and prescriptions. Features telemedicine integration, secure file storage, and role-based access control.",
      image: a5,
      site: "https://github.com",
      stacks: ["React", "Node.js", "Express", "MongoDB", "AWS", "Encryption"],
      tags: ["Healthcare", "Security", "Web App"],
    },
    {
      id: 7,
      url: "https://github.com",
      title: "Real-Time Chat Platform with Video Call",
      description: "Full-featured communication platform with instant messaging, group chats, video/audio calls, and file sharing. Built with WebRTC for peer-to-peer connections and Firebase for real-time updates.",
      image: a6,
      site: "https://github.com",
      stacks: ["React", "WebRTC", "Socket.io", "Firebase", "Node.js"],
      tags: ["Real-time", "WebRTC", "Communication"],
    },
    {
      id: 8,
      url: "https://github.com",
      title: "ML-Based Predictive Maintenance System",
      description: "IoT platform using machine learning to predict equipment failures before they occur. Integrates sensor data, analyzes patterns, and generates maintenance alerts for industrial operations.",
      image: a7,
      site: "https://github.com",
      stacks: ["Python", "TensorFlow", "Django", "PostgreSQL", "AWS IoT"],
      tags: ["IoT", "ML/AI", "Predictive Analytics"],
    },
    {
      id: 9,
      url: "https://github.com",
      title: "Multi-Tenant SaaS Accounting Software",
      description: "Enterprise accounting solution with invoicing, expense tracking, financial reporting, and tax compliance. Multi-tenant architecture with customizable workflows and API integrations.",
      image: a8,
      site: "https://github.com",
      stacks: ["React", "NestJS", "PostgreSQL", "Stripe", "Docker"],
      tags: ["SaaS", "Finance", "Enterprise"],
    },
    {
      id: 10,
      url: "https://github.com",
      title: "Blockchain Supply Chain Tracker",
      description: "Immutable supply chain tracking system using blockchain technology. Provides end-to-end visibility, authenticity verification, and transparent transaction records for enterprises.",
      image: a9,
      site: "https://github.com",
      stacks: ["Solidity", "Web3.js", "Ethereum", "React", "IPFS"],
      tags: ["Blockchain", "Supply Chain", "Web3"],
    },
    {
      id: 11,
      url: "https://github.com",
      title: "AI Content Generation & Management System",
      description: "Enterprise platform for AI-powered content creation, editing, and management. Integrates GPT-4, image generation, SEO optimization, and multi-language support.",
      image: a1,
      site: "https://github.com",
      stacks: ["Next.js", "OpenAI API", "TypeScript", "PostgreSQL", "Redis", "AWS"],
      tags: ["AI/ML", "Content", "SaaS"],
    },
    {
      id: 12,
      url: "https://github.com",
      title: "Performance Monitoring & Alerting Platform",
      description: "Real-time infrastructure monitoring tool with custom metrics, distributed tracing, and intelligent alerting. Visualizes application performance and provides root cause analysis.",
      image: a10,
      site: "https://github.com",
      stacks: ["React", "Prometheus", "Grafana", "Kafka", "Elasticsearch", "Node.js"],
      tags: ["DevOps", "Monitoring", "Observability"],
    },
  ];
  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      <Dynamic3DBackground />
      <Navbar />
      <InteractiveShapes />

      {/* Hero Section with Animated Boxes */}
      <section id="home" className="relative overflow-hidden">
        <AnimatedBoxes />
        <div className="container relative z-10 mx-auto px-4 py-24 lg:py-32">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.95fr] items-center">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200 shadow-lg shadow-slate-950/20">
                <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-xl shadow-cyan-400/40"></span>
                Senior Software Developer
              </div>
              <div className="max-w-2xl">
                <p className="text-sm uppercase tracking-[0.35em] text-cyan-200/72">
                  Building scalable systems. Solving complex problems.
                </p>
                <h1 className="mt-6 text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white">
                  <span className="inline-block bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-500 bg-clip-text text-transparent text-3xl sm:text-4xl md:text-5xl">
                    Bartosz Kiwerski
                  </span>
                </h1>
                <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
                  Senior Software Developer with 8+ years of experience building scalable enterprise platforms, cloud-native web applications, and modern systems in Warsaw, Poland.
                </p>
              </div>

              <div className="flex flex-wrap gap-4">
                <ScrollLink to="work" smooth={true} duration={500} className="button-gradient">
                  View My Projects
                </ScrollLink>
                <ScrollLink to="contact" smooth={true} duration={500} className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:border-cyan-400/40 hover:bg-white/10">
                  Contact Me
                </ScrollLink>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                {['Python', 'FastAPI', 'TypeScript', 'React.js', 'NestJS', 'AWS', 'Kubernetes'].map((tool) => (
                  <span key={tool} className="rounded-full border border-white/10 bg-slate-900/70 px-4 py-2 text-sm text-slate-200">
                    {tool}
                  </span>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                <div className="glass-card p-6">
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Years Experience</p>
                  <p className="mt-3 text-3xl font-semibold text-white">8+</p>
                </div>
                <div className="glass-card p-6">
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Projects Completed</p>
                  <p className="mt-3 text-3xl font-semibold text-white">50+</p>
                </div>
                <div className="glass-card p-6">
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Users Impacted</p>
                  <p className="mt-3 text-3xl font-semibold text-white">10M+</p>
                </div>
                <div className="glass-card p-6">
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-400">System Uptime</p>
                  <p className="mt-3 text-3xl font-semibold text-white">99.9%</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="glass-card overflow-hidden p-1"
            >
              <div className="glass-panel relative overflow-hidden rounded-[1.75rem] p-6">
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500"></div>
                <div className="relative h-[420px] overflow-hidden rounded-[1.5rem] border border-white/10 bg-slate-900/90 shadow-xl shadow-slate-950/40">
                  <Image
                    src="/logo.png"
                    alt="Profile image"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="mt-6 grid gap-4">
                  <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-6 shadow-lg shadow-slate-950/20">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Featured Project</p>
                        <p className="mt-3 text-lg font-semibold text-white">AI Document Processing Platform</p>
                      </div>
                      <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-cyan-500/15 text-cyan-300">
                        <Layout size={20} />
                      </div>
                    </div>
                    <p className="mt-4 text-sm text-slate-400">AI-driven microservices platform for intelligent document processing, extraction, and analytics.</p>
                    <a href="#work" className="mt-5 inline-flex items-center text-cyan-300 hover:text-cyan-200 text-sm font-semibold">
                      View Project →
                    </a>
                  </div>
                  <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-6 shadow-lg shadow-slate-950/20">
                    <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Technology stack</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {['Java', 'Spring Boot', 'Kubernetes', 'AWS'].map((tech) => (
                        <span key={tech} className="rounded-full border border-white/10 bg-slate-900/80 px-3 py-1 text-xs text-slate-200">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gradient-to-b from-black to-gray-900">
        <div className="container px-4 mx-auto">
          <AboutMe />
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-black">
        <div className="container px-4 mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-500">
                My Expertise
              </span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <ServiceCard
                icon={<Braces className="w-10 h-10 text-purple-500" />}
                title="Full-Stack Web Development"
                description="Design and develop scalable, high-performance web applications using React.js, Node.js, Express.js, and MongoDB. Implement secure authentication with Firebase, JWT, or OAuth."
              />
              <ServiceCard
                icon={<Layout className="w-10 h-10 text-pink-500" />}
                title="Custom Web Applications"
                description="Develop tailored web solutions with React.js, Express.js, and MongoDB. Integrate Firebase services, Cloudinary for media storage, and Stripe for payments."
              />
              <ServiceCard
                icon={<Palette className="w-10 h-10 text-purple-500" />}
                title="Responsive UI/UX Development"
                description="Craft visually appealing, responsive UIs using Tailwind CSS, Material UI, Ant Design, and Bootstrap. Ensure accessibility and a seamless user experience."
              />
              <ServiceCard
                icon={<Server className="w-10 h-10 text-pink-500" />}
                title="API Development & Integration"
                description="Build and document robust RESTful APIs using Express.js and Node.js. Integrate third-party services like Stripe for payments and test APIs with Postman."
              />
              <ServiceCard
                icon={<UploadCloud className="w-10 h-10 text-purple-500" />}
                title="Web Hosting & Deployment"
                description="Deploy applications on Vercel, Netlify, Firebase Hosting, and traditional web servers. Configure HTTPS and optimize performance for fast delivery."
              />
              <ServiceCard
                icon={<Database className="w-10 h-10 text-pink-500" />}
                title="Database Management"
                description="Design and manage NoSQL databases with MongoDB and Firebase Firestore. Implement efficient data storage, real-time synchronization, and scalable architectures."
              />
              <ServiceCard
                icon={<Bell className="w-10 h-10 text-purple-500" />}
                title="Push Notifications & Realtime Features"
                description="Integrate push notifications and real-time features using Firebase Cloud Messaging (FCM) and WebSockets for instant updates and seamless communication."
              />
              <ServiceCard
                icon={<Activity className="w-10 h-10 text-pink-500" />}
                title="Website Maintenance & Performance Optimization"
                description="Ensure website reliability with maintenance, performance enhancements, and security updates. Implement caching, lazy loading, and CDN optimization."
              />
            </div>
          </motion.div>
        </div>

      </section>

      {/* Work Section */}
      <section id="work" className="py-20 bg-gradient-to-b from-gray-900 to-black">
        <div className="container px-4 mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-500">
                What I've Built
              </span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {cardsData.map((project) => (
                <ProjectCardEnhanced
                  key={project.id}
                  title={project.title}
                  description={project.description}
                  tags={project.tags || [project.title]}
                  stacks={project.stacks || []}
                  image={project.image}
                  site={project.site}
                  url={project.url}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-black">
        <div className="container px-4 mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="max-w-xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-500">
                  Let’s build something together
                </span>
              </h2>
              <p className="text-slate-400 text-base md:text-lg">
                Whether you need a reliable platform, AI integration, or high-performance web application, I deliver polished digital products with thoughtful architecture and strong execution.
              </p>
            </div>
            <div className="mt-12 max-w-3xl mx-auto">
              <div className="glass-card p-8">
                <form className="space-y-6" onSubmit={handleSubmit}>
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-slate-300">
                      Name
                    </label>
                    <input
                      placeholder="Please enter your name"
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name || ""}
                      onChange={handleChange}
                      className="mt-2 block w-full rounded-2xl border border-white/10 bg-slate-900/80 text-white px-4 py-3 shadow-inner shadow-black/20"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-slate-300">
                      Email
                    </label>
                    <input
                      placeholder="Enter your email"
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email || ""}
                      onChange={handleChange}
                      className="mt-2 block w-full rounded-2xl border border-white/10 bg-slate-900/80 text-white px-4 py-3 shadow-inner shadow-black/20"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-slate-300">
                      Message
                    </label>
                    <textarea
                      placeholder="Enter your message here"
                      id="message"
                      name="message"
                      rows={4}
                      value={formData.message || ""}
                      onChange={handleChange}
                      className="mt-2 block w-full rounded-2xl border border-white/10 bg-slate-900/80 text-white px-4 py-3 shadow-inner shadow-black/20"
                      required
                    ></textarea>
                  </div>
                  <button
                    type="submit"
                    className="w-full rounded-full bg-gradient-to-r from-cyan-500 via-blue-500 to-violet-500 text-white font-semibold py-3 shadow-xl shadow-cyan-500/20 transition duration-300 hover:opacity-95"
                  >
                    Send Email  
                  </button>
                </form>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer with Social Links */}
      <footer className="py-12 bg-gradient-to-t from-gray-900 to-black">
        <div className="container px-4 mx-auto">
          <div className="flex flex-wrap justify-center gap-6 mb-8">
            <SocialIcon icon={<Github />} href="https://github.com/bartosz-kiwerski" label="GitHub" />
            <SocialIcon icon={<Linkedin />} href="https://www.linkedin.com/in/bartosz-kiwerski/" label="LinkedIn" />
            <SocialIcon icon={<Mail />} href="mailto:bartoszkiwerski@outlook.com" label="Mail" />
          </div>
          <div className="text-center text-gray-500 text-sm">
            <p>© {new Date().getFullYear()} Bartosz Kiwerski. All rights reserved.</p>
            <ContactEmail />
          </div>
        </div>
      </footer>
    </div>
  )
}


function ContactEmail() {
  return (
    <div className="mt-2">
      <a href="mailto:bartoszkiwerski@outlook.com" className="text-purple-400 hover:text-purple-300">
        bartoszkiwerski@outlook.com
      </a>
    </div>
  )
}

