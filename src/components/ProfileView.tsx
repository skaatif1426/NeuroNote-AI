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
  Sparkles,
  Heart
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
  const handleDeleteAllLocalData = async () => {
    try {
      await noteService.clearAllNotes();
      toast({
        title: "Mind cleared",
        description: "Your local thoughts have been removed.",
      });
      window.location.reload();
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to clear data.",
      });
    }
  };

  return (
    <div className="flex flex-col gap-12 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-36">
      {/* Header Branding */}
      <div className="flex flex-col items-center gap-6 text-center py-8">
        <div className="w-20 h-20 bg-primary rounded-[2rem] rotate-6 flex items-center justify-center shadow-2xl shadow-primary/20">
          <NotebookPen className="text-white w-10 h-10" />
        </div>
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-bold tracking-tight text-foreground">NeuroNote AI</h1>
          <p className="text-base text-muted-foreground font-medium italic opacity-60">A quiet space for your mind.</p>
        </div>
      </div>

      {/* App Status Card */}
      <div className="bg-card border border-border/20 rounded-[2.5rem] p-8 shadow-sm note-card-shadow text-center">
        <div className="w-14 h-14 bg-primary/5 rounded-full flex items-center justify-center mx-auto mb-6">
          <Shield className="text-primary/40 w-7 h-7" />
        </div>
        <h2 className="text-xl font-bold text-foreground mb-3">Your thoughts are private</h2>
        <p className="text-base text-muted-foreground/80 leading-relaxed max-w-xs mx-auto italic">
          Everything you write stays safely on this device. We believe your ideas deserve a sanctuary.
        </p>
      </div>

      {/* Legal & Data Section */}
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-4">
          <h3 className="text-[11px] font-bold text-muted-foreground/30 uppercase tracking-[0.2em] px-4">Sanctuary Rules</h3>
          <div className="bg-card border border-border/20 rounded-[2.5rem] overflow-hidden shadow-sm">
            {/* Privacy Policy */}
            <Dialog>
              <DialogTrigger asChild>
                <button className="flex items-center justify-between w-full p-6 hover:bg-secondary/30 transition-colors border-b border-border/10 text-left soft-press">
                  <div className="flex items-center gap-4">
                    <Shield className="w-5 h-5 text-primary/40" />
                    <span className="font-bold text-base">Privacy</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-muted-foreground/30" />
                </button>
              </DialogTrigger>
              <DialogContent className="rounded-[2.5rem] max-w-[90vw] md:max-w-lg">
                <DialogHeader>
                  <DialogTitle>Our promise</DialogTitle>
                  <DialogDescription className="text-base leading-relaxed pt-4 text-foreground/80 italic">
                    NeuroNote AI stores your notes locally on your device. AI enhancement is a client-side request and processes only when you explicitly choose to enhance a note. We do not sell your data. Your privacy is our priority.
                  </DialogDescription>
                </DialogHeader>
              </DialogContent>
            </Dialog>

            {/* Terms of Use */}
            <Dialog>
              <DialogTrigger asChild>
                <button className="flex items-center justify-between w-full p-6 hover:bg-secondary/30 transition-colors border-b border-border/10 text-left soft-press">
                  <div className="flex items-center gap-4">
                    <FileText className="w-5 h-5 text-accent/40" />
                    <span className="font-bold text-base">Responsibility</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-muted-foreground/30" />
                </button>
              </DialogTrigger>
              <DialogContent className="rounded-[2.5rem] max-w-[90vw] md:max-w-lg">
                <DialogHeader>
                  <DialogTitle>Usage</DialogTitle>
                  <DialogDescription className="text-base leading-relaxed pt-4 text-foreground/80 italic">
                    By using NeuroNote AI, you are responsible for the notes you create. This app is provided as a productivity tool and should not be used to store highly sensitive information without manual backup.
                  </DialogDescription>
                </DialogHeader>
              </DialogContent>
            </Dialog>

            {/* Delete Local Data (Destructive) */}
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <button className="flex items-center justify-between w-full p-6 hover:bg-destructive/5 group text-left transition-colors soft-press">
                  <div className="flex items-center gap-4">
                    <Trash2 className="w-5 h-5 text-destructive/40 group-hover:text-destructive" />
                    <span className="font-bold text-base text-destructive/60 group-hover:text-destructive">Let everything go</span>
                  </div>
                  <AlertTriangle className="w-4 h-4 text-destructive/20" />
                </button>
              </AlertDialogTrigger>
              <AlertDialogContent className="rounded-[2.5rem] max-w-[90vw] md:max-w-md">
                <AlertDialogHeader>
                  <AlertDialogTitle className="text-destructive flex items-center gap-3">
                    <AlertTriangle className="w-6 h-6" />
                    Clear your mind?
                  </AlertDialogTitle>
                  <AlertDialogDescription className="text-base leading-relaxed text-foreground/80 pt-2">
                    This will permanently remove every single note on this device. This cannot be undone. Are you sure?
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter className="gap-4 mt-6">
                  <AlertDialogCancel className="rounded-[1.5rem] border-border/50">Keep them</AlertDialogCancel>
                  <AlertDialogAction 
                    onClick={handleDeleteAllLocalData}
                    className="bg-destructive text-white hover:bg-destructive/90 rounded-[1.5rem]"
                  >
                    Yes, clear everything
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </div>
      </div>
      
      <div className="flex flex-col items-center justify-center gap-2 opacity-30 italic">
        <Heart className="w-4 h-4 text-primary fill-current" />
        <p className="text-[11px] font-bold uppercase tracking-[0.3em]">
          Version 1.0.0
        </p>
      </div>
    </div>
  );
}