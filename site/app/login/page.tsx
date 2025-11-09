"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
	const router = useRouter();
	const [formData, setFormData] = useState({
		email: "",
		password: "",
	});
	const [errors, setErrors] = useState<Record<string, string>>({});
	const [isLoading, setIsLoading] = useState(false);

	const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const { name, value } = e.target;
		setFormData((prev) => ({ ...prev, [name]: value }));
		if (errors[name]) {
			setErrors((prev) => ({ ...prev, [name]: "" }));
		}
	};

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		const newErrors: Record<string, string> = {};
		if (!formData.email.trim()) newErrors.email = "Email is required";
		if (!formData.password) newErrors.password = "Password is required";
		setErrors(newErrors);
		if (Object.keys(newErrors).length > 0) return;

		setIsLoading(true);
		const result = await signIn("credentials", {
			email: formData.email,
			password: formData.password,
			redirect: false,
		});

		if (result?.ok) {
			router.push("/dashboard");
		} else {
			setErrors({ submit: "Invalid email or password" });
			setIsLoading(false);
		}
	};

	return (
		<div className="min-h-screen flex items-center justify-center p-6">
			<div className="max-w-md w-full bg-[color:var(--card)] border border-[color:var(--border)] rounded-xl p-8 space-y-6 shadow-lg">
				<div className="text-center space-y-2">
					<h1 className="text-3xl font-semibold">Sign in</h1>
					<p className="text-sm opacity-80">Welcome back to MannMitra</p>
				</div>

				<form onSubmit={handleSubmit} className="space-y-4">
					<div>
						<label htmlFor="email" className="block text-sm font-medium mb-1.5">
							Email
						</label>
						<input
							type="email"
							id="email"
							name="email"
							value={formData.email}
							onChange={handleChange}
							className="w-full px-4 py-2.5 rounded-lg border border-[color:var(--border)] bg-[color:var(--background)] focus:outline-none focus:ring-2 focus:ring-white/20 focus:border-transparent transition-all duration-200 hover:border-white/30"
							placeholder="john@example.com"
						/>
						{errors.email && <p className="mt-1 text-xs text-red-400">{errors.email}</p>}
					</div>

					<div>
						<label htmlFor="password" className="block text-sm font-medium mb-1.5">
							Password
						</label>
						<input
							type="password"
							id="password"
							name="password"
							value={formData.password}
							onChange={handleChange}
							className="w-full px-4 py-2.5 rounded-lg border border-[color:var(--border)] bg-[color:var(--background)] focus:outline-none focus:ring-2 focus:ring-white/20 focus:border-transparent transition-all duration-200 hover:border-white/30"
							placeholder="••••••••"
						/>
						{errors.password && <p className="mt-1 text-xs text-red-400">{errors.password}</p>}
					</div>

					{errors.submit && <p className="text-sm text-red-400 text-center">{errors.submit}</p>}

					<button
						type="submit"
						disabled={isLoading}
						className="w-full py-2.5 px-4 rounded-lg bg-white text-black font-medium hover:bg-white/90 active:scale-[0.98] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg"
					>
						{isLoading ? "Signing in..." : "Sign in"}
					</button>
				</form>

				<div className="relative">
					<div className="absolute inset-0 flex items-center">
						<div className="w-full border-t border-[color:var(--border)]"></div>
					</div>
					<div className="relative flex justify-center text-xs">
						<span className="px-2 bg-[color:var(--card)] opacity-70">OR</span>
					</div>
				</div>

				<button
					onClick={() => signIn("google", { callbackUrl: "/dashboard" })}
					className="w-full inline-flex items-center justify-center gap-2 rounded-lg py-2.5 px-4 bg-white text-black hover:bg-white/90 active:scale-[0.98] transition-all duration-200 border shadow-md hover:shadow-lg"
				>
					<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" className="h-5 w-5">
						<path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303C33.676 31.91 29.228 35 24 35c-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.957 3.043l5.657-5.657C34.676 5.053 29.676 3 24 3 12.955 3 4 11.955 4 23s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.651-.389-3.917z"/>
						<path fill="#FF3D00" d="M6.306 14.691l6.571 4.817C14.094 16.108 18.681 13 24 13c3.059 0 5.842 1.154 7.957 3.043l5.657-5.657C34.676 5.053 29.676 3 24 3 15.317 3 8.039 8.063 6.306 14.691z"/>
						<path fill="#4CAF50" d="M24 43c5.166 0 9.86-1.977 13.409-5.197l-6.191-5.238C29.228 35 24.78 31.91 24 31.91c-5.186 0-9.607-3.444-11.2-8.202l-6.54 5.036C8.012 37.791 15.318 43 24 43z"/>
						<path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303c-1.206 3.541-4.125 6.328-7.632 7.565l.001-.001 6.191 5.238C33.23 41.04 38 37.5 40.778 32.222 41.745 30.306 42.378 28.215 42.611 26 42.871 24.626 43 23.278 43 22 43 20.659 42.862 19.349 42.611 18.083z"/>
					</svg>
					<span>Continue with Google</span>
				</button>

				<div className="p-4 bg-slate-100 rounded-lg text-sm text-slate-600">
					<p className="font-medium mb-2">Demo Credentials (for testing):</p>
					<p>Email: <strong>demo@mannmitra.com</strong></p>
					<p>Password: <strong>demo123</strong></p>
					<p className="mt-2 text-xs opacity-70">Or use: test@mannmitra.com / test123</p>
				</div>

				<p className="text-xs opacity-70 text-center">
					New here?{" "}
					<a href="/signup" className="underline hover:opacity-100 transition-opacity">
						Create an account
					</a>
				</p>
			</div>
		</div>
	);
}


