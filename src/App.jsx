import { useEffect, useState } from "react";
import useLenis from "./hooks/useLenis.js";
import LoadingScreen from "./components/LoadingScreen.jsx";
import CustomCursor from "./components/CustomCursor.jsx";
import PageProgress from "./components/PageProgress.jsx";
import Header from "./components/Header.jsx";
import MenuOverlay from "./components/MenuOverlay.jsx";
import Hero from "./components/Hero.jsx";
import Marquee from "./components/Marquee.jsx";
import Manifesto from "./components/Manifesto.jsx";
import Collection from "./components/Collection.jsx";
import EditorialCut from "./components/EditorialCut.jsx";
import Story from "./components/Story.jsx";
import Feature from "./components/Feature.jsx";
import Newsletter from "./components/Newsletter.jsx";
import Footer from "./components/Footer.jsx";
import CartDrawer from "./components/CartDrawer.jsx";
import ProductModal from "./components/ProductModal.jsx";

export default function App() {
  useLenis();

  const [loading, setLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [motionPaused, setMotionPaused] = useState(false);
  const [savedIds, setSavedIds] = useState(() => new Set());
  const [activeProduct, setActiveProduct] = useState(null);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 900);
    return () => clearTimeout(timer);
  }, []);

  const anyOverlayOpen = menuOpen || cartOpen || Boolean(activeProduct);
  useEffect(() => {
    document.documentElement.classList.toggle("lenis-stopped", anyOverlayOpen);
  }, [anyOverlayOpen]);

  function toggleSave(id) {
    setSavedIds((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }

  function addToBag(product, size) {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id && item.size === size);
      if (existing) {
        return prev.map((item) =>
          item === existing ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { product, size, quantity: 1 }];
    });
    setActiveProduct(null);
    setCartOpen(true);
  }

  function changeQuantity(id, size, delta) {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === id && item.size === size
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function removeFromCart(id, size) {
    setCart((prev) => prev.filter((item) => !(item.product.id === id && item.size === size)));
  }

  return (
    <>
      <LoadingScreen visible={loading} />
      <CustomCursor />
      <PageProgress />

      <div className={motionPaused ? "motion-paused" : ""}>
        <Header
          savedCount={savedIds.size}
          bagCount={cart.reduce((sum, item) => sum + item.quantity, 0)}
          onOpenMenu={() => setMenuOpen(true)}
          onOpenCart={() => setCartOpen(true)}
        />

        <main>
          <Hero />
          <Marquee paused={motionPaused} onTogglePaused={() => setMotionPaused((p) => !p)} />
          <Manifesto />
          <Collection savedIds={savedIds} onToggleSave={toggleSave} onOpenProduct={setActiveProduct} />
          <EditorialCut />
          <Story />
          <Feature />
          <Newsletter />
        </main>

        <Footer />
      </div>

      <MenuOverlay open={menuOpen} onClose={() => setMenuOpen(false)} />

      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onIncrease={(id, size) => changeQuantity(id, size, 1)}
        onDecrease={(id, size) => changeQuantity(id, size, -1)}
        onRemove={removeFromCart}
      />

      {(menuOpen || cartOpen || activeProduct) && (
        <div
          className="backdrop"
          onClick={() => {
            setMenuOpen(false);
            setCartOpen(false);
            setActiveProduct(null);
          }}
        />
      )}

      {activeProduct && (
        <ProductModal product={activeProduct} onClose={() => setActiveProduct(null)} onAddToBag={addToBag} />
      )}
    </>
  );
}
