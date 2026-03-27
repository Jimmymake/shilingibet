import { useState, useRef } from "react";
import { IoMdClose } from "react-icons/io";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { FiPhone, FiLock } from "react-icons/fi";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useLogIn } from "../../hooks/useAuth";
import toast from "react-hot-toast";
import { BounceLoading } from "respinner";
import { useBanner } from "../../context/BannerContext";
import Turnstile from "../../component/auth/Turnstile";

export default function Login() {
  const navigate = useNavigate();
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState(null);
  const turnstileRef = useRef(null);
  const { showBanner } = useBanner();
  const { handleSubmit, register } = useForm();
  const { logInFn, isLoading } = useLogIn();

  function normalizeKenyanPhoneClient(input = "") {
    const digits = String(input).replace(/\D/g, "");

    if (digits.startsWith("2547") && digits.length === 12)
      return `0${digits.slice(3)}`;
    if (digits.startsWith("7") && digits.length === 9) return `0${digits}`;
    if (digits.startsWith("07") && digits.length === 10) return digits;

    return input;
  }

  function submitData(data) {
    // if (!turnstileToken) {
    //   toast.error("Please wait for security verification to complete");
    //   return;
    // }

    const phone = normalizeKenyanPhoneClient(data.phone);

    logInFn(
      { ...data, phone, turnstileToken },
      {
        onSuccess: (data) => {
          // turnstileRef.current?.reset();
          // setTurnstileToken(null);
          if (!data?.user) {
            return;
          }
          const userData = {
            token: data.token,
            ...data.user,
          };
          localStorage.setItem("user", JSON.stringify(userData));
          toast.success(data?.message || "Log in successful");
          if (data?.banner?.showBanner) {
            showBanner(data.banner.currentBanner);
          }
          navigate("/");
        },
        onError: (err) => {
          // turnstileRef.current?.reset();
          // setTurnstileToken(null);
          toast.error(err?.message);
        },
      }
    );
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
              Welcome back
            </h1>
            <p className="text-[rgb(151,137,205)]/80 text-base">
              Don't have an account?{" "}
              <Link
                to="/register"
                className="text-primary font-semibold hover:underline transition-all"
              >
                Create one
              </Link>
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
                  inputMode="tel"
                  maxLength="13"
                  name="phone"
                  placeholder="0700 000 000"
                  {...register("phone", {
                    required: "Phone number is required",
                    pattern: {
                      value: /^(\+254|0)?7\d{8}$/,
                      message: "Enter a valid Kenyan phone number",
                    },
                  })}
                  className="w-full bg-white/5 backdrop-blur-sm text-white border border-white/10 rounded-xl pl-11 pr-4 py-4 text-sm placeholder-[rgb(151,137,205)]/50 outline-none focus:border-primary/50 focus:bg-white/10 focus:ring-2 focus:ring-primary/20 transition-all duration-300"
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-[rgb(151,137,205)]/90">
                Password
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <FiLock className="text-[rgb(151,137,205)]/50 group-focus-within:text-primary transition-colors" />
                </div>
                <input
                  type={passwordVisible ? "text" : "password"}
                  placeholder="Enter your password"
                  name="password"
                  {...register("password", { required: true })}
                  className="w-full bg-white/5 backdrop-blur-sm text-white border border-white/10 rounded-xl pl-11 pr-12 py-4 text-sm placeholder-[rgb(151,137,205)]/50 outline-none focus:border-primary/50 focus:bg-white/10 focus:ring-2 focus:ring-primary/20 transition-all duration-300"
                />
                <button
                  type="button"
                  onClick={() => setPasswordVisible(!passwordVisible)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[rgb(151,137,205)]/50 hover:text-primary transition-colors"
                >
                  {passwordVisible ? (
                    <AiOutlineEyeInvisible size={20} />
                  ) : (
                    <AiOutlineEye size={20} />
                  )}
                </button>
              </div>
            </div>

            {/* Forgot Password */}
            <div className="flex justify-end">
              <Link
                to="/forgot-password"
                className="text-sm text-primary hover:text-primary/80 font-medium transition-colors"
              >
                Forgot Password?
              </Link>
            </div>

            {/* Turnstile Widget */}
            {/* <Turnstile
              ref={turnstileRef}
              onVerify={(token) => {
                setTurnstileToken(token);
              }}
              onExpire={() => {
                setTurnstileToken(null);
              }}
              onError={() => {
                setTurnstileToken(null);
                toast.error("Security verification failed. Please refresh.");
              }}
            /> */}

            {/* Login Button */}
            <button
              type="submit"
              disabled={isLoading }
              className="group relative w-full overflow-hidden rounded-xl bg-gradient-to-r from-primary via-yellow-400 to-primary bg-[length:200%_100%] px-6 py-4 font-bold text-black shadow-lg shadow-primary/25 transition-all duration-300 hover:bg-[position:100%_0] hover:shadow-xl hover:shadow-primary/40 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100"
            >
              <span className="relative z-10 flex items-center justify-center gap-2 text-base tracking-wide">
                {isLoading ? (
                  <BounceLoading fill="#000" barHeight={12} />
                ) : (
                  <>
                    <span>Sign In</span>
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

          {/* Divider */}
          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/10" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-secondary text-[rgb(151,137,205)]/50">
                Play responsibly
              </span>
            </div>
          </div>

          {/* 18+ Notice */}
          <p className="text-center text-xs text-[rgb(151,137,205)]/50">
            You must be 18 years or older to use this platform.
            <br />
            Gambling can be addictive. Please play responsibly.
          </p>
        </div>
      </div>

      {/* Right Section - Image */}
         <div className="hidden lg:block w-1/2 h-screen overflow-hidden">
  <img
    src="/a1.png"
    alt="Register Banner"
    className="w-full h-full object-cover"
  />
</div>


      
    </div>
  );
}
