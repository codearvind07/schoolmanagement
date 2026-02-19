'use client';

import { FormEvent, useState } from 'react';
import { api } from '@/lib/api';
import styles from './login-card.module.css';

type LoginResponse = {
  message: string;
  user?: {
    name: string;
    role: string;
    schoolName: string;
  };
};

export default function LoginCard() {
  const [email, setEmail] = useState('admin@demo-school.com');
  const [password, setPassword] = useState('Admin@123');
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setStatus('Authenticating...');

    try {
      const { data } = await api.post<LoginResponse>('/auth/login', { email, password });
      setStatus(`${data.message} Welcome ${data.user?.name}.`);
    } catch (error: any) {
      setStatus(error?.response?.data?.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <h1>School Management Portal</h1>
        <p>Inspired by SchoolAxis style login with a cleaner modern UI.</p>
      </div>
      <form className={styles.form} onSubmit={handleSubmit}>
        <label>
          Email
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </label>
        <label>
          Password
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </label>
        <button type="submit" disabled={loading}>
          {loading ? 'Signing in...' : 'Login'}
        </button>
        <p className={styles.status}>{status}</p>
      </form>
    </div>
  );
}
