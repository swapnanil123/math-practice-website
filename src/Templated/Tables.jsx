import { useState, useEffect, useRef } from "react";

const Tables = () => {
  const [selectedTables, setSelectedTables] = useState([]);
  const [mode, setMode] = useState("Normal");
  const [num, setNum] = useState(1);
  const [currentTable, setCurrentTable] = useState(12);
  const [answer, setAnswer] = useState("");
  const [started, setStarted] = useState(false);
  const [message, setMessage] = useState("");
  const [timer, setTimer] = useState(120);
  const [selectedTimer, setSelectedTimer] = useState(120);
  const [correctCount, setCorrectCount] = useState(0);
  const [incorrectCount, setIncorrectCount] = useState(0);
  const [history, setHistory] = useState([]);
  const [showResult, setShowResult] = useState(false);

  const [tableList, setTableList] = useState([]);
  const [multiplierList, setMultiplierList] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  const [showDetails, setShowDetails] = useState(false);

  const timerRef = useRef(null);
  const answerInputRef = useRef(null);

  // Timer countdown
  useEffect(() => {
    if (started && timer > 0) {
      timerRef.current = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    } else if (timer === 0) {
      endExam();
    }
    return () => clearInterval(timerRef.current);
  }, [started, timer]);

  const toggleTable = (table) => {
    if (selectedTables.includes(table)) {
      setSelectedTables(selectedTables.filter((t) => t !== table));
    } else {
      setSelectedTables([...selectedTables, table]);
    }
  };

  const startPractice = () => {
    if (selectedTables.length === 0) {
      alert("Please select at least one table!");
      return;
    }

    // Reset counters and history
    setCorrectCount(0);
    setIncorrectCount(0);
    setHistory([]);
    setTimer(selectedTimer);
    setStarted(true);
    setAnswer("");
    setMessage("");
    setCurrentIndex(0);

    let listLength = 200;
    if (selectedTimer === 300) listLength = 300;
    else if (selectedTimer === 600) listLength = 400;

    const tList = [];
    const mList = [];
    let previousTable = null;

    const shuffle = (arr) => {
      const copy = [...arr];
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    };

    // Preloaded multiplier lists for single table
    const preloadedLists = [
      [
        5, 2, 8, 4, 9, 3, 7, 6, 2, 5, 8, 4, 7, 3, 9, 6, 2, 4, 8, 5, 3, 7, 9, 6,
        4, 2, 5, 8, 3, 7, 6, 9, 2, 4, 5, 8, 7, 3, 6, 9, 4, 2, 8, 5, 7, 3, 6, 9,
        2, 5, 4, 8, 7, 6, 3, 9, 2, 4, 8, 5, 7, 6, 3, 9, 5, 2, 4, 8, 7, 3, 6, 9,
        2, 5, 4, 8, 7, 3, 6, 9, 5, 2, 4, 8, 7, 3, 6, 9, 2, 5, 4, 8, 7, 3, 6, 9,
        2, 5, 8, 4, 7, 3, 6, 9, 2, 5, 4, 8, 7, 3, 6, 9, 2, 5, 4, 8, 7, 3, 6, 9,
        2, 5, 4, 8, 7, 3, 6, 9, 2, 5, 4, 8, 7, 3, 6, 9, 2, 5, 4, 8, 7, 3, 6, 9,
        2, 5, 4, 8, 7, 3, 6, 9, 2, 5, 4, 8, 7, 3, 6, 9, 2, 5, 4, 8, 7, 3, 6, 9,
        2, 5, 4, 8, 7, 3, 6, 9, 2, 5, 4, 8, 7, 3, 6, 9, 2, 5, 4, 8, 7, 3, 6, 9,
        2, 5, 4, 8, 7, 3, 6, 9,
      ],
      [
        9, 4, 2, 7, 5, 8, 3, 6, 9, 2, 4, 7, 5, 8, 6, 3, 9, 4, 2, 7, 8, 5, 6, 3,
        9, 7, 4, 2, 8, 5, 6, 3, 7, 9, 4, 2, 8, 5, 6, 3, 7, 9, 4, 2, 8, 5, 6, 3,
        7, 9, 4, 2, 8, 5, 6, 3, 7, 9, 4, 2, 8, 5, 6, 3, 7, 9, 4, 2, 8, 5, 6, 3,
        7, 9, 4, 2, 8, 5, 6, 3, 7, 9, 4, 2, 8, 5, 6, 3, 7, 9, 4, 2, 8, 5, 6, 3,
        7, 9, 4, 2, 8, 5, 6, 3, 7, 9, 4, 2, 8, 5, 6, 3, 7, 9, 4, 2, 8, 5, 6, 3,
        7, 9, 4, 2, 8, 5, 6, 3, 7, 9, 4, 2, 8, 5, 6, 3, 7, 9, 4, 2, 8, 5, 6, 3,
        7, 9, 4, 2, 8, 5, 6, 3, 7, 9, 4, 2, 8, 5, 6, 3, 7, 9, 4, 2, 8, 5, 6, 3,
        7, 9, 4, 2, 8, 5, 6, 3, 7, 9, 4, 2, 8, 5, 6, 3, 7, 9, 4, 2, 8, 5, 6, 3,
        7, 9, 4, 2, 8, 5, 6, 3,
      ],
      [
        3, 8, 6, 2, 9, 4, 7, 5, 3, 6, 8, 2, 9, 5, 7, 4, 3, 8, 6, 2, 9, 5, 7, 4,
        3, 6, 8, 2, 9, 5, 7, 4, 3, 6, 8, 2, 9, 5, 7, 4, 3, 6, 8, 2, 9, 5, 7, 4,
        3, 6, 8, 2, 9, 5, 7, 4, 3, 6, 8, 2, 9, 5, 7, 4, 3, 6, 8, 2, 9, 5, 7, 4,
        3, 6, 8, 2, 9, 5, 7, 4, 3, 6, 8, 2, 9, 5, 7, 4, 3, 6, 8, 2, 9, 5, 7, 4,
        3, 6, 8, 2, 9, 5, 7, 4, 3, 6, 8, 2, 9, 5, 7, 4, 3, 6, 8, 2, 9, 5, 7, 4,
        3, 6, 8, 2, 9, 5, 7, 4, 3, 6, 8, 2, 9, 5, 7, 4, 3, 6, 8, 2, 9, 5, 7, 4,
        3, 6, 8, 2, 9, 5, 7, 4, 3, 6, 8, 2, 9, 5, 7, 4, 3, 6, 8, 2, 9, 5, 7, 4,
        3, 6, 8, 2, 9, 5, 7, 4, 3, 6, 8, 2, 9, 5, 7, 4, 3, 6, 8, 2, 9, 5, 7, 4,
        3, 6, 8, 2, 9, 5, 7, 4,
      ],
    ];

    let shuffledMultipliers;
    if (selectedTables.length === 1) {
      // Pick a random preloaded list
      const randomIndex = Math.floor(Math.random() * preloadedLists.length);
      shuffledMultipliers = [...preloadedLists[randomIndex]];

      // Log which list is used
      console.log(
        "Single table selected → Using preloaded multiplier list:",
        shuffledMultipliers
      );
    } else {
      const multiplierPool = mode === "Normal" ? [2, 3, 4, 5] : [6, 7, 8, 9];
      shuffledMultipliers = shuffle(multiplierPool);
    }

    let multiplierIndex = 0;

    while (tList.length < listLength) {
      const shuffledTables = shuffle(selectedTables);
      for (let table of shuffledTables) {
        if (selectedTables.length === 1 || table !== previousTable) {
          tList.push(table);
          mList.push(shuffledMultipliers[multiplierIndex]);
          multiplierIndex++;

          // Cycle through multiplier list
          if (multiplierIndex >= shuffledMultipliers.length) {
            if (selectedTables.length === 1) {
              // Repeat the same preloaded list
              multiplierIndex = 0;
            } else {
              // Shuffle for multiple tables
              const multiplierPool =
                mode === "Normal" ? [2, 3, 4, 5] : [6, 7, 8, 9];
              shuffledMultipliers = shuffle(multiplierPool);
              multiplierIndex = 0;
            }
          }

          previousTable = table;
        }
        if (tList.length >= listLength) break;
      }
    }

    setTableList(tList);
    setMultiplierList(mList);

    console.log("Table List:", tList);
    console.log("Multiplier List:", mList);

    // First question
    setCurrentTable(tList[0]);
    setNum(mList[0]);
  };

  const handleSubmit = () => {
    const isCorrect = parseInt(answer) === currentTable * num;
    if (isCorrect) setCorrectCount((prev) => prev + 1);
    else setIncorrectCount((prev) => prev + 1);

    setHistory((prev) => [
      ...prev,
      {
        table: currentTable,
        num,
        answer: parseInt(answer),
        correctAnswer: currentTable * num,
        correct: isCorrect,
      },
    ]);

    setMessage(
      isCorrect ? "✅ Correct!" : `❌ Wrong! Correct: ${currentTable * num}`
    );

    // REMOVED: answerInputRef.current?.blur(); (This was hiding the keyboard)

    setAnswer("");

    // Move to next question
    const nextIndex = currentIndex + 1;
    if (nextIndex < tableList.length) {
      setCurrentIndex(nextIndex);
      setCurrentTable(tableList[nextIndex]);
      setNum(multiplierList[nextIndex]);

      // ADDED: Force focus back to input to keep keyboard active
      // We use a tiny timeout to ensure the DOM has cleared the value first
      setTimeout(() => {
        answerInputRef.current?.focus();
      }, 10);
    } else {
      endExam();
    }
  };

  useEffect(() => {
    if (started) {
      // Focus immediately when the game starts
      answerInputRef.current?.focus();
    }
  }, [started]);

  const handleReset = () => {
    setStarted(false);
    setAnswer("");
    setMessage("");
    setSelectedTables([]);
    setCorrectCount(0);
    setIncorrectCount(0);
    setTimer(selectedTimer);
    setHistory([]);
    setShowResult(false);
    setTableList([]);
    setMultiplierList([]);
    setCurrentIndex(0);
  };

  const endExam = () => {
    clearInterval(timerRef.current);
    setStarted(false);
    setShowResult(true);
  };

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60)
      .toString()
      .padStart(2, "0");
    const s = (seconds % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  const start = 12;
  const total_tables = 18;

  return (
    /* MAIN WRAPPER: Fixed height based on 70px header and 50px footer */
    <div className="h-[calc(100dvh-72px-40px)] w-full relative overflow-hidden font-sans flex justify-center items-center bg-[#f8fafc] touch-none pb-2">
      {/* 1. Texture Layer */}
      <div
        className="absolute inset-0 z-0 opacity-[0.05]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 86c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zm66 3c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zm-46-45c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zm54 24c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM58 80c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zm-2-54c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM30 52c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zm60 0c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM10 48c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zm50 0c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM22 10c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zm60 0c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%2394a3b8' fill-opacity='1' fill-rule='evenodd'/%3E%3C/svg%3E")`,
        }}
      ></div>

      {/* 2. Soft Background Glows */}
      <div className="absolute top-[10%] left-[5%] w-[30%] h-[40%] bg-orange-200/30 blur-[120px] rounded-full z-0"></div>
      <div className="absolute bottom-[10%] right-[5%] w-[30%] h-[40%] bg-purple-200/20 blur-[120px] rounded-full z-0"></div>

      <div className="relative z-10 max-w-6xl w-full h-full max-h-[850px] lg:grid lg:grid-cols-[380px_1fr] gap-6 px-4 py-4 md:py-6">
        {/* LEFT PANEL: CONFIGURATION */}
        <div
          className={`
    bg-white/80 backdrop-blur-md rounded-[2rem] p-4 md:p-6 shadow-2xl shadow-slate-200/60 border border-white/50
    flex flex-col min-h-0 overflow-hidden
    /* Responsive margins and height to ensure gap from header/footer */
    max-h-[85dvh] my-auto
    ${started || showResult ? "hidden" : "flex"}
    lg:flex lg:max-h-full
  `}
        >
          {/* Header: Fixed size */}
          <div className="mb-3 shrink-0">
            <h2 className="text-lg md:text-xl font-black text-slate-800 tracking-tight">
              Practice Setup
            </h2>
            <p className="text-slate-500 text-[10px] md:text-xs">
              Configure your session
            </p>
          </div>

          {/* TABLE SELECTION: This area takes all remaining space and scrolls */}
          <div className="mb-4 flex flex-col min-h-0 overflow-hidden">
            <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2 block shrink-0">
              Select Tables
            </label>
            {/* 'scrollbar-hide' class added to remove visual scrollbar */}
            <div className="grid grid-cols-6 gap-2 pr-1 overflow-y-auto flex-grow pb-1 scrollbar-hide">
              {Array.from({ length: total_tables }).map((_, i) => {
                const tableNumber = start + i;
                const isSelected = selectedTables.includes(tableNumber);
                return (
                  <button
                    key={i}
                    onClick={() => toggleTable(tableNumber)}
                    disabled={started}
                    className={`aspect-square rounded-xl text-xs font-bold transition-all duration-200 border-2
          ${
            isSelected
              ? "bg-orange-500 border-orange-300 text-white shadow-lg"
              : "bg-white border-slate-100 text-slate-600 hover:border-orange-200"
          } ${started ? "opacity-40 cursor-not-allowed" : "active:scale-90"}`}
                  >
                    {tableNumber}
                  </button>
                );
              })}
            </div>
          </div>

          {/* SETTINGS GROUP: Fixed at bottom */}
          <div className="space-y-4 shrink-0 border-t border-slate-100/50 pt-4">
            <div>
              <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2 block">
                Difficulty
              </label>
              <div className="flex p-1 bg-slate-100/50 rounded-xl">
                {["Normal", "Hard"].map((m) => (
                  <button
                    key={m}
                    onClick={() => setMode(m)}
                    disabled={started}
                    className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${
                      mode === m
                        ? "bg-white text-orange-600 shadow-sm"
                        : "text-slate-500"
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2 block">
                Duration
              </label>
              <div className="flex gap-2">
                {[120, 300, 600].map((time) => (
                  <button
                    key={time}
                    onClick={() => setSelectedTimer(time)}
                    disabled={started}
                    className={`flex-1 py-1.5 rounded-xl text-xs font-bold border-2 transition-all ${
                      selectedTimer === time
                        ? "border-orange-600 bg-orange-50 text-orange-700"
                        : "border-slate-100 text-slate-500"
                    }`}
                  >
                    {time / 60}m
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Footer: Fixed at bottom */}
          {/* Footer Actions */}
          <div className="mt-5 space-y-2 shrink-0">
            <button
              onClick={startPractice}
              /* DISABLED LOGIC: Disable if session is running OR no tables are picked */
              disabled={started || selectedTables.length === 0}
              className={`
      w-full py-3 rounded-2xl font-bold shadow-xl transition-all duration-200
      ${
        started || selectedTables.length === 0
          ? "bg-slate-200 text-slate-400 cursor-not-allowed shadow-none"
          : "bg-orange-600 text-white hover:bg-orange-650 active:scale-95 cursor-pointer"
      }
    `}
            >
              {started ? "Session Running..." : "Start Session"}
            </button>

            <button
              onClick={handleReset}
              disabled={started}
              className="w-full py-1 text-slate-400 text-[10px] font-semibold hover:text-red-500 disabled:opacity-30 disabled:hover:text-slate-400 cursor-pointer"
            >
              Reset Preferences
            </button>
          </div>
        </div>

        {/* RIGHT PANEL: GAMEPLAY */}
        <div
          className={`relative h-full ${
            started || showResult ? "block" : "hidden"
          } lg:block`}
        >
          <div className="absolute inset-0 bg-orange-500/5 rounded-[2.5rem] blur-2xl transform translate-y-4"></div>
          <div className="relative h-full bg-white rounded-[2.5rem] p-6 md:p-8 shadow-xl border border-slate-100 flex flex-col justify-center overflow-hidden">
            {started ? (
              <div className="max-w-md mx-auto w-full">
                {selectedTables.length > 0 && (
                  <div className="text-center mb-4 text-sm font-semibold text-orange-700">
                    <span className="font-bold">Selected Tables:</span>{" "}
                    {selectedTables.join(", ")}
                  </div>
                )}
                <div className="flex justify-between items-center mb-6">
                  <div className="px-4 py-1.5 bg-orange-50 rounded-full">
                    <span className="text-orange-600 font-bold text-md uppercase tracking-widest">
                      ⏱ {formatTime(timer)}
                    </span>
                  </div>
                  <div className="flex gap-3 font-mono">
                    <div className="text-md font-bold text-emerald-500">
                      ✓ {correctCount}
                    </div>
                    <div className="text-md font-bold text-rose-400">
                      ✕ {incorrectCount}
                    </div>
                  </div>
                </div>

                <div className="text-center mb-6">
                  <div className="text-5xl md:text-6xl font-black text-slate-800 tracking-tighter">
                    {currentTable} <span className="text-orange-500">×</span>{" "}
                    {num}
                  </div>
                </div>

                <input
                  ref={answerInputRef}
                  type="number"
                  inputMode="numeric"
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value)}
                  placeholder="?"
                  className="w-full bg-slate-50 text-center text-5xl font-bold py-5 rounded-3xl focus:ring-4 focus:ring-orange-100 placeholder:text-slate-200 mb-6"
                />

                {message && (
                  <div
                    className={`text-center mb-4 font-bold ${
                      message.includes("Correct")
                        ? "text-emerald-500"
                        : "text-rose-500"
                    }`}
                  >
                    {message}
                  </div>
                )}

                <div className="flex gap-4">
                  <button
                    onClick={handleSubmit}
                    className="flex-[2] py-4 rounded-2xl bg-orange-600 text-white font-black text-lg shadow-lg"
                  >
                    Submit
                  </button>
                  <button
                    onClick={endExam}
                    className="flex-1 py-4 rounded-2xl bg-rose-50 text-rose-500 font-bold"
                  >
                    End
                  </button>
                </div>
              </div>
            ) : showResult ? (
              <div className="max-w-3xl mx-auto w-full h-full flex flex-col justify-between text-center">
                {!showDetails ? (
                  <div className="flex-grow flex flex-col justify-center">
                    <div className="mb-4">
                      <p className="text-slate-400 text-xs mb-1 camelcase">
                        Session End
                      </p>
                      <h2 className="text-2xl font-black text-slate-800">
                        {history.length > 0
                          ? history[history.length - 1].question
                          : "Finished!"}
                      </h2>
                    </div>
                    <div className="mb-4">
                      <div className="w-16 h-16 bg-orange-50 rounded-full flex items-center justify-center mx-auto">
                        <span className="text-2xl">🏁</span>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div className="bg-emerald-50 rounded-2xl py-4">
                        <p className="text-emerald-600 text-xs font-bold uppercase">
                          Correct
                        </p>
                        <p className="text-3xl font-black text-emerald-600">
                          {correctCount}
                        </p>
                      </div>
                      <div className="bg-rose-50 rounded-2xl py-4">
                        <p className="text-rose-500 text-xs font-bold uppercase">
                          Incorrect
                        </p>
                        <p className="text-3xl font-black text-rose-500">
                          {incorrectCount}
                        </p>
                      </div>
                    </div>
                    <div className="mb-6">
                      <p className="text-slate-500 text-xs uppercase font-bold">
                        Accuracy
                      </p>
                      <p className="text-3xl font-black text-orange-600">
                        {(
                          (correctCount /
                            Math.max(correctCount + incorrectCount, 1)) *
                          100
                        ).toFixed(1)}
                        %
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="flex-grow flex flex-col min-h-0 py-2">
                    <p className="text-slate-400 text-sm mb-2">
                      Detailed Analysis
                    </p>
                    <div className="bg-slate-50 rounded-3xl p-4 overflow-y-auto flex-grow mb-4 border border-slate-100">
                      {history.map((q, idx) => (
                        <div
                          key={idx}
                          className="mb-3 last:mb-0 p-3 rounded-xl bg-white border border-slate-100 shadow-sm text-left"
                        >
                          <p className="font-bold text-slate-800 text-sm">
                            Q{idx + 1}. {q.table} x {q.num}
                          </p>
                          <p
                            className={`text-xs font-bold ${
                              q.correct ? "text-emerald-600" : "text-rose-600"
                            }`}
                          >
                            Your Answer: {q.answer ?? "N/A"}
                          </p>
                          <p className="text-xs text-slate-500">
                            Correct: {q.correctAnswer}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex gap-4 mt-auto">
                  <button
                    onClick={() => setShowDetails((prev) => !prev)}
                    className="flex-1 py-4 rounded-2xl bg-slate-100 text-slate-700 font-black text-md"
                  >
                    {showDetails ? "Hide Stats" : "Show Details"}
                  </button>
                  <button
                    onClick={handleReset}
                    className="flex-1 py-4 rounded-2xl bg-orange-600 text-white font-black text-md shadow-lg"
                  >
                    New Session
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center space-y-4">
                <div className="w-20 h-20 bg-orange-50 rounded-full flex items-center justify-center mx-auto">
                  <span className="text-3xl">⚡</span>
                </div>
                <h3 className="text-2xl font-black text-slate-800">
                  Ready to start?
                </h3>
                <p className="text-slate-400 text-sm max-w-[280px] mx-auto">
                  Select tables and duration to begin your practice.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Tables;
