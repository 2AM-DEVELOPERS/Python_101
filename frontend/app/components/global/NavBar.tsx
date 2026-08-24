import Link from "next/link";
import { navBarItems } from "@/constants/navBar";

const NavBar = () => {
  return (
    <header className="navbar">
      <nav
        aria-label="Main navigation"
        className="navbar__inner"
      >
        <Link className="navbar__brand" href="/">
          Python 101
        </Link>
        <div className="navbar__links">
          {navBarItems.map((item) => (
            <Link
              className="navbar__link"
              href={item.href}
              key={item.href}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
};

export default NavBar;