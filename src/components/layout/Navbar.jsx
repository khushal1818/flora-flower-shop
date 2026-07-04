// import { useEffect, useState } from 'react';
// import { NavLink, useNavigate } from 'react-router-dom';
// import { motion, AnimatePresence } from 'framer-motion';
// import {
//   FiSearch,
//   FiHeart,
//   FiShoppingBag,
//   FiMenu,
//   FiSun,
//   FiMoon,
//   FiX,
// } from 'react-icons/fi';
// import { GiFlowerPot } from 'react-icons/gi';
// import { useTheme } from '../../context/ThemeContext';
// import { useCart } from '../../context/CartContext';
// import { useWishlist } from '../../context/WishlistContext';
// import MobileMenu from './MobileMenu';
// import flowers from '../../data/flowers';

// const navLinks = [
//   { to: '/', label: 'Home' },
//   { to: '/about', label: 'About' },
//   { to: '/collection', label: 'Collection' },
//   { to: '/categories', label: 'Categories' },
//   { to: '/gallery', label: 'Gallery' },
//   { to: '/testimonials', label: 'Testimonials' },
//   { to: '/faq', label: 'FAQ' },
//   { to: '/contact', label: 'Contact' },
// ];

// /**
//  * Navbar
//  * Sticky top navigation with brand logo, links, live search,
//  * theme toggle, wishlist and cart shortcuts, and a mobile drawer trigger.
//  */
// export default function Navbar() {
//   const [scrolled, setScrolled] = useState(false);
//   const [mobileOpen, setMobileOpen] = useState(false);
//   const [searchOpen, setSearchOpen] = useState(false);
//   const [query, setQuery] = useState('');
//   const { theme, toggleTheme } = useTheme();
//   const { totalItems, setIsOpen: openCart } = useCart();
//   const { wishlist, setIsOpen: openWishlist } = useWishlist();
//   const navigate = useNavigate();

//   useEffect(() => {
//     const onScroll = () => setScrolled(window.scrollY > 20);
//     window.addEventListener('scroll', onScroll);
//     return () => window.removeEventListener('scroll', onScroll);
//   }, []);

//   const results =
//     query.trim().length > 0
//       ? flowers.filter((f) => f.name.toLowerCase().includes(query.toLowerCase())).slice(0, 5)
//       : [];

//   const goToFlower = () => {
//     setSearchOpen(false);
//     setQuery('');
//     navigate('/collection');
//   };

//   return (
//     <>
//       <header
//         className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
//           scrolled
//             ? 'bg-bgLight/90 dark:bg-bgDark/90 glass shadow-soft'
//             : 'bg-transparent'
//         }`}
//       >
//         <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between h-16 md:h-20">
//           {/* Logo */}
//           <NavLink to="/" className="flex items-center gap-2 shrink-0">
//             <GiFlowerPot className="text-2xl md:text-3xl text-primary dark:text-primary-dark" />
//             <span className="font-display text-xl md:text-2xl font-bold">Flora &amp; Co.</span>
//           </NavLink>

//           {/* Desktop Links */}
//           <nav className="hidden lg:flex items-center gap-7">
//             {navLinks.map((link) => (
//               <NavLink
//                 key={link.to}
//                 to={link.to}
//                 className={({ isActive }) =>
//                   `relative text-sm font-medium tracking-wide transition-colors hover:text-primary dark:hover:text-primary-dark ${
//                     isActive ? 'text-primary dark:text-primary-dark' : ''
//                   }`
//                 }
//               >
//                 {({ isActive }) => (
//                   <span className="relative pb-1">
//                     {link.label}
//                     {isActive && (
//                       <motion.span
//                         layoutId="nav-underline"
//                         className="absolute left-0 -bottom-0.5 w-full h-0.5 bg-primary dark:bg-primary-dark rounded-full"
//                       />
//                     )}
//                   </span>
//                 )}
//               </NavLink>
//             ))}
//           </nav>

