import { useState } from 'react';
import PageShell from '../components/layout/PageShell.jsx';
import { Button } from '../components/ui/button.jsx';
import { Card, CardContent } from '../components/ui/card.jsx';
import { Input } from '../components/ui/input.jsx';

const initialForm = {
  email: '',
  password: '',
};

function AppleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <path
        fill="currentColor"
        d="M16.7 12.1c0-2 1.6-3 1.7-3.1-1-1.5-2.7-1.7-3.2-1.7-1.4-.1-2.7.8-3.4.8s-1.8-.8-3-.8c-1.5 0-2.9.9-3.7 2.3-1.6 2.8-.4 7 1.1 9.2.7 1.1 1.6 2.3 2.7 2.2 1.1 0 1.5-.7 2.8-.7s1.7.7 2.8.7c1.2 0 1.9-1.1 2.6-2.1.8-1.2 1.1-2.4 1.1-2.5 0 0-2.5-1-2.5-4.3Zm-2.3-6.2c.6-.7 1-1.7.9-2.7-.9 0-1.9.6-2.5 1.3-.6.6-1 1.6-.9 2.6 1 0 1.9-.5 2.5-1.2Z"
      />
    </svg>
  );
}

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <path
        fill="currentColor"
        d="M21.8 12.2c0-.8-.1-1.4-.2-2h-9.6v3.8h5.6c-.1.9-.8 2.3-2.2 3.2l3.3 2.5c2-1.8 3.1-4.5 3.1-7.5Z"
      />
      <path
        fill="currentColor"
        d="M12 22c2.9 0 5.3-1 7-2.7l-3.3-2.5c-.9.6-2.1 1.1-3.7 1.1-2.8 0-5.2-1.8-6-4.4l-3.4 2.6C4.2 19.5 7.8 22 12 22Z"
      />
      <path
        fill="currentColor"
        d="M6 13.5c-.2-.6-.3-1.1-.3-1.7s.1-1.2.3-1.7L2.6 7.5A10 10 0 0 0 2 11.8c0 1.5.4 2.9 1.1 4.2L6 13.5Z"
      />
      <path
        fill="currentColor"
        d="M12 5.8c1.9 0 3.1.8 3.9 1.5l2.8-2.8C17.3 3 14.9 2 12 2 7.8 2 4.2 4.5 2.6 7.5L6 10.1c.8-2.6 3.2-4.3 6-4.3Z"
      />
    </svg>
  );
}

function MetaIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <path
        fill="currentColor"
        d="M16.2 5.5c-1.9 0-3.2 1.4-4.1 3.2-.9-1.8-2.1-3.2-4-3.2C5 5.5 3 8.1 3 12.1s2.1 6.4 4.8 6.4c1.5 0 2.6-1 4.3-4.1 1.7 3.1 2.8 4.1 4.3 4.1 2.7 0 4.8-2.4 4.8-6.4s-2-6.6-5-6.6Zm-8 10.7c-1.1 0-2-1.6-2-3.8s.8-3.7 1.9-3.7c1.2 0 2.3 2 3.2 4-.9 1.9-2 3.5-3.1 3.5Zm7.6 0c-1.1 0-2.2-1.6-3.1-3.5.9-2 2-4 3.2-4 1.1 0 1.9 1.4 1.9 3.7s-.9 3.8-2 3.8Z"
      />
    </svg>
  );
}

function SignupPage() {
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setError('');
    setSubmitted(false);

    if (!form.email.trim() || !form.password.trim()) {
      setError('Email and password are required.');
      return;
    }

    setSubmitted(true);
    setForm(initialForm);
  };

  return (
    <PageShell>
      <section aria-label="Sign in" className="mt-4">
        <Card className="mx-auto w-full max-w-5xl overflow-hidden border-[#d6c6aa] bg-[#fff9ef]/90 p-0 shadow-xl shadow-slate-900/10">
          <CardContent className="grid p-0 md:grid-cols-2">
            <form className="p-6 md:p-8" onSubmit={handleSubmit}>
              <div className="mx-auto flex max-w-sm flex-col gap-5">
                <div className="text-center md:text-left">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-teal-700">
                    Account
                  </p>
                  <h1 className="mt-2 text-3xl font-semibold tracking-tight">Welcome back</h1>
                  <p className="mt-2 text-base text-slate-600">
                    Sign in to your Sudo Ecommerce account.
                  </p>
                </div>

                {error && (
                  <div className="rounded-xl border border-rose-300 bg-rose-50 px-3 py-2 text-sm text-rose-700">
                    {error}
                  </div>
                )}
                {submitted && (
                  <div className="rounded-xl border border-emerald-300 bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
                    Logged in successfully.
                  </div>
                )}

                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-semibold text-slate-900">
                    Email
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="name@example.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label htmlFor="password" className="text-sm font-semibold text-slate-900">
                      Password
                    </label>
                    <button
                      type="button"
                      className="focus-ring rounded-md text-sm text-slate-600 underline-offset-4 hover:underline"
                    >
                      Forgot password?
                    </button>
                  </div>
                  <Input
                    id="password"
                    name="password"
                    type="password"
                    value={form.password}
                    onChange={handleChange}
                    required
                  />
                </div>

                <Button type="submit" className="w-full">
                  Login
                </Button>

                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t border-[#d6c6aa]" />
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="bg-[#fff9ef] px-2 text-slate-500">Or continue with</span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <Button variant="outline" size="icon" aria-label="Login with Apple">
                    <AppleIcon />
                  </Button>
                  <Button variant="outline" size="icon" aria-label="Login with Google">
                    <GoogleIcon />
                  </Button>
                  <Button variant="outline" size="icon" aria-label="Login with Meta">
                    <MetaIcon />
                  </Button>
                </div>

                <p className="text-center text-base text-slate-600">
                  Do not have an account?{' '}
                  <button
                    type="button"
                    className="focus-ring rounded-md font-semibold text-slate-900 underline underline-offset-4"
                  >
                    Sign up
                  </button>
                </p>
              </div>
            </form>

            <div className="hidden border-l border-[#d6c6aa] bg-gradient-to-br from-teal-900 via-slate-900 to-slate-800 p-8 text-white md:flex md:flex-col md:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-teal-200">
                  Members
                </p>
                <h2 className="mt-2 text-3xl font-semibold leading-tight">
                  Faster checkout and personalized picks.
                </h2>
                <p className="mt-3 text-sm text-slate-200">
                  Track orders, save favorites, and access curated product updates.
                </p>
              </div>

              <ul className="space-y-3 text-sm">
                <li className="rounded-xl border border-white/20 bg-white/10 px-4 py-3">
                  Priority support for account holders
                </li>
                <li className="rounded-xl border border-white/20 bg-white/10 px-4 py-3">
                  Order history and one-click reorders
                </li>
                <li className="rounded-xl border border-white/20 bg-white/10 px-4 py-3">
                  New drop notifications
                </li>
              </ul>
            </div>
          </CardContent>
        </Card>

        <p className="mt-4 text-center text-xs text-slate-500">
          By continuing, you agree to our Terms of Service and Privacy Policy.
        </p>
      </section>
    </PageShell>
  );
}

export default SignupPage;
