import { useState } from "react";
import {
    FaEye,
    FaEyeSlash,
    FaGoogle,
    FaFacebookF,
    FaLock,
    FaEnvelope,
} from "react-icons/fa";

const Login = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [showError, setShowError] = useState(false);

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [rememberMe, setRememberMe] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!email.trim() || !password.trim()) {
            setShowError(true);
            return;
        }

        setShowError(false);
        // Add your login logic here
    };

    return (
        <section className="min-h-screen flex items-center justify-center px-5 py-16 bg-[#F7F8FC]">

            <div className="w-full max-w-5xl min-h-[600px] grid md:grid-cols-2 bg-white rounded-3xl overflow-hidden shadow-[0_20px_70px_rgba(0,0,0,0.08)]">

                {/* Left Side */}
                <div className="hidden md:flex flex-col justify-between p-12 bg-gradient-to-br from-[#172554] via-[#1E3A8A] to-[#4338CA] text-white relative overflow-hidden">

                    <div className="absolute w-80 h-80 rounded-full bg-white/10 blur-3xl -top-32 -right-20" />
                    <div className="absolute w-72 h-72 rounded-full bg-indigo-400/20 blur-3xl -bottom-24 -left-20" />

                    <div className="relative z-10">
                        <h2 className="text-3xl font-bold tracking-tight">
                            Welcome Back
                        </h2>

                        <p className="text-blue-100 mt-4 leading-7 max-w-sm">
                            Sign in to continue exploring everything we have prepared for you.
                        </p>
                    </div>

                    <div className="relative z-10">
                        <div className="w-20 h-1 bg-white/70 rounded-full mb-6" />

                        <h3 className="text-2xl font-semibold leading-relaxed">
                            Good food. <br />
                            Good mood. <br />
                            Great experience.
                        </h3>

                        <p className="text-blue-200 text-sm mt-8">
                            © 2026 All rights reserved.
                        </p>
                    </div>
                </div>

                {/* Login Form */}
                <div className="flex flex-col justify-center px-7 py-12 sm:px-12 lg:px-16">

                    <div className="mb-9">
                        <span className="text-sm font-semibold text-indigo-600 tracking-widest uppercase">
                            Account Access
                        </span>

                        <h1 className="text-4xl font-bold text-[#172033] mt-3">
                            Sign In
                        </h1>

                        <p className="text-gray-500 mt-3">
                            Enter your details to access your account.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">

                        {/* Email */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Email Address
                            </label>

                            <div className="flex items-center gap-3 border border-gray-200 rounded-xl px-4 h-14 transition-all focus-within:border-indigo-500 focus-within:ring-4 focus-within:ring-indigo-500/10">
                                <FaEnvelope className="text-gray-400" />

                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="example@email.com"
                                    className="w-full outline-none text-sm text-gray-800 placeholder:text-gray-400 bg-transparent"
                                />
                            </div>
                        </div>

                        {/* Password */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Password
                            </label>

                            <div className="flex items-center gap-3 border border-gray-200 rounded-xl px-4 h-14 transition-all focus-within:border-indigo-500 focus-within:ring-4 focus-within:ring-indigo-500/10">
                                <FaLock className="text-gray-400" />

                                <input
                                    type={showPassword ? "text" : "password"}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Enter your password"
                                    className="w-full outline-none text-sm text-gray-800 placeholder:text-gray-400 bg-transparent"
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="text-gray-400 hover:text-indigo-600 transition-colors"
                                >
                                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                                </button>
                            </div>
                        </div>

                        {/* Error Message */}
                        {showError && (
                            <p className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-xl px-4 py-3">
                                Email or Password can't be empty.
                            </p>
                        )}

                        {/* Remember & Forgot */}
                        <div className="flex items-center justify-between gap-3 text-sm">

                            <label className="flex items-center gap-2 text-gray-600 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={rememberMe}
                                    onChange={(e) => setRememberMe(e.target.checked)}
                                    className="w-4 h-4 accent-indigo-600"
                                />
                                Remember me
                            </label>

                            <button
                                type="button"
                                className="font-semibold text-indigo-600 hover:text-indigo-800 transition-colors"
                            >
                                Forgot Password?
                            </button>
                        </div>

                        {/* Submit */}
                        <button
                            type="submit"
                            className="w-full h-14 rounded-xl bg-indigo-600 text-white font-semibold shadow-lg shadow-indigo-600/20 hover:bg-indigo-700 hover:shadow-indigo-600/30 active:scale-[0.98] transition-all"
                        >
                            Sign In
                        </button>

                    </form>

                    {/* Divider */}
                    <div className="flex items-center gap-4 my-7">
                        <div className="flex-1 h-px bg-gray-200" />
                        <span className="text-xs text-gray-400 font-medium">
                            OR CONTINUE WITH
                        </span>
                        <div className="flex-1 h-px bg-gray-200" />
                    </div>

                    {/* Social Login */}
                    <div className="grid grid-cols-2 gap-4">

                        <button
                            type="button"
                            className="flex items-center justify-center gap-3 h-12 border border-gray-200 rounded-xl text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:border-gray-300 transition-all"
                        >
                            <FaGoogle className="text-red-500" />
                            Google
                        </button>

                        <button
                            type="button"
                            className="flex items-center justify-center gap-3 h-12 border border-gray-200 rounded-xl text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:border-gray-300 transition-all"
                        >
                            <FaFacebookF className="text-blue-600" />
                            Facebook
                        </button>

                    </div>

                    <p className="text-center text-sm text-gray-500 mt-9">
                        Don't have an account?
                        <span className="text-indigo-600 font-semibold ml-1 cursor-pointer hover:text-indigo-800">
                            Sign Up
                        </span>
                    </p>

                </div>
            </div>
        </section>
    );
};

export default Login;