import { useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { ArrowRight, Lock, Mail } from "lucide-react";
import Logo from "../../components/layout/Logo.jsx";
import { DEMO_CREDENTIALS } from "../../data/admin.js";
import { useAdminAuth } from "../../context/AdminAuthContext.jsx";
import { useDocumentTitle } from "../../lib/useDocumentTitle.js";

export default function AdminLogin() {
  useDocumentTitle("Admin sign in");
  const { isAuthenticated, login } = useAdminAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState(DEMO_CREDENTIALS.email);
  const [password, setPassword] = useState(DEMO_CREDENTIALS.password);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const destination = location.state?.from || "/admin";

  if (isAuthenticated) {
    return <Navigate to={destination} replace />;
  }

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitting(true);
    setError("");

    window.setTimeout(() => {
      const result = login(email, password);
      setSubmitting(false);
      if (result.ok) {
        navigate(destination, { replace: true });
      } else {
        setError(result.message);
      }
    }, 250);
  };

  return (
    <div className="min-h-screen bg-[2d2d2d] text-[f9f7f2] lg:grid lg:grid-cols-[1.05fr_0.95fr]">
      <div className="relative hidden overflow-hidden lg:block">
        <img
          src="https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1600&q=80"
          alt="Warmly lit lodge interior overlooking nature"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[2d2d2d]/88 via-[2d2d2d]/35 to-[2d2d2d]/20" />
        <div className="relative flex h-full flex-col justify-between p-10 xl:p-14">
          <Logo tone="light" />
          <div className="max-w-lg">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold">
              Staff workspace
            </p>
            <h1 className="mt-4 font-display text-[clamp(2.2rem,4.4vw,3.6rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[f9f7f2]">
              Run the residence with the same care guests feel on arrival.
            </h1>
            <p className="mt-5 max-w-md text-[14px] leading-7 text-[f9f7f2]/72">
              Manage bookings, stays, guest relationships and messages in one
              calm workspace built for the Ubuntu Stays team.
            </p>
          </div>
          <p className="text-[11px] uppercase tracking-[0.18em] text-[f9f7f2]/45">
            Musanze, Rwanda
          </p>
        </div>
      </div>

      <div className="flex min-h-screen items-center justify-center px-5 py-10 sm:px-8">
        <div className="w-full max-w-md">
          <div className="mb-8 lg:hidden">
            <Logo tone="light" />
          </div>

          <div className="rounded-[20px] border border-white/[0.08] bg-[f9f7f2] p-6 text-[2d2d2d] shadow-2xl shadow-black/20 sm:p-8">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[8b4513]">
              Admin sign in
            </p>
            <h2 className="mt-3 font-display text-[28px] font-bold tracking-[-0.03em] text-[2d2d2d]">
              Welcome back
            </h2>
            <p className="mt-2 text-[13px] leading-6 text-[rgb(45 45 45 / 0.6)]">
              Use your staff credentials to access the Ubuntu Stays dashboard.
            </p>

            <form onSubmit={handleSubmit} className="mt-7 space-y-4">
              <label className="block">
                <span className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.16em] text-[rgb(45 45 45 / 0.6)]">
                  Email
                </span>
                <span className="relative block">
                  <Mail
                    size={15}
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[rgb(45 45 45 / 0.4)]"
                  />
                  <input
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    autoComplete="username"
                    required
                    className="w-full rounded-[10px] border border-[e0e0e0] bg-white py-3 pl-10 pr-4 text-[13px] text-[2d2d2d] placeholder:text-[rgb(45 45 45 / 0.4)] focus:border-clay/40 focus:outline-none focus:ring-2 focus:ring-[c5a059]/25"
                    placeholder="admin@ubuntustays.com"
                  />
                </span>
              </label>

              <label className="block">
                <span className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.16em] text-[rgb(45 45 45 / 0.6)]">
                  Password
                </span>
                <span className="relative block">
                  <Lock
                    size={15}
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[rgb(45 45 45 / 0.4)]"
                  />
                  <input
                    type="password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    autoComplete="current-password"
                    required
                    className="w-full rounded-[10px] border border-[e0e0e0] bg-white py-3 pl-10 pr-4 text-[13px] text-[2d2d2d] placeholder:text-[rgb(45 45 45 / 0.4)] focus:border-clay/40 focus:outline-none focus:ring-2 focus:ring-[c5a059]/25"
                    placeholder="Enter your password"
                  />
                </span>
              </label>

              {error ? (
                <p className="rounded-[10px] border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-[12px] text-rose-700">
                  {error}
                </p>
              ) : null}

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-[10px] bg-[2d2d2d] px-5 py-3.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[f9f7f2] transition hover:bg-pine disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting ? "Signing in" : "Sign in"}
                <ArrowRight size={14} />
              </button>
            </form>

            <div className="mt-6 rounded-[12px] border border-[e7e1d5] bg-[f1ede6] px-4 py-3.5 text-[12px] leading-5 text-[rgb(45 45 45 / 0.6)]">
              <p className="font-semibold text-[rgb(45 45 45 / 0.9)]">Demo access</p>
              <p className="mt-1">
                Email: <span className="font-medium text-[2d2d2d]">{DEMO_CREDENTIALS.email}</span>
              </p>
              <p>
                Password: <span className="font-medium text-[2d2d2d]">{DEMO_CREDENTIALS.password}</span>
              </p>
            </div>
          </div>

          <p className="mt-6 text-center text-[11px] text-[f9f7f2]/45 lg:text-[rgb(45 45 45 / 0.6)]">
            <a href="/" className="transition hover:text-[f9f7f2] lg:hover:text-[2d2d2d]">
              ← Back to the website
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
