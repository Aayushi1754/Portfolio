import React from 'react'
import {Github,ArrowRight} from "lucide-react"
const projects=[
    {
        id:1,
        title:"Kisan Sarthi ",
        description:"Full Stack project full-stack, AI-powered agricultural assistance platform designed to provide farmers with accessible agricultural information ",
        image:"/projects/project1.png",
        tags:["React","Tailwind CSS","FastAPI","PostgresSQL" ],
        githubUrl:"https://github.com/Aayushi1754/Kisan_sarthi_AI"
    },
     {
        id:2,
        title:"FloodSense ",
        description:" FloodSense is an intelligent flood-relief management system designed to support faster and more organized disaster response during floods in Assam, India. ",
        image:"/projects/project2.png",
        tags:["React","Tailwind CSS","FastAPI","MySQL","OPerating system","NLP","OCR" ],
        githubUrl:"https://github.com/Aayushi1754/Assam-Flood-Intelligence-System"
    },
     {
        id:3,
        title:"Medimind-AI",
        description:" our 24/7 AI Wellness Companion An AI-powered healthcare chatbot designed to make preliminary health guidance, symptom exploration, and wellness information accessible anytime in clear, everyday language.",
        image:"/projects/project3.jpeg",
        tags:["React","Tailwind CSS","FastAPI","PostgresSQL" ,"Machine Learning" ],
        githubUrl:"https://github.com/Aayushi1754/Medimind-AI"
    }
]
const Projects = () => {
  return (
    <section id="projects" className="relative py-24 px-4">
        <div className="container mx-auto max-w-5xl">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">Featured
                <span className="text-primary"> Projects</span>
            </h2>
            <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">Here are some of my recent projects. Each project was carefully crafted with attention to detail, performance, and user experience </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {projects.map((project,key) =>
                <div key={key} className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover">
                    <div className="h-48 overflow-hidden">
                        <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                    </div>
                    <div className="p-6"> 
                        <div className="flex flex-wrap gap-2 mb-4">{project.tags.map((tag) =>(
                            <span className="px-2 py-1 text-xs font-medium border rounded-full bg-secondary text-secondary-foreground">
                                {tag}
                            </span>))}
                            </div>
                    <h3 className="text-xl font-semibold mb-2">
                        {project.title}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4"> {project.description}</p>
                    <div className="flex justify-between items-center">
                            <div className="flex space-x-3">
                                 <a href={project.githubUrl}  
                                    target="_blank"
                                    className="text-foreground/80 hover:text-primary transition-colors duration-300"
                                    >
                                    <Github size={20}/></a>
                                </div>
                                  </div>
                        </div>
                     </div>
                    )}

            </div>
            <div className="text-center mt-12">
                <a className="cosmic-button w-fit flex items-center mx-auto gap-2"  href="https://github.com/Aayushi1754" target="_blank">
                    Check my Github <ArrowRight size={16} />
                </a>

            </div>

        </div>

    </section>
  )
}

export default Projects