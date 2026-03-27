import { IoMdClose } from "react-icons/io";
import { Link, useNavigate } from "react-router-dom";
import { IoArrowBack } from "react-icons/io5";
import { FiPhone } from "react-icons/fi";
import toast from "react-hot-toast";
import { useForm } from "react-hook-form";
import { useForgotPassword } from "../../hooks/useAuth";
import { BounceLoading } from "respinner";

export default function ForgotPassword() {
  const navigate = useNavigate();
  const { forgotPasswordAPI, isPending: isLoading } = useForgotPassword();
  const { handleSubmit, register } = useForm();

  function submitData(data) {
    forgotPasswordAPI(data, {
      onSuccess: (dt) => {
        navigate(`/reset?phone=${data.phone}`);
        toast.success(dt?.message);
      },
      onError: (dt) => {
        toast.error(dt?.message || "Something went wrong, kindly try again");
      },
    });
  }

  return (
    <div className="min-h-screen w-full flex bg-background overflow-hidden">
      {/* Left Section - Form */}
      <div className="flex flex-col w-full lg:w-1/2 relative px-6 sm:px-12 lg:px-16 xl:px-24 bg-gradient-to-br from-secondary via-secondary to-background overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

        {/* Header */}
        <div className="relative z-10 flex justify-between items-center pt-6">
          <Link to="/" className="group">
            <img
              src="/shilingibet.png"
              alt="Logo"
              className="w-32 sm:w-36 transition-transform duration-300 group-hover:scale-105"
            />
          </Link>
          <button
            onClick={() => navigate(-1)}
            className="p-2 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 text-[rgb(151,137,205)] hover:bg-white/10 hover:border-primary/30 transition-all duration-300"
          >
            <IoMdClose size={20} />
          </button>
        </div>

        {/* Form Container */}
        <div className="relative z-10 flex flex-col flex-grow justify-center max-w-md mx-auto w-full py-8">
          {/* Welcome Text */}
          <div className="mb-8">
            <h1 className="text-3xl sm:text-4xl font-bold text-white mb-3">
              Recover Account
            </h1>
            <p className="text-[rgb(151,137,205)]/80 text-base">
              Enter your phone number and we will send you a recovery code
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit(submitData)} className="space-y-6">
            {/* Phone Number */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-[rgb(151,137,205)]/90">
                Phone Number
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <FiPhone className="text-[rgb(151,137,205)]/50 group-focus-within:text-primary transition-colors" />
                </div>
                <input
                  type="tel"
                  placeholder="0700 000 000"
                  name="phone"
                  {...register("phone", { required: true })}
                  className="w-full bg-white/5 backdrop-blur-sm text-white border border-white/10 rounded-xl pl-11 pr-4 py-4 text-sm placeholder-[rgb(151,137,205)]/50 outline-none focus:border-primary/50 focus:bg-white/10 focus:ring-2 focus:ring-primary/20 transition-all duration-300"
                  required
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="group relative w-full overflow-hidden rounded-xl bg-gradient-to-r from-primary via-yellow-400 to-primary bg-[length:200%_100%] px-6 py-4 font-bold text-black shadow-lg shadow-primary/25 transition-all duration-300 hover:bg-[position:100%_0] hover:shadow-xl hover:shadow-primary/40 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100"
            >
              <span className="relative z-10 flex items-center justify-center gap-2 text-base tracking-wide">
                {isLoading ? (
                  <BounceLoading fill="#000" barHeight={12} />
                ) : (
                  <>
                    <span>Send Recovery Code</span>
                    <svg
                      className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 7l5 5m0 0l-5 5m5-5H6"
                      />
                    </svg>
                  </>
                )}
              </span>
              <div className="absolute inset-0 -z-0 bg-gradient-to-r from-white/0 via-white/25 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
            </button>
          </form>

          {/* Back to Login */}
          <button
            onClick={() => navigate("/login")}
            className="mt-8 flex items-center gap-2 text-sm text-primary hover:text-primary/80 font-medium transition-colors"
          >
            <IoArrowBack size={16} />
            <span>Back to Login</span>
          </button>

          {/* Divider */}
          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/10" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-secondary text-[rgb(151,137,205)]/50">
                Need help?
              </span>
            </div>
          </div>

          {/* Help text */}
          <p className="text-center text-xs text-[rgb(151,137,205)]/50">
            If you're having trouble recovering your account, please contact our support team.
          </p>
        </div>
      </div>

      {/* Right Section - Modern Visual */}
      <div className="hidden lg:flex w-1/2 relative overflow-hidden bg-gradient-to-br from-background via-[#0a1015] to-background">
        {/* Animated background elements */}
        <div className="absolute inset-0">
          {/* Gradient orbs */}
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl animate-pulse delay-1000" />
          <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-500" />

          {/* Grid pattern */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: `linear-gradient(rgba(249,206,54,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(249,206,54,0.3) 1px, transparent 1px)`,
              backgroundSize: "50px 50px",
            }}
          />
        </div>

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center justify-center w-full p-12">
          {/* Floating card */}
          <div className="relative">
            {/* Glow effect */}
            <div className="absolute -inset-4 bg-gradient-to-r from-primary/30 via-yellow-500/20 to-primary/30 rounded-3xl blur-2xl opacity-60" />

            {/* Card */}
            <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 max-w-sm">
              {/* Shield icon */}
              <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-primary to-yellow-500 rounded-2xl flex items-center justify-center shadow-lg shadow-primary/30">
                <svg
                  className="w-10 h-10 text-black"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z" />
                </svg>
              </div>

              <h2 className="text-2xl font-bold text-white text-center mb-2">
                Secure Recovery
              </h2>
              <p className="text-[rgb(151,137,205)]/70 text-center text-sm mb-6">
                We'll send a verification code to your registered phone number
              </p>

              {/* Info items */}
              <div className="space-y-3">
                <div className="flex items-center gap-3 bg-white/5 rounded-xl p-3">
                  <div className="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center">
                    <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-sm text-[rgb(151,137,205)]/70">Instant SMS delivery</span>
                </div>
                <div className="flex items-center gap-3 bg-white/5 rounded-xl p-3">
                  <div className="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center">
                    <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-sm text-[rgb(151,137,205)]/70">6-digit secure code</span>
                </div>
              </div>
            </div>
          </div>

          {/* Trust badges */}
          <div className="mt-8 flex items-center gap-6">
            <div className="flex items-center gap-2 text-[rgb(151,137,205)]/50 text-sm">
              <svg
                className="w-5 h-5 text-green-500"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              <span>Secure</span>
            </div>
            <div className="flex items-center gap-2 text-[rgb(151,137,205)]/50 text-sm">
              <svg
                className="w-5 h-5 text-green-500"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              <span>Private</span>
            </div>
            <div className="flex items-center gap-2 text-[rgb(151,137,205)]/50 text-sm">
              <svg
                className="w-5 h-5 text-green-500"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              <span>Fast</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
