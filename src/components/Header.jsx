import { Link } from "react-router-dom";
import { Menu, Heart, Search, ShoppingBag } from "lucide-react";

export default function Header({ savedCount, bagCount, onOpenMenu, onOpenCart }) {
  return (
    <>
      <a className="skip-link" href="#collection">
        Skip to collection
      </a>
      <div className="announcement">
        <span>THE FEELING EDIT</span>
        <span>WOMEN / MEN</span>
      </div>
      <header className="site-header">
        <button
          className="nav-link menu-button"
          aria-label="Open navigation"
          aria-expanded={false}
          onClick={onOpenMenu}
        >
          <Menu size={17} />
          <span>MENU</span>
        </button>

        <nav className="desktop-nav" aria-label="Departments">
          <Link to="/women">WOMEN</Link>
          <Link to="/men">MEN</Link>
          <Link to="/shop">SHOP ALL</Link>
        </nav>

        <Link className="brand" to="/" aria-label="CUT THEORY home">
          CUT THEORY
        </Link>

        <div className="nav-right">
          <button aria-label={`View ${savedCount} saved pieces`} className="saved-nav">
            <Heart size={18} />
            <span>SAVED ({savedCount})</span>
          </button>
          <button aria-label="Search collection">
            <Search size={18} />
            <span>SEARCH</span>
          </button>
          <button aria-label={`Open bag, ${bagCount} items`} onClick={onOpenCart}>
            <ShoppingBag size={18} />
            <span>
              BAG (<b className="bag-count">{bagCount}</b>)
            </span>
          </button>
        </div>
      </header>
    </>
  );
}
