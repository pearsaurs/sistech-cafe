"use client";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section style={{
      position: "relative",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      minHeight: "91vh",
      textAlign: "center",
      padding: "60px 24px",
      overflow: "hidden",
      background: "linear-gradient(160deg, #fff5f7 0%, #fff0f4 40%, #ffffff 100%)"
    }}>

      {/* Big soft blobs */}
      <div style={{
        position: "absolute", top: "-100px", left: "-100px",
        width: "450px", height: "450px", borderRadius: "50%",
        background: "radial-gradient(circle, #fce4ec 0%, transparent 70%)",
        filter: "blur(60px)", opacity: 0.8, zIndex: 0, pointerEvents: "none"
      }} />
      <div style={{
        position: "absolute", bottom: "-80px", right: "-80px",
        width: "400px", height: "400px", borderRadius: "50%",
        background: "radial-gradient(circle, #f8bbd0 0%, transparent 70%)",
        filter: "blur(60px)", opacity: 0.6, zIndex: 0, pointerEvents: "none"
      }} />
      <div style={{
        position: "absolute", top: "40%", left: "60%",
        width: "300px", height: "300px", borderRadius: "50%",
        background: "radial-gradient(circle, #fce4ec 0%, transparent 70%)",
        filter: "blur(50px)", opacity: 0.4, zIndex: 0, pointerEvents: "none"
      }} />

      {/* Floating dots */}
      {[
        { top: "15%", left: "8%", size: 10, color: "#f8bbd0", delay: 0 },
        { top: "25%", right: "10%", size: 6, color: "#f48fb1", delay: 1 },
        { bottom: "20%", left: "12%", size: 8, color: "#fce4ec", delay: 2 },
        { top: "60%", right: "8%", size: 5, color: "#f4b8c8", delay: 0.5 },
        { top: "10%", right: "25%", size: 4, color: "#f8bbd0", delay: 1.5 },
      ].map((dot, i) => (
        <motion.div
          key={i}
          animate={{ y: [0, i % 2 === 0 ? -12 : 12, 0] }}
          transition={{ duration: 4 + i, repeat: Infinity, ease: "easeInOut", delay: dot.delay }}
          style={{
            position: "absolute",
            ...dot,
            width: dot.size, height: dot.size,
            borderRadius: "50%",
            backgroundColor: dot.color,
            zIndex: 0, pointerEvents: "none"
          }}
        />
      ))}

      {/* Tag */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        style={{
          display: "flex", alignItems: "center", gap: "10px",
          marginBottom: "24px", zIndex: 1
        }}
      >
        <div style={{ width: "30px", height: "1px", backgroundColor: "#f4b8c8" }} />
        <span style={{
          fontSize: "10px", fontWeight: "700",
          letterSpacing: "0.35em", color: "#d4849a",
          textTransform: "uppercase"
        }}>
          Women · Coffee · Community
        </span>
        <div style={{ width: "30px", height: "1px", backgroundColor: "#f4b8c8" }} />
      </motion.div>

      {/* Title */}
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
        style={{
          fontSize: "clamp(52px, 9vw, 90px)",
          fontWeight: "900",
          color: "#d4849a",
          letterSpacing: "0.12em",
          marginBottom: "20px",
          zIndex: 1,
          lineHeight: 1.05,
          fontFamily: "Georgia, serif"
        }}
      >
        SISTECH CAFE
      </motion.h1>

      {/* Animated divider */}
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ scaleX: 1, opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.55 }}
        style={{
          width: "70px", height: "1.5px",
          background: "linear-gradient(90deg, transparent, #f4b8c8, transparent)",
          borderRadius: "999px",
          marginBottom: "24px", zIndex: 1
        }}
      />

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.7 }}
        style={{
          color: "#c9a8b2",
          fontSize: "15px",
          lineHeight: "1.9",
          marginBottom: "44px",
          maxWidth: "320px",
          zIndex: 1,
          fontStyle: "italic"
        }}
      >
        Local Coffee brewed by{" "}
        <span style={{
          color: "#d4849a",
          fontWeight: "700",
          fontStyle: "normal"
        }}>
          Extraordinary Women
        </span>{" "}
        in Indonesia
      </motion.p>

      {/* Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.9 }}
        style={{ zIndex: 1 }}
      >
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
          <Link
            href="/menu"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
              backgroundColor: "#f4b8c8",
              color: "white",
              padding: "14px 36px",
              borderRadius: "999px",
              fontSize: "13px",
              fontWeight: "600",
              textDecoration: "none",
              letterSpacing: "0.08em",
              boxShadow: "0 6px 24px rgba(244,184,200,0.45)",
              transition: "box-shadow 0.3s"
            }}
          >
            See our Menu
            <motion.span
              animate={{ x: [0, 4, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            >
              →
            </motion.span>
          </Link>
        </motion.div>
      </motion.div>

      {/* Bottom decorative line */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        style={{
          position: "absolute",
          bottom: "32px",
          display: "flex",
          gap: "6px",
          zIndex: 1
        }}
      >
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            animate={{ scale: [1, 1.4, 1], opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
            style={{
              width: "5px", height: "5px",
              borderRadius: "50%",
              backgroundColor: "#f8bbd0"
            }}
          />
        ))}
      </motion.div>
    </section>
  );
}