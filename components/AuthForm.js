"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";

import { districts } from "@/lib/districts";

const demo = [
  ["User (buyer)", "user@krishihaat.com", "User@123", "Nadia: orders in every status"],
  ["Operator", "karim@krishihaat.com", "Operator@123", "Karim: Barind Mango Growers, verified"],
  ["Operator (unverified)", "motin@krishihaat.com", "Operator@123", "Motin: waiting for admin verification"],
  ["Admin", "admin@krishihaat.com", "Admin@123", "Crops, verification, analytics"],
];

// Only allow redirects to pages on this site
const target = () => {
  const next = new URLSearchParams(window.location.search).get("next");
  return next?.startsWith("/") && !next.startsWith("//") && !next.includes("\\") ? next : "/dashboard";
};

export default function AuthForm({ register }) {
  const [role, setRole] = useState("user");
  const [busy, setBusy] = useState(false);
  const submitted = useRef(false);
  const formRef = useRef(null);

  // Fills the login form. The person still clicks Login.
  function fill(email, password) {
    const f = formRef.current.elements;
    f.email.value = email;
    f.password.value = password;
    f.password.focus();
  }
  const { data: session } = authClient.useSession();

  // A logged-in visitor does not need the login or register page
  useEffect(() => {
    if (session && !submitted.current) window.location.replace("/dashboard");
  }, [session]);

  const [passwordError, setPasswordError] = useState("");

  async function submit(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    if (register) {
      const p = data.password;
      const bad = p.length < 6 || !/[a-z]/.test(p) || !/[A-Z]/.test(p);
      setPasswordError(bad ? "Use at least 6 characters with an uppercase and a lowercase letter." : "");
      if (bad) return;
    }
    setBusy(true);
    submitted.current = true;
    const { error } = register ? await authClient.signUp.email(data) : await authClient.signIn.email(data);
    setBusy(false);
    if (error) {
      submitted.current = false;
      return toast.error(error.message || "Something went wrong");
    }
    toast.success(register ? "Account created" : "Logged in");
    setTimeout(() => window.location.assign(target()), 700);
  }

  const field = (name, label, type = "text") => (
    <label className="form-control">
      <span className="label-text mb-1">{label}</span>
      <input name={name} type={type} required className="input input-bordered w-full bg-white" />
    </label>
  );

  return (
    <div className={`wrap py-14 ${register ? "max-w-md" : "max-w-5xl"}`}>
      <div className={register ? "" : "grid items-start gap-10 lg:grid-cols-2"}>
      <div>
      <h1 className="heading mb-6">{register ? "Create your account" : "Login"}</h1>
      <form ref={formRef} onSubmit={submit} className="flex flex-col gap-3 rounded-box border border-base-300 bg-white p-6 shadow-lg">
        {register && field("name", "Full name")}
        {field("email", "Email", "email")}
        {field("password", "Password", "password")}
        {register && (
          <>
            <p role="alert" className={`text-sm ${passwordError ? "text-error" : "opacity-70"}`}>{passwordError || "At least 6 characters, with an uppercase and a lowercase letter."}</p>
            {field("phone", "Phone", "tel")}
            <select name="district" required aria-label="District" className="select select-bordered bg-white">
              <option value="">Select district</option>
              {districts.map((d) => <option key={d}>{d}</option>)}
            </select>
            <select name="role" value={role} onChange={(e) => setRole(e.target.value)} aria-label="Account type" className="select select-bordered bg-white">
              <option value="user">User (Buyer)</option>
              <option value="operator">Operator (Farmer group)</option>
            </select>
            {role === "operator" && field("farmName", "Farm / group name")}
          </>
        )}
        <button disabled={busy} className="btn btn-primary mt-2">{busy ? "Please wait" : register ? "Register" : "Login"}</button>
        {!register && (
          <button type="button" className="btn btn-outline" onClick={async () => {
            const { error } = await authClient.signIn.social({ provider: "google", callbackURL: target() });
            if (error) toast.error("Google login is not set up yet");
          }}>
            <svg viewBox="0 0 48 48" width="20" height="20" aria-hidden="true"><path fill="#EA4335" d="M24 9.500c3.500 0 6.700 1.200 9.200 3.600l6.900-6.900C35.900 2.400 30.500 0 24 0 14.600 0 6.500 5.400 2.600 13.200l8 6.200C12.400 13.700 17.700 9.500 24 9.500z"/><path fill="#4285F4" d="M47 24.600c0-1.600-.1-3.100-.4-4.600H24v9h12.900c-.6 3-2.300 5.500-4.800 7.200l7.700 6C44.400 38 47 31.900 47 24.600z"/><path fill="#FBBC05" d="M10.500 28.600c-.5-1.400-.8-3-.8-4.600s.3-3.200.8-4.600l-8-6.2C.9 16.500 0 20.100 0 24s.9 7.500 2.600 10.800z"/><path fill="#34A853" d="M24 48c6.500 0 11.9-2.100 15.900-5.800l-7.700-6c-2.1 1.400-4.900 2.3-8.2 2.3-6.3 0-11.600-4.200-13.500-9.9l-8 6.200C6.500 42.6 14.600 48 24 48z"/></svg>
            Continue with Google
          </button>
        )}
        <Link className="link text-center" href={register ? "/login" : "/register"}>
          {register ? "Already have an account? Login" : "New here? Register"}
        </Link>
      </form>
      </div>
      {!register && (
        <aside>
          <h2 className="heading mb-2">Demo accounts</h2>
          <p className="mb-5 opacity-70">Click one to fill the form, then press Login.</p>
          <ul className="flex flex-col gap-3">
            {demo.map(([role, email, password, note]) => (
              <li key={email}>
                <button type="button" onClick={() => fill(email, password)}
                  className="flex w-full items-center justify-between gap-4 rounded-box border border-base-300 bg-white p-4 text-left transition hover:-translate-y-0.5 hover:border-primary hover:shadow-md">
                  <span><span className="block font-semibold">{role}: {email}</span><span className="text-sm opacity-70">{note}</span></span>
                  <span className="text-sm opacity-70">{password}</span>
                </button>
              </li>
            ))}
          </ul>
        </aside>
      )}
      </div>
    </div>
  );
}
