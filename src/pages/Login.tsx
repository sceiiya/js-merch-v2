import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router';
import AuthShell from '../components/AuthShell';
import PageMeta from '../seo/PageMeta';
import { loginClient } from '../store';

export default function Login() {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const result = loginClient(username.trim(), password);
    if (result.success) {
      navigate('/');
      return;
    }
    if (result.message === 'OTP Not Verified') {
      alert('OTP not verified, please check your email.');
      navigate('/otp');
      return;
    }
    setError('Login Failed');
  }

  return (
    <AuthShell>
      <PageMeta
        title="Login"
        description="Sign in to JS Merch to browse developer apparel and gear, manage your cart, and check out."
        path="/login"
      />
      <div className="w-full max-w-sm rounded-xl border border-stone-800/20 bg-stone-100 p-8 shadow-xl">
        <h1 className="mb-6 text-center text-2xl font-bold text-[#245D1E]">LOGIN</h1>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <label className="block text-sm font-medium text-stone-700">
            Username
            <input
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              className="mt-1 w-full rounded-md border border-stone-300 bg-white px-3 py-2"
              autoComplete="username"
            />
          </label>
          <label className="block text-sm font-medium text-stone-700">
            Password
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="mt-1 w-full rounded-md border border-stone-300 bg-white px-3 py-2"
              autoComplete="current-password"
            />
          </label>
          {error ? <p className="text-sm text-red-600">{error}</p> : null}
          <button type="submit" className="w-full rounded-md bg-[#245D1E] py-2 font-semibold text-white hover:bg-[#348d2a]">
            Log In
          </button>
        </form>
        <p className="mt-4 text-center text-sm">
          No account? <Link to="/register" className="font-semibold text-[#245D1E] underline">Register here</Link>
        </p>
        <div className="mt-6 rounded-md bg-white p-3 text-xs text-stone-600">
          <p className="font-semibold text-stone-800">Demo accounts</p>
          <p>Customer: Jayfourth / Jaypass</p>
          <p>Admin: <Link to="/admin" className="underline">/admin</Link> · admin / admin</p>
        </div>
      </div>
    </AuthShell>
  );
}
