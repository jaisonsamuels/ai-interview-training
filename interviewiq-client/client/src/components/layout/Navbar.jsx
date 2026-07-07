import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Sparkles, Sun, Moon, LogOut } from "lucide-react";
import useAuth from "../../hooks/useAuth";
import { useContext } from "react";
import { ThemeContext } from "../../context/ThemeContext";

const Navbar = () => {
  const { firebaseUser, profile, logout } = useAuth();
  const { theme, toggleTheme } = useContext(ThemeContext);
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-2 font-heading text-lg font-semibold">
          <Sparkles className="text-secondary" size={20} />
          Interview<span className="text-primary">IQ</span>
        </Link>

        <div className="flex items-center gap-4">
          <button
            onClick={toggleTheme}
            className="rounded-full border border-border p-2 text-text/70 hover:text-secondary transition-colors"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          {firebaseUser ? (
            <>
              <Link
                to="/dashboard"
                className="hidden sm:block text-sm text-text/70 hover:text-text transition-colors"
              >
                Dashboard
              </Link>
              <div className="flex items-center gap-2">
                {profile?.photo ? (
                  <img src={profile.photo} alt={profile.name} className="h-8 w-8 rounded-full" />
                ) : (
                  <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center text-xs font-semibold">
                    {profile?.name?.[0]?.toUpperCase() || "U"}
                  </div>
                )}
              </div>
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={handleLogout}
                className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-sm text-text/70 hover:border-error hover:text-error transition-colors"
              >
                <LogOut size={14} /> Logout
              </motion.button>
            </>
          ) : (
            <Link
              to="/login"
              className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary/90 transition-colors"
            >
              Get Started
            </Link>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
