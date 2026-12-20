import { useState } from "react";
import { Menu, X, Search } from "lucide-react";
import { useCategories } from "@/hooks/useCategories";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation } from "@/lib/router-compat";
import wordmark from "@/assets/agendax-wordmark-light.png";
import SearchDialog from "./SearchDialog";

// Every category is its own page. The link target for "home" is the homepage;
// everything else lives under /category/<slug>.
const categoryPath = (slug: string) =>
  slug === "home" ? "/" : `/category/${encodeURIComponent(slug)}`;

// Nav items share one shape so the desktop row and the mobile sheet cannot
// drift apart when a link is added.
const navItemBase =
  "press relative px-3 py-2 text-sm font-medium rounded-lg transition-colors duration-200";
const navItemIdle = "text-foreground/70 hover:text-foreground hover:bg-surface-2";
const navItemActive = "text-primary";

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const location = useLocation();
  // The nav is categories only, straight from the live categories table — a
  // category created in the admin panel appears here on its own.
  const { categories } = useCategories();

  // Active state comes from the URL, so the header needs no props and every
  // page that renders it gets correct highlighting for free.
  const activeCategory =
    location.pathname === "/"
      ? "home"
      : decodeURIComponent(location.pathname.match(/^\/category\/([^/]+)/)?.[1] ?? "");

  return (
    // Translucent chrome the page scrolls under, rather than an opaque strip
    // that permanently eats a band of the viewport.
    <header className="sticky top-0 z-50 glass shadow-nav" role="banner">
      {/* Utility strip — recedes into the deepest surface so the wordmark below
          it is the first thing with any weight. */}
      <div className="bg-surface-deep/60 text-muted-foreground">
        <div className="container flex items-center justify-between py-1.5">
          {/* Today's date differs between the build and the reader by design. */}
          <span className="type-label-mono text-muted-foreground/70 normal-case truncate" suppressHydrationWarning>
            {new Date().toLocaleDateString("he-IL", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
              timeZone: "Asia/Jerusalem",
            })}
          </span>
          <button
            onClick={() => setSearchOpen(true)}
            aria-label="חיפוש"
            className="press hidden md:flex items-center gap-1.5 text-xs text-muted-foreground/70 hover:text-primary"
          >
            <Search className="w-3.5 h-3.5" />
            חיפוש
          </button>
        </div>
      </div>

      <div className="container">
        <div className="flex items-center justify-between gap-6 py-3">
          <Link to="/" aria-label="Agendax — לדף הבית" className="press">
            <motion.img
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", bounce: 0, duration: 0.4 }}
              src={wordmark}
              alt="Agendax"
              width={800}
              height={107}
              className="h-7 md:h-8 w-auto"
            />
          </Link>

          <nav className="hidden md:flex items-center gap-0.5" aria-label="ניווט ראשי">
            {categories.map((category) => {
              const isActive = activeCategory === category.slug;
              return (
                <Link
                  key={category.slug}
                  to={categoryPath(category.slug)}
                  className={`${navItemBase} ${isActive ? navItemActive : navItemIdle}`}
                >
                  {category.name}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      // Critically damped: the underline is chasing a click, not
                      // a flick, so overshoot would read as noise.
                      transition={{ type: "spring", bounce: 0, duration: 0.4 }}
                      className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-gradient-brand shadow-glow"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* 44px minimum touch targets — a thumb is not a cursor. */}
          <div className="md:hidden flex items-center gap-1">
            <button
              onClick={() => setSearchOpen(true)}
              aria-label="חיפוש"
              className="press min-w-11 min-h-11 flex items-center justify-center text-foreground"
            >
              <Search className="w-5 h-5" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? "סגור תפריט" : "פתח תפריט"}
              aria-expanded={mobileMenuOpen}
              className="press min-w-11 min-h-11 flex items-center justify-center text-foreground"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile category strip: one-thumb navigation without opening the
          menu, the way every news app front page works on a phone. */}
      <nav className="md:hidden border-t border-border/60" aria-label="קטגוריות">
        <div className="flex gap-1 overflow-x-auto scrollbar-none px-3 py-1.5">
          {categories.map((category) => (
            <Link
              key={category.slug}
              to={categoryPath(category.slug)}
              className={`press shrink-0 rounded-full px-3 py-1.5 text-[13px] font-semibold ${
                activeCategory === category.slug
                  ? "bg-primary text-primary-foreground"
                  : "bg-surface-2 text-foreground/80"
              }`}
            >
              {category.name}
            </Link>
          ))}
        </div>
      </nav>

      {/* The logo's X, unrolled into a hairline. */}
      <div className="h-0.5 bg-gradient-brand" aria-hidden="true" />

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            // Enters and leaves along the same path, so it reads as the same
            // panel returning rather than a new one appearing.
            transition={{ type: "spring", bounce: 0, duration: 0.3 }}
            className="md:hidden glass border-b border-border overflow-hidden"
          >
            <div className="container py-3 flex flex-col gap-1">
              {categories.map((category) => (
                <Link
                  key={category.slug}
                  to={categoryPath(category.slug)}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`press px-3 py-2.5 rounded-lg text-right font-medium transition-colors ${
                    activeCategory === category.slug
                      ? "bg-surface-2 text-primary"
                      : "text-foreground/70 hover:bg-surface-2"
                  }`}
                >
                  {category.name}
                </Link>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>

      <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} />
    </header>
  );
};

export default Header;
