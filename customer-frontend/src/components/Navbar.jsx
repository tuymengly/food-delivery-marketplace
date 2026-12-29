import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { IoSearch, IoCloseSharp } from "react-icons/io5";
import { MdOutlineFavoriteBorder } from "react-icons/md";
import { FaBars } from "react-icons/fa";
import { HiOutlineShoppingCart } from "react-icons/hi";
import LanguageSwitcher from "./LanguageSwitcher";
import LocationSelector from "./LocationSelector";
import { endSession } from "../api/app";
import { fetchCart } from "../api/foodApi";
import brandLogo from "../assets/icon/logo_no_bg.png";

const Navbar = () => {
  const { t } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();
  const [openSidebar, setOpenSidebar] = useState(false);
  const [openSearch, setOpenSearch] = useState(false);
  const [favoritesCount, setFavoritesCount] = useState(0);
  const [cartCount, setCartCount] = useState(0);
  const [currentUser, setCurrentUser] = useState(null);
  const [searchInput, setSearchInput] = useState("");

  const isActive = (path) => {
    return location.pathname === path;
  };

  useEffect(() => {
    const checkAuth = () => {
      const user =
        localStorage.getItem("currentUser") || localStorage.getItem("user");
      try {
        setCurrentUser(user ? JSON.parse(user) : null);
      } catch {
        setCurrentUser(null);
      }
    };
    checkAuth();
    window.addEventListener("authChanged", checkAuth);
    return () => window.removeEventListener("authChanged", checkAuth);
  }, []);

  useEffect(() => {
    const updateFavoritesCount = () => {
      const user =
        localStorage.getItem("currentUser") || localStorage.getItem("user");
      if (user) {
        const favorites = JSON.parse(localStorage.getItem("favorites") || "[]");
        setFavoritesCount(favorites.length);
      } else {
        setFavoritesCount(0);
      }
    };
    updateFavoritesCount();
    window.addEventListener("storage", updateFavoritesCount);
    window.addEventListener("favoritesUpdated", updateFavoritesCount);
    return () => {
      window.removeEventListener("storage", updateFavoritesCount);
      window.removeEventListener("favoritesUpdated", updateFavoritesCount);
    };
  }, []);

  useEffect(() => {
    const updateCartCount = async () => {
      const user =
        localStorage.getItem("currentUser") || localStorage.getItem("user");
      if (!user || !localStorage.getItem("token")) {
        setCartCount(0);
        return;
      }
      try {
        const cart = await fetchCart();
        setCartCount(
          cart.reduce((sum, item) => sum + Number(item.quantity || 0), 0),
        );
      } catch {
        const cart = JSON.parse(localStorage.getItem("cart") || "[]");
        setCartCount(
          cart.reduce((sum, item) => sum + Number(item.quantity || 0), 0),
        );
      }
    };
    updateCartCount();
    window.addEventListener("storage", updateCartCount);
    window.addEventListener("cartUpdated", updateCartCount);
    return () => {
      window.removeEventListener("storage", updateCartCount);
      window.removeEventListener("cartUpdated", updateCartCount);
    };
  }, []);

  // The Profile page saves the uploaded photo under "profile_image".
  // Checked first so the navbar picks up whatever the user uploaded there.
  const avatarUrl =
    currentUser?.profile_image ||
    currentUser?.avatar ||
    currentUser?.profileImage ||
    currentUser?.photoUrl ||
    "";

  const handleLogout = async () => {
    await endSession();
    localStorage.removeItem("cart");
    localStorage.removeItem("favorites");
    localStorage.removeItem("deliveryLocation");
    localStorage.removeItem("deliveryAddress");
    localStorage.removeItem("deliveryCoords");
    setCurrentUser(null);
    setCartCount(0);
    setFavoritesCount(0);
    setOpenSidebar(false);
    window.dispatchEvent(new Event("authChanged"));
    window.dispatchEvent(new Event("cartUpdated"));
    window.dispatchEvent(new Event("favoritesUpdated"));
    navigate("/");
  };

  useEffect(() => {
    if (!openSidebar) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [openSidebar]);

  return (
    <div className="relative w-full shadow-sm sticky top-0 z-50 bg-white border-b border-slate-200">
      {/* TOP ROW */}
      <div className="w-full h-14 min-[400px]:h-16 px-2 min-[400px]:px-3 sm:h-[76px] sm:px-5 xl:h-[84px] xl:px-14">
        <div className="w-full h-full flex items-center justify-between gap-2 sm:gap-3">
          {/* LEFT: LOGO + DELIVERY ADDRESS */}
          <div className="flex items-center gap-2 sm:gap-4 flex-1 xl:flex-none min-w-0">
            <Link
              to="/"
              className="flex items-center gap-1.5 sm:gap-2 group flex-none"
            >
              <div className="w-10 h-10 min-[400px]:w-12 min-[400px]:h-12 sm:w-16 sm:h-16 xl:w-20 xl:h-20 rounded-md flex items-center justify-center overflow-hidden">
                <img
                  src={brandLogo}
                  alt="24-hour food logo"
                  className="w-full h-full object-contain "
                />
              </div>
              <span className="hidden xl:inline text-2xl font-bold text-[#0B1F3A]">
                24-Hour Food
              </span>
            </Link>

            <div className="hidden xl:block w-px h-8 bg-gray-200 flex-none" />

            <div className="hidden min-[360px]:block min-w-0">
              <LocationSelector />
            </div>
          </div>

          {/* CENTER: SEARCH ONLY */}
          <div className="hidden xl:flex flex-1 items-center justify-center px-6">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (searchInput.trim()) {
                  navigate(`/search?q=${encodeURIComponent(searchInput)}`);
                  setSearchInput("");
                }
              }}
              onReset={() => setSearchInput("")}
              className="relative flex h-11 w-full items-center rounded-md border border-slate-300 bg-white px-3 shadow-sm transition-colors focus-within:border-[#2563EB] focus-within:ring-2 focus-within:ring-blue-100"
            >
              <button
                type="submit"
                aria-label={t("nav.search")}
                className="flex shrink-0 items-center justify-center text-slate-500 transition-colors hover:text-[#2563EB]"
              >
                <IoSearch className="text-lg" />
              </button>
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                className="input h-full min-w-0 w-full border-0 bg-transparent px-1 text-sm text-slate-700 outline-none placeholder:text-slate-400"
                placeholder="Search your favorite food ..."
              />
              <button
                type="reset"
                aria-label="Clear search"
                className={`shrink-0 text-slate-400 transition-colors hover:text-slate-700 ${searchInput ? "visible opacity-100" : "invisible opacity-0"}`}
              >
                <IoCloseSharp className="text-lg" />
              </button>
            </form>
          </div>

          {/* RIGHT: ICONS */}
          <div className="flex items-center gap-2 sm:gap-3 xl:gap-4 flex-none">
            <Link
              to="/favorites"
              className="relative group cursor-pointer xl:flex hidden"
            >
              <MdOutlineFavoriteBorder
                className={`text-2xl group-hover:scale-110 transition-all duration-300 ${
                  location.pathname === "/favorites"
                    ? "text-black-500 scale-110"
                    : "text-gray-700 hover:text-black-500"
                }`}
              />
              {favoritesCount > 0 && (
                <div
                  className="w-3 h-3 bg-gradient-to-r
                    from-blue-500
                    to-blue-900 flex items-center
                    absolute -top-2 -right-2 text-xs
                    font-bold justify-center text-white
                    rounded-full shadow-lg group-hover:scale-110 transition-transform duration-300"
                >
                  {favoritesCount}
                </div>
              )}
            </Link>
            <button
              type="button"
              onClick={() => setOpenSearch(true)}
              aria-label={t("nav.searchMobile")}
              className="hidden min-[360px]:inline-flex xl:hidden h-10 w-8 items-center justify-center text-gray-700 hover:text-blue-900"
            >
              <IoSearch className="text-xl sm:text-2xl" aria-hidden="true" />
            </button>

            <Link to="/cart" aria-label={t("nav.myCart")} className="relative group cursor-pointer inline-flex h-10 w-8 items-center justify-center">
              <HiOutlineShoppingCart
                className={`text-xl sm:text-2xl group-hover:scale-110 transition-all duration-300 ${
                  location.pathname === "/cart"
                    ? "text-black-600 scale-110"
                    : "text-gray-700 hover:text-black-600"
                }`}
              />
              {cartCount > 0 && (
                <div
                  className="w-3 h-3 bg-gradient-to-r
                    from-red-500
                    to-red-500 flex items-center
                    absolute -top-2 -right-2 text-xs
                    font-bold justify-center text-white
                    rounded-full shadow-lg group-hover:scale-110 transition-transform duration-300"
                >
                  {cartCount}
                </div>
              )}
            </Link>

            <div className="xl:flex hidden">
              <LanguageSwitcher />
            </div>

            <button
              type="button"
              onClick={() => setOpenSidebar((isOpen) => !isOpen)}
              aria-label={t("nav.openMenu", { defaultValue: "Open menu" })}
              aria-expanded={openSidebar}
              className="inline-flex h-10 w-8 items-center justify-center cursor-pointer text-gray-700 hover:text-blue-900 xl:hidden"
            >
              <FaBars className="text-xl sm:text-2xl" aria-hidden="true" />
            </button>

            {currentUser ? (
              <div className="relative group xl:flex hidden">
                <div className="flex items-center gap-2 cursor-pointer">
                  <div className="w-9 h-9 rounded-3xl border overflow-hidden flex items-center justify-center transition-colors">
                    {avatarUrl ? (
                      <img
                        src={avatarUrl}
                        alt={currentUser.name}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                        }}
                      />
                    ) : (
                      <span className="text-white font-bold text-sm uppercase">
                        {currentUser.name.charAt(0)}
                      </span>
                    )}
                  </div>

                  <div className="absolute right-0 top-12 bg-white rounded-none shadow-xl py-1 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 border border-slate-300">
                    {/* Dropdown Header */}
                    <div className="px-4 py-3 border-b border-slate-200 flex items-center gap-3">
                      <div className="w-10 h-10 rounded-3xl border border-blue-950 overflow-hidden flex items-center justify-center bg-blue-900 shrink-0">
                        {avatarUrl ? (
                          <img
                            src={avatarUrl}
                            alt={currentUser.name}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              e.currentTarget.style.display = "none";
                            }}
                          />
                        ) : (
                          <span className="text-white font-bold text-sm uppercase">
                            {currentUser.name.charAt(0)}
                          </span>
                        )}
                      </div>
                      <div className="min-w-0">
                        <p className="font-bold text-slate-900 text-xs uppercase tracking-wide truncate">
                          {currentUser.name}
                        </p>
                        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest truncate mt-0.5">
                          {currentUser.email}
                        </p>
                      </div>
                    </div>

                    {/* Dropdown Links */}
                    <Link
                      to="/profile"
                      className="block px-4 py-2.5 text-slate-700 hover:bg-slate-100 hover:text-blue-900 transition-colors text-[11px] font-bold uppercase tracking-wider"
                    >
                      Profile
                    </Link>
                    <Link
                      to="/favorites"
                      className="block px-4 py-2.5 text-slate-700 hover:bg-slate-100 hover:text-blue-900 transition-colors text-[11px] font-bold uppercase tracking-wider"
                    >
                      {t("nav.myFavorites")}
                    </Link>
                    <Link
                      to="/cart"
                      className="block px-4 py-2.5 text-slate-700 hover:bg-slate-100 hover:text-blue-900 transition-colors text-[11px] font-bold uppercase tracking-wider"
                    >
                      {t("nav.myCart")}
                    </Link>
                    <Link
                      to="/order-history"
                      className="block px-4 py-2.5 text-slate-700 hover:bg-slate-100 hover:text-blue-900 transition-colors text-[11px] font-bold uppercase tracking-wider"
                    >
                      {t("nav.orderHistory")}
                    </Link>

                    {/* Logout Button */}
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2.5 text-rose-700 hover:bg-rose-50 hover:text-rose-800 transition-colors text-[11px] font-bold uppercase tracking-wider border-t border-slate-200"
                    >
                      {t("nav.logout")}
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <Link
                to="/login"
                aria-label="User Login Button"
                className="group relative hidden h-[35px] w-[110px] items-center justify-center rounded-[15px] bg-[linear-gradient(to_bottom_right,#2e8eff_0%,rgba(46,142,255,0)_30%)] bg-[rgb(2,17,34)] transition duration-300 ease-in-out hover:bg-blue hover:shadow-[0_0_10px_rgba(46,142,255,0.5)] focus:outline-none focus:ring-2 focus:ring-blue-900 xl:flex"
              >
                <span className="flex h-[35px] w-full items-center justify-center gap-[8px] rounded-[15px] bg-[#1a1a1a] text-white">
                  <svg
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    className="h-[20px] w-[20px] fill-white"
                  >
                    <g data-name="Layer 2" id="Layer_2">
                      <path d="m15.626 11.769a6 6 0 1 0 -7.252 0 9.008 9.008 0 0 0 -5.374 8.231 3 3 0 0 0 3 3h12a3 3 0 0 0 3-3 9.008 9.008 0 0 0 -5.374-8.231zm-7.626-4.769a4 4 0 1 1 4 4 4 4 0 0 1 -4-4zm10 14h-12a1 1 0 0 1 -1-1 7 7 0 0 1 14 0 1 1 0 0 1 -1 1z" />
                    </g>
                  </svg>
                  <span className="font-semibold">Log In</span>
                </span>
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* SECOND ROW: NAV LINKS UNDER THE LOGO */}
      <nav
        aria-label="Primary navigation"
        className="hidden xl:flex items-center justify-center gap-10 px-3 xl:px-14 h-10 border-t border-slate-300 bg-white"
      >
        <Link
          to="/menu"
          className={`text-sm font-semibold transition-colors ${isActive("/menu") ? "text-[#0B1F3A]" : "text-slate-600 hover:text-[#2563EB]"}`}
        >
          Delivery
        </Link>
        <Link
          to="/pickup"
          className={`text-sm font-semibold transition-colors ${isActive("/pickup") ? "text-[#0B1F3A]" : "text-slate-600 hover:text-[#2563EB]"}`}
        >
          Pick-up
        </Link>
        <Link
          to="/shops"
          className={`text-sm font-semibold transition-colors ${isActive("/shops") ? "text-[#0B1F3A]" : "text-slate-600 hover:text-[#2563EB]"}`}
        >
          Shop
        </Link>
      </nav>

      {/* Backdrop overlay */}
      <div
        className={`fixed inset-0 bg-black/50 backdrop-blur-sm z-40 xl:hidden transition-opacity duration-300
        ${openSidebar ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
        onClick={() => setOpenSidebar(false)}
      ></div>

      {/* Mobile drawer */}
      <div
        aria-hidden={!openSidebar}
        inert={!openSidebar}
        className={`fixed left-0 top-0 z-50 flex h-dvh max-h-dvh w-[84vw] max-w-[360px] flex-col overflow-hidden bg-white shadow-2xl xl:hidden
         ${openSidebar ? "translate-x-0" : "-translate-x-full"} transition-all duration-300 ease-in-out`}
      >
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-gray-200 bg-white px-4 sm:h-[76px] sm:px-5">
          <Link to="/" onClick={() => setOpenSidebar(false)} className="flex min-w-0 items-center gap-2">
            <div className="h-12 w-12 overflow-hidden rounded-md sm:h-14 sm:w-14">
              <img
                src={brandLogo}
                alt="24-Hour Food logo"
                className="w-full h-full object-contain"
              />
            </div>
          </Link>
          <button
            type="button"
            onClick={() => setOpenSidebar(false)}
            aria-label={t("nav.closeMenu", { defaultValue: "Close menu" })}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0B1F3A]/5 text-[#0B1F3A] transition-colors hover:bg-[#0B1F3A]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1F3A]"
          >
            <IoCloseSharp className="text-2xl" aria-hidden="true" />
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-4 sm:px-5">
          <div className="w-full">
            <LocationSelector variant="drawer" />
          </div>

          <form
            onSubmit={(event) => {
              event.preventDefault();
              if (searchInput.trim()) {
                navigate(`/search?q=${encodeURIComponent(searchInput)}`);
                setSearchInput("");
                setOpenSidebar(false);
              }
            }}
            onReset={() => setSearchInput("")}
            className="mt-4 flex h-12 items-center gap-2 rounded-xl border border-gray-200 bg-white px-3 shadow-sm transition-colors focus-within:border-[#0B1F3A] focus-within:ring-2 focus-within:ring-[#0B1F3A]/10"
          >
            <IoSearch className="shrink-0 text-lg text-slate-500" aria-hidden="true" />
            <input
              type="search"
              value={searchInput}
              onChange={(event) => setSearchInput(event.target.value)}
              aria-label={t("nav.searchMobile")}
              placeholder={t("nav.searchMobile")}
              className="h-full min-w-0 flex-1 border-0 bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
            />
            {searchInput && (
              <button
                type="reset"
                aria-label="Clear search"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-slate-500 transition-colors hover:bg-gray-100 hover:text-slate-800"
              >
                <IoCloseSharp aria-hidden="true" />
              </button>
            )}
          </form>

          <nav aria-label="Mobile navigation" className="mt-5">
            <ul className="divide-y divide-gray-100 border-y border-gray-100">
              {[
                { label: t("nav.home"), path: "/" },
                { label: "Delivery", path: "/menu" },
                { label: "Pick-up", path: "/pickup" },
                { label: "Shop", path: "/shops" },
                { label: t("nav.myFavorites"), path: "/favorites" },
                { label: t("nav.about"), path: "/about" },
                { label: t("nav.contact"), path: "/contact" },
                { label: t("nav.service"), path: "/service" },
                { label: t("nav.reservation"), path: "/reservation" },
              ].map(({ label, path }, index) => (
                <li key={`${path}-${index}`}>
                  <Link
                    to={path}
                    onClick={() => setOpenSidebar(false)}
                    aria-current={isActive(path) ? "page" : undefined}
                    className={`flex min-h-11 items-center rounded-xl px-3 text-[15px] font-medium transition-colors duration-150 ${
                      isActive(path)
                        ? "bg-[#0B1F3A]/10 font-semibold text-[#0B1F3A]"
                        : "bg-transparent text-gray-800 hover:bg-[#0B1F3A]/8 hover:text-[#0B1F3A]"
                    }`}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div
          className="mt-auto shrink-0 space-y-3 border-t border-gray-200 bg-white px-4 pb-6 pt-4 sm:px-5"
          style={{ paddingBottom: "calc(env(safe-area-inset-bottom, 0px) + 1.5rem)" }}
        >
          <div className="flex items-center justify-between gap-3">
            <span className="min-w-0 text-sm font-medium text-slate-600">{t("language.change")}</span>
            <LanguageSwitcher variant="segmented" />
          </div>
          {currentUser ? (
            <div className="flex min-w-0 items-center justify-between gap-3 border-t border-gray-100 py-2">
              <Link
                to="/profile"
                onClick={() => setOpenSidebar(false)}
                className="min-w-0 flex-1 truncate text-sm font-semibold text-slate-800 underline-offset-4 transition-colors duration-150 hover:text-[#0B1F3A] hover:underline"
              >
                {currentUser.name || t("profile.title", { defaultValue: "Profile" })}
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="shrink-0 whitespace-nowrap rounded-lg px-3 py-1.5 text-sm font-medium text-red-600 transition-colors hover:bg-red-50 hover:text-red-700"
              >
                {t("nav.logout")}
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              onClick={() => setOpenSidebar(false)}
              className="block rounded-xl border border-gray-200 px-4 py-2.5 text-center text-sm font-semibold text-slate-800 transition-colors duration-150 hover:border-[#0B1F3A] hover:text-[#0B1F3A]"
            >
              {t("nav.login")}
            </Link>
          )}
          <Link
            to="/menu"
            onClick={() => setOpenSidebar(false)}
            className="flex w-full items-center justify-center rounded-xl bg-[#0B1F3A] py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#132F56] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1F3A] focus-visible:ring-offset-2"
          >
            {t("nav.orderNow")}
          </Link>
        </div>
      </div>

      {/* open search */}
      <div
        aria-hidden={!openSearch}
        inert={!openSearch}
        className={`absolute inset-x-0 top-0 z-50 min-h-28 bg-white/98 shadow-2xl backdrop-blur-md border-b border-orange-200 transition-all duration-300 ease-in-out
                    ${openSearch ? "translate-y-0 opacity-100 pointer-events-auto" : "-translate-y-full opacity-0 pointer-events-none"}`}
      >
        <div className="w-full px-3 sm:px-6 md:px-14 lg:px-28 flex flex-col items-center pt-2 pb-4 sm:pt-3">
          <div className="mb-2 flex w-full justify-end">
            <button
              type="button"
              onClick={() => setOpenSearch(false)}
              aria-label={t("nav.closeSearch", { defaultValue: "Close search" })}
              className="inline-flex h-9 w-9 items-center justify-center text-orange-600 hover:rotate-90 transition-transform"
            >
              <IoCloseSharp className="text-2xl" aria-hidden="true" />
            </button>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (searchInput.trim()) {
                navigate(`/search?q=${encodeURIComponent(searchInput)}`);
                setSearchInput("");
                setOpenSearch(false);
              }
            }}
            onReset={() => setSearchInput("")}
            className="relative flex h-11 w-full items-center rounded-md border border-slate-300 bg-white px-2 sm:px-4 shadow-sm focus-within:border-[#2563EB] focus-within:ring-2 focus-within:ring-blue-100 sm:h-14"
          >
            <button
              type="submit"
              aria-label={t("nav.searchMobile")}
              className="flex shrink-0 items-center justify-center text-slate-500 transition-colors hover:text-[#2563EB]"
            >
              <IoSearch className="text-xl" />
            </button>
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              className="h-full min-w-0 w-full border-0 bg-transparent px-2 sm:px-3 text-sm sm:text-base text-slate-700 outline-none placeholder:text-slate-400 md:text-lg"
              placeholder={t("nav.searchMobile")}
              autoFocus={openSearch}
            />
            <button
              type="reset"
              aria-label="Clear search"
              className={`shrink-0 text-slate-400 transition-colors hover:text-slate-700 ${searchInput ? "visible opacity-100" : "invisible opacity-0"}`}
            >
              <IoCloseSharp className="text-xl" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
