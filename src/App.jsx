import { AppProvider, usePage } from "./context/AppContext";
import Navbar from "./components/Navbar";
import CartDrawer from "./components/CartDrawer";
import ShopPage from "./pages/ShopPage";
import LoginPage from "./pages/LoginPage";
import ProfilePage from "./pages/ProfilePage";
import CheckoutPage from "./pages/CheckoutPage";
import AboutPage from "./pages/AboutPage";
import AdminPanel from "./pages/AdminPanel";

function Pages() {
  const { page } = usePage();

  // Admin panel is full-screen (no navbar/footer)
  if (page === "admin") return <AdminPanel />;

  const renderPage = () => {
    switch (page) {
      case "shop":     return <ShopPage />;
      case "login":    return <LoginPage />;
      case "checkout": return <CheckoutPage />;
      case "profile":  return <ProfilePage initTab="orders" />;
      case "orders":   return <ProfilePage initTab="orders" />;
      case "wishlist": return <ProfilePage initTab="wishlist" />;
      case "help":     return <ProfilePage initTab="help" />;
      case "about":    return <AboutPage />;
      default:         return <ShopPage />;
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <Navbar />
      <div style={{ flex: 1 }}>{renderPage()}</div>

      {/* Footer */}
      <footer style={{ background: "#1e1b4b", color: "rgba(255,255,255,0.6)", padding: "28px 24px", marginTop: 48 }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
          <div>
            <div style={{ fontWeight: 900, fontSize: 17, color: "#a5b4fc", marginBottom: 3 }}>⚡ ShopZap</div>
            <div style={{ fontSize: 12 }}>© 2025 ShopZap. Built with React + Spring Boot.</div>
          </div>
          <FooterLinks />
        </div>
      </footer>

      <CartDrawer />
    </div>
  );
}

function FooterLinks() {
  const { setPage } = usePage();
  return (
    <div style={{ display: "flex", gap: 22, fontSize: 13, flexWrap: "wrap" }}>
      <span style={{ cursor: "pointer" }} onClick={() => setPage("shop")}>Shop</span>
      <span style={{ cursor: "pointer" }} onClick={() => setPage("about")}>About</span>
      <span style={{ cursor: "pointer" }} onClick={() => setPage("help")}>Help</span>
      <span style={{ cursor: "pointer", color: "#a5b4fc", fontWeight: 600 }} onClick={() => setPage("admin")}>
        🛡️ Admin Panel
      </span>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <Pages />
    </AppProvider>
  );
}
