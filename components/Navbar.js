"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { href: "/menu", label: "Menu" },
    { href: "/about", label: "About Us" },
    { href: "/promo", label: "Promo" },
  ];

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        width: "100%",
        backgroundColor: scrolled ? "rgba(255,255,255,0.95)" : "rgba(255,255,255,0.80)",
        backdropFilter: "blur(16px)",
        borderBottom: "1px solid #fce4ec",
        boxShadow: scrolled ? "0 2px 20px rgba(236,64,122,0.07)" : "none",
        transition: "all 0.3s ease"
      }}
    >
      <div style={{
        width: "100%",
        padding: "0 48px",
        height: "68px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}>
        {/* Logo */}
        <Link href="/" style={{ textDecoration: "none" }}>
          <motion.div
            whileHover={{ scale: 1.03 }}
            style={{
              fontWeight: "800",
              color: "#d4849a",
              fontSize: "15px",
              letterSpacing: "0.25em",
              display: "flex",
              alignItems: "center",
              gap: "8px"
            }}
          >
            <motion.span
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              style={{
                width: "7px", height: "7px",
                borderRadius: "50%",
                backgroundColor: "#f4b8c8",
                display: "inline-block"
              }}
            />
            SISTECH CAFE
          </motion.div>
        </Link>

        {/* Desktop Links */}
        <div style={{ display: "flex", alignItems: "center", gap: "36px" }}>
          {links.map((link, i) => (
            <motion.div
              key={link.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i + 0.3 }}
            >
              <Link href={link.href} style={{ textDecoration: "none" }}>
                <div style={{
                  position: "relative",
                  fontSize: "13.5px",
                  fontWeight: "500",
                  color: pathname === link.href ? "#d4849a" : "#bbb",
                  letterSpacing: "0.04em",
                  transition: "color 0.2s",
                  paddingBottom: "4px",
                  cursor: "pointer"
                }}>
                  {link.label}
                  {pathname === link.href && (
                    <motion.div
                      layoutId="underline"
                      style={{
                        position: "absolute",
                        bottom: 0, left: 0,
                        width: "100%", height: "2px",
                        backgroundColor: "#f4b8c8",
                        borderRadius: "999px"
                      }}
                    />
                  )}
                </div>
              </Link>
            </motion.div>
          ))}

          {/* Login Button — fixed */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link href="/login" style={{ textDecoration: "none" }}>
              <div style={{
                backgroundColor: pathname === "/login" ? "#e8829a" : "#f4b8c8",
                color: "white",
                fontSize: "13px",
                fontWeight: "600",
                padding: "10px 26px",
                borderRadius: "12px",
                letterSpacing: "0.06em",
                boxShadow: "0 4px 14px rgba(244,184,200,0.45)",
                display: "inline-block",
                transition: "background-color 0.2s"
              }}>
                Login
              </div>
            </Link>
          </motion.div>
        </div>
      </div>
    </motion.nav>
  );
}