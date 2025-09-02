"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FaLeaf, FaSeedling, FaVial, FaMicroscope } from "react-icons/fa";

export default function Page() {
  const cards = [
    {
      icon: <FaMicroscope size={40} className="text-green-700" />,
      title: "AI-Powered Disease Detection",
      desc: "Identify plant diseases quickly with advanced AI image analysis.",
    },
    {
      icon: <FaVial size={40} className="text-yellow-600" />,
      title: "Fertilizer Recommendations",
      desc: "Get precise nutrient guidance for healthier, more productive crops.",
    },
    {
      icon: <FaSeedling size={40} className="text-emerald-700" />,
      title: "Sustainable Solutions",
      desc: "Promote eco-friendly farming practices with tailored advice.",
    },
    {
      icon: <FaLeaf size={40} className="text-green-500" />,
      title: "Continuous Monitoring",
      desc: "Track plant health and respond before issues spread.",
    },
  ];

  return (
    <div className="p-6 max-w-5xl mx-auto text-center">
      {/* Heading */}
      <h1 className="text-4xl font-extrabold text-gray-900 mb-4">
        🌱 Plant Disease Detection & Fertilizer Recommendation
      </h1>

      {/* Quote */}
      <p className="text-lg italic text-gray-600 mb-8">
        "Healthy plants, healthy harvest — let AI guide your farming journey."
      </p>

      {/* Button */}
      <Link href="http://127.0.0.1:5000/index" passHref>
        <button className="bg-green-700 text-white px-6 py-3 rounded-lg text-lg font-semibold shadow-md hover:bg-green-800 transition-all transform hover:scale-105 mb-12">
          🔍 Detect Plant Disease
        </button>
      </Link>

      {/* Animated Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {cards.map((card, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2, duration: 0.6 }}
            whileHover={{ scale: 1.05 }}
            className="bg-white shadow-lg rounded-xl p-6 border hover:shadow-xl transition-all"
          >
            <div className="mb-4 flex justify-center">{card.icon}</div>
            <h3 className="text-lg font-bold text-gray-800 mb-2">{card.title}</h3>
            <p className="text-gray-600 text-sm">{card.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
