import { ExternalLink, Github } from "lucide-react"

export type Project = {
    title: string
    description: string
    image: string
    technologies: string[]
    github?: string
    demo?: string
    demoLabel?: string
}

export function ProjectCard({ project, isEven }: { project: Project; isEven: boolean }) {
    return (
        <div className={`relative md:grid md:grid-cols-12 gap-4 items-center ${isEven ? "" : "md:text-right"}`}>
            <div className={`md:col-span-7 ${isEven ? "md:col-start-6" : "md:col-start-1"} relative md:row-start-1`}>
                <div className="relative group overflow-hidden rounded-xl">
                    <img
                        src={project.image || "/placeholder.svg"}
                        alt={project.title}
                        className="w-full transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/40 transition-opacity duration-300 opacity-40 group-hover:opacity-0"></div>
                </div>
            </div>

            <div className={`md:col-span-6 ${isEven ? "md:col-start-1" : "md:col-start-7"} relative md:row-start-1`}>
                <div
                    className={`bg-[#101010] border border-[#292929] p-6 rounded-xl shadow-xl ${isEven ? "md:-mr-16" : "md:-ml-16"} mt-[-2rem] md:mt-0`}
                >
                    <p className="text-[#52a8ff] text-sm mb-2">Featured Project</p>
                    <h3 className="text-xl font-bold text-white mb-4">{project.title}</h3>
                    <p className="text-[#b4b4b4] mb-4">{project.description}</p>
                    <ul className={`flex flex-wrap gap-2 text-xs text-[#b4b4b4]  ${isEven ? "" : "md:justify-end"}`}>
                        {project.technologies.map((tech) => (
                            <li key={tech} className="px-2 py-1 bg-black rounded">
                                {tech}
                            </li>
                        ))}
                    </ul>
                    <div className={`flex items-center gap-4 [&:not(:empty)]:mt-6 ${isEven ? "" : "md:justify-end"}`}>
                        {project.github && <a aria-label={project.title + " Source code"}
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#ededed] hover:text-[#52a8ff]"
                        >
                            <Github size={20} />
                        </a>}
                        {project.demo && <a aria-label={project.demoLabel ?? (project.title + " Live demo")}
                            href={project.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-[#ededed] hover:text-[#52a8ff]"
                        >
                            {project.demoLabel && <span className="text-[#52a8ff] underline underline-offset-4">{project.demoLabel}</span>}
                            <ExternalLink size={20} />
                        </a>}
                    </div>
                </div>
            </div>
        </div>
    )
}

