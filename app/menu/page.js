"use client";
import PageWrapper from "@/components/PageWrapper";
import { motion } from "framer-motion";
import { useState } from "react";

const categories = ["All", "Coffee", "Non-Coffee", "Food"];

const menuItems = [
  // Coffee
  {
    category: "Coffee",
    emoji: "☕",
    name: "Sistech Signature",
    desc: "Our house blend with hints of caramel, jasmine, and a warm finish.",
    price: "Rp 35.000",
    tag: "Best Seller",
    tagColor: "#f4b8c8"
  },
  {
    category: "Coffee",
    emoji: "🌸",
    name: "Rose Latte",
    desc: "Espresso meets rose syrup and steamed milk for a floral, creamy sip.",
    price: "Rp 38.000",
    tag: "Fan Favorite",
    tagColor: "#e8a0b4"
  },
  {
    category: "Coffee",
    emoji: "🍯",
    name: "Honey Oat Flat White",
    desc: "Smooth espresso with oat milk and a drizzle of local Sumbawa honey.",
    price: "Rp 36.000",
    tag: null,
    tagColor: null
  },
  {
    category: "Coffee",
    emoji: "🖤",
    name: "Charcoal Macchiato",
    desc: "Bold espresso layered over activated charcoal milk. Dark, smooth, striking.",
    price: "Rp 40.000",
    tag: "New",
    tagColor: "#b8d4f4"
  },
  {
    category: "Coffee",
    emoji: "🌿",
    name: "Pandan Cold Brew",
    desc: "12-hour cold brew infused with fresh pandan leaves. Refreshingly local.",
    price: "Rp 34.000",
    tag: null,
    tagColor: null
  },
  {
    category: "Coffee",
    emoji: "🍂",
    name: "Brown Sugar Luwak",
    desc: "Premium luwak coffee with house-made brown sugar syrup and sea salt foam.",
    price: "Rp 55.000",
    tag: "Premium",
    tagColor: "#d4a0b8"
  },

  // Non-Coffee
  {
    category: "Non-Coffee",
    emoji: "🌺",
    name: "Hibiscus Sparkle",
    desc: "Dried hibiscus brewed and mixed with sparkling water and lime zest.",
    price: "Rp 30.000",
    tag: "Refreshing",
    tagColor: "#f4b8c8"
  },
  {
    category: "Non-Coffee",
    emoji: "🍵",
    name: "Matcha Sistech",
    desc: "Ceremonial grade matcha with steamed oat milk and a touch of vanilla.",
    price: "Rp 36.000",
    tag: "Best Seller",
    tagColor: "#b8d4b8"
  },
  {
    category: "Non-Coffee",
    emoji: "🫐",
    name: "Berry Bliss Smoothie",
    desc: "Blended mixed berries with yogurt, honey, and a sprinkle of granola.",
    price: "Rp 33.000",
    tag: null,
    tagColor: null
  },
  {
    category: "Non-Coffee",
    emoji: "🥥",
    name: "Coconut Pandan Cooler",
    desc: "Fresh coconut water blended with pandan, lychee, and crushed ice.",
    price: "Rp 28.000",
    tag: "Local Fave",
    tagColor: "#b8d4c8"
  },

  // Food
  {
    category: "Food",
    emoji: "🥐",
    name: "Butter Croissant",
    desc: "Flaky, golden croissant baked fresh every morning. Simple and perfect.",
    price: "Rp 25.000",
    tag: "Fresh Daily",
    tagColor: "#f4d4b8"
  },
  {
    category: "Food",
    emoji: "🍰",
    name: "Strawberry Basque Cake",
    desc: "Burnt basque cheesecake topped with fresh strawberry compote.",
    price: "Rp 42.000",
    tag: "Best Seller",
    tagColor: "#f4b8c8"
  },
  {
    category: "Food",
    emoji: "🥪",
    name: "Smoked Chicken Panini",
    desc: "Toasted panini with smoked chicken, pesto, sun-dried tomato, and mozzarella.",
    price: "Rp 45.000",
    tag: null,
    tagColor: null
  },
  {
    category: "Food",
    emoji: "🧇",
    name: "Pandan Waffle",
    desc: "Crispy pandan waffle served with coconut cream and palm sugar syrup.",
    price: "Rp 38.000",
    tag: "Local Twist",
    tagColor: "#b8d4b8"
  },
  {
    category: "Food",
    emoji: "🍮",
    name: "Caramel Panna Cotta",
    desc: "Silky Italian panna cotta with salted caramel and candied almonds.",
    price: "Rp 35.000",
    tag: "New",
    tagColor: "#b8c8f4"
  },
];

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [hoveredItem, setHoveredItem] = useState(null);

  const filtered = activeCategory === "All"
    ? menuItems
    : menuItems.filter((item) => item.category === activeCategory);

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
            Crafted with Love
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
          Our Menu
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
          Every sip tells a story ☕
        </motion.p>
      </section>

      {/* Category Filter */}
      <section style={{
        padding: "32px 24px 0",
        display: "flex",
        justifyContent: "center",
        gap: "12px",
        flexWrap: "wrap",
        backgroundColor: "#fff8fa"
      }}>
        {categories.map((cat, i) => (
          <motion.button
            key={cat}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setActiveCategory(cat)}
            style={{
              padding: "10px 24px",
              borderRadius: "999px",
              border: activeCategory === cat ? "none" : "1.5px solid #fce4ec",
              backgroundColor: activeCategory === cat ? "#f4b8c8" : "white",
              color: activeCategory === cat ? "white" : "#c9a8b2",
              fontSize: "13px",
              fontWeight: "600",
              cursor: "pointer",
              letterSpacing: "0.05em",
              boxShadow: activeCategory === cat
                ? "0 4px 14px rgba(244,184,200,0.45)"
                : "none",
              transition: "all 0.2s"
            }}
          >
            {cat === "All" && "✦ "}
            {cat === "Coffee" && "☕ "}
            {cat === "Non-Coffee" && "🌿 "}
            {cat === "Food" && "🍰 "}
            {cat}
          </motion.button>
        ))}
      </section>

      {/* Menu Grid */}
      <section style={{
        padding: "40px 24px 80px",
        backgroundColor: "#fff8fa"
      }}>
        <motion.div
          layout
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
            gap: "24px",
            maxWidth: "1100px",
            margin: "0 auto"
          }}
        >
          {filtered.map((item, i) => (
            <motion.div
              key={item.name}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              onHoverStart={() => setHoveredItem(item.name)}
              onHoverEnd={() => setHoveredItem(null)}
              style={{
                backgroundColor: "white",
                borderRadius: "24px",
                padding: "28px 24px",
                border: "1px solid #fce4ec",
                position: "relative",
                overflow: "hidden",
                boxShadow: hoveredItem === item.name
                  ? "0 16px 40px rgba(244,184,200,0.25)"
                  : "0 4px 16px rgba(244,184,200,0.1)",
                transform: hoveredItem === item.name ? "translateY(-6px)" : "translateY(0)",
                transition: "all 0.3s ease"
              }}
            >
              {/* Tag */}
              {item.tag && (
                <div style={{
                  position: "absolute", top: "18px", right: "18px",
                  backgroundColor: item.tagColor,
                  color: "white",
                  fontSize: "10px", fontWeight: "800",
                  letterSpacing: "0.08em",
                  padding: "3px 10px",
                  borderRadius: "999px"
                }}>
                  {item.tag}
                </div>
              )}

              {/* Emoji */}
              <motion.div
                animate={hoveredItem === item.name
                  ? { scale: 1.2, rotate: [0, -10, 10, 0] }
                  : { scale: 1, rotate: 0 }}
                transition={{ duration: 0.4 }}
                style={{
                  width: "60px", height: "60px",
                  borderRadius: "18px",
                  backgroundColor: "#fff0f4",
                  display: "flex", alignItems: "center",
                  justifyContent: "center",
                  fontSize: "28px",
                  marginBottom: "16px"
                }}
              >
                {item.emoji}
              </motion.div>

              {/* Category badge */}
              <span style={{
                fontSize: "10px", fontWeight: "600",
                color: "#e8a0b4", letterSpacing: "0.1em",
                textTransform: "uppercase", marginBottom: "6px",
                display: "block"
              }}>
                {item.category}
              </span>

              {/* Name */}
              <h3 style={{
                fontSize: "17px", fontWeight: "800",
                color: "#d4849a", marginBottom: "8px",
                fontFamily: "Georgia, serif"
              }}>
                {item.name}
              </h3>

              {/* Desc */}
              <p style={{
                fontSize: "13px", color: "#c9a8b2",
                lineHeight: "1.7", marginBottom: "20px"
              }}>
                {item.desc}
              </p>

              {/* Footer */}
              <div style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                borderTop: "1px solid #fce4ec",
                paddingTop: "16px"
              }}>
                <span style={{
                  fontSize: "15px", fontWeight: "800",
                  color: "#d4849a"
                }}>
                  {item.price}
                </span>
                <motion.button
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.93 }}
                  style={{
                    backgroundColor: "#f4b8c8",
                    color: "white",
                    border: "none",
                    padding: "8px 18px",
                    borderRadius: "999px",
                    fontSize: "12px",
                    fontWeight: "700",
                    cursor: "pointer",
                    boxShadow: "0 3px 10px rgba(244,184,200,0.4)"
                  }}
                >
                  Order
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>
    </PageWrapper>
  );
}