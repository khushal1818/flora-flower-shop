// import { useEffect } from 'react';
// import { motion } from 'framer-motion';
// import { FiMapPin, FiPhone, FiMail, FiClock } from 'react-icons/fi';
// import SectionHeading from '../components/common/SectionHeading';
// import ContactForm from '../components/contact/ContactForm';

// const details = [
//   { icon: FiMapPin, label: 'Visit Us', value: '12 Petal Lane, Amsterdam & Mumbai' },
//   { icon: FiPhone, label: 'Call Us', value: '+31 20 555 0192' },
//   { icon: FiMail, label: 'Email Us', value: 'hello@floraandco.com' },
//   { icon: FiClock, label: 'Working Hours', value: 'Mon – Sat, 9:00 AM – 7:00 PM' },
// ];

// /**
//  * Contact Page
//  * Provides multiple ways to reach Flora & Co., plus a contact form.
//  */
// export default function Contact() {
//   useEffect(() => {
//     document.title = 'Contact Us | Flora & Co.';
//   }, []);

//   return (
//     <div className="pt-28 pb-20 px-4 md:px-8 max-w-7xl mx-auto">
//       <SectionHeading
//         eyebrow="Get in Touch"
//         title="We'd Love to Hear From You"
//         subtitle="Questions about an order, a custom bouquet, or a partnership? Send us a message."
//       />
//       <div className="grid lg:grid-cols-2 gap-12 items-start">
//         <div className="space-y-5">
//           {details.map((d, i) => (
//             <motion.div
//               key={d.label}
//               initial={{ opacity: 0, x: -20 }}
//               whileInView={{ opacity: 1, x: 0 }}
//               viewport={{ once: true }}
//               transition={{ delay: i * 0.08 }}
//               className="flex items-start gap-4 bg-white dark:bg-surfaceDark rounded-2xl p-5 shadow-soft"
//             >
//               <div className="w-11 h-11 rounded-full bg-primary/10 dark:bg-primary-dark/10 flex items-center justify-center shrink-0">
//                 <d.icon className="text-lg text-primary dark:text-primary-dark" />
//               </div>
//               <div>
//                 <p className="font-semibold text-sm">{d.label}</p>
//                 <p className="text-sm opacity-70">{d.value}</p>
//               </div>
//             </motion.div>
//           ))}
//           <div className="rounded-2xl overflow-hidden h-56 shadow-soft">
//             <img
//               src="https://images.unsplash.com/photo-1455390582262-044cdead277a?q=80&w=1200&auto=format&fit=crop"
//               alt="Flora & Co. flagship store"
//               className="w-full h-full object-cover"
//               loading="lazy"
//             />
//           </div>
//         </div>

//         <div className="bg-white dark:bg-surfaceDark rounded-3xl p-8 shadow-soft">
//           <ContactForm />
//         </div>
//       </div>
//     </div>
//   );
// }

import { useEffect } from "react";
import { motion } from "framer-motion";
import { FiMapPin, FiPhone, FiMail, FiClock } from "react-icons/fi";
import SectionHeading from "../components/common/SectionHeading";
import ContactForm from "../components/contact/ContactForm";

const details = [
  {
    icon: FiMapPin,
    label: "Visit Us",
    value: (
      <>
        12 Petal Lane, Amsterdam & Mumbai
        <br />
        Maharashtra
      </>
    ),
  },
  {
    icon: FiPhone,
    label: "Call Us",
    value: "+91 98472 47671",
  },
  {
    icon: FiMail,
    label: "Email Us",
    value: "khushalbhaliya08@gmail.com",
  },
  {
    icon: FiClock,
    label: "Working Hours",
    value: (
      <>
        Monday – Saturday
        <br />
        9:00 AM – 7:00 PM
      </>
    ),
  },
];

/**
 * Contact Page
 * Provides multiple ways to reach Flora & Co., plus a contact form.
 */
export default function Contact() {
  useEffect(() => {
    document.title = "Contact Us | Flora & Co.";
  }, []);

  return (
    <div className="pt-28 pb-20 px-4 md:px-8 max-w-7xl mx-auto">
      <SectionHeading
        eyebrow="Get in Touch"
        title="We'd Love to Hear From You"
        subtitle="Questions about an order, a custom bouquet, or a partnership? Send us a message."
      />

      <div className="grid lg:grid-cols-2 gap-12 items-start">
        {/* Left Side */}
        <div className="space-y-5">
          {details.map((d, i) => (
            <motion.div
              key={d.label}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="flex items-start gap-4 bg-white dark:bg-surfaceDark rounded-2xl p-5 shadow-soft"
            >
              <div className="w-11 h-11 rounded-full bg-primary/10 dark:bg-primary-dark/10 flex items-center justify-center shrink-0">
                <d.icon className="text-lg text-primary dark:text-primary-dark" />
              </div>

              <div>
                <p className="font-semibold text-sm">{d.label}</p>
                <div className="text-sm opacity-70">{d.value}</div>
              </div>
            </motion.div>
          ))}

          {/* Contact Image */}
          <div className="rounded-2xl overflow-hidden h-56 shadow-soft">
            <img
              src="https://images.unsplash.com/photo-1455390582262-044cdead277a?q=80&w=1200&auto=format&fit=crop"
              alt="Flora & Co."
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        </div>

        {/* Right Side */}
        <div className="bg-white dark:bg-surfaceDark rounded-3xl p-8 shadow-soft">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
