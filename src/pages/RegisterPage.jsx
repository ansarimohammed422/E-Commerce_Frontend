import React, { useState } from 'react';
import { FaEye, FaEyeSlash } from 'react-icons/fa'; // Import eye icons
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const RegisterPage = () => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordMatch, setPasswordMatch] = useState({ match: false, message: '', show: false }); // State for real-time comparison
  const [showPassword, setShowPassword] = useState(false); // State to toggle password visibility
  const [showConfirmPassword, setShowConfirmPassword] = useState(false); // State to toggle confirm password visibility
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      setLoading(false);
      return;
    }

    try {
      if (!username || !email || !password) {
        setError("Please fill in all fields.");
        setLoading(false);
        return;
      }

      const user = await register(username, email, password);

      if (user) {
        navigate('/'); // Redirect to home page after registration
      }
    } catch (err) {
      setError(err.message || 'Failed to register. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Real-time password comparison
  const handlePasswordChange = (e) => {
    const newPassword = e.target.value;
    setPassword(newPassword);
    if (confirmPassword) { // Only compare if confirm password has content
      const match = newPassword === confirmPassword;
      setPasswordMatch({
        match: match,
        message: match ? 'Passwords match!' : 'Passwords do not match.',
        show: true // Show the message/bar
      });
    } else {
       setPasswordMatch({ match: false, message: '', show: false }); // Hide if confirm password is empty
    }
  };

   const handleConfirmPasswordChange = (e) => {
    const newConfirmPassword = e.target.value;
    setConfirmPassword(newConfirmPassword);
    if (password) { // Only compare if password has content
      const match = password === newConfirmPassword;
       setPasswordMatch({
        match: match,
        message: match ? 'Passwords match!' : 'Passwords do not match.',
        show: true // Show the message/bar
      });
    } else {
       setPasswordMatch({ match: false, message: '', show: false }); // Hide if password is empty
    setLoading(false);
  }
};



return (
  <div className="flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 p-8 sm:p-10 bg-surface rounded-3xl shadow-xl border border-outline/30">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-on-surface">
            Create your account
          </h2>
          <p className="mt-2 text-center text-sm text-on-surface-variant">
            Or{' '}
            <Link to="/login" className="font-medium text-primary hover:text-primary-dark">
              sign in to your existing account
            </Link>
          </p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          {error && <div className="p-3 bg-error-container text-on-error-container rounded-md text-sm">{error}</div>}

          <div className="rounded-md shadow-sm -space-y-px">
            <div>
              <label htmlFor="username" className="sr-only">
                Username
              </label>
              <input
                id="username"
                name="username"
                type="text"
                autoComplete="username"
                required
                className="appearance-none rounded-none relative block w-full px-4 py-3 border border-outline placeholder-on-surface-variant text-on-surface rounded-t-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary focus:z-10 sm:text-sm"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="email-address" className="sr-only">
                Email address
              </label>
              <input
                id="email-address"
                name="email"
                type="email"
                autoComplete="email"
                required
                className="appearance-none rounded-none relative block w-full px-4 py-3 border-t-0 border-outline placeholder-on-surface-variant text-on-surface focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary focus:z-10 sm:text-sm"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="relative"> {/* Added relative positioning */}
              <label htmlFor="password" className="sr-only">
                Password
              </label>
              <input
                id="password"
                name="password"
                type={showPassword ? 'text' : 'password'} // Toggle type based on state
                autoComplete="new-password"
                required
                className="appearance-none rounded-none relative block w-full px-4 py-3 pr-10 border-t-0 border-outline placeholder-on-surface-variant text-on-surface focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary focus:z-10 sm:text-sm" // Adjusted padding
                placeholder="Password"
                value={password}
                onChange={handlePasswordChange} // Use the new handler
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 flex items-center pr-3 text-on-surface-variant text-sm leading-5 focus:outline-none z-10" // Position and z-index
              >
                {showPassword ? (
                  <FaEyeSlash className="h-5 w-5 transition-opacity duration-300 ease-in-out" /> // Closed eye icon with animation
                ) : (
                  <FaEye className="h-5 w-5 transition-opacity duration-300 ease-in-out" /> // Open eye icon with animation
                )}
              </button>
            </div>
            <div className="relative"> {/* Added relative positioning */}
              <label htmlFor="confirm-password" className="sr-only">
                Confirm password
              </label>
              <input
                id="confirm-password"
                name="confirm-password"
                type={showConfirmPassword ? 'text' : 'password'} // Toggle type based on state
                autoComplete="new-password"
                required
                className="appearance-none rounded-none relative block w-full px-4 py-3 pr-10 border-t-0 border-outline placeholder-on-surface-variant text-on-surface rounded-b-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary focus:z-10 sm:text-sm" // Adjusted padding
                placeholder="Confirm password"
                value={confirmPassword}
                onChange={handleConfirmPasswordChange} // Use the new handler
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute inset-y-0 right-0 flex items-center pr-3 text-on-surface-variant text-sm leading-5 focus:outline-none z-10" // Position and z-index
              >
                {showConfirmPassword ? (
                  <FaEyeSlash className="h-5 w-5 transition-opacity duration-300 ease-in-out" /> // Closed eye icon with animation
                ) : (
                  <FaEye className="h-5 w-5 transition-opacity duration-300 ease-in-out" /> // Open eye icon with animation
                )}
              </button>
            </div>
          </div>

          {passwordMatch.show && (
            <div className={`mt-2 text-sm p-2 rounded-md text-center ${passwordMatch.match ? 'bg-success-container text-on-success-container' : 'bg-error-container text-on-error-container'}`}>
              {passwordMatch.message}
            </div>
          )}

          <div>
            <button
              type="submit"
              disabled={loading}
              className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-full text-on-primary bg-primary hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-dark transition-colors duration-200 disabled:opacity-70"
            >
              {loading ? 'Creating account...' : 'Create account'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RegisterPage;
