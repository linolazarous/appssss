import { LogIn } from 'lucide-react';
import { Button } from '@/components/ui/button';

const AdminLogin = () => {
  const handleGoogleLogin = () => {
    // REMINDER: DO NOT HARDCODE THE URL, OR ADD ANY FALLBACKS OR REDIRECT URLS, THIS BREAKS THE AUTH
    const redirectUrl = window.location.origin + '/admin';
    window.location.href = `https://auth.emergentagent.com/?redirect=${encodeURIComponent(redirectUrl)}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 md:p-12 shadow-2xl border border-amber-500/20" data-testid="admin-login-container">
          {/* Logo */}
          <div className="text-center mb-8">
            <img
              src="https://customer-assets.emergentagent.com/job_8026977c-6614-4183-a764-0b90b0e21c15/artifacts/i473pwnt_logo-bg.png"
              alt="Heavenly Nature Ministry"
              className="w-24 h-24 mx-auto mb-4"
            />
            <h1 className="text-3xl font-bold text-white mb-2">Admin Login</h1>
            <p className="text-gray-400">Heavenly Nature Ministry Dashboard</p>
          </div>

          {/* Login Button */}
          <Button
            onClick={handleGoogleLogin}
            className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-gray-900 font-bold text-lg h-14 rounded-lg shadow-lg"
            data-testid="google-login-button"
          >
            <LogIn className="w-5 h-5 mr-2" />
            Sign in with Google
          </Button>

          <p className="text-gray-500 text-sm text-center mt-6">
            Authorized access only
          </p>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
