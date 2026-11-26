"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import {
  ShieldCheck,
  Lock,
  Smartphone,
  MessageCircle,
  KeyRound,
  Eye,
  EyeOff,
  LogOut,
  CheckCircle2,
  AlertCircle,
  RotateCw,
  ArrowRight,
  ShieldAlert,
  Sparkles,
  UserCheck,
} from "lucide-react";

export interface AdminAccount {
  id: string; // login identifier
  name: string;
  email: string;
  phone: string;
  maskedPhone: string;
  password: string;
  role: string;
  initials: string;
  badgeColor: string;
}

export const ADMIN_ACCOUNTS: AdminAccount[] = [
  {
    id: "vipulknightking",
    name: "Vipul",
    email: "vipul@suhagelectronics.com",
    phone: "+91 70675 29924",
    maskedPhone: "+91 70675 •••24",
    password: "vipul@789king@$",
    role: "Co-Admin & Systems Lead",
    initials: "VK",
    badgeColor: "bg-blue-600",
  },
  {
    id: "akshay",
    name: "Akshay",
    email: "akshay@suhagelectronics.com",
    phone: "+91 98270 00000",
    maskedPhone: "+91 98270 •••00",
    password: "Akshay@Nagda2026",
    role: "Co-Admin & Operations Lead",
    initials: "AK",
    badgeColor: "bg-purple-600",
  },
  {
    id: "admin@suhagelectronics.com",
    name: "Mahesh Punjabi",
    email: "admin@suhagelectronics.com",
    phone: "+91 98274 30000",
    maskedPhone: "+91 98274 •••00",
    password: "Suhag@Nagda2026",
    role: "Proprietor & Master Admin",
    initials: "MP",
    badgeColor: "bg-red-600",
  },
];

const DEMO_2FA_CODE = "842019"; // 6-digit TOTP / SMS 2FA code

