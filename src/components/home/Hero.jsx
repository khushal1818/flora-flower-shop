// import { motion, useScroll, useTransform } from 'framer-motion';
// import { useRef } from 'react';
// import { Link } from 'react-router-dom';
// import { FiArrowDown, FiShoppingBag } from 'react-icons/fi';
// import Button from '../common/Button';

// /**
//  * Hero
//  * Full-screen landing banner with a parallax background image,
//  * animated heading/sub-copy, dual call-to-action buttons,
//  * floating decorative flower emojis, and a scroll indicator.
//  */
// export default function Hero() {
//   const ref = useRef(null);
//   const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
//   const y = useTransform(scrollYProgress, [0, 1], ['0%', '40%']);
//   const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

//   const floatingFlowers = ['🌸', '🌺', '🌷', '🌼', '🪷'];

//   return (
//     <section ref={ref} className="relative h-screen w-full overflow-hidden flex items-center justify-center">
//       {/* Parallax background */}
//       <motion.div
//         style={{ y }}
//         className="absolute inset-0 -z-10"
//       >
//         <img
//           src="https://images.unsplash.com/photo-1487070183336-b863922373d4?q=80&w=2000&auto=format&fit=crop"
//           alt="Luxury bouquet of mixed European and Indian flowers"
//           className="w-full h-[120%] object-cover"
//           fetchpriority="high"
//         />
//         <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-bgLight dark:to-bgDark" />
//       </motion.div>

//       {/* Floating decorative flowers */}
//       {floatingFlowers.map((flower, i) => (
//         <motion.span
//           key={i}
//           aria-hidden="true"
//           className="absolute text-3xl md:text-5xl select-none pointer-events-none drop-shadow-lg"
//           style={{
//             top: `${15 + i * 14}%`,
//             left: i % 2 === 0 ? `${8 + i * 4}%` : undefined,
//             right: i % 2 !== 0 ? `${8 + i * 3}%` : undefined,
//           }}
//           animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
//           transition={{ duration: 5 + i, repeat: Infinity, ease: 'easeInOut', delay: i * 0.4 }}
//         >
//           {flower}
//         </motion.span>
//       ))}

//       {/* Content */}
//       <motion.div style={{ opacity }} className="relative z-10 text-center text-white px-6 max-w-4xl">
//         <motion.span
//           initial={{ opacity: 0, y: -20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6 }}
//           className="inline-block uppercase tracking-[0.3em] text-xs md:text-sm font-semibold text-secondary mb-5"
//         >
//           European Elegance · Indian Tradition
//         </motion.span>

//         <motion.h1
//           initial={{ opacity: 0, y: 30 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.7, delay: 0.15 }}
//           className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight"
//         >
//           Where Every Bloom <br className="hidden sm:block" /> Tells a Story
//         </motion.h1>

//         <motion.p
//           initial={{ opacity: 0, y: 30 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.7, delay: 0.3 }}
//           className="mt-6 text-base md:text-lg text-white/85 max-w-2xl mx-auto"
//         >
//           Hand-picked flowers from the gardens of Europe and the soil of India, curated into
//           luxury arrangements delivered fresh to your door.
//         </motion.p>

//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.7, delay: 0.45 }}
//           className="mt-9 flex flex-wrap items-center justify-center gap-4"
//         >
//           <Link to="/collection">
//             <Button variant="primary" icon={FiShoppingBag}>
//               Shop the Collection
//             </Button>
//           </Link>
//           <Link to="/about">
//             <Button variant="outline" className="!text-white !border-white hover:!bg-white hover:!text-textLight">
//               Our Story
//             </Button>
//           </Link>
//         </motion.div>
//       </motion.div>

//       {/* Scroll indicator */}
//       <motion.div
//         className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white flex flex-col items-center gap-2"
//         animate={{ y: [0, 10, 0] }}
//         transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
//       >
//         <span className="text-xs uppercase tracking-widest opacity-80">Scroll</span>
//         <FiArrowDown />
//       </motion.div>
//     </section>
//   );
// }

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { FiArrowDown, FiShoppingBag } from "react-icons/fi";
import Button from "../common/Button";

/**
 * Hero
 * Full-screen landing banner with a parallax background image,
 * animated heading/sub-copy, dual call-to-action buttons,
 * floating decorative flower emojis, and a scroll indicator.
 */
export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  const floatingFlowers = ["🌸", "🌺", "🌷", "🌼", "🪷"];

  return (
    <section
      ref={ref}
      className="relative h-screen w-full overflow-hidden flex items-center justify-center"
    >
      {/* Parallax background */}
      <motion.div style={{ y }} className="absolute inset-0 -z-10">
        <img
          src="https://images.unsplash.com/photo-1490750967868-88aa4486c946?q=80&w=2000&auto=format&fit=crop"
          alt="Elegant minimal floral bouquet arrangement"
          className="w-full h-[120%] object-cover"
          fetchpriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-stone-900/60 via-stone-900/35 to-bgLight dark:to-bgDark" />
      </motion.div>

      {/* Floating decorative flowers */}
      {floatingFlowers.map((flower, i) => (
        <motion.span
          key={i}
          aria-hidden="true"
          className="absolute text-2xl md:text-4xl select-none pointer-events-none opacity-70 drop-shadow-md"
          style={{
            top: `${15 + i * 14}%`,
            left: i % 2 === 0 ? `${8 + i * 4}%` : undefined,
            right: i % 2 !== 0 ? `${8 + i * 3}%` : undefined,
          }}
          animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
          transition={{
            duration: 5 + i,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.4,
          }}
        >
          {flower}
        </motion.span>
      ))}

      {/* Content */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 text-center text-white px-6 max-w-4xl"
      >
        <motion.span
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-block uppercase tracking-[0.35em] text-xs md:text-sm font-medium text-stone-200 mb-5"
        >
          European Elegance · Indian Tradition
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold leading-tight tracking-tight"
        >
          Where Every Bloom <br className="hidden sm:block" /> Tells a Story
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-6 text-base md:text-lg text-white/85 max-w-2xl mx-auto"
        >
          Hand-picked flowers from the gardens of Europe and the soil of India,
          curated into luxury arrangements delivered fresh to your door.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-4"
        >
          <Link to="/collection">
            <Button variant="primary" icon={FiShoppingBag}>
              Shop the Collection
            </Button>
          </Link>
          <Link to="/about">
            <Button
              variant="outline"
              className="!text-white !border-white hover:!bg-white hover:!text-textLight"
            >
              Our Story
            </Button>
          </Link>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white flex flex-col items-center gap-2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
      >
        <span className="text-xs uppercase tracking-widest opacity-80">
          Scroll
        </span>
        <FiArrowDown />
      </motion.div>
    </section>
  );
}
