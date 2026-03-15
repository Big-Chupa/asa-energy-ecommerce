import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);
  const [userName, setUserName] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    const name = localStorage.getItem("name");

    if (token) {
      setLoggedIn(true);
    }

    if (name) {
      const firstName = name.split(" ")[0];
      setUserName(firstName);
    }
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("name");
    window.location.reload();
  };

  return (
    <nav className="sticky top-0 z-50 bg-black text-white">

      <div className="max-w-7xl mx-auto flex justify-between items-center p-4">

        <h1 className="text-xl font-bold">
          ASA Energy
        </h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-6 items-center">

          <Link to="/">Home</Link>
          <Link to="/services">Services</Link>
          <Link to="/products">Products</Link>

          {loggedIn ? (
            <>
              <span className="text-yellow-400">
                Welcome {userName}
              </span>

              <button
                onClick={logout}
                className="bg-yellow-500 text-black px-3 py-1 rounded"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/signup">Signup</Link>
            </>
          )}

        </div>

        {/* Hamburger Button */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>

      </div>

      {/* Mobile Menu */}
      {menuOpen && (

        <div className="md:hidden flex flex-col gap-4 bg-black p-4">

          <Link to="/">Home</Link>
          <Link to="/services">Services</Link>
          <Link to="/products">Products</Link>

          {loggedIn ? (
            <>
              <span className="text-yellow-400">
                Welcome {userName}
              </span>

              <button
                onClick={logout}
                className="bg-yellow-500 text-black px-3 py-1 rounded w-24"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/signup">Signup</Link>
            </>
          )}

        </div>

      )}

    </nav>
  );
}

export default Navbar;