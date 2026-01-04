import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { FiHome, FiCpu } from "react-icons/fi"; // Feather Icons
import { FaHammer } from "react-icons/fa"; // Font Awesome Icons (Correct source for Hammer)

const UnderMaintenance = () => {
  const navigate = useNavigate();

  return (
    <div className="h-full w-full flex items-center justify-center bg-[#f8fafc] overflow-hidden p-6">
      <div className="relative w-full max-w-4xl">
        
        {/* Soft Background Glows */}
        <div className="absolute -top-20 -left-20 w-64 h-64 bg-orange-100 rounded-full blur-[100px] opacity-60 animate-pulse" />
        <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-blue-100 rounded-full blur-[100px] opacity-60" />

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 bg-white/70 backdrop-blur-2xl border border-white rounded-[3rem] p-8 md:p-12 shadow-[0_32px_64px_-15px_rgba(0,0,0,0.05)] flex flex-col items-center text-center"
        >
          {/* Icon Stage */}
          <div className="relative mb-8">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 12, ease: "linear" }}
              className="absolute -inset-4 border-2 border-dashed border-orange-200 rounded-full"
            />
            <div className="w-20 h-20 bg-gradient-to-tr from-orange-500 to-rose-500 rounded-3xl shadow-2xl shadow-orange-200 flex items-center justify-center text-white text-4xl">
              <FiCpu className="animate-pulse" />
            </div>
          </div>

          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 text-[10px] font-black tracking-[0.2em] text-orange-600 uppercase bg-orange-50 rounded-full border border-orange-100">
            <FaHammer className="animate-bounce" />
            Work In Progress
          </div>

          <h1 className="text-4xl md:text-5xl font-[1000] text-slate-900 tracking-tight leading-none mb-4">
            Under 
            <span className="text-orange-500 tracking-tight"> Maintenance</span>
          </h1>

          <p className="text-slate-500 text-sm md:text-base font-medium max-w-md mb-8 leading-relaxed opacity-80">
            We’re fine-tuning the algorithms to make your training 
            faster. This feature will be live soon.
          </p>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate("/")}
            className="flex items-center justify-center gap-3 bg-slate-900 text-white px-8 py-4 rounded-2xl font-bold shadow-xl shadow-slate-200 transition-all hover:bg-slate-800"
          >
            <FiHome />
            Back to Dashboard
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
};

export default UnderMaintenance;