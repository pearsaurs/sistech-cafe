"use client";
import PageWrapper from "@/components/PageWrapper";
import { motion } from "framer-motion";

const team = [
  { name: "Amara", role: "Head Barista", emoji: "☕" },
  { name: "Sisi", role: "Creative Director", emoji: "🌸" },
  { name: "Kamali", role: "Operations Lead", emoji: "✨" },
  { name: "Reva", role: "Community Manager", emoji: "🌺" },
];

const values = [
  { icon: "🌿", title: "Local First", desc: "We source only the finest local Indonesian coffee beans from women farmers across the archipelago." },
  { icon: "👩‍🤝‍👩", title: "Women Empowerment", desc: "Every cup you enjoy supports a chain of extraordinary women from farm to cup." },
  { icon: "💛", title: "Warmth & Care", desc: "Our cafe is a safe, welcoming space where everyone feels at home." },
];

export default function AboutPage() {
  return (
    <PageWrapper>
      {/* Hero */}
      <section style={{
        background: "linear-gradient(160deg, #fff5f7 0%, #fff0f4 50%, #ffffff 100%)",
        padding: "80px 24px 60px",
        textAlign: "center",
        position: "relative",
        overflow: "hidden"
      }}>
        <div style={{
          position: "absolute", top: "-80px", left: "-80px",
          width: "350px", height: "350px", borderRadius: "50%",
          background: "radial-gradient(circle, #fce4ec, transparent)",
          filter: "blur(60px)", opacity: 0.7, zIndex: 0
        }} />
        <div style={{
          position: "absolute", bottom: "-60px", right: "-60px",
          width: "300px", height: "300px", borderRadius: "50%",
          background: "radial-gradient(circle, #f8bbd0, transparent)",
          filter: "blur(50px)", opacity: 0.5, zIndex: 0
        }} />

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          style={{
            display: "flex", alignItems: "center",
            justifyContent: "center", gap: "10px",
            marginBottom: "20px", zIndex: 1, position: "relative"
          }}
        >
          <div style={{ width: "30px", height: "1px", backgroundColor: "#f4b8c8" }} />
          <span style={{ fontSize: "10px", fontWeight: "700", letterSpacing: "0.35em", color: "#d4849a", textTransform: "uppercase" }}>
            Our Story
          </span>
          <div style={{ width: "30px", height: "1px", backgroundColor: "#f4b8c8" }} />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          style={{
            fontSize: "clamp(36px, 6vw, 60px)",
            fontWeight: "900",
            color: "#d4849a",
            letterSpacing: "0.1em",
            fontFamily: "Georgia, serif",
            marginBottom: "20px",
            zIndex: 1, position: "relative"
          }}
        >
          About Us
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          style={{
            color: "#c9a8b2", fontSize: "15px",
            lineHeight: "1.9", maxWidth: "480px",
            margin: "0 auto", fontStyle: "italic",
            zIndex: 1, position: "relative"
          }}
        >
          Sistech Cafe was born from a simple dream — to create a space where
          <span style={{ color: "#d4849a", fontWeight: "700", fontStyle: "normal" }}> extraordinary women </span>
          could share their passion for coffee with the world.
        </motion.p>
      </section>

      {/* Values */}
      <section style={{ padding: "60px 24px", backgroundColor: "#ffffff" }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: "center", marginBottom: "48px" }}
        >
          <h2 style={{
            fontSize: "28px", fontWeight: "800",
            color: "#d4849a", letterSpacing: "0.08em",
            fontFamily: "Georgia, serif"
          }}>
            What We Stand For
          </h2>
        </motion.div>

        <div style={{
          display: "flex", flexWrap: "wrap",
          gap: "24px", justifyContent: "center",
          maxWidth: "900px", margin: "0 auto"
        }}>
          {values.map((v, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              whileHover={{ y: -6, boxShadow: "0 12px 32px rgba(244,184,200,0.25)" }}
              style={{
                flex: "1", minWidth: "240px", maxWidth: "280px",
                backgroundColor: "#fff8fa",
                border: "1px solid #fce4ec",
                borderRadius: "20px",
                padding: "32px 24px",
                textAlign: "center",
                transition: "box-shadow 0.3s"
              }}
            >
              <div style={{ fontSize: "36px", marginBottom: "14px" }}>{v.icon}</div>
              <h3 style={{
                fontSize: "16px", fontWeight: "700",
                color: "#d4849a", marginBottom: "10px",
                letterSpacing: "0.05em"
              }}>
                {v.title}
              </h3>
              <p style={{ fontSize: "13.5px", color: "#c9a8b2", lineHeight: "1.8" }}>
                {v.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Team */}
      <section style={{
        padding: "60px 24px 80px",
        background: "linear-gradient(180deg, #fff8fa 0%, #fff0f4 100%)"
      }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: "center", marginBottom: "48px" }}
        >
          <h2 style={{
            fontSize: "28px", fontWeight: "800",
            color: "#d4849a", letterSpacing: "0.08em",
            fontFamily: "Georgia, serif", marginBottom: "10px"
          }}>
            Meet the Team
          </h2>
          <p style={{ color: "#c9a8b2", fontSize: "14px" }}>
            The hearts behind every cup ♡
          </p>
        </motion.div>

        <div style={{
          display: "flex", flexWrap: "wrap",
          gap: "20px", justifyContent: "center",
          maxWidth: "800px", margin: "0 auto"
        }}>
          {team.map((member, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              whileHover={{ scale: 1.05, y: -4 }}
              style={{
                width: "160px",
                backgroundColor: "white",
                border: "1px solid #fce4ec",
                borderRadius: "20px",
                padding: "28px 20px",
                textAlign: "center",
                boxShadow: "0 4px 16px rgba(244,184,200,0.15)"
              }}
            >
              <div style={{
                width: "60px", height: "60px",
                borderRadius: "50%",
                backgroundColor: "#fce4ec",
                display: "flex", alignItems: "center",
                justifyContent: "center",
                fontSize: "26px",
                margin: "0 auto 14px"
              }}>
                {member.emoji}
              </div>
              <p style={{ fontWeight: "700", color: "#d4849a", fontSize: "14px", marginBottom: "4px" }}>
                {member.name}
              </p>
              <p style={{ fontSize: "12px", color: "#c9a8b2" }}>
                {member.role}
              </p>
            </motion.div>
          ))}
        </div>
      </section>
    </PageWrapper>
  );
}