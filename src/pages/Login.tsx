import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, User, BookOpen, LogIn, ArrowRight } from 'lucide-react';
import { login, UserRole } from '@/lib/auth';
import Navbar from '@/components/Navbar';

export default function Login() {
  const navigate = useNavigate();
  const [role, setRole] = useState<UserRole | null>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email || !password) { setError('Please fill all fields.'); return; }
    const user = login(email, password);
    if (user) {
      navigate('/dashboard');
    } else {
      setError('Invalid credentials. Please check your email and password.');
    }
  };

  const selectRole = (r: UserRole) => {
    setRole(r);
    setEmail(r === 'mentor' ? 'mentor@eduvista.edu' : 'student@eduvista.edu');
    setPassword(r === 'mentor' ? 'mentor123' : 'student123');
    setError('');
  };

  return (
    <div className="min-h-screen bg-secondary/30">
      <Navbar />
      <div className="flex min-h-[calc(100vh-3.5rem)] items-center justify-center px-4 py-8">
        <div className="w-full max-w-sm">
          <div className="rounded-lg border border-border bg-background p-6 shadow-sm">
            <div className="mb-5 text-center">
              <h1 className="text-xl font-semibold text-foreground">Sign In</h1>
              <p className="mt-1 text-sm text-muted-foreground">Enter your credentials to continue</p>
            </div>

            {error && (
              <div className="mb-4 rounded-md bg-destructive/10 border border-destructive/20 px-3 py-2 text-sm text-destructive">
                {error}
              </div>
            )}

            {/* Quick Role Selection */}
            <div className="mb-4">
              <label className="mb-1.5 block text-xs font-medium text-muted-foreground">Quick Demo Login</label>
              <div className="grid grid-cols-2 gap-2">
                <button type="button" onClick={() => selectRole('mentor')}
                  className={`flex items-center justify-center gap-1.5 rounded-md border px-3 py-2 text-sm font-medium transition-colors ${
                    role === 'mentor' ? 'border-primary bg-primary/5 text-primary' : 'border-border text-muted-foreground hover:bg-secondary'
                  }`}>
                  <BookOpen className="h-3.5 w-3.5" /> Mentor
                </button>
                <button type="button" onClick={() => selectRole('student')}
                  className={`flex items-center justify-center gap-1.5 rounded-md border px-3 py-2 text-sm font-medium transition-colors ${
                    role === 'student' ? 'border-primary bg-primary/5 text-primary' : 'border-border text-muted-foreground hover:bg-secondary'
                  }`}>
                  <User className="h-3.5 w-3.5" /> Student
                </button>
              </div>
            </div>

            <div className="relative mb-4">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-border" /></div>
              <div className="relative flex justify-center"><span className="bg-background px-2 text-xs text-muted-foreground">or enter credentials</span></div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3">
              <div>
                <label className="mb-1 block text-sm font-medium text-foreground">Email</label>
                <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Enter your email"
                  className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground outline-none transition-colors focus:border-ring focus:ring-1 focus:ring-ring" />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-foreground">Password</label>
                <div className="relative">
                  <input type={showPassword ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} placeholder="Enter your password"
                    className="w-full rounded-md border border-input bg-background px-3 py-2 pr-9 text-sm text-foreground placeholder:text-muted-foreground outline-none transition-colors focus:border-ring focus:ring-1 focus:ring-ring" />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <button type="submit" className="w-full inline-flex items-center justify-center gap-1.5 rounded-md bg-primary py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90">
                <LogIn className="h-4 w-4" /> Sign In
              </button>
            </form>

            {role && (
              <p className="mt-3 text-center text-xs text-muted-foreground bg-secondary rounded-md px-2 py-1.5">
                Demo: {role === 'mentor' ? 'mentor@eduvista.edu / mentor123' : 'student@eduvista.edu / student123'}
              </p>
            )}

            <p className="mt-4 text-center text-sm text-muted-foreground">
              Don't have an account?{' '}
              <Link to="/signup" className="font-medium text-primary hover:underline">
                Sign Up <ArrowRight className="inline h-3 w-3" />
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
