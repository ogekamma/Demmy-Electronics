import { Link } from "react-router-dom";
import { FaWhatsapp } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-ink text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 py-14 grid grid-cols-2 md:grid-cols-4 gap-10">
        <div className="col-span-2 md:col-span-1">
          <span className="font-display font-semibold text-lg">
            Demmy Electronics
          </span>
          <p className="text-sm text-white/50 mt-3 leading-relaxed">
            Genuine phones and laptops, checked out over WhatsApp — no cards, no
            wahala.
          </p>
        </div>

        <div>
          <p className="tag text-white/40 mb-3">[Shop]</p>
          <ul className="space-y-2 text-sm text-white/70">
            <li>
              <Link
                to="/products?category=phone"
                className="hover:text-white transition-colors"
              >
                Phones
              </Link>
            </li>
            <li>
              <Link
                to="/products?category=laptop"
                className="hover:text-white transition-colors"
              >
                Laptops
              </Link>
            </li>
            <li>
              <Link
                to="/products?category=tablet"
                className="hover:text-white transition-colors"
              >
                Tablets
              </Link>
            </li>
            <li>
              <Link
                to="/products?category=accessory"
                className="hover:text-white transition-colors"
              >
                Accessories
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="tag text-white/40 mb-3">[Store]</p>
          <ul className="space-y-2 text-sm text-white/70">
            <li>
              <Link to="/cart" className="hover:text-white transition-colors">
                Your Cart
              </Link>
            </li>
            <li>
              <Link
                to="/products"
                className="hover:text-white transition-colors"
              >
                All Products
              </Link>
            </li>
            <li>
              <Link
                to="/admin/login"
                className="hover:text-white transition-colors"
              >
                Admin
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="tag text-white/40 mb-3">[Contact]</p>

          <a
            href="https://wa.me/2348145697108"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm bg-white/10 hover:bg-white/15 transition-colors rounded-full px-4 py-2 mt-1"
          >
            <FaWhatsapp className="text-[#25D366]" /> Chat on WhatsApp
          </a>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-5 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs font-mono text-white/40">
          <span>© {new Date().getFullYear()} Demmy Electronics</span>
          <span>Built with React · Express · MongoDB</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;