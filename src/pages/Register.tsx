import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router';
import AuthShell from '../components/AuthShell';
import PageMeta from '../seo/PageMeta';
import { addClient, setPendingOTP, usernameExists } from '../store';

export default function Register() {
  const navigate = useNavigate();
  const [fullName, setFullName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!fullName.trim() || !username.trim() || !email.trim() || !password.trim()) {
      setError('Incomplete fields');
      return;
    }
    if (usernameExists(username.trim())) {
      setError('Username used');
      return;
    }
    const client = addClient({
      ClientFullName: fullName.trim(),
      ClientUsername: username.trim(),
      ClientEmail: email.trim(),
      ClientPassword: password,
      ClientStatus: 'inactive',
    });
    setPendingOTP(client.ClientId);
    navigate('/otp');
  }

  return (
    <AuthShell>
      <PageMeta
        title="Register"
        description="Create a JS Merch account to shop developer apparel and gear, save your cart, and check out."
        path="/register"
      />
      <div className="w-full max-w-sm rounded-xl border border-stone-800/20 bg-stone-100 p-8 shadow-xl">
        <h1 className="mb-6 text-center text-2xl font-bold text-[#245D1E]">REGISTER</h1>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <label className="block text-sm font-medium text-stone-700">
            Full Name
            <input value={fullName} onChange={(event) => setFullName(event.target.value)} className="mt-1 w-full rounded-md border border-stone-300 bg-white px-3 py-2" />
          </label>
          <label className="block text-sm font-medium text-stone-700">
            Username
            <input value={username} onChange={(event) => setUsername(event.target.value)} className="mt-1 w-full rounded-md border border-stone-300 bg-white px-3 py-2" />
          </label>
          <label className="block text-sm font-medium text-stone-700">
            Email
            <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} className="mt-1 w-full rounded-md border border-stone-300 bg-white px-3 py-2" />
          </label>
          <label className="block text-sm font-medium text-stone-700">
            Password
            <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} className="mt-1 w-full rounded-md border border-stone-300 bg-white px-3 py-2" />
          </label>
          {error ? <p className="text-sm text-red-600">{error}</p> : null}
          <button type="submit" className="w-full rounded-md bg-[#245D1E] py-2 font-semibold text-white hover:bg-[#348d2a]">
            Register
          </button>
        </form>
        <p className="mt-4 text-center text-sm">
          Already registered? <Link to="/login" className="font-semibold text-[#245D1E] underline">Login here</Link>
        </p>
      </div>
    </AuthShell>
  );
}
