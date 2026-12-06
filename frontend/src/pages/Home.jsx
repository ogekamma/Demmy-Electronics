import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import api from "../api/axios";
import ProductCard from "../components/product/ProductCard";

const specStrings = [
  "512GB · 5G · Fast Charging",
  "16GB RAM · RTX Graphics · 1TB SSD",
  "120Hz Display · Triple Camera",
  "M-series Chip · All-day Battery",
];

const categoryTiles = [
  { label: "Phones", value: "phone", desc: "Flagship & mid-range" },
  { label: "Laptops", value: "laptop", desc: "Work & gaming" },
  { label: "Tablets", value: "tablet", desc: "Study & sketch" },
  { label: "Accessories", value: "accessory", desc: "Cases, chargers, more" },
];

const trustItems = [
  {
    label: "Genuine Products",
    desc: "Every unit checked before it ships",
  },
  {
    label: "WhatsApp Checkout",
    desc: "Talk to a real person, not a form",
  },
  {
    label: "Lagos-based",
    desc: "Fast local delivery, no import wait",
  },
];

// Smooth, professional fade-up used for on-scroll sections
const smoothFadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

const smoothStagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15, delayChildren: 0.1 },
  },
};

// Slightly quicker variant reserved for the on-load hero (feels snappier on entry)
const heroFadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

const heroStagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const useTypedRotation = (strings, speed = 45, pause = 1400) => {
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);

  useEffect(() => {
    let charIndex = 0;
    let deleting = false;
    let timeout;

    const tick = () => {
      const current = strings[index];

      if (!deleting) {
        charIndex++;
        setText(current.slice(0, charIndex));
        if (charIndex === current.length) {
          deleting = true;
          timeout = setTimeout(tick, pause);
          return;
        }
      } else {
        charIndex--;
        setText(current.slice(0, charIndex));
        if (charIndex === 0) {
          deleting = false;
          setIndex((i) => (i + 1) % strings.length);
          timeout = setTimeout(tick, 300);
          return;
        }
      }
      timeout = setTimeout(tick, deleting ? speed / 2 : speed);
    };

    timeout = setTimeout(tick, speed);
    return () => clearTimeout(timeout);
  }, [index]);

  return text;
};

const Home = () => {
  const [featured, setFeatured] = useState([]);
  const typed = useTypedRotation(specStrings);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const { data } = await api.get("/products", {
          params: { featured: true, limit: 4 },
        });
        setFeatured(data.products);
      } catch (error) {
        console.error("Failed to load featured products", error);
      }
    };
    fetchFeatured();
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 pt-16 pb-20 grid md:grid-cols-2 gap-12 items-center">
        <motion.div variants={heroStagger} initial="hidden" animate="visible">
          <motion.p variants={heroFadeUp} className="tag text-signal mb-4">
            [On Sale Now]
          </motion.p>
          <motion.h1
            variants={heroFadeUp}
            className="font-display text-4xl sm:text-5xl font-semibold leading-tight tracking-tight"
          >
            Real gadgets.
            <br />
            Real specs. <span className="text-signal">Real fast.</span>
          </motion.h1>
          <motion.p variants={heroFadeUp} className="text-muted mt-5 max-w-md">
            Browse phones and laptops, add to cart, and check out straight to
            WhatsApp — no forms, no card details, just a message to us.
          </motion.p>

          <motion.div
            variants={heroFadeUp}
            className="mt-8 flex items-center gap-4"
          >
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Link
                to="/products"
                className="bg-signal text-white px-6 py-3.5 rounded-lg font-medium hover:bg-signal-dark transition-colors inline-block"
              >
                Shop All Products
              </Link>
            </motion.div>
            <Link
              to="/products?category=phone"
              className="tag hover:text-ink transition-colors"
            >
              [Browse Phones →]
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
          whileHover={{ y: -4 }}
          className="bg-ink rounded-2xl p-8 h-64 flex flex-col justify-center"
        >
          <p className="text-white/40 tag mb-3">[Spec Readout]</p>
          <p className="font-mono text-signal text-xl sm:text-2xl min-h-[2.5rem]">
            {typed}
            <span className="animate-pulse">▊</span>
          </p>
        </motion.div>
      </section>

      {/* Category tiles */}
      <motion.section
        variants={smoothStagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="max-w-7xl mx-auto px-4 pb-20"
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categoryTiles.map((cat) => (
            <motion.div
              key={cat.value}
              variants={smoothFadeUp}
              whileHover={{ y: -6, transition: { duration: 0.25 } }}
              className="will-change-transform"
            >
              <Link
                to={`/products?category=${cat.value}`}
                className="block bg-white border border-line rounded-2xl p-5 hover:border-signal/40 hover:shadow-sm transition-all"
              >
                <p className="tag text-signal mb-2">[{cat.label}]</p>
                <p className="text-sm text-muted">{cat.desc}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Featured products */}
      {featured.length > 0 && (
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={smoothStagger}
          className="max-w-7xl mx-auto px-4 pb-20"
        >
          <motion.div
            variants={smoothFadeUp}
            className="flex items-center justify-between mb-6"
          >
            <h2 className="font-display text-2xl font-semibold">Featured</h2>
            <Link
              to="/products"
              className="tag hover:text-ink transition-colors"
            >
              [View All →]
            </Link>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {featured.map((product) => (
              <motion.div
                key={product._id}
                variants={smoothFadeUp}
                whileHover={{ y: -6, transition: { duration: 0.25 } }}
                className="will-change-transform"
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        </motion.section>
      )}

      {/* Trust strip */}
      <section className="border-t border-line bg-white">
        <motion.div
          variants={smoothStagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 sm:grid-cols-3 gap-8"
        >
          {trustItems.map((item) => (
            <motion.div key={item.label} variants={smoothFadeUp}>
              <p className="tag text-signal mb-1">[{item.label}]</p>
              <p className="text-sm text-muted">{item.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>
    </div>
  );
};

export default Home;
