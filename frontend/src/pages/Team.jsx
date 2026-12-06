import { motion } from "framer-motion";
import { FiMail } from "react-icons/fi";
import { FaLinkedinIn, FaTwitter } from "react-icons/fa";

const team = [
  {
    name: "Ademola Aluko",
    role: "Founder & CEO",
    bio: "Runs sourcing and vendor relationships — makes sure every unit that ships is genuine.",
    image: "src/assets/CEO.png",
    email: "alukoademola6@gmail.com",
    linkedin: "#",
    twitter: "#",
  },
  {
    name: "Olufunke Ojumo",
    role: "Head of Operations",
    bio: "Oversees inventory, quality checks, and delivery logistics across Lagos.",
    image: "src/assets/Olufunke.png",
    email: "olufunkeojumo@gmail.com",
    linkedin: "#",
    twitter: "#",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const Team = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center max-w-2xl mx-auto mb-14"
      >
        <p className="tag text-signal mb-3">[Our People]</p>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight">
          Meet the team behind Demmy Electronics
        </h1>
        <p className="text-muted mt-4">
          A small team in Lagos making sure every gadget you order is genuine,
          checked, and delivered on time.
        </p>
      </motion.div>

      {/* Team grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {team.map((member) => (
          <motion.div
            key={member.name}
            variants={cardVariants}
            whileHover={{ y: -8 }}
            transition={{ duration: 0.3 }}
            className="group bg-white border border-line rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow"
          >
            <div className="relative aspect-[4/5] overflow-hidden bg-gray-50">
              <img
                src={member.image}
                alt={member.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />

              {/* Social overlay, revealed on hover */}
              <div className="absolute inset-x-0 bottom-0 flex justify-center gap-3 py-4 bg-gradient-to-t from-ink/70 to-transparent opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                <a
                  href={`mailto:${member.email}`}
                  className="w-8 h-8 flex items-center justify-center rounded-full bg-white/15 hover:bg-signal transition-colors text-white"
                  aria-label={`Email ${member.name}`}
                >
                  <FiMail size={14} />
                </a>

                <a
                  href={member.linkedin}
                  className="w-8 h-8 flex items-center justify-center rounded-full bg-white/15 hover:bg-signal transition-colors text-white"
                  aria-label={`${member.name} on LinkedIn`}
                >
                  <FaLinkedinIn size={14} />
                </a>

                <a
                  href={member.twitter}
                  className="w-8 h-8 flex items-center justify-center rounded-full bg-white/15 hover:bg-signal transition-colors text-white"
                  aria-label={`${member.name} on Twitter`}
                >
                  <FaTwitter size={14} />
                </a>
              </div>
            </div>

            <div className="p-4">
              <p className="tag text-signal mb-1">[{member.role}]</p>
              <h3 className="font-display font-semibold">{member.name}</h3>
              <p className="text-sm text-muted mt-1.5 leading-relaxed">
                {member.bio}
              </p>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Trust line, ties back to Home's trust strip */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className="text-center mt-16 pt-10 border-t border-line"
      >
        <p className="tag text-muted">[Want to reach us?]</p>
        <p className="text-muted mt-2">
          Every chat comes straight to our team —{" "}
          <a
            href="https://wa.me/2348145697108"
            className="text-signal font-medium hover:underline"
          >
            message us on WhatsApp
          </a>
          .
        </p>
      </motion.div>
    </div>
  );
};

export default Team;
