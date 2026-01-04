import React, { useState, useRef, useEffect } from "react";

const percentFractionData = [
  { percent: "50%", fraction: "1/2" },
  { percent: "33.33%", fraction: "1/3" },
  { percent: "25%", fraction: "1/4" },
  { percent: "20%", fraction: "1/5" },
  { percent: "16.66%", fraction: "1/6" },
  { percent: "14.28%", fraction: "1/7" },
  { percent: "12.5%", fraction: "1/8" },
  { percent: "11.11%", fraction: "1/9" },
  { percent: "10%", fraction: "1/10" },
  { percent: "9.09%", fraction: "1/11" },
  { percent: "8.33%", fraction: "1/12" },
  { percent: "7.69%", fraction: "1/13" },
  { percent: "7.14%", fraction: "1/14" },
  { percent: "6.66%", fraction: "1/15" },
  { percent: "6.25%", fraction: "1/16" },
  { percent: "5.88%", fraction: "1/17" },
  { percent: "5.55%", fraction: "1/18" },
  { percent: "5.26%", fraction: "1/19" },
  { percent: "5%", fraction: "1/20" },
  { percent: "4.16%", fraction: "1/24" },
  { percent: "4%", fraction: "1/25" },
  { percent: "3.33%", fraction: "1/30" },
  { percent: "2.5%", fraction: "1/40" },
  { percent: "2%", fraction: "1/50" },
  { percent: "1%", fraction: "1/100" },
  { percent: "83.33%", fraction: "5/6" },
  { percent: "37.5%", fraction: "3/8" },
  { percent: "62.5%", fraction: "5/8" },
  { percent: "87.5%", fraction: "7/8" },
  { percent: "41.66%", fraction: "5/12" },
  { percent: "66.66%", fraction: "8/12" },
  { percent: "91.66%", fraction: "11/12" },
  { percent: "18.75%", fraction: "3/16" },
  { percent: "31.25%", fraction: "5/16" },
  { percent: "43.75%", fraction: "7/16" },
  { percent: "56.25%", fraction: "9/16" },
  { percent: "81.25%", fraction: "13/16" },
  { percent: "93.75%", fraction: "15/16" },
];

