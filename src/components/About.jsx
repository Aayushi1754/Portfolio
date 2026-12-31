import React from 'react'
import {Code,Briefcase,User} from "lucide-react";

const About = () => {
  return (
    <section id="about" className="py-24 px-4 relative">
{""}
 <div className="container mx-auto max-w-5xl">
  <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
    About <span className="text-primary"> Me</span>
  </h2>
  <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
    <div className="space-y-6"> 
      <h3 className="text-2xl font-semibold">
        AI-ML ethusiast | Problem Solver|Building and learning </h3>
        <p className="text-muted-foreground"> I am a third year B.Tech Computer Science Engineering Student specializing in Artificial Intelligence and Machine Learning ,with a keen interest in building technology that solves real-world problems</p>
        <p > I am passionate about Artificial Intelligence and Machine Learning, Deep Learning,Natural Language Processing and Computer vision.

        </p>
        <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center"> 
        <a href="#contact" className="cosmic-button">Get in Touch</a>
        <a href="/AAYUSHI_RESUME (2).pdf" target="_blank" 
        rel="noopener noreferrer"className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300">Download CV
        </a>   
        </div>
    </div>
    <div className="grid grid-cols-1 gap-6">
      <div className="gradient-border p-6 card-hover">
        <div className="flex items-start gap-4">
          <div className="p-3 rounded-full bg-primary/10">
          <Code className="h-6 w-6 text-primary" />

          </div>
          <div className="text-left">
      <h4 className="font-semibold text-lg">
        Web Development
      </h4>
      <p className="text-muted-foreground">
        Creating responsive and user-friendly web applications using modern frameworks.
      </p>
          </div>

        </div>
        </div>
        <div className="gradient-border p-6 card-hover">
          <div className="flex items-start gap-4">
          <div className="p-3 rounded-full bg-primary/10">
          <Code className="h-6 w-6 text-primary" />
          </div>
          <div className="text-left">
      <h4 className="font-semibold text-lg">
        Artificial Intelligence and Machine Learning
      </h4>
      <p className="text-muted-foreground">
        Designing and deploying practical AI solutions across healthcare, agriculture, and data analytics.
      </p>
          </div>
          </div>

        </div>
          <div className="gradient-border p-6 card-hover">
            <div className="flex items-start gap-4">
          <div className="p-3 rounded-full bg-primary/10">
          <Code className="h-6 w-6 text-primary" />
          

          </div>
          <div className="text-left">
      <h4 className="font-semibold text-lg">
       Problem Solving and DSA
      </h4>
      <p className="text-muted-foreground">
        Building strong analytical foundations through data structures, algorithms, and clean C++ code.
      </p>
          </div>
</div>

      </div>

    </div>
  </div>
 </div>
    </section>
  )
}

export default About