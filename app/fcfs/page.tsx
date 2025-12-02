"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

interface Process {
  id: number;
  arrivalTime: number;
  burstTime: number;
  startTime: number;
  completionTime: number;
  turnaroundTime: number;
  waitingTime: number;
}

export default function FCFSPage() {

  const [queue, setQueue] = useState<Process[]>([]);
  const [arrivalInput, setArrivalInput] = useState<string>("");
  const [burstInput, setBurstInput] = useState<string>("");
  const [error, setError] = useState<string>("");
  const [mounted, setMounted] = useState<boolean>(false);

  useEffect(() => setMounted(true), []);


  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const arrivals = arrivalInput.trim().split(/[\s,]+/).map(Number);
    const bursts = burstInput.trim().split(/[\s,]+/).map(Number);

    if (arrivals.some(isNaN) || bursts.some(isNaN)) {
      setError("Please enter valid numbers only.");
      return;
    }
    if (arrivals.length !== bursts.length) {
      setError(`Mismatch: You entered ${arrivals.length} Arrival Times but ${bursts.length} Burst Times.`);
      return;
    }
    if (arrivals.length === 0) {
      setError("Please enter at least one process.");
      return;
    }

    const rawProcesses: Process[] = arrivals.map((at, index) => ({
      id: index + 1,
      arrivalTime: at,
      burstTime: bursts[index],
      startTime: 0,
      completionTime: 0,
      turnaroundTime: 0,
      waitingTime: 0,
    }));

    const sortedProcesses = rawProcesses.sort((a, b) => a.arrivalTime - b.arrivalTime);

    let currentTime = 0;
    
    const solvedQueue = sortedProcesses.map((p) => {
      const start = Math.max(currentTime, p.arrivalTime);
      const completion = start + p.burstTime;
      const turnaround = completion - p.arrivalTime;
      const waiting = turnaround - p.burstTime;

      currentTime = completion;

      return {
        ...p,
        startTime: start,
        completionTime: completion,
        turnaroundTime: turnaround,
        waitingTime: waiting,
      };
    });

    setQueue(solvedQueue);
  };

  const handleReset = () => {
    setQueue([]);
    setArrivalInput("");
    setBurstInput("");
    setError("");
  };


  const avgWait = queue.length > 0 
    ? (queue.reduce((acc, p) => acc + p.waitingTime, 0) / queue.length).toFixed(2) 
    : "0";
    
  const avgTurnaround = queue.length > 0 
    ? (queue.reduce((acc, p) => acc + p.turnaroundTime, 0) / queue.length).toFixed(2) 
    : "0";

  if (!mounted) return null;

  return (
    <main className="min-h-screen bg-slate-950 text-white p-4 md:p-8 font-sans">
      <div className="max-w-6xl mx-auto mb-8">
        <Link href="/" className="text-blue-400 hover:text-blue-300 text-sm font-bold transition">
          ← Back to Portfolio
        </Link>
        <h1 className="text-4xl font-bold mt-2">FCFS Scheduling</h1>
        <p className="text-slate-400 mt-2">
          Enter multiple processes separated by spaces.
        </p>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 shadow-lg sticky top-6">
            <h2 className="text-xl font-bold mb-4 text-blue-500">Bulk Input</h2>
            
            <form onSubmit={handleCalculate} className="flex flex-col gap-5">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                  Arrival Times
                </label>
                <input 
                  type="text" 
                  value={arrivalInput}
                  onChange={(e) => setArrivalInput(e.target.value)}
                  placeholder="e.g. 0 1 2 3"
                  className="w-full bg-slate-800 border border-slate-700 p-3 rounded text-white focus:border-blue-500 outline-none font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                  Burst Times
                </label>
                <input 
                  type="text" 
                  value={burstInput}
                  onChange={(e) => setBurstInput(e.target.value)}
                  placeholder="e.g. 5 3 8 6"
                  className="w-full bg-slate-800 border border-slate-700 p-3 rounded text-white focus:border-blue-500 outline-none font-mono"
                />
              </div>

              {error && (
                <div className="bg-red-900/30 border border-red-800 text-red-200 text-sm p-3 rounded">
                  ⚠️ {error}
                </div>
              )}

              <div className="flex gap-3 pt-2">
                <button type="submit" className="flex-1 bg-blue-600 hover:bg-blue-500 text-white py-3 rounded-lg font-bold transition">
                  Calculate
                </button>
                <button type="button" onClick={handleReset} className="px-5 bg-slate-800 hover:bg-slate-700 text-slate-300 py-3 rounded-lg font-bold transition">
                  Reset
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-8">
          {queue.length > 0 ? (
            <>
              <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 shadow-xl overflow-x-auto">
                <h3 className="text-xs font-bold uppercase text-slate-500 mb-6">Gantt Chart</h3>
                
                <div className="flex min-w-[300px] h-16 rounded-lg overflow-hidden ring-2 ring-slate-800">
                  {queue.map((p, i) => (
                    <div 
                      key={i}
                      style={{ flexGrow: p.burstTime }}
                      className="relative bg-blue-600 border-r border-slate-900/50 flex items-center justify-center group hover:bg-blue-500 transition cursor-help"
                    >
                      <span className="text-sm font-bold text-white z-10">P{p.id}</span>
                      
                      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 bg-black/90 text-[10px] p-1 rounded pointer-events-none whitespace-nowrap z-20">
                        Burst: {p.burstTime}
                      </div>

                      <div className="absolute bottom-0 left-0 text-[10px] bg-slate-950/80 px-1 text-slate-300 transform translate-y-full">
                        {p.startTime}
                      </div>
                      {i === queue.length - 1 && (
                        <div className="absolute bottom-0 right-0 text-[10px] bg-slate-950/80 px-1 text-slate-300 transform translate-y-full">
                          {p.completionTime}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
                <div className="h-6"></div>
              </div>

              <div className="bg-slate-900 rounded-xl border border-slate-800 shadow-xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-800/50 text-xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-700">
                        <th className="p-4">Process</th>
                        <th className="p-4">Arrival</th>
                        <th className="p-4">Burst</th>
                        <th className="p-4 text-blue-400">Turnaround</th>
                        <th className="p-4 text-emerald-400">Waiting</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800">
                      {queue.map((p) => (
                        <tr key={p.id} className="hover:bg-slate-800/30 transition">
                          <td className="p-4 font-bold text-white">P{p.id}</td>
                          <td className="p-4 text-slate-300">{p.arrivalTime}</td>
                          <td className="p-4 text-slate-300">{p.burstTime}</td>
                          <td className="p-4 text-blue-400 font-mono">{p.turnaroundTime}</td>
                          <td className="p-4 text-emerald-400 font-mono">{p.waitingTime}</td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot className="bg-slate-800/30 border-t border-slate-800">
                      <tr>
                        <td colSpan={3} className="p-4 text-right text-xs font-bold uppercase text-slate-500">Averages:</td>
                        <td className="p-4 font-bold text-blue-400">{avgTurnaround}</td>
                        <td className="p-4 font-bold text-emerald-400">{avgWait}</td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
              </div>
            </>
          ) : (
            <div className="h-full flex flex-col items-center justify-center bg-slate-900/50 border border-dashed border-slate-800 rounded-xl p-12 text-center text-slate-500">
              <p className="text-lg mb-2">Ready to Calculate</p>
              <p className="text-sm max-w-xs">
                Enter multiple processes separated by spaces.
              </p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}