import { useAuthStore } from '../store/authStore';
import { Navigate } from 'react-router-dom';
import AnimatedSection from '../components/AnimatedSection';
import { ShieldCheck, Users, Code, Mail, LayoutDashboard, Settings, FileText, Briefcase, Award, GraduationCap, Loader2 } from 'lucide-react';

export default function AdminDashboard() {
  const { user, isAuthenticated, isLoading } = useAuthStore();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <Loader2 className="w-8 h-8 animate-spin text-secondary" />
      </div>
    );
  }

  if (!isAuthenticated || user?.role !== 'admin') {
    return <Navigate to="/" replace />;
  }

  const managementModules = [
    { name: 'Users', icon: Users, count: 12 },
    { name: 'Projects', icon: Code, count: 8 },
    { name: 'Skills', icon: FileText, count: 15 },
    { name: 'Experience', icon: Briefcase, count: 4 },
    { name: 'Education', icon: GraduationCap, count: 2 },
    { name: 'Certificates', icon: Award, count: 5 },
    { name: 'Messages', icon: Mail, count: 32 },
    { name: 'Settings', icon: Settings, count: null },
  ];

  return (
    <div className="flex flex-col gap-8 w-full mx-auto mt-4">
      <AnimatedSection animation="fadeUp" className="glass-panel rounded-3xl p-6 md:p-8">
        <div className="flex items-center justify-between mb-8 pb-6 border-b border-glass-border flex-wrap gap-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-secondary/10 flex items-center justify-center text-secondary overflow-hidden border border-secondary/20">
              <img src="/profile.jpg" alt={user.name} className="w-full h-full object-cover" />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold display-font text-transparent bg-clip-text bg-gradient-to-r from-secondary to-purple-600">Admin Control Panel</h1>
              <p className="text-text-main/70">Welcome back, {user.name} - System Administrator</p>
            </div>
          </div>
          
          <button className="px-4 py-2 bg-secondary/10 text-secondary border border-secondary/20 rounded-xl hover:bg-secondary/20 transition-all font-medium flex items-center gap-2 text-sm">
            <LayoutDashboard className="w-4 h-4" /> View Analytics
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {managementModules.map((mod, idx) => (
            <button key={idx} className="bg-black/5 dark:bg-white/5 border border-glass-border p-6 rounded-2xl flex flex-col items-center justify-center gap-4 hover:border-secondary hover:bg-black/10 dark:hover:bg-white/10 transition-all group card-hover text-center">
              <div className="p-4 rounded-full bg-secondary/5 text-secondary group-hover:scale-110 group-hover:bg-secondary/10 transition-all">
                <mod.icon className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold">{mod.name}</h3>
                {mod.count !== null && (
                  <p className="text-xs text-text-main/50 mt-1">{mod.count} records</p>
                )}
              </div>
            </button>
          ))}
        </div>
      </AnimatedSection>
    </div>
  );
}
