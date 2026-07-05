import { motion } from 'motion/react';
import { Database, Code2, Monitor, Server, Brain, Wrench } from 'lucide-react';

export default function Skills() {
  const skillCategories = [
    {
      title: 'Programming',
      icon: <Code2 className="w-6 h-6 text-blue-500" />,
      skills: [
        { name: 'Python', level: 90 },
        { name: 'JavaScript', level: 85 },
        { name: 'TypeScript', level: 80 },
        { name: 'Java', level: 70 },
      ]
    },
    {
      title: 'Frontend',
      icon: <Monitor className="w-6 h-6 text-cyan-500" />,
      skills: [
        { name: 'React', level: 88 },
        { name: 'HTML5/CSS3', level: 95 },
        { name: 'Tailwind CSS', level: 90 },
        { name: 'Bootstrap', level: 85 },
      ]
    },
    {
      title: 'Backend',
      icon: <Server className="w-6 h-6 text-green-500" />,
      skills: [
        { name: 'Django', level: 85 },
        { name: 'Node.js', level: 75 },
        { name: 'Express', level: 70 },
        { name: 'REST APIs', level: 90 },
      ]
    },
    {
      title: 'Database',
      icon: <Database className="w-6 h-6 text-orange-500" />,
      skills: [
        { name: 'MySQL', level: 90 },
        { name: 'PostgreSQL', level: 80 },
        { name: 'MongoDB', level: 75 },
        { name: 'Database Admin', level: 85 },
      ]
    },
    {
      title: 'AI & Machine Learning',
      icon: <Brain className="w-6 h-6 text-purple-500" />,
      skills: [
        { name: 'Machine Learning', level: 75 },
        { name: 'TensorFlow', level: 65 },
        { name: 'Pandas/NumPy', level: 80 },
        { name: 'AI Integration', level: 85 },
      ]
    },
    {
      title: 'Tools & Platforms',
      icon: <Wrench className="w-6 h-6 text-gray-400" />,
      skills: [
        { name: 'Git & GitHub', level: 90 },
        { name: 'Linux', level: 85 },
        { name: 'Vite', level: 80 },
        { name: 'Figma', level: 70 },
      ]
    }
  ];

  return (
    <div className="w-full max-w-6xl mx-auto space-y-8">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <h1 className="text-4xl font-extrabold display-font mb-4">Technical <span className="text-primary">Skills</span></h1>
        <p className="text-text-main/60 max-w-2xl mx-auto">A comprehensive overview of my technical expertise and proficiency levels.</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {skillCategories.map((category, catIdx) => (
          <motion.div
            key={category.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: catIdx * 0.1, duration: 0.5 }}
            className="glass-panel rounded-3xl p-8 hover:-translate-y-1 transition-transform card-hover"
          >
            <div className="flex items-center gap-3 mb-6">
              <motion.div 
                whileHover={{ y: -5 }}
                className="p-3 bg-black/5 dark:bg-white/5 rounded-xl border border-glass-border"
              >
                {category.icon}
              </motion.div>
              <h3 className="text-xl font-bold display-font">{category.title}</h3>
            </div>
            
            <div className="space-y-5">
              {category.skills.map((skill, idx) => (
                <div key={skill.name}>
                  <div className="flex justify-between text-sm font-medium mb-2">
                    <span>{skill.name}</span>
                    <span className="text-primary">{skill.level}%</span>
                  </div>
                  <div className="h-2 w-full bg-black/10 dark:bg-white/10 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.2 + (idx * 0.1) }}
                      className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
                    ></motion.div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
