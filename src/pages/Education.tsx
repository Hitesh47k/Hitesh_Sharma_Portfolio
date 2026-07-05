import { motion } from 'motion/react';
import { GraduationCap, MapPin, Award } from 'lucide-react';

export default function Education() {
  const educationTimeline = [
    {
      degree: 'Master of Computer Applications (MCA)',
      college: 'Harlal Institute of Management & Technology (HIMT), Greater Noida',
      university: 'Dr. A.P.J. Abdul Kalam Technical University (AKTU), Lucknow, Uttar Pradesh (formerly Uttar Pradesh Technical University – UPTU, Lucknow)',
      duration: 'July 2023 – August 2025',
      grade: 'First Division',
      achievements: [
        'Academic Excellence Award winner',
        'Led the college coding club',
        'Published a research paper on AI methodologies'
      ]
    },
    {
      degree: 'Bachelor of Computer Applications (BCA)',
      college: 'I.P. (P.G.) College, Campus 2, Bulandshahr, Uttar Pradesh',
      university: 'Chaudhary Charan Singh University (CCSU), Meerut, Uttar Pradesh',
      duration: 'July 2020 – June 2023',
      grade: 'First Division',
      achievements: [
        'Completed major project on full stack development',
        'Participated in national level hackathons'
      ]
    },
    {
      degree: 'Senior Secondary (12th) – PCM (Physics, Chemistry & Mathematics)',
      college: 'Sunrise Global School',
      university: 'Central Board of Secondary Education (CBSE)',
      duration: 'July 2018 – June 2020',
      grade: 'Distinction',
      achievements: [
        'Secured top ranks in Science and Mathematics'
      ]
    },
    {
      degree: 'Secondary (10th)',
      college: 'Shivam Public School',
      university: 'Central Board of Secondary Education (CBSE)',
      duration: 'Completed June 2018',
      grade: 'Distinction',
      achievements: []
    }
  ];

  return (
    <div className="w-full max-w-4xl mx-auto space-y-8">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <h1 className="text-4xl font-extrabold display-font mb-4">Educational <span className="text-accent">Background</span></h1>
        <p className="text-text-main/60">My academic journey and qualifications.</p>
      </motion.div>

      <div className="relative space-y-12 pb-8">
        {/* Animated Timeline Line */}
        <motion.div 
          initial={{ height: 0 }}
          whileInView={{ height: '100%' }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className="absolute left-5 md:left-1/2 top-0 bottom-0 w-0.5 -translate-x-px bg-gradient-to-b from-transparent via-glass-border to-transparent"
        />

        {educationTimeline.map((edu, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: idx * 0.15 + 0.3, duration: 0.5 }}
            className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
          >
            <motion.div 
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: idx * 0.15 + 0.1, type: "spring" }}
              className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-bg bg-accent text-bg shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 relative z-10 btn-animate"
            >
              <GraduationCap className="w-5 h-5" />
            </motion.div>
            
            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] glass-panel rounded-2xl p-6 shadow-xl transition-all hover:-translate-y-1 card-hover">
              <div className="flex flex-col xl:flex-row xl:items-start justify-between mb-3 gap-3">
                <h3 className="font-bold text-xl text-text-main display-font">{edu.degree}</h3>
                <span className="bg-black/5 dark:bg-white/5 border border-glass-border px-3 py-1.5 rounded-xl text-xs font-semibold text-accent shrink-0 text-left">
                  {edu.duration}
                </span>
              </div>
              
              <div className="text-lg font-medium text-text-main/90 mb-1">{edu.college}</div>
              <div className="text-sm font-medium text-text-main/70 mb-4">{edu.university}</div>
              
              {edu.grade && (
                <div className="flex flex-wrap items-center gap-4 text-sm text-text-main/50 mb-6">
                  <span className="flex items-center gap-1.5"><Award className="w-3.5 h-3.5" /> Grade: {edu.grade}</span>
                </div>
              )}
              
              {edu.achievements && edu.achievements.length > 0 && (
                <div className="space-y-2">
                  <h4 className="text-sm font-semibold text-text-main/70 uppercase tracking-wider mb-3">Key Highlights</h4>
                  <ul className="space-y-2 text-sm text-text-main/70">
                    {edu.achievements.map((achieve, aIdx) => (
                      <li key={aIdx} className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0"></div>
                        <span>{achieve}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
