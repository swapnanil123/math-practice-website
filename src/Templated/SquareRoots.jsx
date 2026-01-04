import React, { useState, useRef, useEffect } from "react";

const rootData = Array.from({ length: 49 }, (_, i) => {
  const n = i + 2;
  return { number: n, root: Math.sqrt(n).toFixed(3) };
});

const SquareRoots = () => {
  const [mode, setMode] = useState("learn");
  const [pool, setPool] = useState([]);
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  const [result, setResult] = useState("");

  const inputRef = useRef(null);

  const shufflePool = () => {
    const arr = [...rootData];
    // Fisher–Yates shuffle
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }

    if (pool.length > 0 && arr[0].number === pool[index]?.number) {
      [arr[0], arr[1]] = [arr[1], arr[0]];
    }

    setPool(arr);
    setIndex(0);
  };

  useEffect(() => {
    if (mode === "practice") {
      shufflePool();
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [mode]);

  const checkAnswer = () => {
    if (!answer.trim()) {
      inputRef.current?.focus();
      return;
    }
    
    // We compare with the 3-decimal version from our data
    const correct = pool[index].root;
    setResult(answer.trim() === correct ? "correct" : "wrong");
    inputRef.current?.focus();
  };

  const nextQuestion = () => {
    if (index < pool.length - 1) {
      setIndex((p) => p + 1);
    } else {
      shufflePool();
    }
    setAnswer("");
    setResult("");
    setTimeout(() => inputRef.current?.focus(), 10);
  };

  return (
    <div className="h-[calc(100dvh-72px-40px)] w-full bg-slate-50 relative overflow-hidden flex flex-col font-sans">
      {/* Background Orbs */}
      <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-orange-400 rounded-full blur-[120px] opacity-20"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-400 rounded-full blur-[120px] opacity-20"></div>

      <div className="relative z-10 flex-1 w-full max-w-4xl mx-auto px-4 pt-4 pb-4 flex flex-col overflow-hidden">
        <header className="text-center mb-4 shrink-0">
          <h1 className="text-2xl md:text-4xl font-black tracking-tight text-slate-800 mb-1">
            Square <span className="text-orange-500">Roots</span>
          </h1>
          <p className="text-slate-400 text-[9px] font-bold uppercase tracking-[0.2em]">
            Values from 2 to 50 (to 3 decimal places)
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
                      Number (n)
                    </th>
                    <th className="py-4 px-8 text-right text-[10px] font-black uppercase text-slate-400 border-b border-slate-50">
                      Value
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {rootData.map((item, idx) => (
                    <tr
                      key={idx}
                      className="group hover:bg-orange-50/30 transition-all"
                    >
                      <td className="py-4 px-8 font-bold text-slate-700 text-sm">
                        {item.number}
                      </td>
                      <td className="py-4 px-8 text-right font-mono font-bold text-orange-500 text-sm">
                        {item.root}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            /* Practice Area */
            <div className="w-full max-w-xl bg-white rounded-[3rem] shadow-[0_20px_100px_-50px_rgba(0,0,0,0.08)] border border-white/50 p-8 text-center flex flex-col gap-6 shrink-0">
              {pool.length > 0 && (
                <>
                  <div>
                    <div className="flex justify-between items-center mb-2 px-2">
                      <span className="text-[9px] font-black uppercase tracking-widest text-slate-400">
                        Recall Value
                      </span>
                      <span className="text-[9px] font-black uppercase tracking-widest text-orange-500">
                        {index + 1} / {pool.length}
                      </span>
                    </div>
                    <h2 className="text-6xl font-black text-slate-900 tracking-tighter">
                      <span className="text-orange-500">√</span>{pool[index].number}
                    </h2>
                  </div>

                  <div className="flex flex-col items-center justify-center gap-2">
                    <input
                      ref={inputRef}
                      type="text"
                      inputMode="decimal"
                      value={answer}
                      onChange={(e) => setAnswer(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && checkAnswer()}
                      placeholder="e.g. 1.414"
                      className="w-full h-20 text-center text-4xl font-bold rounded-2xl bg-slate-50 border-2 border-slate-100 focus:border-orange-400 focus:bg-white outline-none transition-all placeholder:text-slate-200"
                    />
                    <p className="text-[10px] text-slate-400 font-bold uppercase">Enter value to 3 decimal places</p>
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
                            ? "✨ Amazing Accuracy!"
                            : `Correct: ${pool[index].root}`}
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

export default SquareRoots;