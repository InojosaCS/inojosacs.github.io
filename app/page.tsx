"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Github, Linkedin, Terminal, ChevronRight } from "lucide-react"
import { motion } from "framer-motion"
import Link from "next/link"
import Image from "next/image"
import { EducationCard } from "./components/EducationCard"
import { Experience, ExperienceCard } from "./components/ExperienceCard"
import { Project, ProjectCard } from "./components/ProjectCard"
import { SectionHeading } from "./components/SectionHeading"
import { NavLink } from "./components/NavLink"
import { SocialIcon } from "./components/SocialIcon"

export default function Home() {
    const [showCursor, setShowCursor] = useState(true)

    useEffect(() => {
        const interval = setInterval(() => {
            setShowCursor((prev) => !prev)
        }, 500)
        return () => clearInterval(interval)
    }, [])

    return (
        <div className="min-h-screen bg-black text-[#ededed] font-sans">
            <header className="fixed w-full top-0 z-10 bg-black/90 border-b border-[#222] backdrop-blur-sm">
                <div className="container mx-auto px-6 md:px-28 py-4 flex justify-between items-center">
                    <NavLink href="/">
                        <div className="text-white font-bold text-xl">
                            <Terminal className="inline-block mr-2" size={20} />
                            <span>Cristian</span>
                        </div>
                    </NavLink>
                    <nav className="hidden md:flex space-x-8">
                        <NavLink href="#about">About</NavLink>
                        <NavLink href="#experience">Experience</NavLink>
                        <NavLink href="#education">Education</NavLink>
                        <NavLink href="#projects">Projects</NavLink>
                        {/* <NavLink href="#contact">Contact</NavLink> */}
                    </nav>
                    <div className="flex space-x-4">
                        <SocialIcon href="https://github.com/inojosacs" icon={<Github size={20} />} />
                        <SocialIcon href="https://www.linkedin.com/in/cristian-inojosa/" icon={<Linkedin size={20} />} />
                    </div>
                </div>
            </header>

            <main className="container mx-auto px-6 md:px-28 pt-32 pb-20">
                <section className="min-h-[80vh] flex flex-col justify-center">
                    <div className="terminal-container bg-[#0a0a0a] p-4 rounded-xl border border-[#333] mb-12 max-w-lg">
                        <div className="flex items-center mb-2">
                            <div className="w-3 h-3 rounded-full bg-[#555] mr-2"></div>
                            <div className="w-3 h-3 rounded-full bg-[#555] mr-2"></div>
                            <div className="w-3 h-3 rounded-full bg-[#555]"></div>
                        </div>
                        <div className="font-mono text-sm text-[#52a8ff]">
                            <span>guest@inojosacs ~$ </span>
                            <span className="text-[#ededed]">whoami</span>
                            <div className="mt-2 text-[#ededed]">Software engineer · Full stack · Healthcare</div>
                            <div className="mt-4">
                                <span>guest@inojosacs ~$ </span>
                                <span className="text-[#ededed]">echo $GREETING</span>
                                <div className="mt-2 text-[#ededed]">Hello, world! 👋</div>
                            </div>
                            <div className="mt-4">
                                <span>guest@inojosacs ~$ </span>
                                <span className={`${showCursor ? "opacity-100" : "opacity-0"} text-[#ededed] transition-opacity`}>|</span>
                            </div>
                        </div>

                    </div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="text-5xl md:text-7xl font-bold text-white mb-6"
                    >
                        Hi, I&apos;m Cristian Inojosa
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        className="text-lg text-[#b4b4b4] max-w-2xl mb-12"
                    >
                        I&apos;m a Venezuelan software engineer based in Spain. I’m building AI agents for healthcare at Milu Health.
                    </motion.p>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.6 }}
                    >
                        <Link
                            href="#about"
                            className="px-6 py-3 rounded-xl bg-[#ededed] text-black border border-white hover:bg-[#ccc] font-medium transition-colors duration-300"
                        >
                            More about me
                        </Link>
                    </motion.div>
                </section>

                <section id="about" className="py-10 scroll-mt-16">
                    <SectionHeading>About Me</SectionHeading>
                    <div className="grid md:grid-cols-3 gap-10">
                        <div className="md:col-span-2">
                            <p className="text-[#b4b4b4] mb-4">
                                Hello! I&apos;m Cristian, a passionate software engineer with a strong background in full stack
                                development and cloud technologies. My journey in tech began with a fascination for creating efficient
                                and scalable solutions, which led me to pursue a career in software engineering.
                            </p>
                            <p className="text-[#b4b4b4] mb-4">
                                I&apos;ve had the opportunity to work on
                                diverse projects that have honed my skills in both front-end and back-end development. My focus is on
                                delivering high-quality, user-centric applications that solve real-world problems.
                            </p>
                            <p className="text-[#b4b4b4] mb-8">Here are a few technologies I&apos;ve been working with recently:</p>
                            <ul className="grid grid-cols-2 gap-2 text-sm">
                                {["JavaScript", "TypeScript", "React", "Node.js", "Python", "Django", "Postgres", "AWS"].map((tech) => (
                                    <li key={tech} className="flex items-center">
                                        <ChevronRight className="text-[#52a8ff] mr-2" size={16} />
                                        <span>{tech}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="relative group">
                            <div className="absolute -inset-2 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                            <div className="relative aspect-square rounded-xl overflow-hidden">
                                <div className="absolute inset-0 z-10"></div>
                                <Image
                                    src="/assets/images/icpc.jpg"
                                    alt="Cristian Inojosa"
                                    width={400}
                                    height={400}
                                    className="w-full h-full object-cover transition-all duration-300 rounded-xl shadow-lg"
                                />
                            </div>
                        </div>
                    </div>
                </section>

                <section id="experience" className="py-10 scroll-mt-16">
                    <SectionHeading>Where I&apos;ve Worked</SectionHeading>
                    <div className="grid md:grid-cols-2 gap-8">
                        {experiences.map((exp, index) => (
                            <ExperienceCard key={index} experience={exp} />
                        ))}
                    </div>
                </section>

                <section id="education" className="py-10 scroll-mt-16">
                    <SectionHeading>Education</SectionHeading>
                    <EducationCard />
                </section>

                <section id="projects" className="py-10 scroll-mt-16">
                    <SectionHeading>Some Things I&apos;ve Built</SectionHeading>
                    <div className="space-y-24">
                        {projects.map((project, index) => (
                            <ProjectCard key={index} project={project} isEven={index % 2 === 0} />
                        ))}
                    </div>
                </section>

            </main>

            <footer className="bg-black py-6 text-center text-sm text-[#999]">
                <div className="container mx-auto px-6 md:px-28">
                    <p className="mt-2">© {new Date().getFullYear()} All Rights Reserved</p>
                </div>
            </footer>
        </div>
    )
}


const projects: Project[] = [
    {
        title: "Wayana",
        description: "A 3D game set in Puerto Ordaz, Venezuela. Manage the city budget from above Plaza del Hierro, then get behind the wheel for a night shift that takes you through Unare to Hospital Uyapar.",
        image: "/assets/images/wayana.png",
        technologies: ["JavaScript", "Three.js"],
        github: "https://github.com/InojosaCS/Wayana",
        demo: "https://inojosacs.github.io/puerto-ordaz-play/",
        demoLabel: "Play Wayana",
    },
    {
        title: "Wordle",
        description:
            "A word puzzle you can play as many times as you like. Start another round without waiting for tomorrow.",
        image: "/assets/images/wordle.png",
        technologies: ["React", "JavaScript"],
        github: "https://github.com/inojosacs/wordle",
        demo: "https://inojosacs.github.io/wordle/",
    },
    {
        title: "CF Stats",
        description:
            "Track your competitive programming progress on Codeforces.",
        image: "/assets/images/cf-stats.png",
        technologies: ["React", "JavaScript"],
    },
]

const experiences: Experience[] = [
    {
        period: "October 2025 – Present",
        role: "Software Engineer",
        company: "Milu Health",
        responsibilities: [
            "Building AI agents for healthcare.",
        ],
    },
    {
        period: "November 2023 – October 2025",
        role: "Backend Developer",
        company: "Pearl AI",
        responsibilities: [
            "Developed and maintained a dental AI platform as a full-stack engineer",
            "Built backend services using Node.js and managed databases with PostgreSQL",
            "Developed and optimized frontend applications using React and Vue.js",
            "Collaborated with cross-functional teams to improve AI-driven dental solutions",
        ],
    },
    {
        period: "July 2022 – November 2023",
        role: "Full Stack Developer",
        company: "Mahisoft Inc",
        responsibilities: [
            "Contributed to Teams App, a human resources management platform built with Django and React",
            "Migrated core features from Workable.com to Teams, including job and candidate management",
            "Redesigned the performance assessment scheduling module to enhance UX and functionality",
            "Led efforts to expand Teams’ capabilities for use by external companies beyond Mahisoft clients",
        ],
    },
    {
        period: "January 2021 – December 2021",
        role: "Instructor & Problem Setter",
        company: "Olimpiada Venezolana de Informática (OVI)",
        responsibilities: [
            "Designed and taught programming classes for pre-university students",
            "Created competitive programming problems on topics such as binary search, Dijkstra’s algorithm, segment trees, and number theory",
            "Promoted algorithmic problem-solving skills among students through hands-on training",
        ],
    },
]
