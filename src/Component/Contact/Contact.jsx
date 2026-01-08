
import React, { useRef, useState } from "react";
import { FaEnvelope, FaPhone, FaWhatsapp } from "react-icons/fa";
import emailjs from "@emailjs/browser";

const Contact = () => {
  const form = useRef();
  const [success, setSuccess] = useState("");

  const sendEmail = (e) => {
    e.preventDefault();
    // const service_id = "service_98p55st";
    // const template_id = "service_98p55st";
    // const public_key = "PTasw2fnRRzrtBZ43";
    emailjs
      .sendForm("service_98p55st", "template_37d6xsh", form.current, {
        publicKey: "PTasw2fnRRzrtBZ43",
      })
      .then(
        () => {
          setSuccess("Message sent successfully!");
          e.target.reset(); // Clear the form
        },
        () => {
          setSuccess("Failed to send message. Please try again.");
        }
      );
  };

  return (
    <section id="contact" className="bg-[#081634] text-white py-20">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        {/* Info */}
        <div className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold">
            Contact <span className="text-blue-400">Me</span>
          </h2>
          <p className="text-gray-300">
            I’m available for freelance or full-time opportunities. Reach out to
            discuss your project or just say hi.
          </p>

          <div className="space-y-4">
            <div className="flex items-center gap-3 bg-[#050b1f] p-4 rounded-lg shadow hover:shadow-blue-500/30 transition">
              <FaEnvelope className="text-blue-400 text-xl" />
              <p className="text-gray-300">abirhossen4352@gmail.com</p>
            </div>

            <div className="flex items-center gap-3 bg-[#050b1f] p-4 rounded-lg shadow hover:shadow-green-500/30 transition">
              <FaPhone className="text-green-400 text-xl" />
              <p className="text-gray-300">+8801708954352</p>
            </div>

            <div className="flex items-center gap-3 bg-[#050b1f] p-4 rounded-lg shadow hover:shadow-green-500/30 transition">
              <FaWhatsapp className="text-green-500 text-xl" />
              <p className="text-gray-300">+8801708954352</p>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <form
          ref={form}
          onSubmit={sendEmail}
          className="bg-[#050b1f] p-6 rounded-xl shadow-xl space-y-4"
        >
          <input
            type="text"
            name="user_name"
            placeholder="Your Name"
            className="w-full p-3 rounded-lg bg-[#081634] text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
          />
          <input
            type="email"
            name="user_email"
            placeholder="Your Email"
            className="w-full p-3 rounded-lg bg-[#081634] text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
          />
          <textarea
            name="message"
            placeholder="Your Message"
            className="w-full p-3 rounded-lg bg-[#081634] text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400"
            rows={5}
            required
          />
          <button
            type="submit"
            className="w-full bg-blue-400 text-black font-semibold py-3 rounded-lg hover:bg-blue-500 transition"
          >
            Send Message
          </button>
          {success && <p className="text-green-400 mt-2">{success}</p>}
        </form>
      </div>
    </section>
  );
};

export default Contact;
