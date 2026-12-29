import React, { useState } from 'react'
import { cn } from '@/lib/utils';

const Skills = () => {
  const skills = [
    // frontend
    { name: 'HTML/CSS', level: 95, category: 'Frontend' },
    { name: 'React', level: 85, category: 'Frontend' },
    { name: 'Tailwind CSS', level: 85, category: 'Frontend' },
    // backend
    { name: 'FastAPI', level: 70, category: 'Backend' },
    // Database
    { name: 'MySQL', level: 80, category: 'Database' },
    { name: 'PostgreSQL', level: 80, category: 'Database' },
    // Tools
    { name: 'Git/GitHub', level: 80, category: 'Tools' },
    { name: 'Figma', level: 85, category: 'Tools' },
    { name: 'VS Code', level: 85, category: 'Tools' },
    // AI
    { name: 'Artificial Intelligence and Machine Learning', level: 85, category: 'AI' },
    { name: 'Deep Learning', level: 85, category: 'AI' },
    { name: 'Natural Language Processing and Computer Vision', level: 85, category: 'AI' },
  ]

  const [activeCategory, setActiveCategory] = useState('all');
  const filteredSkills=skills.filter((skill) => activeCategory==="all" ||skill.category ===activeCategory);
  const categories = ['all', 'Frontend', 'Backend', 'Database', 'AI', 'Tools'];
  return (
    <section id="skills" className="py-24 px-4 relative bg-secondary/30">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          My <span className="text-primary">Skills</span>
        </h2>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={cn(
                'px-5 py-2 rounded-full transition-colors duration-300 capitalize',
                activeCategory === category
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-secondary/70 text-foreground hover:bg-secondary'
              )}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map((skill) => (
            <div key={skill.name} className="bg-card p-6 rounded-lg shadow-xs card-hover">
              <div className="text-left mb-4">
                <h3 className="font-semibold text-lg">{skill.name}</h3>
              </div>
              <div className="w-full bg-secondary/50 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-primary h-2 rounded-full origin-left animate-[grow_1.5s_ease-out]"
                  style={{ width: `${skill.level}%` }}
                />
              </div>
              <div className="text-right mt-1">
                <span className="text-sm text-muted-foreground">{skill.level}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills