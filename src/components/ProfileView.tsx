"use client"

import { useState } from 'react';
import { 
  User, 
  Shield, 
  FileText, 
  Download, 
  ShieldAlert, 
  LogIn, 
  LogOut, 
  ChevronRight, 
  NotebookPen, 
  BadgeCheck, 
  CloudOff, 
  Trash2, 
  Info, 
  AlertTriangle 
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AuthForms } from './AuthForms';
import { toast } from '@/hooks/use-toast';
import { useAuth } from '@/hooks/use-auth';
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

  const handleDeleteAllLocalData = async () => {
    try {
      await noteService.clearAllNotes();
      toast({
        title: "Local notes deleted",
        description: "All notes have been removed from this device.",
      });
      // Force refresh of the notes list if visible, but since we are in ProfileView 
      // the list will refresh when user switches back to Notes tab.
      window.location.reload(); // Simple way to reset app state
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to delete local data.",
      });
    }
  };

  if (showAuth) {
    return <AuthForms onBack={() => setShowAuth(false)} onSuccess={() => setShowAuth(false)} />;
  }

  return (
    <div className="flex flex-col gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-32">
      {/* Header Branding */}
      <div className="flex flex-col items-center gap-4 text-center py-4">
        <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center shadow-xl shadow-primary/20">
          <NotebookPen className="text-white w-10 h-10" />
        </div>
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-bold tracking-tight text-foreground">NeuroNote AI</h1>
          <p className="text-sm text-muted-foreground">Version 1.2.0 • Play Store Ready</p>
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

      {/* Legal & Data Section */}
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-3">
          <h3 className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest px-2">Legal & Data</h3>
          <div className="bg-card border border-border/50 rounded-3xl overflow-hidden shadow-sm">
            {/* Privacy Policy */}
            <Dialog>
              <DialogTrigger asChild>
                <button className="flex items-center justify-between w-full p-5 hover:bg-secondary/50 transition-colors border-b border-border/10">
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
                    NeuroNote AI stores your notes locally on your device. AI enhancement, when connected, may send selected note text for processing only when you choose to enhance a note. We do not sell your data. Your privacy is our priority.
                  </DialogDescription>
                </DialogHeader>
              </DialogContent>
            </Dialog>

            {/* Terms of Use */}
            <Dialog>
              <DialogTrigger asChild>
                <button className="flex items-center justify-between w-full p-5 hover:bg-secondary/50 transition-colors border-b border-border/10">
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
                    By using NeuroNote AI, you are responsible for the notes you create. This app is provided as a productivity tool and should not be used to store highly sensitive information without backup. Use responsibly.
                  </DialogDescription>
                </DialogHeader>
              </DialogContent>
            </Dialog>

            {/* Export Data */}
            <button 
              onClick={handleExportAll}
              className="flex items-center justify-between w-full p-5 hover:bg-secondary/50 transition-colors border-b border-border/10"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-emerald-50 rounded-xl">
                  <Download className="w-5 h-5 text-emerald-600" />
                </div>
                <span className="font-bold text-sm">Export Local Data</span>
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </button>

            {/* Account Deletion Info */}
            <Dialog>
              <DialogTrigger asChild>
                <button className="flex items-center justify-between w-full p-5 hover:bg-secondary/50 transition-colors border-b border-border/10">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-amber-50 rounded-xl">
                      <Info className="w-5 h-5 text-amber-600" />
                    </div>
                    <span className="font-bold text-sm">Account Deletion</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-muted-foreground" />
                </button>
              </DialogTrigger>
              <DialogContent className="rounded-3xl max-w-[90vw] md:max-w-lg">
                <DialogHeader>
                  <DialogTitle>Account Deletion</DialogTitle>
                  <DialogDescription className="text-sm leading-relaxed pt-4 text-foreground/80">
                    Account deletion will be available when real account login is connected. Currently, your data is local to this device. You can purge all local data using the "Delete Local Data" option.
                  </DialogDescription>
                </DialogHeader>
              </DialogContent>
            </Dialog>

            {/* Delete Local Data (Destructive) */}
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <button className="flex items-center justify-between w-full p-5 hover:bg-destructive/5 transition-colors group">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-destructive/10 rounded-xl">
                      <Trash2 className="w-5 h-5 text-destructive" />
                    </div>
                    <span className="font-bold text-sm text-destructive">Delete Local Data</span>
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
                    This action is <strong>irreversible</strong>. Every single note on this device will be permanently deleted. Are you absolutely sure you want to proceed?
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter className="gap-2 sm:gap-0">
                  <AlertDialogCancel className="rounded-2xl border-border/50">Cancel</AlertDialogCancel>
                  <AlertDialogAction 
                    onClick={handleDeleteAllLocalData}
                    className="bg-destructive text-destructive-foreground hover:bg-destructive/90 rounded-2xl"
                  >
                    Yes, Delete Everything
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </div>
      </div>
    </div>
  );
}
