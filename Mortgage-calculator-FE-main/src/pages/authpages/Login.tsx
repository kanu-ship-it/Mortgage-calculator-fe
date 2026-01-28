
import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import SignupHeader from '../../components/SignupHeader';
import { useAuthStore } from '../../store/authStore';
import { loginSchema } from '../../schemas/auth';

const Login = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const { formData, errors, isLoading, setForm, setErrors, clearErrors, setLoading } = useAuthStore();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm({ [name]: value });
    
    // Clear error for this field when user starts typing
    if (errors[name]) {
      const newErrors = { ...errors };
      delete newErrors[name];
      setErrors(newErrors);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearErrors();

    // Validate form data
    const result = loginSchema.safeParse(formData);
    
    if (!result.success) {
      const validationErrors: Record<string, string> = {};
      result.error.issues.forEach((error) => {
        if (error.path[0]) {
          validationErrors[error.path[0].toString()] = error.message;
        }
      });
      setErrors(validationErrors);
      return;
    }

    // Simulate login API call
    setLoading(true);
    try {
      // Actual API call will be implemented
      await new Promise(resolve => setTimeout(resolve, 1000));
      navigate('/dashboard');
    } catch {
      setErrors({ general: 'Login failed. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f6f3]">
      <SignupHeader />

      <div className="max-w-4xl mx-auto px-8 py-16">
        <h1 className="text-4xl font-normal text-[#8b6f47] text-center mb-2">Member Log In</h1>
        <p className="text-center text-gray-600 mb-12">Please provide your login details</p>

        {errors.general && (
          <div className="max-w-md mx-auto mb-6 p-4 bg-red-50 border border-red-200 text-red-600 text-sm">
            {errors.general}
          </div>
        )}

        <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-6 max-w-md mx-auto">
          <div>
            <label htmlFor="officialEmail" className="block text-sm mb-2 text-gray-600">
              User Email <span className="text-red-500">*</span>
            </label>
            <input
              id="officialEmail"
              type="email"
              name="officialEmail"
              value={formData.officialEmail}
              onChange={handleInputChange}
              aria-label="User Email"
              aria-invalid={!!errors.officialEmail}
              aria-describedby={errors.officialEmail ? 'officialEmail-error' : undefined}
              className="w-full border-b border-gray-300 bg-transparent py-2 focus:border-[#8b6f47] focus:outline-none"
            />
            {errors.officialEmail && (
              <p id="officialEmail-error" className="text-red-500 text-sm mt-1">
                {errors.officialEmail}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="password" className="block text-sm mb-2 text-gray-600">
              Password <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                placeholder="Enter a password"
                aria-label="Password"
                aria-invalid={!!errors.password}
                aria-describedby={errors.password ? 'password-error' : undefined}
                className="w-full border-b border-gray-300 bg-transparent py-2 focus:border-[#8b6f47] focus:outline-none pr-8 placeholder:text-gray-400"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-0 top-2"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff className="w-5 h-5 text-gray-400" /> : <Eye className="w-5 h-5 text-gray-400" />}
              </button>
            </div>
            {errors.password && (
              <p id="password-error" className="text-red-500 text-sm mt-1">
                {errors.password}
              </p>
            )}
          </div>

          <div className="flex justify-center mt-6">
            <button
              type="submit"
              disabled={isLoading}
              className="bg-[#8b6f47] hover:bg-[#6d5838] text-white px-12 py-3 flex items-center gap-2 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Logging in...' : 'Login'}
              <span>→</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;