import { useState } from "react";
import axios from "axios";
import { FaEnvelope, FaMapMarkerAlt, FaPhoneAlt } from "react-icons/fa";
import { toast } from 'react-toastify';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:5000/contact", formData);
      if (res.status === 200) {
        toast.success("Message sent successfully!");
        setFormData({ name: "", email: "", message: "" });
      }
    } catch (error) {
      toast.error("Failed to send message. Try again.");
    }
  };               
 
  return (
    <div className="bg-white max-w-8xl">
    <div className="max-w-6xl mx-auto flex items-center justify-between flex-col sm:flex-row">
      <div className="flex flex-col items-start gap-4 rounded-2xl p-6">
      <h3 className="text-xl font-bold text-[#28a745]">Keep In Touch</h3>

      <div className="flex flex-col gap-3 text-gray-700">
        <div className="flex items-center gap-2">
          <FaPhoneAlt className="text-[#28a745]" />
          <p>+91 123456789</p>
        </div>
        <div className="flex items-center gap-2">
          <FaEnvelope className="text-[#28a745]" />
          <p>ashish@gmail.com</p>
        </div>
        <div className="flex items-center gap-2">
          <FaMapMarkerAlt className="text-[#28a745]" />
          <p>Patna, Bihar, India</p>
        </div>
      </div>
    </div>
    <div className="max-w-lg my-10 p-8 bg-white rounded-2xl shadow-lg">
      <h2 className="text-3xl font-bold text-center mb-6 text-[#28a745]">
        Contact Us
      </h2>

      <form onSubmit={handleSubmit} className="space-y-5">
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
          className="w-full p-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-[#28a745] transition"
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={formData.email}
          onChange={handleChange}
          className="w-full p-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-[#28a745] transition"
          required
        />

        <textarea
          name="message"
          placeholder="Your Message"
          value={formData.message}
          onChange={handleChange}
          className="w-full p-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-[#28a745] transition"
          rows="5"
          required
        ></textarea>

        <button
          type="submit"
          className="w-full bg-[#28a745] text-white py-3 rounded-lg font-semibold hover:bg-green-600 transition cursor-pointer"
        >
          Send Message
        </button>
      </form>
    </div>
    </div>
    </div>
  );
};

export default Contact;
