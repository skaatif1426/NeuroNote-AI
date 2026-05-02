"use client"

import { useState } from 'react';
import { User, Shield, FileText, Download, ShieldAlert, LogIn, ChevronRight, NotebookPen, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AuthForms } from './AuthForms';
import { toast } from '@/hooks/use-toast';

export function ProfileView() {
  const [showAuth, setShowAuth] = useState(false);

  const handleExportAll = () => {
    toast({
      title: "Data Export",
      description: "Local data backup logic is ready for integration.",
    });
  };

  if (showAuth) {
    return <AuthForms onBack={() => setShowAuth(false)} />;
  }

  return (
    <div className="flex flex-col gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Header Branding */}
      <div className="flex flex-col items-center gap-4 text-center py-4">
        <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center shadow-xl shadow-primary/20">
          <NotebookPen className="text-white w-10 h-10" />
        </div>
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-bold tracking-tight">NeuroNote AI</h1>
          <p className="text-sm text-muted-foreground">Version 1.0.0 • Production Ready Foundation</p>
        </div>
      </div>

      {/* Account Card */}
      <div className="bg-card border border-border/50 rounded-3xl p-6 shadow-sm">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center">
            <User className="text-muted-foreground w-6 h-6" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-medium text-muted-foreground">Status</span>
            <span className="text-lg font-bold text-foreground">Guest Mode</span>
          </div>
        </div>
        
        <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
          Your notes are currently saved only on this device. Sign in to enable cloud sync and secure your data across platforms.
        </p>

        <div className="grid grid-cols-1 gap-3">
          <Button onClick={() => setShowAuth(true)} className="w-full py-6 rounded-2xl gap-2 font-bold text-base shadow-lg shadow-primary/20">
            <LogIn className="w-5 h-5" />
            Sign In / Create Account
          </Button>
          <button 
            onClick={() => setShowAuth(true)}
            className="text-xs text-muted-foreground hover:text-primary transition-colors py-2 font-medium"
          >
            Forgot password?
          </button>
        </div>
      </div>

      {/* Sections */}
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-3">
          <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-widest px-2">Data & Privacy</h3>
          <div className="bg-card border border-border/50 rounded-3xl overflow-hidden">
            <button 
              onClick={handleExportAll}
              className="flex items-center justify-between w-full p-4 hover:bg-secondary/50 transition-colors border-b border-border/10"
            >
              <div className="flex items-center gap-3">
                <Download className="w-5 h-5 text-accent" />
                <span className="font-medium">Export Local Data</span>
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </button>
            <div className="p-4 flex items-start gap-3">
              <Shield className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div className="flex flex-col gap-1">
                <span className="font-medium text-sm">Privacy Focused</span>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Your notes are private. AI enhancement only processes text when you explicitly choose to enhance.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-widest px-2">Links</h3>
          <div className="grid grid-cols-2 gap-3">
            <a href="#" className="flex items-center justify-center gap-2 p-4 bg-card border border-border/50 rounded-2xl text-xs font-bold hover:bg-secondary/50 transition-colors">
              <FileText className="w-4 h-4" />
              Privacy Policy
            </a>
            <a href="#" className="flex items-center justify-center gap-2 p-4 bg-card border border-border/50 rounded-2xl text-xs font-bold hover:bg-secondary/50 transition-colors">
              <ShieldAlert className="w-4 h-4" />
              Terms of Use
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
