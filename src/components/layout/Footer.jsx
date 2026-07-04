import { NavLink } from "react-router-dom";
import { GiFlowerPot } from "react-icons/gi";
import {
  FiInstagram,
  FiGithub,
  FiLinkedin,
  FiMapPin,
  FiPhone,
  FiMail,
  FiSend,
} from "react-icons/fi";
import { useState } from "react";

/**
 * Footer
 * Site-wide footer with brand info, quick links, category links,
 * a newsletter signup, social icons, and contact details.
 */
export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail("");
    setTimeout(() => setSubscribed(false), 4000);
  };

  return (
    <footer className="bg-[#102216] dark:bg-surfaceDark text-gray-300 dark:text-textDark pt-16 pb-8 mt-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <GiFlowerPot className="text-3xl text-primary-dark" />
            <span className="font-display text-2xl font-bold text-white">
              Flora &amp; Co.
            </span>
          </div>
          <p className="text-sm leading-relaxed opacity-80">
            A luxury flower house bringing together the finest European elegance
            and Indian tradition — one petal at a time.
          </p>
          {/* <div className="flex gap-3 mt-5">
            {[FiInstagram, FiGithub, FiLinkedin].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="Social link"
                className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center hover:bg-primary-dark hover:border-primary-dark transition-colors"
              >
                <Icon />
              </a>
            ))}
          </div> */}
          <div className="flex gap-3 mt-5">
            {[
              {
                icon: FiInstagram,
                link: "https://www.instagram.com/YOUR_USERNAME",
                label: "Instagram",
              },
              {
                icon: FiGithub,
                link: "https://github.com/khushal1818",
                label: "GitHub",
              },
              {
                icon: FiLinkedin,
                link: "https://www.linkedin.com/in/khushal-bhaliya-506107308",
                label: "LinkedIn",
              },
            ].map(({ icon: Icon, link, label }, i) => (
              <a
                key={i}
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center hover:bg-primary-dark hover:border-primary-dark transition-colors"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-display text-lg font-semibold text-white mb-4">
            Quick Links
          </h4>
          <ul className="space-y-2 text-sm opacity-80">
            {["Home", "About", "Collection", "Gallery", "Contact"].map(
              (label) => (
                <li key={label}>
                  <NavLink
                    to={label === "Home" ? "/" : `/${label.toLowerCase()}`}
                    className="hover:text-primary-dark transition-colors"
                  >
                    {label}
                  </NavLink>
                </li>
              ),
            )}
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h4 className="font-display text-lg font-semibold text-white mb-4">
            Categories
          </h4>
          <ul className="space-y-2 text-sm opacity-80">
            {[
              "European Flowers",
              "Indian Flowers",
              "Seasonal Flowers",
              "Exotic Flowers",
            ].map((label) => (
              <li key={label}>
                <NavLink
                  to="/categories"
                  className="hover:text-primary-dark transition-colors"
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter + Contact */}
        <div>
          <h4 className="font-display text-lg font-semibold text-white mb-4">
            Newsletter
          </h4>
          <p className="text-sm opacity-80 mb-3">
            Subscribe for seasonal offers &amp; fresh arrivals.
          </p>
          <form onSubmit={handleSubscribe} className="flex items-center gap-2">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email"
              className="flex-1 px-3 py-2 rounded-full bg-white/10 text-sm outline-none placeholder:text-gray-400"
            />
            <button
              type="submit"
              aria-label="Subscribe"
              className="w-10 h-10 shrink-0 rounded-full bg-primary-dark text-white flex items-center justify-center hover:scale-105 transition-transform"
            >
              <FiSend />
            </button>
          </form>
          {subscribed && (
            <p className="text-xs text-primary-dark mt-2">
              Thank you for subscribing! 🌸
            </p>
          )}

          <div className="mt-6 space-y-2 text-sm opacity-80">
            <p className="flex items-center gap-2">
              <FiMapPin /> 12 Petal Lane, Amsterdam &amp; Mumbai
            </p>
            <p className="flex items-center gap-2">
              <FiPhone /> +9847247671
            </p>
            <p className="flex items-center gap-2">
              <FiMail /> khushalbhaliya08@gmail.com
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 mt-12 pt-6 border-t border-white/10 text-xs text-center opacity-60">
        © {new Date().getFullYear()} Flora &amp; Co. All rights reserved.
        Crafted with care for flower lovers everywhere.
      </div>
    </footer>
  );
}
