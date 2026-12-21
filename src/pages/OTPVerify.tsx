import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router';
import AuthShell from '../components/AuthShell';
import PageMeta from '../seo/PageMeta';
import { getPendingOTPClient, regenerateOTP, verifyOTP } from '../store';

export default function OTPVerify() {
  const navigate = useNavigate();
  const pending = getPendingOTPClient();
  const [otp, setOtp] = useState('');
  const [notice, setNotice] = useState(
    pending ? `Demo mode: your one-time password is ${pending.ClientOTP}` : 'No pending registration found.',
  );

  function handleVerify(event: FormEvent) {
    event.preventDefault();
    const client = verifyOTP(Number(otp));
    if (client) {
      alert('OTP Verified, please log in.');
      navigate('/login');
      return;
    }
    alert('OTP not verified, please check your email.');
  }

  function handleResend() {
    if (!pending) {
      navigate('/register');
      return;
    }
    const nextOtp = regenerateOTP(pending.ClientId);
    setNotice(`OTP sent. Demo mode: your new one-time password is ${nextOtp}`);
    alert('OTP sent, please check your email.');
  }

  return (
    <AuthShell>
      <PageMeta
        title="Verify OTP"
        description="Verify your JS Merch account with the one-time password sent to your email."
        path="/otp"
        robots="noindex,nofollow"
      />
      <div className="w-full max-w-sm rounded-xl border border-stone-800/20 bg-stone-100 p-8 shadow-xl">
        <h1 className="mb-4 text-center text-lg font-semibold text-[#245D1E]">
          A One Time Password was sent to your email. Please verify here.
        </h1>
        <p className="mb-4 rounded-md bg-white p-3 text-sm text-stone-700">{notice}</p>
        <form className="space-y-4" onSubmit={handleVerify}>
          <label className="block text-sm font-medium text-stone-700">
            Enter OTP
            <input
              type="number"
              value={otp}
              onChange={(event) => setOtp(event.target.value)}
              className="mt-1 w-full rounded-md border border-stone-300 bg-white px-3 py-2"
            />
          </label>
          <button type="submit" className="w-full rounded-md bg-[#245D1E] py-2 font-semibold text-white hover:bg-[#348d2a]">
            Verify
          </button>
        </form>
        <p className="mt-4 text-center text-sm">
          Send new OTP?{' '}
          <button type="button" className="font-semibold text-[#245D1E] underline" onClick={handleResend}>
            Resend
          </button>
        </p>
      </div>
    </AuthShell>
  );
}
