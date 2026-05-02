
"use client"

import { useState } from 'react';
import { 
  Shield, 
  FileText, 
  Download, 
  Trash2, 
  Info, 
  AlertTriangle,
  NotebookPen,
  ChevronRight,
  Cloud,
  Sparkles
} from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { noteService } from '@/lib/note-service';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

export function ProfileView() {
  const handleExportAll = () => {
    toast({
      title: "Data Export",
      description: "Generating export file...",
    });
    // In a full implementation, this would zip all notes
  };

  const handleDeleteAllLocalData = async () => {
    try {
      await noteService.clearAllNotes();
      toast({
        title: "Data Purged",
        description: "All local notes have been removed.",
      });
      window.location.reload();
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to delete local data.",
      });
    }
  };

  return (
    <div className="flex flex-col gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-32">
      {/* Header Branding */}
      <div className="flex flex-col items-center gap-4 text-center py-4">
        <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center shadow-xl shadow-primary/20">
          <NotebookPen className="text-white w-10 h-10" />
        </div>
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-bold tracking-tight text-foreground">NeuroNote AI</h1>
          <p className="text-sm text-muted-foreground font-medium">Capture thoughts. Find structure.</p>
        </div>
      </div>

      {/* App Status Card */}
      <div className="bg-card border border-border/50 rounded-3xl p-6 shadow-sm note-card-shadow">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center border border-border/50">
            <Shield className="text-primary w-6 h-6" />
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Privacy First</span>
            <span className="text-lg font-bold text-foreground">Local Discovery Mode</span>
          </div>
        </div>
        
        <p className="text-sm text-muted-foreground leading-relaxed">
          Your notes are saved exclusively on this device. NeuroNote AI uses local intelligence to structure your thoughts while keeping your data private and offline.
        </p>
      </div>

      {/* Future Roadmap Section */}
      <div className="flex flex-col gap-3 px-2">
        <h3 className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Next Generation</h3>
        <div className="bg-secondary/30 border border-border/50 rounded-2xl p-5 flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <Cloud className="w-5 h-5 text-muted-foreground/40" />
            <div className="flex flex-col">
              <span className="text-xs font-bold text-foreground/60">Cloud Ecosystem</span>
              <p className="text-[10px] text-muted-foreground">Secure sync and backup across devices is being prepared for a future release.</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Sparkles className="w-5 h-5 text-muted-foreground/40" />
            <div className="flex flex-col">
              <span className="text-xs font-bold text-foreground/60">Pro Insights</span>
              <p className="text-[10px] text-muted-foreground">Deep behavioral analysis and advanced AI agents are currently in development.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Legal & Data Section */}
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-3">
          <h3 className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest px-2">Legal & Data</h3>
          <div className="bg-card border border-border/50 rounded-3xl overflow-hidden shadow-sm">
            {/* Privacy Policy */}
            <Dialog>
              <DialogTrigger asChild>
                <button className="flex items-center justify-between w-full p-5 hover:bg-secondary/50 transition-colors border-b border-border/10 text-left">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary/10 rounded-xl">
                      <Shield className="w-5 h-5 text-primary" />
                    </div>
                    <span className="font-bold text-sm">Privacy Policy</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-muted-foreground" />
                </button>
              </DialogTrigger>
              <DialogContent className="rounded-3xl max-w-[90vw] md:max-w-lg">
                <DialogHeader>
                  <DialogTitle>Privacy Policy</DialogTitle>
                  <DialogDescription className="text-sm leading-relaxed pt-4 text-foreground/80">
                    NeuroNote AI stores your notes locally on your device. AI enhancement is a client-side request and processes only when you explicitly choose to enhance a note. We do not sell your data. Your privacy is our priority.
                  </DialogDescription>
                </DialogHeader>
              </DialogContent>
            </Dialog>

            {/* Terms of Use */}
            <Dialog>
              <DialogTrigger asChild>
                <button className="flex items-center justify-between w-full p-5 hover:bg-secondary/50 transition-colors border-b border-border/10 text-left">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-accent/10 rounded-xl">
                      <FileText className="w-5 h-5 text-accent" />
                    </div>
                    <span className="font-bold text-sm">Terms of Use</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-muted-foreground" />
                </button>
              </DialogTrigger>
              <DialogContent className="rounded-3xl max-w-[90vw] md:max-w-lg">
                <DialogHeader>
                  <DialogTitle>Terms of Use</DialogTitle>
                  <DialogDescription className="text-sm leading-relaxed pt-4 text-foreground/80">
                    By using NeuroNote AI, you are responsible for the notes you create. This app is provided as a productivity tool and should not be used to store highly sensitive information without manual backup.
                  </DialogDescription>
                </DialogHeader>
              </DialogContent>
            </Dialog>

            {/* Data Management Info */}
            <Dialog>
              <DialogTrigger asChild>
                <button className="flex items-center justify-between w-full p-5 hover:bg-secondary/50 transition-colors border-b border-border/10 text-left">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-amber-50 rounded-xl">
                      <Info className="w-5 h-5 text-amber-600" />
                    </div>
                    <span className="font-bold text-sm">Data & Account Info</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-muted-foreground" />
                </button>
              </DialogTrigger>
              <DialogContent className="rounded-3xl max-w-[90vw] md:max-w-lg">
                <DialogHeader>
                  <DialogTitle>Data & Account Information</DialogTitle>
                  <DialogDescription className="text-sm leading-relaxed pt-4 text-foreground/80">
                    Current Version: 1.0.0. All data is stored in your device's secure local storage. Account registration is not required for the current version. You can clear all data using the "Purge Device Data" option.
                  </DialogDescription>
                </DialogHeader>
              </DialogContent>
            </Dialog>

            {/* Delete Local Data (Destructive) */}
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <button className="flex items-center justify-between w-full p-5 hover:bg-destructive/5 transition-colors group text-left">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-destructive/10 rounded-xl">
                      <Trash2 className="w-5 h-5 text-destructive" />
                    </div>
                    <span className="font-bold text-sm text-destructive">Purge Device Data</span>
                  </div>
                  <AlertTriangle className="w-4 h-4 text-destructive/40 group-hover:text-destructive transition-colors" />
                </button>
              </AlertDialogTrigger>
              <AlertDialogContent className="rounded-3xl max-w-[90vw] md:max-w-md">
                <AlertDialogHeader>
                  <AlertDialogTitle className="text-destructive flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5" />
                    Confirm Data Purge
                  </AlertDialogTitle>
                  <AlertDialogDescription className="text-sm leading-relaxed text-foreground/80">
                    This action is <strong>irreversible</strong>. Every single note on this device will be permanently deleted. Are you absolutely sure?
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter className="gap-2 sm:gap-0">
                  <AlertDialogCancel className="rounded-2xl border-border/50">Cancel</AlertDialogCancel>
                  <AlertDialogAction 
                    onClick={handleDeleteAllLocalData}
                    className="bg-destructive text-destructive-foreground hover:bg-destructive/90 rounded-2xl"
                  >
                    Delete Everything
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </div>
      </div>
      
      <div className="text-center">
        <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-[0.2em]">
          Version 1.0.0
        </p>
      </div>
    </div>
  );
}