//           {/* Right icons */}
//           <div className="flex items-center gap-2 md:gap-3">
//             <button
//               aria-label="Search"
//               onClick={() => setSearchOpen((s) => !s)}
//               className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
//             >
//               <FiSearch className="text-xl" />
//             </button>
//             <button
//               aria-label="Toggle dark mode"
//               onClick={toggleTheme}
//               className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
//             >
//               <AnimatePresence mode="wait" initial={false}>
//                 <motion.span
//                   key={theme}
//                   initial={{ rotate: -90, opacity: 0 }}
//                   animate={{ rotate: 0, opacity: 1 }}
//                   exit={{ rotate: 90, opacity: 0 }}
//                   transition={{ duration: 0.25 }}
//                   className="block text-xl"
//                 >
//                   {theme === 'dark' ? <FiSun /> : <FiMoon />}
//                 </motion.span>
//               </AnimatePresence>
//             </button>
//             <button
//               aria-label="Open wishlist"
//               onClick={() => openWishlist(true)}
//               className="relative p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
//             >
//               <FiHeart className="text-xl" />
//               {wishlist.length > 0 && (
//                 <span className="absolute -top-1 -right-1 bg-accent dark:bg-accent-dark text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center">
//                   {wishlist.length}
//                 </span>
//               )}
//             </button>
//             <button
//               aria-label="Open cart"
//               onClick={() => openCart(true)}
//               className="relative p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
//             >
//               <FiShoppingBag className="text-xl" />
//               {totalItems > 0 && (
//                 <span className="absolute -top-1 -right-1 bg-primary dark:bg-primary-dark text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center">
//                   {totalItems}
//                 </span>
//               )}
//             </button>
//             <button
//               aria-label="Open menu"
//               onClick={() => setMobileOpen(true)}
//               className="lg:hidden p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
//             >
//               <FiMenu className="text-xl" />
//             </button>
//           </div>
//         </div>

//         {/* Search bar dropdown */}
//         <AnimatePresence>
//           {searchOpen && (
//             <motion.div
//               initial={{ opacity: 0, height: 0 }}
//               animate={{ opacity: 1, height: 'auto' }}
//               exit={{ opacity: 0, height: 0 }}
//               className="border-t border-black/5 dark:border-white/10 bg-bgLight dark:bg-bgDark overflow-hidden"
//             >
//               <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 relative">
//                 <div className="flex items-center gap-3">
//                   <FiSearch className="text-lg opacity-60" />
//                   <input
//                     autoFocus
//                     value={query}
//                     onChange={(e) => setQuery(e.target.value)}
//                     placeholder="Search for roses, tulips, jasmine..."
//                     className="flex-1 bg-transparent outline-none text-base"
//                   />
//                   <button onClick={() => setSearchOpen(false)} aria-label="Close search">
//                     <FiX className="text-lg" />
//                   </button>
//                 </div>
//                 {results.length > 0 && (
//                   <ul className="mt-3 divide-y divide-black/5 dark:divide-white/10">
//                     {results.map((f) => (
//                       <li key={f.id}>
//                         <button
//                           onClick={goToFlower}
//                           className="w-full flex items-center gap-3 py-2 text-left hover:text-primary dark:hover:text-primary-dark"
//                         >
//                           <img src={f.image} alt="" className="w-10 h-10 rounded-lg object-cover" />
//                           <span>
//                             {f.name} <span className="opacity-50 text-sm">— {f.country}</span>
//                           </span>
//                         </button>
//                       </li>
//                     ))}
//                   </ul>
//                 )}
//               </div>
//             </motion.div>
//           )}
//         </AnimatePresence>
//       </header>

//       <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
//     </>
//   );
// }

// import { useEffect, useState } from "react";
// import { NavLink, useNavigate } from "react-router-dom";
// import { motion, AnimatePresence } from "framer-motion";
// import {
//   FiSearch,
//   FiHeart,
//   FiShoppingBag,
//   FiMenu,
//   FiSun,
//   FiMoon,
//   FiX,
// } from "react-icons/fi";
// import { GiFlowerPot } from "react-icons/gi";
// import { useTheme } from "../../context/ThemeContext";
// import { useCart } from "../../context/CartContext";
// import { useWishlist } from "../../context/WishlistContext";
// import MobileMenu from "./MobileMenu";
// import flowers from "../../data/flowers";

// const navLinks = [
//   { to: "/", label: "Home" },
//   { to: "/about", label: "About" },
//   { to: "/collection", label: "Collection" },
//   { to: "/categories", label: "Categories" },
//   { to: "/gallery", label: "Gallery" },
//   { to: "/testimonials", label: "Testimonials" },
//   { to: "/faq", label: "FAQ" },
//   { to: "/contact", label: "Contact" },
// ];

