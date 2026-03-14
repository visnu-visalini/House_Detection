import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Building2, UserRound } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { demoUsers } from '../services/mockData';

const roles = [
  {
    key: 'customer',
    title: 'Customer',
    icon: UserRound,
    description: 'Search homes by AI-detected amenities and inspect property details.',
  },
  {
    key: 'agent',
    title: 'Real estate agent',
    icon: Building2,
    description: 'Upload images, review AI analysis, preview listing copy, and publish.',
  },
];

export default function LoginPage() {
  const navigate = useNavigate();
  const { actions } = useApp();
  const [selectedRole, setSelectedRole] = React.useState('customer');
  const [form, setForm] = React.useState({
    email: demoUsers.customer.email,
    password: demoUsers.customer.password,
  });
  const [error, setError] = React.useState('');
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  React.useEffect(() => {
    setForm({
      email: demoUsers[selectedRole].email,
      password: demoUsers[selectedRole].password,
    });
    setError('');
  }, [selectedRole]);

  async function handleSubmit(event) {
    event.preventDefault();
    setIsSubmitting(true);
    setError('');

    try {
      await actions.handleLogin({
        role: selectedRole,
        email: form.email,
        password: form.password,
      });

      navigate(selectedRole === 'agent' ? '/agent' : '/customer');
    } catch (submitError) {
      setError(submitError.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="page-section">
      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          <div>
            <p className="eyebrow">Role selection</p>
            <h1 className="mt-2 text-4xl font-semibold">Choose your workspace.</h1>
            <p className="mt-3 text-lg text-[var(--text-muted)]">
              The login is wired to a mock-capable API layer, so the demo works with or without
              a live backend.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {roles.map((role) => (
              <motion.button
                key={role.key}
                whileHover={{ y: -4 }}
                type="button"
                onClick={() => setSelectedRole(role.key)}
                className={`surface-card p-6 text-left ${
                  selectedRole === role.key ? 'ring-2 ring-accent/50' : ''
                }`}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--bg-soft)] text-accent">
                  <role.icon size={18} />
                </div>
                <h2 className="mt-4 text-lg font-semibold">{role.title}</h2>
                <p className="mt-2 text-sm text-[var(--text-muted)]">{role.description}</p>
              </motion.button>
            ))}
          </div>
        </div>

        <div className="surface-card p-7">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <p className="eyebrow">Demo credentials</p>
              <h2 className="mt-2 text-2xl font-semibold capitalize">{selectedRole} login</h2>
            </div>
            <label className="block text-sm font-medium">
              Email
              <input
                value={form.email}
                onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
                className="input-base mt-2"
              />
            </label>
            <label className="block text-sm font-medium">
              Password
              <input
                type="password"
                value={form.password}
                onChange={(event) =>
                  setForm((current) => ({ ...current, password: event.target.value }))
                }
                className="input-base mt-2"
              />
            </label>
            {error ? <p className="text-sm text-red-500">{error}</p> : null}
            <button type="submit" disabled={isSubmitting} className="btn-primary w-full">
              {isSubmitting ? 'Signing in...' : 'Continue'}
            </button>
            <div className="surface-soft p-4 text-sm text-[var(--text-muted)]">
              <p className="font-semibold text-[var(--text)]">Demo credentials</p>
              <p className="mt-1">Email: {demoUsers[selectedRole].email}</p>
              <p>Password: {demoUsers[selectedRole].password}</p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
