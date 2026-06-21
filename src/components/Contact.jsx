import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaMapMarkerAlt,
  FaEnvelope,
  FaWhatsapp,
} from "react-icons/fa";
import React, { useState } from "react";
import Btn from "./Btn";


function Contact() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.message.trim()
    ) {
      setError("Please fill in all fields.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(formData.email)) {
      setError("Please enter a valid email address.");
      return;
    }

    try {
      setLoading(true);


      await new Promise((resolve) => setTimeout(resolve, 1500));

      setSuccess("Message sent successfully!");

      setFormData({
        name: "",
        email: "",
        message: "",
      });
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };
  return (
    <section className="py-16 sm:py-20 px-4" id="contactSection">
      <div className="max-w-6xl mx-auto bg-[#0E2D2F] border border-[#174646] rounded-3xl p-6 sm:p-10">

        <div className="grid lg:grid-cols-2 gap-10">

          <div className="text-white">

            <p className="text-gray-300 text-sm mb-2">
              Contact Me
            </p>

            <h2 className="text-3xl sm:text-4xl font-bold mb-6">
              Let's Talk About Your <span className="text-yellow-300">Next</span> Project
            </h2>

            <div className="space-y-4 mb-8">

              <div className="flex items-center gap-3">
                <FaMapMarkerAlt className="text-[#E5C83A]" />
                <p>Karachi, Pakistan</p>
              </div>

              <div className="flex items-center gap-3">
                <FaEnvelope className="text-[#E5C83A]" />
                <p>Fahadkamal100@gmail.com</p>
              </div>

            </div>

            <div className="flex gap-3">

              <a
                href="https://www.facebook.com/share/1JRQ6NDUAt/"
                className="w-10 h-10 rounded-full bg-[#E5C83A] text-black flex items-center justify-center hover:scale-110 transition"
              >
                <FaFacebookF />
              </a>

              <a
                href="https://www.instagram.com/ign_mrpanther?igsh=MTBmN3NucWJyOTI3Ng=="
                className="w-10 h-10 rounded-full bg-[#E5C83A] text-black flex items-center justify-center hover:scale-110 transition"
              >
                <FaInstagram />
              </a>

              <a
                href="https://wa.me/923410298386"
                className="w-10 h-10 rounded-full bg-[#E5C83A] text-black flex items-center justify-center hover:scale-110 transition"
              >
                <FaWhatsapp />
              </a>

            </div>

          </div>

          <form onSubmit={handleSubmit} className="space-y-4">


            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your Name"
              className="w-full bg-transparent border border-[#174646] rounded-xl px-4 py-3 text-white outline-none focus:border-[#E5C83A]"
            />
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Your Email"
              className="w-full bg-transparent border border-[#174646] rounded-xl px-4 py-3 text-white outline-none focus:border-[#E5C83A]"
            />

            <textarea
              rows="5"
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Your Message"
              className="w-full bg-transparent border border-[#174646] rounded-xl px-4 py-3 text-white outline-none resize-none focus:border-[#E5C83A]"
            ></textarea>


            <Btn name="Submit" loading={loading} type="submit" />
          </form>

        </div>

      </div>
    </section>
  );
}

export default Contact;
