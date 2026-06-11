"use client";
import { motion } from "framer-motion";

const socialLinks = [
  {
    label: "Instagram",
    href: "#",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" width="18" height="18">
        <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5A4.25 4.25 0 0 0 7.75 20.5h8.5a4.25 4.25 0 0 0 4.25-4.25v-8.5A4.25 4.25 0 0 0 16.25 3.5h-8.5zM12 7a5 5 0 1 1 0 10A5 5 0 0 1 12 7zm0 1.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zm5.25-.75a.875.875 0 1 1 0 1.75.875.875 0 0 1 0-1.75z"/>
      </svg>
    ),
  },
  {
    label: "Twitter",
    href: "#",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" width="18" height="18">
        <path d="M22.46 6c-.77.35-1.6.58-2.46.69a4.28 4.28 0 0 0 1.88-2.37 8.59 8.59 0 0 1-2.72 1.04 4.27 4.27 0 0 0-7.28 3.9A12.12 12.12 0 0 1 3.1 4.86a4.27 4.27 0 0 0 1.32 5.7 4.22 4.22 0 0 1-1.93-.53v.05a4.27 4.27 0 0 0 3.42 4.19 4.3 4.3 0 0 1-1.93.07 4.28 4.28 0 0 0 3.99 2.97A8.57 8.57 0 0 1 2 19.54a12.1 12.1 0 0 0 6.56 1.92c7.88 0 12.2-6.53 12.2-12.2l-.01-.56A8.72 8.72 0 0 0 22.46 6z"/>
      </svg>
    ),
  },
  {
    label: "WhatsApp",
    href: "#",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" width="18" height="18">
        <path d="M12 2a10 10 0 0 1 10 10c0 5.52-4.48 10-10 10a9.95 9.95 0 0 1-4.95-1.32L2 22l1.35-4.93A9.95 9.95 0 0 1 2 12 10 10 0 0 1 12 2zm0 1.5A8.5 8.5 0 0 0 3.5 12c0 1.62.46 3.13 1.25 4.41L3.67 19.5l3.16-1.07A8.5 8.5 0 1 0 12 3.5zm-2.45 4.5h-.48c-.17 0-.44.06-.67.31C8.17 8.56 7.5 9.19 7.5 10.47c0 1.29.94 2.53 1.07 2.7.13.18 1.84 2.92 4.51 3.98.63.27 1.12.43 1.5.55.63.2 1.2.17 1.65.1.5-.07 1.55-.63 1.77-1.24.22-.61.22-1.13.15-1.24-.06-.1-.23-.16-.49-.29-.26-.13-1.55-.76-1.79-.85-.24-.09-.41-.13-.58.13-.17.26-.66.85-.81 1.02-.15.17-.3.19-.56.06-.26-.13-1.09-.4-2.08-1.28-.77-.69-1.29-1.53-1.44-1.79-.15-.26-.02-.4.11-.53.12-.12.26-.3.39-.46.13-.15.17-.26.26-.43.09-.17.04-.32-.02-.45-.06-.13-.58-1.4-.8-1.91z"/>
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.3 }}
      style={{
        background: "linear-gradient(135deg, #fce4ec 0%, #fdf0f4 100%)",
        borderTop: "1px solid #f8bbd0",
        padding: "32px 24px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "14px"
      }}
    >
      {/* Logo */}
      <div style={{
        display: "flex", alignItems: "center", gap: "8px"
      }}>
        <div style={{
          width: "6px", height: "6px", borderRadius: "50%",
          backgroundColor: "#f4b8c8"
        }} />
        <p style={{
          color: "#d4849a",
          fontWeight: "700",
          fontSize: "12px",
          letterSpacing: "0.3em"
        }}>
          SISTECH CAFE
        </p>
        <div style={{
          width: "6px", height: "6px", borderRadius: "50%",
          backgroundColor: "#f4b8c8"
        }} />
      </div>

      {/* Divider */}
      <div style={{
        width: "40px", height: "1px",
        background: "linear-gradient(90deg, transparent, #f4b8c8, transparent)"
      }} />

      {/* Social icons */}
      <div style={{ display: "flex", gap: "20px" }}>
        {socialLinks.map((social) => (
          <motion.a
            key={social.label}
            href={social.href}
            aria-label={social.label}
            whileHover={{ scale: 1.3, y: -4, color: "#d4849a" }}
            whileTap={{ scale: 0.9 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
            style={{ color: "#e8a0b4", cursor: "pointer" }}
          >
            {social.icon}
          </motion.a>
        ))}
      </div>

      {/* Credit */}
      <p style={{
        fontSize: "11px",
        color: "#e8a0b4",
        letterSpacing: "0.05em",
        fontStyle: "italic"
      }}>
        Made with ♡ by mutiaafirda
      </p>
    </motion.footer>
  );
}