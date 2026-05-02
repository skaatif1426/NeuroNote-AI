"use client"

import { useState } from 'react';
import { User, Shield, FileText, Download, ShieldAlert, LogIn, LogOut, ChevronRight, NotebookPen, BadgeCheck, CloudOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AuthForms } from './AuthForms';
import { toast } from '@/hooks/use-toast';
import { useAuth } from '@/hooks/use-auth';

export function ProfileView() {
  const [showAuth, setShowAuth] = useState(false);
  const { user, logout, isAuthenticated, isLoading } = useAuth();

  const handleExportAll = () => {
    toast({
      title: "Data Export",
      description: "Local data backup logic is ready for integration.",
    });
  };

  const handleLogout = async () => {
    await logout();
    toast({
      title: "Signed out",
      description: "You have been returned to Guest Mode.",
    });
  };

  if (showAuth) {
    return <AuthForms onBack={() => setShowAuth(false)} onSuccess={() => setShowAuth(false)} />;
  }

  return (
    <div className="flex flex-col gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      {/* Header Branding */}
      <div className="flex flex-col items-center gap-4 text-center py-4">
        <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center shadow-xl shadow-primary/20">
          <NotebookPen className="text-white w-10 h-10" />
        </div>
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-bold tracking-tight text-foreground">NeuroNote AI</h1>
          <p className="text-sm text-muted-foreground">Version 1.1.0 • Service Ready</p>
        </div>
      </div>

      {/* Account Card */}
      <div className="bg-card border border-border/50 rounded-3xl p-6 shadow-sm note-card-shadow">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center border border-border/50">
            <User className="text-muted-foreground w-6 h-6" />
          </div>
          <div className="flex flex-col">
            <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Status</span>
            <div className="flex items-center gap-1.5">
              <span className="text-lg font-bold text-foreground">
                {isAuthenticated ? user?.email : 'Guest Mode'}
              </span>
              {isAuthenticated && <BadgeCheck className="w-4 h-4 text-primary" />}
            </div>
          </div>
        </div>
        
        <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
          {isAuthenticated 
            ? "Your account is active. Cloud synchronization is being prepared to keep your notes safe across all your devices."
            : "Your notes are currently saved only on this device. Sign in to prepare for cloud sync and secure your data foundation."}
        </p>

        <div className="grid grid-cols-1 gap-3">
          {isAuthenticated ? (
            <Button 
              variant="outline" 
              onClick={handleLogout} 
              className="w-full py-6 rounded-2xl gap-2 font-bold text-base border-primary/20 hover:bg-primary/5 text-primary"
              disabled={isLoading}
            >
              <LogOut className="w-5 h-5" />
              Sign Out
            </Button>
          ) : (
            <Button 
              onClick={() => setShowAuth(true)} 
              className="w-full py-6 rounded-2xl gap-2 font-bold text-base shadow-lg shadow-primary/20"
              disabled={isLoading}
            >
              <LogIn className="w-5 h-5" />
              Sign In / Create Account
            </Button>
          )}
        </div>
      </div>

      {/* Sync Status Section */}
      <div className="flex flex-col gap-3 px-2">
        <h3 className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Cloud Sync</h3>
        <div className="bg-secondary/30 border border-border/50 rounded-2xl p-4 flex items-center gap-3">
          <CloudOff className="w-5 h-5 text-muted-foreground/60" />
          <div className="flex flex-col">
            <span className="text-xs font-bold text-foreground">Sync Not Connected</span>
            <p className="text-[10px] text-muted-foreground">Your notes are saved locally on this device.</p>
          </div>
        </div>
      </div>

      {/* Sections */}
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-3">
          <h3 className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest px-2">Data & Privacy</h3>
          <div className="bg-card border border-border/50 rounded-3xl overflow-hidden shadow-sm">
            <button 
              onClick={handleExportAll}
              className="flex items-center justify-between w-full p-5 hover:bg-secondary/50 transition-colors border-b border-border/10"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-accent/10 rounded-xl">
                  <Download className="w-5 h-5 text-accent" />
                </div>
                <span className="font-bold text-sm">Export Local Data</span>
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </button>
            <div className="p-5 flex items-start gap-4">
              <div className="p-2 bg-emerald-50 rounded-xl">
                <Shield className="w-5 h-5 text-emerald-600" />
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-bold text-sm">Privacy Focused</span>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Your notes are private. AI enhancement only processes text when you explicitly choose to "Enhance". 
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest px-2">Legal Links</h3>
          <div className="grid grid-cols-2 gap-3">
            <a href="#" className="flex items-center justify-center gap-2 p-4 bg-card border border-border/50 rounded-2xl text-[10px] font-bold uppercase tracking-widest hover:bg-secondary/50 transition-colors shadow-sm">
              <FileText className="w-4 h-4 text-muted-foreground" />
              Privacy Policy
            </a>
            <a href="#" className="flex items-center justify-center gap-2 p-4 bg-card border border-border/50 rounded-2xl text-[10px] font-bold uppercase tracking-widest hover:bg-secondary/50 transition-colors shadow-sm">
              <ShieldAlert className="w-4 h-4 text-muted-foreground" />
              Terms of Use
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
