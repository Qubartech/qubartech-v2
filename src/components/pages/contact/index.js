"use client";
import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Fade } from "react-awesome-reveal";
import swal from "sweetalert";
import ContactInp from "./contactInp";
import SocialContact from "./socialContact";

export default function Contact() {
  const [loading, setLoading] = useState(false);
  const [showContactForm, setShowContactForm] = useState(true);
  const form = useRef();

  const toggleSwalFog = (active) => {
    if (typeof document === "undefined") return;
    document.body.classList.toggle("swal-fog-active", active);
  };

  const sendEmail = async (e) => {
    e.preventDefault();
    setLoading(true);
    toggleSwalFog(true);

    swal({
      title: "Sending...",
      text: "Please wait while we send your message.",
      icon: "info",
      buttons: false,
      closeOnClickOutside: false,
      closeOnEsc: false,
    });

    try {
      const formData = new FormData(form.current);
      const payload = {
        from_name: formData.get("from_name")?.toString().trim(),
        email: formData.get("email")?.toString().trim(),
        phone: formData.get("phone")?.toString().trim(),
        subject: formData.get("subject")?.toString().trim(),
        message: formData.get("message")?.toString().trim(),
      };

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.error || "Failed to send message");
      }

      await swal({
        title: "Message Sent Successfully",
        text: "Thank you for contacting QubarTech. We have also sent a confirmation email to your inbox.",
        icon: "success",
        button: "Close",
      });

      form.current?.reset();
      setShowContactForm(false);
    } catch (err) {
      await swal({
        title: "Could Not Send Message",
        text: err.message || "Something went wrong. Please try again.",
        icon: "error",
        button: "Close",
      });
    } finally {
      toggleSwalFog(false);
      setLoading(false);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  return (
    <>
      <div className="containerCustom gap">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={containerVariants}
          className="md:grid grid-cols-12 gap-6 lg:gap-8 items-stretch"
        >
          {/* Contact Info Card */}
          <motion.div className="md:col-span-5 lg:col-span-4 flex">
            <motion.div
              className="w-full p-6 md:p-8 bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-lg dark:shadow-2xl hover:shadow-xl dark:hover:shadow-2xl transition-all duration-300"
              whileHover={{ y: -4 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-mainColor to-blue-500 flex items-center justify-center">
                  <i className="fa-solid fa-envelope text-white text-lg"></i>
                </div>
                <h5 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">
                  Get in Touch
                </h5>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
                We&apos;d love to hear from you. Send us a message and we&apos;ll respond as soon as
                possible.
              </p>
              <ul className="space-y-3">
                <SocialContact
                  icon="fa-solid fa-envelope"
                  name="email"
                  link="mailto:qubartech@gmail.com"
                  delay={100}
                />
                <SocialContact
                  icon="fa-brands fa-whatsapp"
                  name="whatsapp"
                  link="https://wa.me/+8801610881871/"
                  delay={150}
                />
                <SocialContact
                  icon="fa-brands fa-facebook-messenger"
                  name="messenger"
                  link="https://www.facebook.com/messages/t/qubartech/"
                  delay={200}
                />
                <SocialContact
                  icon="fab fa-linkedin-in"
                  name="linkedin"
                  link="https://www.linkedin.com/in/qubartech/"
                  delay={250}
                />
                <SocialContact
                  icon="fab fa-twitter"
                  name="twitter"
                  link="https://twitter.com/qubartech"
                  delay={300}
                />
              </ul>
            </motion.div>
          </motion.div>

          {/* Divider for mobile */}
          <div className="inline-flex justify-center items-center w-full md:hidden my-6">
            <hr className="w-[70%] h-px bg-gradient-to-r from-gray-300 to-gray-300 dark:from-gray-600 dark:to-gray-600 border-0" />
          </div>

          {/* Form Section */}
          <motion.div className="md:col-span-7 lg:col-span-8 flex">
            {showContactForm ? (
              <motion.form
                ref={form}
                onSubmit={sendEmail}
                className="w-full bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 p-6 md:p-8 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-lg dark:shadow-2xl flex flex-col"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
              >
                <div className="grid gap-5 grid-cols-1 lg:grid-cols-2 w-full">
                  <ContactInp placeholder="Your Name" type="text" name="from_name" required />
                  <ContactInp
                    placeholder="Your Email"
                    type="email"
                    delay={150}
                    name="email"
                    required
                  />
                  <ContactInp
                    placeholder="Your phone number (optional)"
                    type="text"
                    delay={200}
                    name="phone"
                  />
                  <ContactInp
                    placeholder="Subject"
                    type="text"
                    delay={230}
                    name="subject"
                    required
                  />
                </div>
                <div className="w-full flex-1 my-6 flex flex-col">
                  <Fade up delay={240} className="h-full flex flex-col">
                    <textarea
                      className="w-full flex-1 rounded-lg border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm focus:ring-2 focus:ring-mainColor focus:border-transparent p-4 resize-none transition-all duration-200"
                      placeholder="Your Message"
                      name="message"
                      required
                    />
                  </Fade>
                </div>

                <motion.div
                  className="text-center mt-auto"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  <motion.button
                    type="submit"
                    className="bg-gradient-to-r from-mainColor to-blue-500 hover:shadow-lg font-semibold rounded-xl text-base px-8 md:px-12 py-3.5 text-center text-white transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed relative overflow-hidden group"
                    disabled={loading}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span className="absolute inset-0 bg-white/20 transform -skew-x-12 group-hover:translate-x-full transition-transform duration-500" />
                    <span className="relative flex items-center justify-center gap-2">
                      {loading ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <i className="fa-solid fa-paper-plane"></i>
                          Send Message
                        </>
                      )}
                    </span>
                  </motion.button>
                </motion.div>
              </motion.form>
            ) : (
              <motion.div
                className="w-full flex flex-col items-center justify-center py-12 md:py-16"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
              >
                <motion.div
                  className="w-24 h-24 md:w-32 md:h-32 flex items-center justify-center bg-gradient-to-br from-mainColor/20 to-blue-500/20 dark:from-mainColor/30 dark:to-blue-500/30 rounded-full border-2 border-mainColor/30 dark:border-blue-500/30 mb-6"
                  animate={{ scale: [1, 1.12, 1] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: "spring" }}
                  >
                    <i className="fa-solid fa-check text-4xl md:text-5xl text-mainColor dark:text-blue-400"></i>
                  </motion.div>
                </motion.div>
                <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3 text-center">
                  Thank You!
                </h1>
                <p className="text-center text-gray-600 dark:text-gray-400 max-w-md mb-8">
                  We&apos;ve received your message and will get back to you as soon as possible. We
                  appreciate your interest in QubarTech!
                </p>
                <motion.button
                  onClick={() => setShowContactForm(true)}
                  className="bg-gradient-to-r from-mainColor to-blue-500 hover:shadow-lg font-semibold rounded-xl text-base px-8 md:px-12 py-3.5 text-center text-white transition-all duration-300 relative overflow-hidden group"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span className="absolute inset-0 bg-white/20 transform -skew-x-12 group-hover:translate-x-full transition-transform duration-500" />
                  <span className="relative flex items-center justify-center gap-2">
                    <i className="fa-solid fa-arrow-right"></i>
                    Send Another Message
                  </span>
                </motion.button>
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      </div>
    </>
  );
}
