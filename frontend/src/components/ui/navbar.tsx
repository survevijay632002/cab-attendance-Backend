import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `block rounded-lg px-3 py-2 text-sm ${
    isActive
      ? "bg-brand-soft font-semibold text-brand-dark"
      : "font-medium text-ink hover:bg-page"
  }`;

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  const handleLogout = () => {
    logout();
    setProfileOpen(false);
    navigate("/login");
  };

  return (
    <header className="sticky top-1 z-30 border-b border-line bg-surface shadow-card">
      <div className="mx-auto flex min-h-[60px] max-w-[1400px] items-center justify-between gap-4 px-4 tab:px-6 laptop:px-8">
        <img
          src="/logo-full.svg"
          alt="Cab Attendance"
          className="h-10 w-auto"
        />

        {/* Links: fakt login zalyavar, tab pasun */}
        {user && (
          <ul className="hidden items-center gap-1 tab:flex">
            <li>
              <NavLink to="/" end className={`${linkClass} text-brand`}>
                Dashboard
              </NavLink>
            </li>
            <li>
              <NavLink to="/mark" className={`${linkClass} text-brand`}>
                Mark Attendance
              </NavLink>
            </li>
            <li>
              <NavLink to="/history" className={`${linkClass} text-brand`}>
                History
              </NavLink>
            </li>
            <li>
              <NavLink to="/reports" className={`${linkClass} text-brand`}>
                Reports
              </NavLink>
            </li>
            <li>
              <NavLink to="/profile" className={`${linkClass} text-brand`}>
                Profile
              </NavLink>
            </li>
          </ul>
        )}

        {/* Right side */}
        <div className="flex items-center gap-2">
          {user ? (
            <div className="relative">
              <button
                onClick={() => setProfileOpen(!profileOpen)}
                aria-label="Account menu"
                className="flex items-center gap-2"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand font-bold text-white">
                  {user.name.charAt(0).toUpperCase()}
                </span>
                {/* Naav: fakt PC / tab var */}
                <span className="hidden text-sm font-semibold tab:block">
                  {user.name}
                </span>
              </button>

              {profileOpen && (
                <div className="absolute right-0 mt-2 w-40 rounded-xl border border-gray-200 bg-surface p-1 shadow-card">
                  <button
                    onClick={handleLogout}
                    className="w-full rounded-lg px-3 py-2 text-left text-sm font-medium text-danger hover:bg-danger-soft"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link
              to="/login"
              className="rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand-dark"
            >
              Login
            </Link>
          )}

          {/* Mobile menu button: fakt login zalyavar */}
          {user && (
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
              className="rounded-lg border border-gray-300 px-3 py-2 text-sm font-semibold tab:hidden"
            >
              {menuOpen ? "Close" : "Menu"}
            </button>
          )}
        </div>
      </div>

      {/* Mobile dropdown */}
      {user && menuOpen && (
        <ul className="border-t border-gray-200 bg-surface p-3 tab:hidden">
          <li>
            <NavLink
              to="/"
              end
              onClick={closeMenu}
              className={`${linkClass} text-brand`}
            >
              Dashboard
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/mark"
              onClick={closeMenu}
              className={`${linkClass} text-brand`}
            >
              Mark Attendance
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/history"
              onClick={closeMenu}
              className={`${linkClass} text-brand`}
            >
              History
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/reports"
              onClick={closeMenu}
              className={`${linkClass} text-brand`}
            >
              Reports
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/profile"
              onClick={closeMenu}
              className={`${linkClass} text-brand`}
            >
              Profile
            </NavLink>
          </li>
        </ul>
      )}
    </header>
  );
};

export default Navbar;