// /**
//  * Navbar
//  * Sticky top navigation with brand logo, links, live search,
//  * theme toggle, wishlist and cart shortcuts, and a mobile drawer trigger.
//  */
// export default function Navbar() {
//   const [scrolled, setScrolled] = useState(false);
//   const [mobileOpen, setMobileOpen] = useState(false);
//   const [searchOpen, setSearchOpen] = useState(false);
//   const [query, setQuery] = useState("");
//   const { theme, toggleTheme } = useTheme();
//   const { totalItems, setIsOpen: openCart } = useCart();
//   const { wishlist, setIsOpen: openWishlist } = useWishlist();
//   const navigate = useNavigate();

//   useEffect(() => {
//     const onScroll = () => setScrolled(window.scrollY > 20);
//     window.addEventListener("scroll", onScroll);
//     return () => window.removeEventListener("scroll", onScroll);
//   }, []);

//   const results =
//     query.trim().length > 0
//       ? flowers
//           .filter((f) => f.name.toLowerCase().includes(query.toLowerCase()))
//           .slice(0, 5)
//       : [];

//   const goToFlower = () => {
//     setSearchOpen(false);
//     setQuery("");
//     navigate("/collection");
//   };

//   return (
//     <>
//       <header
//         className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
//           scrolled
//             ? "bg-bgLight/90 dark:bg-bgDark/90 glass shadow-soft"
//             : "bg-transparent"
//         }`}
//       >
//         <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between h-16 md:h-20">
//           {/* Logo */}
//           <NavLink to="/" className="flex items-center gap-2 shrink-0">
//             <GiFlowerPot
//               className={`text-2xl md:text-3xl transition-colors ${scrolled ? "text-primary dark:text-primary-dark" : "text-white drop-shadow-md"}`}
//             />
//             <span
//               className={`font-display text-xl md:text-2xl font-bold tracking-tight transition-colors ${
//                 scrolled
//                   ? "text-textLight dark:text-textDark"
//                   : "text-white drop-shadow-md"
//               }`}
//             >
//               Flora &amp; Co.
//             </span>
//           </NavLink>

//           {/* Desktop Links */}
//           <nav className="hidden lg:flex items-center gap-7">
//             {navLinks.map((link) => (
//               <NavLink
//                 key={link.to}
//                 to={link.to}
//                 className={({ isActive }) =>
//                   `relative text-sm font-medium tracking-wide transition-colors hover:text-primary dark:hover:text-primary-dark ${
//                     isActive
//                       ? "text-primary dark:text-primary-dark"
//                       : scrolled
//                         ? ""
//                         : "text-white/90"
//                   }`
//                 }
//               >
//                 {({ isActive }) => (
//                   <span className="relative pb-1">
//                     {link.label}
//                     {isActive && (
//                       <motion.span
//                         layoutId="nav-underline"
//                         className="absolute left-0 -bottom-0.5 w-full h-0.5 bg-primary dark:bg-primary-dark rounded-full"
//                       />
//                     )}
//                   </span>
//                 )}
//               </NavLink>
//             ))}
//           </nav>

//           {/* Right icons */}
//           <div
//             className={`flex items-center gap-2 md:gap-3 ${scrolled ? "" : "text-white"}`}
//           >
//             <button
//               aria-label="Search"
//               onClick={() => setSearchOpen((s) => !s)}
//               className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
//             >
//               <FiSearch className="text-xl" />
//             </button>
//             <button
//               aria-label="Toggle dark mode"
//               onClick={toggleTheme}
//               className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
//             >
//               <AnimatePresence mode="wait" initial={false}>
//                 <motion.span
//                   key={theme}
//                   initial={{ rotate: -90, opacity: 0 }}
//                   animate={{ rotate: 0, opacity: 1 }}
//                   exit={{ rotate: 90, opacity: 0 }}
//                   transition={{ duration: 0.25 }}
//                   className="block text-xl"
//                 >
//                   {theme === "dark" ? <FiSun /> : <FiMoon />}
//                 </motion.span>
//               </AnimatePresence>
//             </button>
//             <button
//               aria-label="Open wishlist"
//               onClick={() => openWishlist(true)}
//               className="relative p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
//             >
//               <FiHeart className="text-xl" />
//               {wishlist.length > 0 && (
//                 <span className="absolute -top-1 -right-1 bg-accent dark:bg-accent-dark text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center">
//                   {wishlist.length}
//                 </span>
//               )}
//             </button>
//             <button
//               aria-label="Open cart"
//               onClick={() => openCart(true)}
//               className="relative p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
//             >
//               <FiShoppingBag className="text-xl" />
//               {totalItems > 0 && (
//                 <span className="absolute -top-1 -right-1 bg-primary dark:bg-primary-dark text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center">
//                   {totalItems}
//                 </span>
//               )}
//             </button>
//             <button
//               aria-label="Open menu"
//               onClick={() => setMobileOpen(true)}
//               className="lg:hidden p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
//             >
//               <FiMenu className="text-xl" />
//             </button>
//           </div>
//         </div>

