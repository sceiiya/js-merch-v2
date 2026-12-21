import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router';
import { loginAdmin } from '../../store';

export default function AdminLogin() {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!username.trim() || !password.trim()) {
      alert('Please fill up your Admin Credentials to gain access!');
      return;
    }
    const result = loginAdmin(username.trim(), password);
    if (result.success) {
      navigate('/admin/dashboard');
      return;
    }
    alert('You do not have permission to gain access to this page');
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="w-full max-w-sm rounded-xl bg-white p-6 shadow-xl">
        <p className="mb-4 text-center font-semibold text-[#245D1E]">LOGIN ADMIN ACCESS</p>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <input
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            placeholder="username"
            className="w-full rounded-md border border-stone-300 px-3 py-2"
          />
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="password"
            className="w-full rounded-md border border-stone-300 px-3 py-2"
          />
          <button type="submit" className="w-full rounded-md bg-[#245D1E] py-2 font-semibold text-white">
            Gain Access
          </button>
        </form>
        <p className="mt-4 text-center text-sm text-stone-600">
          Demo: admin / admin · <Link to="/login" className="underline">Customer login</Link>
        </p>
      </div>
    </div>
  );
}
