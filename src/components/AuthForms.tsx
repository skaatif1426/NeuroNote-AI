"use client"

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from '@/hooks/use-toast';
import { Mail, Lock, UserPlus, LogIn, Loader2 } from 'lucide-react';
import { useAuth } from '@/hooks/use-auth';

type AuthMode = 'login' | 'signup' | 'reset';

interface AuthFormsProps {
  onBack: () => void;
  onSuccess: () => void;
}

export function AuthForms({ onBack, onSuccess }: AuthFormsProps) {
  const [mode, setMode] = useState<AuthMode>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login, signup, resetPassword, isLoading } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      if (mode === 'login') {
        await login(email, password);
        toast({
          title: "Welcome back!",
          description: "You are now signed in (Mock Mode). Backend sync will be added in a future update.",
        });
        onSuccess();
      } else if (mode === 'signup') {
        await signup(email, password);
        toast({
          title: "Account created!",
          description: "Your mock account is ready. Your notes are currently local-only.",
        });
        onSuccess();
      } else if (mode === 'reset') {
        await resetPassword(email);
        toast({
          title: "Reset link sent",
          description: "A placeholder reset link has been 'sent' to your email.",
        });
        setMode('login');
      }
    } catch (err: any) {
      toast({
        variant: "destructive",
        title: "Error",
        description: err.message || "An unexpected error occurred.",
      });
    }
  };

  return (
    <div className="flex flex-col gap-6 w-full max-w-sm mx-auto animate-in fade-in zoom-in-95 duration-300 py-10">
      <div className="flex flex-col gap-2 text-center">
        <h2 className="text-2xl font-bold tracking-tight">
          {mode === 'login' && 'Welcome Back'}
          {mode === 'signup' && 'Join NeuroNote'}
          {mode === 'reset' && 'Reset Password'}
        </h2>
        <p className="text-sm text-muted-foreground">
          {mode === 'login' && 'Sign in to access your cloud profile foundation.'}
          {mode === 'signup' && 'Create an account to prepare for cloud sync.'}
          {mode === 'reset' && 'Enter your email to receive a reset link.'}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              id="email" 
              type="email" 
              placeholder="name@example.com" 
              className="pl-10"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={isLoading}
            />
          </div>
        </div>

        {mode !== 'reset' && (
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input 
                id="password" 
                type="password" 
                placeholder="••••••••" 
                className="pl-10"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                disabled={isLoading}
              />
            </div>
          </div>
        )}

        <Button 
          type="submit" 
          className="w-full py-6 rounded-2xl gap-2 text-base font-bold shadow-lg shadow-primary/20"
          disabled={isLoading}
        >
          {isLoading ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : (
            <>
              {mode === 'login' && <><LogIn className="w-5 h-5" /> Sign In</>}
              {mode === 'signup' && <><UserPlus className="w-5 h-5" /> Create Account</>}
              {mode === 'reset' && 'Send Reset Link'}
            </>
          )}
        </Button>
      </form>

      <div className="flex flex-col gap-3">
        {mode === 'login' && (
          <>
            <button 
              onClick={() => setMode('signup')}
              className="text-sm text-primary font-semibold hover:underline"
              disabled={isLoading}
            >
              Don't have an account? Sign up
            </button>
            <button 
              onClick={() => setMode('reset')}
              className="text-sm text-muted-foreground hover:underline"
              disabled={isLoading}
            >
              Forgot password?
            </button>
          </>
        )}
        {mode === 'signup' && (
          <button 
            onClick={() => setMode('login')}
            className="text-sm text-primary font-semibold hover:underline"
            disabled={isLoading}
          >
            Already have an account? Sign in
          </button>
        )}
        {mode === 'reset' && (
          <button 
            onClick={() => setMode('login')}
            className="text-sm text-primary font-semibold hover:underline"
            disabled={isLoading}
          >
            Back to login
          </button>
        )}
        <Button variant="ghost" onClick={onBack} className="mt-4" disabled={isLoading}>
          Cancel
        </Button>
      </div>

      <div className="p-4 bg-secondary/50 rounded-2xl border border-border/50">
        <p className="text-[10px] text-center text-muted-foreground leading-relaxed">
          Note: This is a <strong>mock authentication</strong> service. 
          Real backend connections will be added in the next phase. 
          Your notes remain saved locally on this device.
        </p>
      </div>
    </div>
  );
}