//         {/* Search bar dropdown */}
//         <AnimatePresence>
//           {searchOpen && (
//             <motion.div
//               initial={{ opacity: 0, height: 0 }}
//               animate={{ opacity: 1, height: "auto" }}
//               exit={{ opacity: 0, height: 0 }}
//               className="border-t border-black/5 dark:border-white/10 bg-bgLight dark:bg-bgDark overflow-hidden"
//             >
//               <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 relative">
//                 <div className="flex items-center gap-3">
//                   <FiSearch className="text-lg opacity-60" />
//                   <input
//                     autoFocus
//                     value={query}
//                     onChange={(e) => setQuery(e.target.value)}
//                     placeholder="Search for roses, tulips, jasmine..."
//                     className="flex-1 bg-transparent outline-none text-base"
//                   />
//                   <button
//                     onClick={() => setSearchOpen(false)}
//                     aria-label="Close search"
//                   >
//                     <FiX className="text-lg" />
//                   </button>
//                 </div>
//                 {results.length > 0 && (
//                   <ul className="mt-3 divide-y divide-black/5 dark:divide-white/10">
//                     {results.map((f) => (
//                       <li key={f.id}>
//                         <button
//                           onClick={goToFlower}
//                           className="w-full flex items-center gap-3 py-2 text-left hover:text-primary dark:hover:text-primary-dark"
//                         >
//                           <img
//                             src={f.image}
//                             alt=""
//                             className="w-10 h-10 rounded-lg object-cover"
//                           />
//                           <span>
//                             {f.name}{" "}
//                             <span className="opacity-50 text-sm">
//                               — {f.country}
//                             </span>
//                           </span>
//                         </button>
//                       </li>
//                     ))}
//                   </ul>
//                 )}
//               </div>
//             </motion.div>
//           )}
//         </AnimatePresence>
//       </header>

//       <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
//     </>
//   );
// }

import { useEffect, useState } from "react";
import { NavLink, useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiSearch,
  FiHeart,
  FiShoppingBag,
  FiMenu,
  FiSun,
  FiMoon,
  FiX,
} from "react-icons/fi";
import { GiFlowerPot } from "react-icons/gi";
import { useTheme } from "../../context/ThemeContext";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";
import MobileMenu from "./MobileMenu";
import flowers from "../../data/flowers";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/collection", label: "Collection" },
  { to: "/categories", label: "Categories" },
  { to: "/gallery", label: "Gallery" },
  { to: "/testimonials", label: "Testimonials" },
  { to: "/faq", label: "FAQ" },
  { to: "/contact", label: "Contact" },
];

