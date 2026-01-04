import React from "react";
import { FaTable, FaPercentage, FaSquareRootAlt } from "react-icons/fa";
import { TbMeterCube, TbMeterSquare } from "react-icons/tb";
import { useNavigate } from "react-router-dom";

const options = [
  { title: "Tables", desc: "Practice multiplication", icon: <FaTable />, path: "/tables", color: "from-blue-500 to-indigo-500" },
  { title: "Percentage to Fraction", desc: "Convert easily", icon: <FaPercentage />, path: "/percentage", color: "from-orange-400 to-pink-500" },
  { title: "Squares", desc: "Learn fast", icon: <TbMeterSquare />, path: "/squares", color: "from-emerald-400 to-cyan-500" },
  { title: "Cubes", desc: "Master cubes", icon: <TbMeterCube />, path: "/cubes", color: "from-purple-500 to-purple-800" },
  { title: "Square Root", desc: "Quick practice", icon: <FaSquareRootAlt />, path: "/square-root", color: "from-yellow-400 to-orange-500" },
  { title: "Cube Root", desc: "Improve speed", icon: <FaSquareRootAlt />, path: "/cube-root", color: "from-slate-600 to-slate-900" },
];

const Home = () => {
  const navigate = useNavigate();

  return (
    /* h-full + overflow-hidden prevents the container from ever exceeding parent height */
    <div className="h-full w-full flex flex-col items-center justify-center overflow-hidden bg-[#f8fafc] px-4 md:px-8 py-2">
      
      <div className="max-w-6xl w-full h-full flex flex-col justify-center">
        
        {/* 1. Header Section: shrink-0 ensures title doesn't disappear on short screens */}
        <div className="text-center mb-4 md:mb-8 shrink-0">
          <h1 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            Level Up Your <span className="bg-clip-text text-transparent bg-gradient-to-r from-orange-500 via-rose-500 to-orange-600">Performance</span>
          </h1>
          <p className="text-slate-500 mt-2 text-xs md:text-base font-medium max-w-xl mx-auto opacity-80">
            Precision-built exercises to master mental calculation speed.
          </p>
        </div>

        {/* 2. The Grid: flex-grow + min-h-0 forces the grid to fill ONLY available space */}
        <div className="flex-grow min-h-0 grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-6 pb-4">
          {options.map((item, index) => (
            <div
              key={index}
              onClick={() => navigate(item.path)}
              className="group cursor-pointer relative rounded-[1.5rem] md:rounded-[2.5rem] bg-white/60 backdrop-blur-xl p-4 md:p-8 border border-white 
                         shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_30px_60px_rgba(0,0,0,0.1)] 
                         hover:-translate-y-1 transition-all duration-500 ease-out overflow-hidden flex flex-col justify-center"
            >
              <div className={`absolute top-0 left-0 w-2 h-0 group-hover:h-full transition-all duration-500 bg-gradient-to-b ${item.color}`} />

              <div className="relative z-10">
                <div className={`w-10 h-10 md:w-14 md:h-14 flex items-center justify-center rounded-2xl 
                                 bg-gradient-to-br ${item.color} text-white text-xl md:text-2xl mb-2 md:mb-4
                                 shadow-lg shadow-black/5 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500`}>
                  {item.icon}
                </div>

                <h2 className="text-sm md:text-xl font-bold text-slate-800 mb-1 group-hover:text-orange-500 transition-colors">
                  {item.title}
                </h2>

                {/* Description hidden on very small height to prevent overflow */}
                <p className="hidden md:block text-slate-400 text-[10px] md:text-xs font-medium leading-relaxed mb-2 md:mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  {item.desc}
                </p>

                <div className="flex items-center text-[8px] md:text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] group-hover:text-orange-500 transition-colors">
                  Start Practice
                  <div className="ml-2 w-4 h-[1px] bg-slate-200 group-hover:w-8 group-hover:bg-orange-500 transition-all duration-500" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;