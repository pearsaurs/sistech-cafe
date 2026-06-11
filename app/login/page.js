"use client";
import PageWrapper from "@/components/PageWrapper";
import { motion } from "framer-motion";
import { useState } from "react";

export default function LoginPage() {
  const [focused, setFocused] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ email: "", password: "" });

  const handleSubmit = () => {
    if (form.email && form.password) setSubmitted(true);
  };

  return (
    <PageWrapper>
      <section style={{
        minHeight: "91vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(160deg, #fff5f7 0%, #fff0f4 50%, #ffffff 100%)",
        padding: "40px 24px",
        position: "relative",
        overflow: "hidden"
      }}>
        {/* Blobs */}
        <div style={{
          position: "absolute", top: "-100px", left: "-100px",
          width: "400px", height: "400px", borderRadius: "50%",
          background: "radial-gradient(circle, #fce4ec, transparent)",
          filter: "blur(60px)", opacity: 0.7, zIndex: 0
        }} />
        <div style={{
          position: "absolute", bottom: "-80px", right: "-80px",
          width: "350px", height: "350px", borderRadius: "50%",
          background: "radial-gradient(circle, #f8bbd0, transparent)",
          filter: "blur(50px)", opacity: 0.5, zIndex: 0
        }} />

        {submitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 200 }}
            style={{
              textAlign: "center", zIndex: 1,
              backgroundColor: "white",
              borderRadius: "28px",
              padding: "60px 48px",
              border: "1px solid #fce4ec",
              boxShadow: "0 20px 60px rgba(244,184,200,0.2)"
            }}
          >
            <motion.div
              animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }}
              transition={{ duration: 0.6 }}
              style={{ fontSize: "56px", marginBottom: "20px" }}
            >
              ☕
            </motion.div>
            <h2 style={{
              fontSize: "28px", fontWeight: "800",
              color: "#d4849a", fontFamily: "Georgia, serif",
              marginBottom: "12px"
            }}>
              Welcome back!
            </h2>
            <p style={{ color: "#c9a8b2", fontSize: "14px", lineHeight: "1.8" }}>
              Your coffee is waiting for you ♡
            </p>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            style={{
              width: "100%", maxWidth: "420px",
              backgroundColor: "white",
              borderRadius: "28px",
              padding: "48px 40px",
              border: "1px solid #fce4ec",
              boxShadow: "0 20px 60px rgba(244,184,200,0.2)",
              zIndex: 1, position: "relative"
            }}
          >
            {/* Header */}
            <div style={{ textAlign: "center", marginBottom: "36px" }}>
              <motion.div
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                style={{ fontSize: "40px", marginBottom: "16px" }}
              >
                ☕
              </motion.div>
              <h1 style={{
                fontSize: "26px", fontWeight: "900",
                color: "#d4849a", fontFamily: "Georgia, serif",
                letterSpacing: "0.08em", marginBottom: "8px"
              }}>
                Welcome Back
              </h1>
              <p style={{ color: "#c9a8b2", fontSize: "13px" }}>
                Sign in to your Sistech Cafe account
              </p>
            </div>

            {/* Form */}
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {/* Email */}
              <div>
                <label style={{
                  display: "block", fontSize: "12px",
                  fontWeight: "600", color: "#d4849a",
                  letterSpacing: "0.08em", marginBottom: "8px",
                  textTransform: "uppercase"
                }}>
                  Email
                </label>
                <motion.input
                  type="email"
                  placeholder="hello@example.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  onFocus={() => setFocused("email")}
                  onBlur={() => setFocused(null)}
                  animate={{
                    borderColor: focused === "email" ? "#f4b8c8" : "#fce4ec",
                    boxShadow: focused === "email" ? "0 0 0 3px rgba(244,184,200,0.2)" : "none"
                  }}
                  style={{
                    width: "100%",
                    padding: "13px 16px",
                    borderRadius: "14px",
                    border: "1.5px solid #fce4ec",
                    fontSize: "14px",
                    color: "#c9a8b2",
                    outline: "none",
                    backgroundColor: "#fff8fa",
                    transition: "all 0.2s",
                    boxSizing: "border-box"
                  }}
                />
              </div>

              {/* Password */}
              <div>
                <label style={{
                  display: "block", fontSize: "12px",
                  fontWeight: "600", color: "#d4849a",
                  letterSpacing: "0.08em", marginBottom: "8px",
                  textTransform: "uppercase"
                }}>
                  Password
                </label>
                <motion.input
                  type="password"
                  placeholder="••••••••"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  onFocus={() => setFocused("password")}
                  onBlur={() => setFocused(null)}
                  animate={{
                    borderColor: focused === "password" ? "#f4b8c8" : "#fce4ec",
                    boxShadow: focused === "password" ? "0 0 0 3px rgba(244,184,200,0.2)" : "none"
                  }}
                  style={{
                    width: "100%",
                    padding: "13px 16px",
                    borderRadius: "14px",
                    border: "1.5px solid #fce4ec",
                    fontSize: "14px",
                    color: "#c9a8b2",
                    outline: "none",
                    backgroundColor: "#fff8fa",
                    transition: "all 0.2s",
                    boxSizing: "border-box"
                  }}
                />
              </div>

              {/* Forgot */}
              <div style={{ textAlign: "right", marginTop: "-8px" }}>
                <span style={{
                  fontSize: "12px", color: "#e8a0b4",
                  cursor: "pointer", fontStyle: "italic"
                }}>
                  Forgot password?
                </span>
              </div>

              {/* Button */}
              <motion.button
                whileHover={{ scale: 1.03, boxShadow: "0 8px 24px rgba(244,184,200,0.5)" }}
                whileTap={{ scale: 0.97 }}
                onClick={handleSubmit}
                style={{
                  width: "100%",
                  padding: "15px",
                  borderRadius: "14px",
                  border: "none",
                  backgroundColor: "#f4b8c8",
                  color: "white",
                  fontSize: "14px",
                  fontWeight: "700",
                  cursor: "pointer",
                  letterSpacing: "0.08em",
                  boxShadow: "0 4px 16px rgba(244,184,200,0.4)",
                  marginTop: "8px"
                }}
              >
                Sign In ♡
              </motion.button>

              {/* Divider */}
              <div style={{
                display: "flex", alignItems: "center",
                gap: "12px", margin: "4px 0"
              }}>
                <div style={{ flex: 1, height: "1px", backgroundColor: "#fce4ec" }} />
                <span style={{ fontSize: "12px", color: "#e8a0b4" }}>or</span>
                <div style={{ flex: 1, height: "1px", backgroundColor: "#fce4ec" }} />
              </div>

              {/* Register */}
              <p style={{
                textAlign: "center", fontSize: "13px",
                color: "#c9a8b2"
              }}>
                Don't have an account?{" "}
                <span style={{
                  color: "#d4849a", fontWeight: "700",
                  cursor: "pointer"
                }}>
                  Join us
                </span>
              </p>
            </div>
          </motion.div>
        )}
      </section>
    </PageWrapper>
  );
}