/**
 * Navbar
 * Sticky top navigation with brand logo, links, live search,
 * theme toggle, wishlist and cart shortcuts, and a mobile drawer trigger.
 *
 * Header is transparent + white text ONLY on the Home page (top, before scroll),
 * because Home has a dark hero image behind it. On every other page (Gallery,
 * About, Contact, etc.) there is no dark hero, so the header always renders
 * with solid background + dark text to stay visible.
 */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const { theme, toggleTheme } = useTheme();
  const { totalItems, setIsOpen: openCart } = useCart();
  const { wishlist, setIsOpen: openWishlist } = useWishlist();
  const navigate = useNavigate();
  const location = useLocation();

  const isHome = location.pathname === "/";
  // true => use solid background + dark text (safe/default)
  // false => transparent + white text (only Home, before scrolling)
  const isDarkHeader = !isHome || scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Reset scroll-dependent state cleanly when navigating between pages
  useEffect(() => {
    setScrolled(window.scrollY > 20);
    setSearchOpen(false);
  }, [location.pathname]);

  const results =
    query.trim().length > 0
      ? flowers
          .filter((f) => f.name.toLowerCase().includes(query.toLowerCase()))
          .slice(0, 5)
      : [];

  const goToFlower = () => {
    setSearchOpen(false);
    setQuery("");
    navigate("/collection");
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
          scrolled
            ? "bg-bgLight/90 dark:bg-bgDark/90 glass shadow-soft"
            : isHome
              ? "bg-transparent"
              : "bg-bgLight dark:bg-bgDark shadow-soft"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <NavLink to="/" className="flex items-center gap-2 shrink-0">
            <GiFlowerPot
              className={`text-2xl md:text-3xl transition-colors ${
                isDarkHeader
                  ? "text-primary dark:text-primary-dark"
                  : "text-white drop-shadow-md"
              }`}
            />
            <span
              className={`font-display text-xl md:text-2xl font-bold tracking-tight transition-colors ${
                isDarkHeader
                  ? "text-textLight dark:text-textDark"
                  : "text-white drop-shadow-md"
              }`}
            >
              Flora &amp; Co.
            </span>
          </NavLink>

          {/* Desktop Links */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `relative text-sm font-medium tracking-wide transition-colors hover:text-primary dark:hover:text-primary-dark ${
                    isActive
                      ? "text-primary dark:text-primary-dark"
                      : isDarkHeader
                        ? "text-textLight dark:text-textDark"
                        : "text-white/90"
                  }`
                }
              >
                {({ isActive }) => (
                  <span className="relative pb-1">
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute left-0 -bottom-0.5 w-full h-0.5 bg-primary dark:bg-primary-dark rounded-full"
                      />
                    )}
                  </span>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Right icons */}
          <div
            className={`flex items-center gap-2 md:gap-3 transition-colors ${
              isDarkHeader ? "text-textLight dark:text-textDark" : "text-white"
            }`}
          >
            <button
              aria-label="Search"
              onClick={() => setSearchOpen((s) => !s)}
              className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
            >
              <FiSearch className="text-xl" />
            </button>
            <button
              aria-label="Toggle dark mode"
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={theme}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="block text-xl"
                >
                  {theme === "dark" ? <FiSun /> : <FiMoon />}
                </motion.span>
              </AnimatePresence>
            </button>
            <button
              aria-label="Open wishlist"
              onClick={() => openWishlist(true)}
              className="relative p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
            >
              <FiHeart className="text-xl" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-accent dark:bg-accent-dark text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </button>
            <button
              aria-label="Open cart"
              onClick={() => openCart(true)}
              className="relative p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
            >
              <FiShoppingBag className="text-xl" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary dark:bg-primary-dark text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </button>
            <button
              aria-label="Open menu"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
            >
              <FiMenu className="text-xl" />
            </button>
          </div>
        </div>

        {/* Search bar dropdown */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="border-t border-black/5 dark:border-white/10 bg-bgLight dark:bg-bgDark overflow-hidden"
            >
              <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 relative">
                <div className="flex items-center gap-3">
                  <FiSearch className="text-lg opacity-60" />
                  <input
                    autoFocus
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search for roses, tulips, jasmine..."
                    className="flex-1 bg-transparent outline-none text-base"
                  />
                  <button
                    onClick={() => setSearchOpen(false)}
                    aria-label="Close search"
                  >
                    <FiX className="text-lg" />
                  </button>
                </div>
                {results.length > 0 && (
                  <ul className="mt-3 divide-y divide-black/5 dark:divide-white/10">
                    {results.map((f) => (
                      <li key={f.id}>
                        <button
                          onClick={goToFlower}
                          className="w-full flex items-center gap-3 py-2 text-left hover:text-primary dark:hover:text-primary-dark"
                        >
                          <img
                            src={f.image}
                            alt=""
                            className="w-10 h-10 rounded-lg object-cover"
                          />
                          <span>
                            {f.name}{" "}
                            <span className="opacity-50 text-sm">
                              — {f.country}
                            </span>
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
