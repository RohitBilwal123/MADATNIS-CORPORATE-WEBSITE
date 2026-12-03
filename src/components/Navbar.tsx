
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, ChevronDown, ArrowUpRight } from "lucide-react";

const links = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Solutions", path: "/solutions" },
  { name: "Our Team", path: "/team" },
  { name: "Green Initiative", path: "/green-initiative" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="nav-wrap">
        <Link
          className="brand"
          to="/"
          onClick={() => setOpen(false)}
          aria-label="MADATNIS home"
        >
          <img
            src="/images/madatnis-logo.png"
            alt="MADATNIS"
            className="brand-logo"
          />
        </Link>

        <button
          className="menu-toggle"
          type="button"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="main-navigation"
        >
          {open ? <X /> : <Menu />}
        </button>

        <nav
          id="main-navigation"
          className={`main-nav ${open ? "is-open" : ""}`}
          aria-label="Main navigation"
        >
          {links.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              {item.name}
            </NavLink>
          ))}

          <div className="nav-more">
            <span className="nav-link more-label">
              More <ChevronDown size={14} />
            </span>

            <div className="dropdown">
              <Link to="/documents" onClick={() => setOpen(false)}>
                Company Documents
              </Link>
              <Link to="/careers" onClick={() => setOpen(false)}>
                Careers
              </Link>
            </div>
          </div>

          <Link
            className="nav-contact"
            to="/contact"
            onClick={() => setOpen(false)}
          >
            Contact Us <ArrowUpRight size={16} />
          </Link>
        </nav>
      </div>
    </header>
  );
}
