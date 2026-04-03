'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function AuthPage({ searchParams }: { searchParams: { signup?: string } }) {
  const isSignup = searchParams.signup === 'true';
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.type === 'email' ? 'email' : e.target.type === 'password' ? 'password' : 'name']: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const endpoint = isSignup ? '/api/auth/register' : '/api/auth/login';

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Une erreur est survenue');
      }

      if (isSignup) {
        // After signup, redirect to login
        router.push('/auth');
        // Success message is not needed if we redirect to login
      } else {
        // After login, redirect to dashboard
        router.push('/dashboard');
        router.refresh();
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent">
      <div className="w-full max-w-md space-y-8 bg-surface-low p-10 rounded-3xl border border-outline/10 shadow-2xl">
        <div className="text-center space-y-2">
          <Link href="/" className="inline-flex items-center gap-2 mb-8 group">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center font-bold text-background group-hover:rotate-12 transition-transform">S</div>
            <span className="text-xl font-bold font-manrope">SubLike</span>
          </Link>
          <h1 className="text-3xl font-bold font-manrope">
            {isSignup ? 'Créer un compte' : 'Bon retour !'}
          </h1>
          <p className="text-on-surface-variant text-sm">
            {isSignup ? 'Rejoignez la communauté SubLike dès aujourd\'hui.' : 'Connectez-vous pour gérer vos campagnes SMM.'}
          </p>
        </div>

        {error && (
          <div className="p-4 bg-red-500/10 border border-red-500/20 text-red-500 text-sm rounded-xl font-medium">
            {error}
          </div>
        )}

        <form className="space-y-6" onSubmit={handleSubmit}>
          {isSignup && (
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">Nom complet</label>
              <input 
                type="text" 
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="Jean Dupont"
                className="w-full bg-surface-high border border-outline/20 rounded-xl px-4 py-3 text-foreground placeholder:text-on-surface-variant/50 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
              />
            </div>
          )}
          
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">Email</label>
            <input 
              type="email" 
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="votre@email.com"
              className="w-full bg-surface-high border border-outline/20 rounded-xl px-4 py-3 text-foreground placeholder:text-on-surface-variant/50 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
            />
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">Mot de passe</label>
              {!isSignup && (
                <Link href="#" className="text-xs text-primary hover:underline">Oublié ?</Link>
              )}
            </div>
            <input 
              type="password" 
              required
              value={formData.password}
              onChange={handleChange}
              placeholder="••••••••"
              className="w-full bg-surface-high border border-outline/20 rounded-xl px-4 py-3 text-foreground placeholder:text-on-surface-variant/50 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
            />
          </div>

          <button 
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-primary text-background font-bold rounded-xl hover:bg-primary-dim transition-all shadow-lg shadow-primary/20 active:scale-95 disabled:opacity-50 disabled:scale-100 flex items-center justify-center gap-2"
          >
            {loading ? (
              <span className="w-5 h-5 border-2 border-background border-t-transparent rounded-full animate-spin"></span>
            ) : null}
            {isSignup ? 'S\'inscrire' : 'Se connecter'}
          </button>
        </form>

        <div className="text-center pt-4">
          <p className="text-sm text-on-surface-variant">
            {isSignup ? 'Vous avez déjà un compte ?' : 'Pas encore de compte ?'}{' '}
            <Link 
              href={isSignup ? '/auth' : '/auth?signup=true'} 
              className="text-primary font-bold hover:underline"
            >
              {isSignup ? 'Se connecter' : 'S\'inscrire'}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
