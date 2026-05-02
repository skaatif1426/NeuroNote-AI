"use client"

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from '@/hooks/use-toast';
import { Mail, Lock, ArrowRight, UserPlus, LogIn } from 'lucide-react';

type AuthMode = 'login' | 'signup' | 'reset';

interface AuthFormsProps {
  onBack: () => void;
}

export function AuthForms({ onBack }: AuthFormsProps) {
  const [mode, setMode] = useState<AuthMode>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Authentication Placeholder",
      description: "Real authentication will be connected in the next phase.",
    });
  };

  return (
    <div className="flex flex-col gap-6 w-full max-w-sm mx-auto animate-in fade-in zoom-in-95 duration-300">
      <div className="flex flex-col gap-2 text-center">
        <h2 className="text-2xl font-bold tracking-tight">
          {mode === 'login' && 'Welcome Back'}
          {mode === 'signup' && 'Join NeuroNote'}
          {mode === 'reset' && 'Reset Password'}
        </h2>
        <p className="text-sm text-muted-foreground">
          {mode === 'login' && 'Sign in to sync your notes to the cloud.'}
          {mode === 'signup' && 'Create an account to keep your thoughts safe.'}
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
              />
            </div>
          </div>
        )}

        <Button type="submit" className="w-full py-6 rounded-2xl gap-2 text-base font-bold">
          {mode === 'login' && <><LogIn className="w-5 h-5" /> Sign In</>}
          {mode === 'signup' && <><UserPlus className="w-5 h-5" /> Create Account</>}
          {mode === 'reset' && 'Send Reset Link'}
        </Button>
      </form>

      <div className="flex flex-col gap-3">
        {mode === 'login' && (
          <>
            <button 
              onClick={() => setMode('signup')}
              className="text-sm text-primary font-semibold hover:underline"
            >
              Don't have an account? Sign up
            </button>
            <button 
              onClick={() => setMode('reset')}
              className="text-sm text-muted-foreground hover:underline"
            >
              Forgot password?
            </button>
          </>
        )}
        {mode === 'signup' && (
          <button 
            onClick={() => setMode('login')}
            className="text-sm text-primary font-semibold hover:underline"
          >
            Already have an account? Sign in
          </button>
        )}
        {mode === 'reset' && (
          <button 
            onClick={() => setMode('login')}
            className="text-sm text-primary font-semibold hover:underline"
          >
            Back to login
          </button>
        )}
        <Button variant="ghost" onClick={onBack} className="mt-4">
          Cancel
        </Button>
      </div>
    </div>
  );
}