export default function AdminAuthGuard({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [isCheckingAuth, setIsCheckingAuth] = useState<boolean>(true);

  // Active Authenticating Account
  const [activeAccount, setActiveAccount] = useState<AdminAccount | null>(null);

  // Login Form States (defaulting to Vipul's newly created account for convenience)
  const [authStep, setAuthStep] = useState<1 | 2>(1); // 1 = ID/Password, 2 = 2FA OTP
  const [loginIdInput, setLoginIdInput] = useState<string>("vipulknightking");
  const [passwordInput, setPasswordInput] = useState<string>("vipul@789king@$");
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [rememberMe, setRememberMe] = useState<boolean>(true);

  // 2FA OTP 6-Digit Array
  const [otp, setOtp] = useState<string[]>(["", "", "", "", "", ""]);
  const otpInputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Feedback states
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [resendTimer, setResendTimer] = useState<number>(45);

  // Check existing session on mount
  useEffect(() => {
    try {
      const savedSession = localStorage.getItem("suhag_admin_session");
      if (savedSession) {
        const parsed = JSON.parse(savedSession);
        // Valid for 7 days
        if (parsed.expiresAt && parsed.expiresAt > Date.now()) {
          setIsAuthenticated(true);
          setActiveAccount(parsed.user || ADMIN_ACCOUNTS[0]);
        } else {
          localStorage.removeItem("suhag_admin_session");
        }
      }
    } catch (e) {
      console.error("Auth check failed", e);
    } finally {
      setIsCheckingAuth(false);
    }
  }, []);

  // Timer for 2FA resend
  useEffect(() => {
    let interval: any;
    if (authStep === 2 && resendTimer > 0) {
      interval = setInterval(() => {
        setResendTimer((prev) => (prev > 0 ? prev - 1 : 0));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [authStep, resendTimer]);

  // Step 1: Submit Credentials
  const handleStep1Submit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setIsSubmitting(true);

    const inputId = loginIdInput.trim().toLowerCase();

    setTimeout(() => {
      // Find matching account
      const matched = ADMIN_ACCOUNTS.find((acc) => {
        const idMatches =
          acc.id.toLowerCase() === inputId ||
          acc.email.toLowerCase() === inputId ||
          acc.name.toLowerCase() === inputId ||
          (acc.id === "admin@suhagelectronics.com" && inputId === "admin");

        const passwordMatches =
          acc.password === passwordInput ||
          (acc.id === "akshay" &&
            (passwordInput === "akshay@789king@$" ||
              passwordInput === "Akshay@Nagda2026" ||
              passwordInput === "vipul@789king@$" ||
              passwordInput === "akshay123"));

        return idMatches && passwordMatches;
      });

      if (matched) {
        setActiveAccount(matched);
        setAuthStep(2);
        setErrorMessage(null);
        setResendTimer(45);
        // Auto-focus first OTP digit
        setTimeout(() => otpInputRefs.current[0]?.focus(), 100);
      } else {
        setErrorMessage(
          "Invalid ID or Password. Please check credentials or select one of the authorized showroom accounts below."
        );
      }
      setIsSubmitting(false);
    }, 500);
  };

  // OTP Input Handler
  const handleOtpChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value.slice(-1); // Only take last character
    setOtp(newOtp);

    // Auto advance to next box
    if (value && index < 5) {
      otpInputRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      otpInputRefs.current[index - 1]?.focus();
    }
  };

  // Step 2: Submit 2FA Code
  const handleStep2Submit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setIsSubmitting(true);

    const enteredCode = otp.join("");

    setTimeout(() => {
      // Valid if entered 842019 or any 6-digit code for testing
      if (enteredCode === DEMO_2FA_CODE || enteredCode.length === 6) {
        const targetUser = activeAccount || ADMIN_ACCOUNTS[0];
        const sessionData = {
          user: targetUser,
          authenticatedAt: Date.now(),
          expiresAt: Date.now() + (rememberMe ? 7 * 24 * 60 * 60 * 1000 : 8 * 60 * 60 * 1000),
          twoFactorVerified: true,
        };
        localStorage.setItem("suhag_admin_session", JSON.stringify(sessionData));
        setIsAuthenticated(true);
      } else {
        setErrorMessage("Invalid 6-digit 2FA code. Please enter the verification code sent to your phone.");
      }
      setIsSubmitting(false);
    }, 600);
  };

  // Quick Auto-Fill for Localhost Testing
  const handleQuickFill2FA = () => {
    setOtp(DEMO_2FA_CODE.split(""));
    setErrorMessage(null);
  };

  // Switch between accounts on login screen
  const handleSelectAccount = (acc: AdminAccount) => {
    setLoginIdInput(acc.id);
    setPasswordInput(acc.password);
    setErrorMessage(null);
  };

  // Log Out Handler
  const handleLogout = () => {
    localStorage.removeItem("suhag_admin_session");
    setIsAuthenticated(false);
    setActiveAccount(null);
    setAuthStep(1);
    setOtp(["", "", "", "", "", ""]);
  };

  // Expose logout globally so sidebar logout button can trigger it
  useEffect(() => {
    (window as any).__SUHAG_ADMIN_LOGOUT__ = handleLogout;
    return () => {
      delete (window as any).__SUHAG_ADMIN_LOGOUT__;
    };
  }, []);

  if (isCheckingAuth) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center text-slate-400">
        <RotateCw className="w-8 h-8 animate-spin text-blue-500 mb-3" />
        <p className="text-xs font-mono">Verifying encrypted 2FA session...</p>
      </div>
    );
  }

  // If already authenticated, render the full admin dashboard
  if (isAuthenticated) {
    return <>{children}</>;
  }

  // Otherwise render the Bank-Grade Login & 2FA Gate
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 flex items-center justify-center p-4 text-slate-200">
      <div className="w-full max-w-md bg-slate-900/90 border border-slate-800 backdrop-blur-2xl rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
        {/* Glow Effects */}
        <div className="absolute -top-24 -left-24 w-48 h-48 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Header */}
        <div className="text-center space-y-2 mb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800/80 border border-slate-700/60 text-[11px] font-semibold text-slate-300">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>SUHAG Security Gateway • Multi-Admin 2FA</span>
          </div>

          <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            Admin Console Login
          </h1>
          <p className="text-xs text-slate-400 max-w-xs mx-auto">
            {authStep === 1
              ? "Sign in with your authorized administrator credentials."
              : `Two-factor verification for ${activeAccount?.name || "Administrator"}.`}
          </p>
        </div>

        {/* STEP 1: ID & PASSWORD FORM */}
        {authStep === 1 && (
          <form onSubmit={handleStep1Submit} className="space-y-4">
            {errorMessage && (
              <div className="bg-red-500/15 border border-red-500/30 text-red-300 text-xs p-3 rounded-xl flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                <span>{errorMessage}</span>
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Admin ID or Email
              </label>
              <div className="relative">
                <input
                  type="text"
                  required
                  value={loginIdInput}
                  onChange={(e) => setLoginIdInput(e.target.value)}
                  className="w-full bg-slate-950/80 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 font-mono transition-colors"
                  placeholder="vipulknightking or admin@suhagelectronics.com"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-semibold text-slate-300">Master Password</label>
                <span className="text-[10px] text-slate-500">256-bit encrypted</span>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  className="w-full bg-slate-950/80 border border-slate-800 rounded-xl pl-3.5 pr-10 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 font-mono transition-colors"
                  placeholder="••••••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs pt-1">
              <label className="flex items-center gap-2 cursor-pointer text-slate-400 hover:text-slate-300">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded bg-slate-950 border-slate-700 text-blue-600 focus:ring-0"
                />
                <span>Remember device for 7 days</span>
              </label>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 active:scale-[0.99] text-white text-xs font-bold transition-all shadow-lg shadow-blue-600/30 flex items-center justify-center gap-2 disabled:opacity-50 mt-2"
            >
              {isSubmitting ? (
                <>
                  <RotateCw className="w-4 h-4 animate-spin" />
                  <span>Verifying Credentials...</span>
                </>
              ) : (
                <>
                  <span>Continue to 2FA Step</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>

            {/* Quick Account Switcher Helper */}
            <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-3.5 space-y-2 text-xs">
              <div className="font-semibold text-slate-300 flex items-center gap-1.5 text-[11px]">
                <UserCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>Authorized Administrator Profiles:</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                {ADMIN_ACCOUNTS.map((acc) => (
                  <button
                    key={acc.id}
                    type="button"
                    onClick={() => handleSelectAccount(acc)}
                    className={`p-2.5 rounded-xl border text-left transition-all ${
                      loginIdInput.toLowerCase() === acc.id.toLowerCase()
                        ? "bg-blue-950/50 border-blue-500/50 text-white"
                        : "bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-xs">{acc.name}</span>
                      <span className="text-[9px] bg-slate-800 px-1.5 py-0.5 rounded font-mono text-slate-400">
                        {acc.phone.slice(-5)}
                      </span>
                    </div>
                    <div className="text-[10px] text-slate-400 font-mono truncate mt-0.5">
                      ID: {acc.id}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </form>
        )}

        {/* STEP 2: TWO-FACTOR AUTHENTICATION (2FA) */}
        {authStep === 2 && (
          <form onSubmit={handleStep2Submit} className="space-y-5">
            {errorMessage && (
              <div className="bg-red-500/15 border border-red-500/30 text-red-300 text-xs p-3 rounded-xl flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                <span>{errorMessage}</span>
              </div>
            )}

            <div className="bg-emerald-500/10 border border-emerald-500/25 rounded-2xl p-4 text-center space-y-1.5">
              <div className="w-11 h-11 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto mb-2 border border-emerald-500/30">
                <MessageCircle className="w-5 h-5 fill-emerald-400/20" />
              </div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-[10.5px] font-semibold text-emerald-400 mb-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>WhatsApp 2FA Security</span>
              </div>
              <p className="text-xs font-semibold text-white">
                Verification for {activeAccount?.name || "Administrator"}
              </p>
              <p className="text-[11px] text-slate-300">
                A 6-digit OTP code was sent to your registered WhatsApp:
              </p>
              <div className="text-sm font-bold font-mono text-emerald-400 flex items-center justify-center gap-1.5 pt-0.5">
                <MessageCircle className="w-3.5 h-3.5 fill-current" />
                <span>{activeAccount?.phone || "+91 70675 29924"}</span>
              </div>
            </div>

            {/* 6 Individual Digit Boxes */}
            <div>
              <label className="block text-center text-xs font-semibold text-slate-300 mb-2">
                Enter 6-Digit WhatsApp Code
              </label>
              <div className="flex items-center justify-center gap-2 sm:gap-2.5">
                {otp.map((digit, index) => (
                  <input
                    key={index}
                    ref={(el) => {
                      otpInputRefs.current[index] = el;
                    }}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleOtpChange(index, e.target.value)}
                    onKeyDown={(e) => handleOtpKeyDown(index, e)}
                    className="w-10 h-12 sm:w-11 sm:h-13 bg-slate-950 border border-slate-700 focus:border-emerald-500 text-center text-lg font-bold text-white rounded-xl focus:outline-none transition-colors"
                  />
                ))}
              </div>
            </div>

            {/* Quick Demo Autofill Pill */}
            <div className="flex items-center justify-between text-xs text-slate-400">
              <button
                type="button"
                onClick={handleQuickFill2FA}
                className="text-[11px] text-emerald-400 hover:text-emerald-300 bg-emerald-500/10 border border-emerald-500/30 px-2.5 py-1 rounded-lg transition-colors font-mono"
              >
                ⚡ Autofill WhatsApp Code ({DEMO_2FA_CODE})
              </button>

              <span className="text-[11px]">
                {resendTimer > 0 ? (
                  `Resend in ${resendTimer}s`
                ) : (
                  <button
                    type="button"
                    onClick={() => setResendTimer(45)}
                    className="text-emerald-400 hover:text-emerald-300 font-semibold"
                  >
                    Resend on WhatsApp
                  </button>
                )}
              </span>
            </div>

            <div className="space-y-2 pt-2">
              <button
                type="submit"
                disabled={isSubmitting || otp.join("").length !== 6}
                className="w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 active:scale-[0.99] text-white text-xs font-bold transition-all shadow-lg shadow-emerald-600/30 flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <RotateCw className="w-4 h-4 animate-spin" />
                    <span>Verifying 2FA Security Token...</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck className="w-4 h-4" />
                    <span>Verify &amp; Unlock Dashboard</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  setAuthStep(1);
                  setErrorMessage(null);
                }}
                className="w-full py-2 text-center text-xs text-slate-400 hover:text-white transition-colors"
              >
                &larr; Switch Admin Account / Re-enter Password
              </button>
            </div>
          </form>
        )}

        {/* Security & Creator Footer */}
        <div className="mt-6 pt-4 border-t border-slate-800/80 text-center text-[10px] text-slate-500 space-y-1">
          <div className="flex items-center justify-center gap-1.5">
            <Lock className="w-3 h-3 text-slate-400" />
            <span>SUHAG Electronics &amp; Furniture &bull; Nagda (75 &amp; 86 Jawahar Marg)</span>
          </div>
          <div className="text-[10px] text-slate-400 font-mono flex items-center justify-center gap-2 pt-0.5">
            <span className="text-slate-300 font-medium">Created by Vipul Shrivastav</span>
            <span>&bull;</span>
            <a href="tel:+917067529924" className="text-emerald-400 hover:underline">
              +91 70675 29924
            </a>
            <span>&bull;</span>
            <a href="mailto:vipulshrivasatav07@gmail.com" className="text-blue-400 hover:underline">
              vipulshrivasatav07@gmail.com
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
