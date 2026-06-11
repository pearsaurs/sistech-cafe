"use client";
import PageWrapper from "@/components/PageWrapper";
import { motion } from "framer-motion";
import { useState } from "react";

const promos = [
  {
    tag: "Morning Deal",
    emoji: "🌅",
    title: "Early Bird Special",
    desc: "Get 30% off any drink before 9 AM. Start your morning right with Sistech Cafe!",
    badge: "30% OFF",
    badgeBg: "#f4b8c8",
    bg: "#fff8fa",
  },
  {
    tag: "Bring a Friend",
    emoji: "👭",
    title: "Girls Day Out",
    desc: "Buy 2 drinks and get 1 free pastry. Perfect for a catch-up session with your bestie.",
    badge: "FREE PASTRY",
    badgeBg: "#e8a0b4",
    bg: "#fff5f8",
  },
  {
    tag: "Every Wednesday",
    emoji: "📅",
    title: "Women's Wednesday",
    desc: "Every Wednesday, women get a free upgrade on any coffee size. Our way of saying thank you!",
    badge: "FREE UPGRADE",
    badgeBg: "#a8c8b8",
    bg: "#f5fff8",
  },
  {
    tag: "Birthday Month",
    emoji: "🎂",
    title: "Birthday Treat",
    desc: "Celebrate your birthday month with a complimentary slice of cake with any purchase.",
    badge: "FREE CAKE",
    badgeBg: "#b8a8d4",
    bg: "#f8f5ff",
  },
];

export default function PromoPage() {
  const [claimed, setClaimed] = useState([]);

  return (
    <PageWrapper>
      {/* Header */}
      <section style={{
        background: "linear-gradient(160deg, #fff5f7 0%, #fff0f4 50%, #ffffff 100%)",
        padding: "80px 24px 60px",
        textAlign: "center",
        position: "relative",
        overflow: "hidden"
      }}>
        <div style={{
          position: "absolute", top: "-80px", right: "-80px",
          width: "350px", height: "350px", borderRadius: "50%",
          background: "radial-gradient(circle, #fce4ec, transparent)",
          filter: "blur(60px)", opacity: 0.7, zIndex: 0
        }} />

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            display: "flex", alignItems: "center",
            justifyContent: "center", gap: "10px",
            marginBottom: "20px", position: "relative", zIndex: 1
          }}
        >
          <div style={{ width: "30px", height: "1px", backgroundColor: "#f4b8c8" }} />
          <span style={{
            fontSize: "10px", fontWeight: "700",
            letterSpacing: "0.35em", color: "#d4849a",
            textTransform: "uppercase"
          }}>
            Special Offers
          </span>
          <div style={{ width: "30px", height: "1px", backgroundColor: "#f4b8c8" }} />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          style={{
            fontSize: "clamp(36px, 6vw, 60px)",
            fontWeight: "900", color: "#d4849a",
            letterSpacing: "0.1em",
            fontFamily: "Georgia, serif",
            marginBottom: "16px",
            position: "relative", zIndex: 1
          }}
        >
          Promo & Deals
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          style={{
            color: "#c9a8b2", fontSize: "14px",
            fontStyle: "italic",
            position: "relative", zIndex: 1
          }}
        >
          Exclusive treats, crafted just for you ✨
        </motion.p>
      </section>

      {/* Promo Cards */}
      <section style={{
        padding: "50px 40px 80px",
        backgroundColor: "#fff8fa"
      }}>
        {/* Top row — 2 cards */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "24px",
          maxWidth: "960px",
          margin: "0 auto 24px"
        }}>
          {promos.slice(0, 2).map((promo, i) => (
            <PromoCard
              key={i}
              promo={promo}
              index={i}
              claimed={claimed}
              onClaim={() => setClaimed([...claimed, i])}
            />
          ))}
        </div>

        {/* Bottom row — 2 cards */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "24px",
          maxWidth: "960px",
          margin: "0 auto"
        }}>
          {promos.slice(2, 4).map((promo, i) => (
            <PromoCard
              key={i + 2}
              promo={promo}
              index={i + 2}
              claimed={claimed}
              onClaim={() => setClaimed([...claimed, i + 2])}
            />
          ))}
        </div>
      </section>
    </PageWrapper>
  );
}

function PromoCard({ promo, index, claimed, onClaim }) {
  const isClaimed = claimed.includes(index);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -6, boxShadow: "0 16px 40px rgba(244,184,200,0.2)" }}
      style={{
        backgroundColor: promo.bg,
        border: "1px solid #fce4ec",
        borderRadius: "24px",
        padding: "32px 28px",
        position: "relative",
        overflow: "hidden",
        boxShadow: "0 4px 20px rgba(244,184,200,0.1)",
        transition: "box-shadow 0.3s"
      }}
    >
      {/* Decorative circle */}
      <div style={{
        position: "absolute", top: "-30px", right: "-30px",
        width: "120px", height: "120px", borderRadius: "50%",
        backgroundColor: promo.badgeBg, opacity: 0.08
      }} />

      {/* Badge */}
      <div style={{
        display: "inline-block",
        backgroundColor: promo.badgeBg,
        color: "white",
        fontSize: "10px", fontWeight: "800",
        letterSpacing: "0.1em",
        padding: "5px 14px",
        borderRadius: "999px",
        marginBottom: "20px"
      }}>
        {promo.badge}
      </div>

      {/* Tag */}
      <p style={{
        fontSize: "12px", color: "#c9a8b2",
        marginBottom: "8px", display: "flex",
        alignItems: "center", gap: "6px"
      }}>
        <span>{promo.emoji}</span>
        {promo.tag}
      </p>

      {/* Title */}
      <h3 style={{
        fontSize: "22px", fontWeight: "800",
        color: "#d4849a", marginBottom: "12px",
        fontFamily: "Georgia, serif"
      }}>
        {promo.title}
      </h3>

      {/* Desc */}
      <p style={{
        fontSize: "13.5px", color: "#c9a8b2",
        lineHeight: "1.8", marginBottom: "28px"
      }}>
        {promo.desc}
      </p>

      {/* Button */}
      <motion.button
        whileHover={!isClaimed ? { scale: 1.04 } : {}}
        whileTap={!isClaimed ? { scale: 0.96 } : {}}
        onClick={!isClaimed ? onClaim : undefined}
        style={{
          backgroundColor: isClaimed ? "#e0e0e0" : promo.badgeBg,
          color: "white",
          border: "none",
          padding: "12px 28px",
          borderRadius: "12px",
          fontSize: "13px",
          fontWeight: "700",
          cursor: isClaimed ? "default" : "pointer",
          letterSpacing: "0.05em",
          boxShadow: isClaimed ? "none" : "0 4px 14px rgba(244,184,200,0.4)",
          transition: "all 0.2s",
          display: "flex",
          alignItems: "center",
          gap: "8px"
        }}
      >
        {isClaimed ? (
          <>✓ Claimed!</>
        ) : (
          <>Claim Offer <span style={{ fontSize: "14px" }}>→</span></>
        )}
      </motion.button>
    </motion.div>
  );
}