const PercentToFraction = () => {
  const [mode, setMode] = useState("learn");
  const [questionPool, setQuestionPool] = useState([]); // Randomized pool
  const [currentIndex, setCurrentIndex] = useState(0);
  const [num, setNum] = useState("");
  const [den, setDen] = useState("");
  const [result, setResult] = useState("");

  const numRef = useRef(null);
  const denRef = useRef(null);

  // Function to shuffle the pool
  const shufflePool = () => {
    const arr = [...percentFractionData];

    // Fisher–Yates shuffle
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }

    // Prevent immediate repeat
    if (
      questionPool.length > 0 &&
      arr[0].percent === questionPool[currentIndex]?.percent
    ) {
      [arr[0], arr[1]] = [arr[1], arr[0]];
    }

    console.log("Shuffled order:", arr.map((q) => q.percent).join(" → "));

    setQuestionPool(arr);
    setCurrentIndex(0);
  };

  // Shuffle when switching to practice mode
  useEffect(() => {
    if (mode === "practice") {
      shufflePool();
      // Small timeout to ensure DOM is ready for focus
      setTimeout(() => numRef.current?.focus(), 50);
    }
  }, [mode]);

  const handleNumChange = (e) => {
    const value = e.target.value;
    setNum(value);
    // Auto-focus denominator if a value is entered
    if (value.length >= 1 && !isNaN(value)) {
      denRef.current?.focus();
    }
  };

  const checkAnswer = () => {
    if (!num.trim()) {
      numRef.current?.focus();
      return;
    }

    const userValue = den.trim() ? `${num.trim()}/${den.trim()}` : num.trim();
    const correctValue = questionPool[currentIndex].fraction;

    setResult(userValue === correctValue ? "correct" : "wrong");

    // Maintain focus to keep keyboard up
    denRef.current?.focus();
  };

  const nextQuestion = () => {
    if (currentIndex < questionPool.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      // Re-shuffle if they finish the pool
      shufflePool();
    }

    setNum("");
    setDen("");
    setResult("");

    // Focus back to numerator immediately to keep mobile keyboard open
    setTimeout(() => {
      numRef.current?.focus();
    }, 10);
  };

  return (
    <div className="h-[calc(100dvh-72px-40px)] w-full bg-slate-50 relative overflow-hidden flex flex-col font-sans">
      <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-orange-400 rounded-full blur-[120px] opacity-20"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-400 rounded-full blur-[120px] opacity-20"></div>

      <div className="relative z-10 flex-1 w-full max-w-4xl mx-auto px-4 pt-4 pb-4 flex flex-col overflow-hidden">
        <header className="text-center mb-4 shrink-0">
          <h1 className="text-2xl md:text-4xl font-black tracking-tight text-slate-800 mb-1">
            Percentage <span className="text-orange-500">to</span> Fraction
          </h1>
          <p className="text-slate-400 text-[9px] font-bold uppercase tracking-[0.2em]">
            Essential conversions for fast calculation in exams
          </p>
        </header>

        {/* Tab Switcher */}
        <div className="flex justify-center mb-6 shrink-0">
          <div className="bg-slate-200/40 backdrop-blur-md p-1 rounded-2xl flex gap-1 shadow-inner border border-white/50">
            {["learn", "practice"].map((m) => (
              <button
                key={m}
                onClick={() => {
                  setMode(m);
                  setResult("");
                }}
                className={`px-8 py-2 rounded-xl font-bold text-xs uppercase tracking-widest transition-all duration-300 ${
                  mode === m
                    ? "bg-white text-orange-500 shadow-sm scale-105"
                    : "text-slate-500 hover:text-slate-700"
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        <main className="flex-1 flex flex-col items-center justify-start overflow-hidden pt-2">
          {mode === "learn" ? (
            <div className="w-full bg-white/80 backdrop-blur-xl rounded-[2.5rem] shadow-2xl shadow-slate-200/50 border border-white overflow-y-auto custom-scrollbar">
              <table className="w-full border-separate border-spacing-0">
                <thead className="sticky top-0 z-10">
                  <tr className="bg-white/90">
                    <th className="py-4 px-8 text-left text-[10px] font-black uppercase text-slate-400 border-b border-slate-50">
                      Percentage
                    </th>
                    <th className="py-4 px-8 text-right text-[10px] font-black uppercase text-slate-400 border-b border-slate-50">
                      Fraction
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {percentFractionData.map((item, index) => (
                    <tr
                      key={index}
                      className="group hover:bg-orange-50/30 transition-all"
                    >
                      <td className="py-4 px-8 font-bold text-slate-700 text-sm">
                        {item.percent}
                      </td>
                      <td className="py-4 px-8 text-right font-mono font-bold text-orange-500 text-sm">
                        {item.fraction}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            /* Randomized Practice Area */
            <div className="w-full max-w-xl bg-white rounded-[3rem] shadow-[0_20px_100px_-50px_rgba(0,0,0,0.08)] border border-white/50 p-8 text-center flex flex-col gap-6 shrink-0">
              {questionPool.length > 0 && (
                <>
                  <div>
                    <div className="flex justify-between items-center mb-2 px-2">
                      <span className="text-[9px] font-black uppercase tracking-widest text-slate-400">
                        Challenge
                      </span>
                      <span className="text-[9px] font-black uppercase tracking-widest text-orange-500">
                        {currentIndex + 1} / {questionPool.length}
                      </span>
                    </div>
                    <h2 className="text-6xl font-black text-slate-900 tracking-tighter">
                      {questionPool[currentIndex].percent}
                    </h2>
                  </div>

                  <div className="flex items-center justify-center gap-4">
                    <input
                      ref={numRef}
                      type="text"
                      inputMode="numeric"
                      value={num}
                      onChange={handleNumChange}
                      placeholder="N"
                      className="w-20 h-20 text-center text-4xl font-bold rounded-2xl bg-slate-50 border-2 border-slate-100 focus:border-orange-400 focus:bg-white outline-none transition-all placeholder:text-slate-200"
                    />
                    <span className="text-4xl font-light text-slate-300">
                      /
                    </span>
                    <input
                      ref={denRef}
                      type="text"
                      inputMode="numeric"
                      value={den}
                      onChange={(e) => setDen(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && checkAnswer()}
                      placeholder="D"
                      className="w-20 h-20 text-center text-4xl font-bold rounded-2xl bg-slate-50 border-2 border-slate-100 focus:border-orange-400 focus:bg-white outline-none transition-all placeholder:text-slate-200"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <button
                      type="button"
                      onClick={checkAnswer}
                      className="py-4 bg-slate-900 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-800 active:scale-95 transition-all shadow-lg shadow-slate-200"
                    >
                      Check
                    </button>
                    <button
                      type="button"
                      onClick={nextQuestion}
                      className="py-4 bg-white border-2 border-slate-100 text-slate-600 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-50 active:scale-95 transition-all"
                    >
                      {result ? "Next" : "Skip"}
                    </button>
                  </div>

                  <div className="h-16 flex items-center justify-center">
                    {result && (
                      <div
                        className={`w-full py-3 px-4 rounded-2xl border animate-in zoom-in duration-300 ${
                          result === "correct"
                            ? "bg-green-50 border-green-100 text-green-600"
                            : "bg-red-50 border-red-100 text-red-500"
                        }`}
                      >
                        <p className="font-black text-[10px] uppercase tracking-[0.1em]">
                          {result === "correct"
                            ? "✨ Brilliant!"
                            : `Correct: ${questionPool[currentIndex].fraction}`}
                        </p>
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default PercentToFraction;
