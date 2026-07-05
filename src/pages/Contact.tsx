import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, Github, Linkedin } from 'lucide-react';
import { useForm } from 'react-hook-form';
import ResumeButton from '../components/ResumeButton';

export default function Contact() {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting, isSubmitSuccessful } } = useForm();

  const onSubmit = async (data: any) => {
    // Simulate form submission delay
    await new Promise(r => setTimeout(r, 1500));
    console.log(data);
    reset();
  };

  return (
    <div className="w-full max-w-6xl mx-auto space-y-8">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <h1 className="text-4xl font-extrabold display-font mb-4">Let's Work <span className="text-primary">Together</span></h1>
        <p className="text-text-main/60 max-w-2xl mx-auto">Have a project in mind, a job opportunity, or just want to say hi? I'd love to hear from you.</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        
        {/* Contact Information */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2 space-y-6"
        >
          <div className="glass-panel rounded-3xl p-8 h-full flex flex-col justify-between card-hover">
            <div>
              <h3 className="text-2xl font-bold mb-6 display-font">Contact Information</h3>
              <p className="text-text-main/70 text-sm mb-8 leading-relaxed">
                Fill out the form and I will get back to you within 24 hours. Let's create something amazing!
              </p>
              
              <div className="space-y-6">
                <a href="mailto:hitesh444sharma@gmail.com" className="flex items-center gap-4 p-4 rounded-2xl bg-black/5 dark:bg-white/5 border border-glass-border hover:bg-black/10 dark:hover:bg-white/10 transition-colors card-hover">
                  <div className="w-12 h-12 rounded-xl bg-primary/20 text-primary flex items-center justify-center shrink-0 btn-animate">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-text-main/50 uppercase font-semibold mb-1">Email</p>
                    <p className="text-sm font-medium">hitesh444sharma@gmail.com</p>
                  </div>
                </a>
                
                <div className="flex items-center gap-4 p-4 rounded-2xl bg-black/5 dark:bg-white/5 border border-glass-border hover:bg-black/10 dark:hover:bg-white/10 transition-colors card-hover">
                  <div className="w-12 h-12 rounded-xl bg-accent/20 text-accent flex items-center justify-center shrink-0 btn-animate">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-text-main/50 uppercase font-semibold mb-1">Phone</p>
                    <p className="text-sm font-medium">Available on Request</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4 p-4 rounded-2xl bg-black/5 dark:bg-white/5 border border-glass-border hover:bg-black/10 dark:hover:bg-white/10 transition-colors card-hover">
                  <div className="w-12 h-12 rounded-xl bg-secondary/20 text-secondary flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-text-main/50 uppercase font-semibold mb-1">Location</p>
                    <p className="text-sm font-medium">India</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="pt-8 mt-8 border-t border-glass-border">
              <p className="text-sm font-semibold mb-4 text-text-main/70">Connect with me</p>
              <div className="flex flex-col sm:flex-row gap-4 mb-4">
                <a href="https://linkedin.com/in/hts444" target="_blank" rel="noreferrer" title="https://linkedin.com/in/hts444" className="flex-1 py-3 px-4 rounded-xl bg-black/5 dark:bg-white/5 border border-glass-border flex items-center justify-center gap-3 hover:bg-[#0077b5] hover:text-white hover:border-[#0077b5] transition-all group min-w-0 card-hover">
                  <Linkedin className="w-5 h-5 shrink-0" />
                  <span className="text-sm font-medium truncate">linkedin.com/in/hts444</span>
                </a>
                <a href="https://github.com/Hitesh47k" target="_blank" rel="noopener noreferrer" title="https://github.com/Hitesh47k" className="flex-1 py-3 px-4 rounded-xl bg-black/5 dark:bg-white/5 border border-glass-border flex items-center justify-center gap-3 hover:bg-black hover:text-white hover:border-black dark:hover:bg-white dark:hover:text-black dark:hover:border-white transition-all group min-w-0 card-hover">
                  <Github className="w-5 h-5 shrink-0" />
                  <span className="text-sm font-medium truncate">github.com/Hitesh47k</span>
                </a>
              </div>
              <ResumeButton className="w-full" />
            </div>
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="lg:col-span-3 glass-panel rounded-3xl p-8 md:p-12 card-hover"
        >
          {isSubmitSuccessful ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="h-full flex flex-col items-center justify-center text-center py-12"
            >
              <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center text-green-400 mb-6">
                <Send className="w-10 h-10" />
              </div>
              <h3 className="text-3xl font-bold text-green-400 mb-4 display-font">Message Sent!</h3>
              <p className="text-text-main/70 max-w-md">Thank you for reaching out. I have received your message and will get back to you as soon as possible.</p>
              <button 
                onClick={() => reset()} 
                className="mt-8 px-6 py-2 bg-black/5 dark:bg-white/5 border border-glass-border rounded-xl text-sm font-medium hover:bg-black/10 dark:hover:bg-white/10 transition-colors"
              >
                Send Another Message
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <h3 className="text-2xl font-bold mb-6 display-font">Send a Message</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-text-main/70 ml-1">Your Name</label>
                  <input 
                    {...register('name', { required: 'Name is required' })} 
                    type="text" 
                    placeholder="John Doe" 
                    className={`w-full bg-black/5 dark:bg-white/5 border rounded-xl px-4 py-3.5 text-sm focus:outline-none transition-all form-input-animate ${
                      errors.name 
                        ? 'border-red-500 focus:border-red-500 focus:ring-1 focus:ring-red-500' 
                        : 'border-glass-border focus:border-primary focus:ring-1 focus:ring-primary'
                    }`}
                  />
                  {errors.name && (
                    <p className="text-red-500 text-xs mt-1 ml-1">{errors.name.message as string}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-text-main/70 ml-1">Your Email</label>
                  <input 
                    {...register('email', { 
                      required: 'Email is required',
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: 'Invalid email address'
                      }
                    })} 
                    type="email" 
                    placeholder="john@example.com" 
                    className={`w-full bg-black/5 dark:bg-white/5 border rounded-xl px-4 py-3.5 text-sm focus:outline-none transition-all form-input-animate ${
                      errors.email 
                        ? 'border-red-500 focus:border-red-500 focus:ring-1 focus:ring-red-500' 
                        : 'border-glass-border focus:border-primary focus:ring-1 focus:ring-primary'
                    }`}
                  />
                  {errors.email && (
                    <p className="text-red-500 text-xs mt-1 ml-1">{errors.email.message as string}</p>
                  )}
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-semibold text-text-main/70 ml-1">Subject</label>
                <input 
                  {...register('subject', { required: 'Subject is required' })} 
                  type="text" 
                  placeholder="Job Opportunity / Freelance Project" 
                  className={`w-full bg-black/5 dark:bg-white/5 border rounded-xl px-4 py-3.5 text-sm focus:outline-none transition-all form-input-animate ${
                    errors.subject 
                      ? 'border-red-500 focus:border-red-500 focus:ring-1 focus:ring-red-500' 
                      : 'border-glass-border focus:border-primary focus:ring-1 focus:ring-primary'
                  }`}
                />
                {errors.subject && (
                  <p className="text-red-500 text-xs mt-1 ml-1">{errors.subject.message as string}</p>
                )}
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-semibold text-text-main/70 ml-1">Message</label>
                <textarea 
                  {...register('message', { required: 'Message is required' })} 
                  placeholder="Tell me about your project..." 
                  rows={6}
                  className={`w-full bg-black/5 dark:bg-white/5 border rounded-xl px-4 py-3.5 text-sm focus:outline-none transition-all form-input-animate resize-none ${
                    errors.message 
                      ? 'border-red-500 focus:border-red-500 focus:ring-1 focus:ring-red-500' 
                      : 'border-glass-border focus:border-primary focus:ring-1 focus:ring-primary'
                  }`}
                ></textarea>
                {errors.message && (
                  <p className="text-red-500 text-xs mt-1 ml-1">{errors.message.message as string}</p>
                )}
              </div>
              
              <button 
                disabled={isSubmitting}
                type="submit" 
                className="w-full bg-gradient-to-r from-primary to-accent hover:opacity-90 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed group shadow-lg shadow-primary/20"
              >
                {isSubmitting ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                ) : (
                  <>Send Message <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" /></>
                )}
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </div>
  );
}
