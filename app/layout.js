import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Sistech Cafe",
  description: "Local Coffee brewed by Extraordinary Women in Indonesia",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{
        display: "flex",
        flexDirection: "column",
        minHeight: "100vh",
        backgroundColor: "#fff5f7",
        fontFamily: "Georgia, serif"
      }}>
        <Navbar />
        <main style={{ flex: 1 }}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}