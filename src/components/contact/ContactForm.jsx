  import { useState } from "react";
  import { motion } from "framer-motion";
  import {
    FiUser,
    FiMail,
    FiMessageSquare,
    FiSend,
    FiCheckCircle,
  } from "react-icons/fi";
  import Button from "../common/Button";

  /**
   * ContactForm
   * Accessible contact form with lightweight client-side validation
   * and an animated success confirmation. Hooks up to a real backend
   * or email service in production.
   */
  export default function ContactForm() {
    const [form, setForm] = useState({ name: "", email: "", message: "" });
    const [errors, setErrors] = useState({});
    const [sent, setSent] = useState(false);

    const validate = () => {
      const e = {};
      if (!form.name.trim()) e.name = "Please enter your name";
      if (!/^\S+@\S+\.\S+$/.test(form.email))
        e.email = "Please enter a valid email";
      if (!form.message.trim()) e.message = "Please write a short message";
      return e;
    };

    const handleSubmit = async (ev) => {
      ev.preventDefault();

      const validationErrors = validate();
      setErrors(validationErrors);

      if (Object.keys(validationErrors).length !== 0) return;

      try {
        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            access_key: "84b39245-f727-485e-adf8-bdd118c3f298",
            name: form.name,
            email: form.email,
            message: form.message,
          }),
        });

        const result = await response.json();

        if (result.success) {
          setSent(true);
          setForm({
            name: "",
            email: "",
            message: "",
          });

          setTimeout(() => setSent(false), 5000);
        } else {
          alert("Failed to send message.");
        }
      } catch (error) {
        console.error(error);
        alert("Something went wrong!");
      }
    };

    const field = (name, label, Icon, type = "text") => (
      <div className="mb-5">
        <label htmlFor={name} className="block text-sm font-medium mb-1.5">
          {label}
        </label>
        <div className="relative">
          <Icon className="absolute left-4 top-1/2 -translate-y-1/2 opacity-50" />
          {type === "textarea" ? (
            <textarea
              id={name}
              rows={4}
              value={form[name]}
              onChange={(e) => setForm({ ...form, [name]: e.target.value })}
              className="w-full pl-11 pr-4 py-3 rounded-2xl bg-white dark:bg-surfaceDark shadow-soft outline-none focus:ring-2 focus:ring-primary dark:focus:ring-primary-dark resize-none"
            />
          ) : (
            <input
              id={name}
              type={type}
              value={form[name]}
              onChange={(e) => setForm({ ...form, [name]: e.target.value })}
              className="w-full pl-11 pr-4 py-3 rounded-full bg-white dark:bg-surfaceDark shadow-soft outline-none focus:ring-2 focus:ring-primary dark:focus:ring-primary-dark"
            />
          )}
        </div>
        {errors[name] && (
          <p className="text-xs text-red-500 mt-1">{errors[name]}</p>
        )}
      </div>
    );

    return (
      <form onSubmit={handleSubmit} noValidate className="max-w-lg mx-auto">
        {field("name", "Full Name", FiUser)}
        {field("email", "Email Address", FiMail, "email")}
        {field("message", "Your Message", FiMessageSquare, "textarea")}

        <Button type="submit" variant="primary" icon={FiSend} className="w-full">
          Send Message
        </Button>

        {sent && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-2 justify-center mt-4 text-primary dark:text-primary-dark text-sm"
          >
            <FiCheckCircle /> Your message has been sent — we'll get back to you
            soon!
          </motion.p>
        )}
      </form>
    );
  }
