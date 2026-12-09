import useCart from "../../hooks/useCart";
import useWishlist from "../../hooks/useWishlist";
import { STORE_INFO } from "../Constant/constant";
import "./Header.css";

function Header({
  activePage,
  isAuthenticated,
  user,
  onNavigate,
  onOrders,
  onLogout,
}) {
  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist();
  const browseIsActive = activePage === "home" || activePage === "details";

  return (
    <header className="store-header">
      <div className="header-top">
        <button
          className="store-brand"
          type="button"
          onClick={() => onNavigate("home")}
          aria-label={`${STORE_INFO.name} home`}
        >
          <span className="store-brand-icon" aria-hidden="true">
            M
          </span>
          <span>
            <strong>{STORE_INFO.name}</strong>
            <small>Read. Discover. Grow.</small>
          </span>
        </button>

        {isAuthenticated && (
          <span className="header-greeting">
            Welcome, {user?.fullName || user?.name || user?.email || "reader"}
          </span>
        )}
      </div>

      <nav className="store-navigation" aria-label="Store navigation">
        <button
          className={browseIsActive ? "is-active" : ""}
          type="button"
          onClick={() => onNavigate("home")}
          aria-current={browseIsActive ? "page" : undefined}
        >
          Browse books
        </button>
        <button
          className={activePage === "cart" ? "is-active" : ""}
          type="button"
          onClick={() => onNavigate("cart")}
          aria-current={activePage === "cart" ? "page" : undefined}
        >
          Cart <span className="nav-count">{cartCount}</span>
        </button>
        <button
          className={activePage === "wishlist" ? "is-active" : ""}
          type="button"
          onClick={() => onNavigate("wishlist")}
          aria-current={activePage === "wishlist" ? "page" : undefined}
        >
          Wishlist <span className="nav-count">{wishlistCount}</span>
        </button>
        <button
          className={activePage === "orders" ? "is-active" : ""}
          type="button"
          onClick={onOrders}
          aria-current={activePage === "orders" ? "page" : undefined}
        >
          My orders
        </button>

        {isAuthenticated ? (
          <button className="nav-account-action" type="button" onClick={onLogout}>
            Sign out
          </button>
        ) : (
          <>
            <button type="button" onClick={() => onNavigate("login")}>
              Sign in
            </button>
            <button
              className="nav-account-action"
              type="button"
              onClick={() => onNavigate("register")}
            >
              Create account
            </button>
          </>
        )}
      </nav>
    </header>
  );
}

export default Header;
