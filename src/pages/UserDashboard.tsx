import { useAuthStore } from '../store/authStore';
import { Navigate } from 'react-router-dom';
import AnimatedSection from '../components/AnimatedSection';
import { User, Mail, ShieldCheck, Heart, Settings, Loader2 } from 'lucide-react';

export default function UserDashboard() {
  const { user, isAuthenticated, isLoading } = useAuthStore();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!isAuthenticated || user?.role !== 'user') {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="flex flex-col gap-8 w-full max-w-4xl mx-auto mt-4">
      <AnimatedSection animation="fadeUp" className="glass-panel rounded-3xl p-8 card-hover">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary overflow-hidden border border-primary/20">
            <img src="/profile.jpg" alt={user.name} className="w-full h-full object-cover" />
          </div>
          <div>
            <h1 className="text-3xl font-bold display-font">Welcome, {user.name}</h1>
            <p className="text-text-main/70">Manage your profile and saved items</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-black/5 dark:bg-white/5 border border-glass-border p-6 rounded-2xl flex flex-col gap-4">
            <h3 className="font-bold flex items-center gap-2"><User className="w-5 h-5 text-primary" /> Profile Details</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between items-center border-b border-glass-border pb-2">
                <span className="text-text-main/60">Full Name</span>
                <span className="font-medium">{user.name}</span>
              </div>
              <div className="flex justify-between items-center border-b border-glass-border pb-2">
                <span className="text-text-main/60">Username</span>
                <span className="font-medium">@{user.username}</span>
              </div>
              <div className="flex justify-between items-center border-b border-glass-border pb-2">
                <span className="text-text-main/60">Email</span>
                <span className="font-medium flex items-center gap-1">{user.email} <ShieldCheck className="w-4 h-4 text-green-500" /></span>
              </div>
              <div className="pt-2">
                <button className="text-primary font-medium hover:underline flex items-center gap-1"><Settings className="w-4 h-4" /> Edit Profile</button>
              </div>
            </div>
          </div>

          <div className="bg-black/5 dark:bg-white/5 border border-glass-border p-6 rounded-2xl flex flex-col gap-4">
            <h3 className="font-bold flex items-center gap-2"><Heart className="w-5 h-5 text-red-500" /> Saved Items</h3>
            <div className="flex-1 flex items-center justify-center text-center">
              <div className="space-y-2">
                <p className="text-text-main/50 text-sm">You haven't saved any projects yet.</p>
                <button className="px-4 py-2 bg-black/5 dark:bg-white/5 border border-glass-border rounded-xl text-sm font-medium hover:bg-black/10 dark:hover:bg-white/10 transition-colors">Browse Projects</button>
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>
    </div>
  );
}
