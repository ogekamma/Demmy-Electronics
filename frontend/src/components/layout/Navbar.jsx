import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FiShoppingCart, FiSearch, FiMenu, FiX } from "react-icons/fi";
import { useCart } from "../../context/CartContext";
import logo from "../../assets/logo.png";

const categories = [
  { label: "Phones", value: "phone" },
  { label: "Laptops", value: "laptop" },
  { label: "Tablets", value: "tablet" },
  { label: "Accessories", value: "accessory" },
];

const Navbar = () => {
  const { cartCount } = useCart();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim())
      navigate(`/products?search=${encodeURIComponent(search)}`);
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-paper/90 backdrop-blur border-b border-line">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center group">
            <motion.img
              src={logo}
              alt="Demmy Electronics"
              whileHover={{ scale: 1.03 }}
              transition={{ type: "spring", stiffness: 300, damping: 15 }}
              className="h-9 sm:h-10 w-auto object-contain"
            />
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            {categories.map((cat) => (
              <Link
                key={cat.value}
                to={`/products?category=${cat.value}`}
                className="tag relative py-1 group hover:text-ink transition-colors"
              >
                {cat.label}
                <span className="absolute left-0 -bottom-0.5 h-px w-full bg-signal scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300 ease-out" />
              </Link>
            ))}

            <Link
              to="/team"
              className="tag relative py-1 group hover:text-ink transition-colors"
            >
              Team
              <span className="absolute left-0 -bottom-0.5 h-px w-full bg-signal scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300 ease-out" />
            </Link>
          </nav>

          <div className="flex items-center gap-4">
            <motion.form
              onSubmit={handleSearch}
              className="hidden lg:flex items-center relative"
              animate={{ width: searchFocused ? 224 : 208 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
            >
              <FiSearch
                className={`absolute left-3 transition-colors ${
                  searchFocused ? "text-signal" : "text-muted"
                }`}
                size={15}
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setSearchFocused(false)}
                placeholder="Search gadgets"
                className="bg-white border border-line rounded-full pl-9 pr-4 py-2 text-sm w-full focus:outline-none focus:ring-2 focus:ring-signal/20 focus:border-signal transition-all"
              />
            </motion.form>

            <Link to="/cart" className="relative p-2">
              <motion.div
                whileHover={{ scale: 1.15, rotate: -8 }}
                whileTap={{ scale: 0.9 }}
                transition={{ type: "spring", stiffness: 400, damping: 12 }}
              >
                <FiShoppingCart
                  size={20}
                  className="hover:text-signal transition-colors"
                />
              </motion.div>
              {cartCount > 0 && (
                <motion.span
                  key={cartCount}
                  initial={{ scale: 0.6 }}
                  animate={{ scale: 1 }}
                  whileHover={{ scale: 1.2 }}
                  className="absolute -top-0.5 -right-0.5 bg-signal text-white text-[10px] font-mono w-4.5 h-4.5 rounded-full flex items-center justify-center"
                  style={{ width: 18, height: 18 }}
                >
                  {cartCount}
                </motion.span>
              )}
            </Link>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="md:hidden p-2 hover:text-signal transition-colors"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <FiX size={20} /> : <FiMenu size={20} />}
            </motion.button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden border-t border-line bg-paper overflow-hidden"
          >
            <div className="px-4 py-4 flex flex-col gap-3">
              <form onSubmit={handleSearch} className="relative">
                <FiSearch
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
                  size={15}
                />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search gadgets"
                  className="w-full bg-white border border-line rounded-full pl-9 pr-4 py-2 text-sm focus:ring-2 focus:ring-signal/20 focus:border-signal transition-all"
                />
              </form>
              {categories.map((cat, i) => (
                <motion.div
                  key={cat.value}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  whileHover={{ x: 4 }}
                >
                  <Link
                    to={`/products?category=${cat.value}`}
                    onClick={() => setMenuOpen(false)}
                    className="tag py-1 block hover:text-signal transition-colors"
                  >
                    {cat.label}
                  </Link>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: categories.length * 0.05 }}
                whileHover={{ x: 4 }}
              >
                <Link
                  to="/team"
                  onClick={() => setMenuOpen(false)}
                  className="tag py-1 block hover:text-signal transition-colors"
                >
                  Team
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
