import { Shield, Lock, Mail, ExternalLink, ShieldCheck, Fingerprint, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';
import { useState, type FormEvent } from 'react';
import { useAuthStore } from '../store/useAuthStore';
import { authService } from '../services/api';

export function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const loginStore = useAuthStore(state => state.login);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    try {
      // In this specific platform scenario, we assume the user is logging in as a platform admin
      const data = await authService.login({ email, password });
      
      // The API returns { user, token }
      loginStore(data.user, data.token);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Authentication failed. Please check your credentials.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-surface text-on-surface font-sans flex items-center justify-center p-6 relative overflow-hidden transition-colors duration-200">
      {/* Abstract Background Effects */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute -top-[20%] -left-[10%] w-[60%] h-[60%] rounded-full bg-primary/5 blur-[120px]"></div>
        <div className="absolute -bottom-[20%] -right-[10%] w-[50%] h-[50%] rounded-full bg-secondary-container/10 blur-[100px]"></div>
      </div>

      <motion.main 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative z-10 w-full max-w-[420px]"
      >
        <div className="mb-10 text-center">
          <div className="inline-flex items-center justify-center p-3 mb-6 bg-primary/10 rounded-2xl">
            <Shield className="w-10 h-10 text-primary" />
          </div>
          <h1 className="font-h text-3xl font-bold tracking-tight">VentraPOS</h1>
          <p className="font-ui text-sm text-outline uppercase tracking-[0.2em] mt-2 font-medium">Internal Admin Dashboard</p>
        </div>

        <div className="bg-surface-container border border-outline-variant/30 p-10 rounded-2xl shadow-[0px_8px_24px_rgba(0,0,0,0.4)]">
          <div className="mb-8">
            <h2 className="font-h text-2xl font-semibold">Secure Login</h2>
            <p className="text-sm text-on-surface-variant mt-1">Authorized personnel only.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="bg-error/10 border border-error/50 text-error text-xs p-3 rounded-lg flex items-start gap-2">
                <Shield className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}
            <div className="space-y-2">
              <label className="font-ui text-[10px] font-bold uppercase tracking-wider text-outline" htmlFor="email">Email Address</label>
              <div className="relative group">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-primary transition-colors w-4 h-4" />
                <input
                  required
                  disabled={isLoading}
                  className="w-full bg-surface-container-highest border border-outline-variant/30 text-on-surface rounded-lg py-3 pl-10 pr-3 focus:ring-1 focus:ring-primary focus:border-primary outline-none transition-all placeholder:text-outline/30 disabled:opacity-50"
                  id="email"
                  type="email"
                  placeholder="admin@ventrapos.internal"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="font-ui text-[10px] font-bold uppercase tracking-wider text-outline" htmlFor="password">Password</label>
                <button type="button" className="font-ui text-[10px] font-medium text-primary hover:underline">Forgot?</button>
              </div>
              <div className="relative group">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-primary transition-colors w-4 h-4" />
                <input
                  required
                  disabled={isLoading}
                  className="w-full bg-surface-container-highest border border-outline-variant/30 text-on-surface rounded-lg py-3 pl-10 pr-3 focus:ring-1 focus:ring-primary focus:border-primary outline-none transition-all placeholder:text-outline/30 disabled:opacity-50"
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            <div className="flex items-center space-x-2 pt-1">
              <input 
                className="w-4 h-4 rounded border-outline-variant/30 bg-surface-container-highest text-primary focus:ring-primary focus:ring-offset-0" 
                id="remember" 
                type="checkbox" 
              />
              <label className="text-sm text-on-surface-variant cursor-pointer select-none" htmlFor="remember">Remember this workstation</label>
            </div>

            <button 
              type="submit"
              disabled={isLoading}
              className="w-full bg-primary-container hover:brightness-110 text-on-primary-container font-ui font-bold py-3.5 rounded-lg transition-all active:scale-[0.98] shadow-lg shadow-primary-container/10 flex items-center justify-center gap-2 mt-4 disabled:opacity-50"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Authenticating...
                </>
              ) : (
                <>
                  Access Dashboard
                  <ExternalLink className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        </div>

        <div className="mt-10 text-center space-y-6">
          <div className="flex justify-center items-center space-x-6 text-outline">
            <div className="flex items-center space-x-2">
              <ShieldCheck className="w-4 h-4" />
              <span className="font-ui text-[10px] font-medium uppercase tracking-widest">Encrypted</span>
            </div>
            <div className="w-px h-3 bg-outline-variant/30"></div>
            <div className="flex items-center space-x-2">
              <Fingerprint className="w-4 h-4" />
              <span className="font-ui text-[10px] font-medium uppercase tracking-widest">MFA Required</span>
            </div>
          </div>
          <footer className="text-[10px] text-outline/60 leading-relaxed font-ui font-medium">
            © 2024 Ventra Technology Group. All rights reserved. 
            <br />
            Terminal ID: <span className="text-on-surface-variant font-mono">VP-ADM-882-01</span>
          </footer>
        </div>
      </motion.main>
    </div>
  );
}
