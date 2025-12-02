"use client";

import React from 'react';
import Link from 'next/link';

export default function ResumePage() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-100 p-4 md:p-8 flex flex-col items-center print:bg-white print:p-0">
      
      {/* --- CONTROLS (Visible on Web, Hidden on PDF) --- */}
      <div className="max-w-4xl w-full mb-6 flex flex-col md:flex-row justify-between items-center gap-4 print:hidden">
        <div className="bg-blue-600 text-white p-4 rounded-lg shadow-lg flex-1 w-full md:w-auto">
          <h2 className="font-bold flex items-center gap-2">
            <span>🖨️</span> Save as PDF
          </h2>
          <p className="text-sm opacity-90 mt-1">
            Click the button, select <strong>"Save as PDF"</strong>, and save to your Desktop.
          </p>
        </div>
        
        <div className="flex gap-3">
          <Link 
            href="/" 
            className="px-6 py-3 bg-white text-slate-700 font-bold rounded-full shadow hover:bg-slate-50 transition"
          >
            ← Back
          </Link>
          <button 
            onClick={handlePrint}
            className="px-6 py-3 bg-blue-600 text-white font-bold rounded-full shadow hover:bg-blue-700 transition flex items-center gap-2"
          >
            Download / Print
          </button>
        </div>
      </div>

      {/* --- RESUME PAPER --- */}
      {/* A4 Dimensions: 210mm x 297mm */}
      <div 
        id="resume-content" 
        className="bg-white text-slate-800 w-full max-w-[210mm] min-h-[297mm] p-8 md:p-[15mm] shadow-2xl rounded-sm print:shadow-none print:w-full print:p-0 print:rounded-none overflow-hidden"
      >
        
        {/* --- HEADER --- */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-end border-b-2 border-slate-800 pb-6 mb-8 gap-4">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold uppercase tracking-wider text-slate-900 leading-none">
              Rovic Cortes
            </h1>
            <p className="text-xl text-blue-600 mt-2 font-semibold tracking-wide">
              Front-End Developer & UI/UX Specialist
            </p>
          </div>
          
          <div className="text-left md:text-right text-sm space-y-1 text-slate-600">
            <a href="mailto:rovicortes143@gmail.com" className="block hover:text-blue-600 transition font-medium">
              📧 rovicortes143@gmail.com
            </a>
            <a href="https://github.com/Taizuki123" target="_blank" className="block hover:text-blue-600 transition font-medium">
              💻 github.com/Taizuki123
            </a>
            <p className="font-medium">📍 Cordova, Cebu, Philippines</p>
          </div>
        </header>

        {/* --- MAIN GRID --- */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          
          {/* --- LEFT COLUMN (4 cols) --- */}
          <div className="md:col-span-4 space-y-8">
            
            {/* SKILLS */}
            <section>
              <h3 className="text-sm font-bold border-b border-slate-300 pb-1 mb-4 uppercase text-slate-400 tracking-widest">
                Technical Skills
              </h3>
              
              <div className="space-y-4">
                <div>
                  <h4 className="font-bold text-slate-800 text-sm mb-2">Languages</h4>
                  <div className="flex flex-wrap gap-2">
                    {['JavaScript', 'TypeScript', 'HTML5', 'CSS3', 'Python'].map(skill => (
                      <span key={skill} className="text-xs bg-slate-100 px-2 py-1 rounded border border-slate-200 print:border-slate-300">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-bold text-slate-800 text-sm mb-2">Frameworks</h4>
                  <div className="flex flex-wrap gap-2">
                    {['React.js', 'Next.js', 'Tailwind CSS', 'Node.js'].map(skill => (
                      <span key={skill} className="text-xs bg-slate-100 px-2 py-1 rounded border border-slate-200 print:border-slate-300">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-bold text-slate-800 text-sm mb-2">Tools</h4>
                  <div className="flex flex-wrap gap-2">
                    {['Git & GitHub', 'VS Code', 'Figma', 'Vercel'].map(skill => (
                      <span key={skill} className="text-xs bg-slate-100 px-2 py-1 rounded border border-slate-200 print:border-slate-300">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* EDUCATION */}
            <section>
              <h3 className="text-sm font-bold border-b border-slate-300 pb-1 mb-4 uppercase text-slate-400 tracking-widest">
                Education
              </h3>
              <div className="mb-2">
                <h4 className="font-bold text-slate-900">BS Computer Science</h4>
                <p className="text-sm text-slate-600 italic">Cebu Technological University</p>
                <div className="flex justify-between items-center mt-1">
                  <span className="text-xs text-white bg-slate-800 px-2 py-0.5 rounded print:text-slate-500 print:bg-transparent print:p-0 print:border print:border-slate-300">
                    2021 - Present
                  </span>
                </div>
              </div>
            </section>

            {/* CERTIFICATIONS */}
            <section>
              <h3 className="text-sm font-bold border-b border-slate-300 pb-1 mb-4 uppercase text-slate-400 tracking-widest">
                Certifications
              </h3>
              <ul className="space-y-3">
                <li className="group">
                  <h4 className="font-bold text-sm group-hover:text-blue-600 transition duration-300">Meta Front-End Dev</h4>
                  <p className="text-xs text-slate-500">Coursera • 2024</p>
                </li>
                <li className="group">
                  <h4 className="font-bold text-sm group-hover:text-blue-600 transition duration-300">JS Algorithms</h4>
                  <p className="text-xs text-slate-500">FreeCodeCamp • 2023</p>
                </li>
                <li className="group">
                  <h4 className="font-bold text-sm group-hover:text-blue-600 transition duration-300">AWS Cloud Practitioner</h4>
                  <p className="text-xs text-slate-500">Amazon Web Services • 2023</p>
                </li>
              </ul>
            </section>

          </div>

          {/* --- RIGHT COLUMN (8 cols) --- */}
          <div className="md:col-span-8 space-y-8">
            
            {/* PROFILE */}
            <section>
              <h3 className="text-sm font-bold border-b border-slate-300 pb-1 mb-4 uppercase text-slate-400 tracking-widest">
                Professional Summary
              </h3>
              <p className="text-sm leading-relaxed text-slate-700 text-justify">
                Creative and detail-oriented Front-End Developer with a passion for building accessible, pixel-perfect web experiences. 
                Specialized in the React ecosystem (Next.js, TypeScript) with a strong foundation in Operating System algorithms and performance optimization. 
                Seeking freelance or full-time opportunities to leverage skills in modern web development to solve real-world problems.
              </p>
            </section>

            {/* PROJECTS */}
            <section>
              <h3 className="text-sm font-bold border-b border-slate-300 pb-1 mb-4 uppercase text-slate-400 tracking-widest">
                Featured Projects
              </h3>
              
              <div className="space-y-6">
                
                {/* Project 1 */}
                <div className="relative pl-4 border-l-2 border-slate-200 hover:border-blue-500 transition duration-300">
                  <div className="flex justify-between items-start flex-wrap gap-2 mb-2">
                    <h4 className="font-bold text-lg text-slate-900">FCFS Bulk Simulator</h4>
                    <span className="text-[10px] uppercase font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded border border-blue-100">
                      Top Project
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 font-mono mb-2">Next.js • TypeScript • Tailwind • Algorithms</p>
                  <ul className="list-disc list-inside text-sm text-slate-700 space-y-1">
                    <li>Engineered a real-time Operating System scheduling simulator for FCFS algorithms.</li>
                    <li>Implemented complex logic to handle bulk inputs and calculate wait/turnaround times instantly.</li>
                    <li>Designed a responsive Gantt Chart visualization using Tailwind CSS grid systems.</li>
                  </ul>
                </div>

                {/* Project 2 */}
                <div className="relative pl-4 border-l-2 border-slate-200 hover:border-blue-500 transition duration-300">
                  <div className="flex justify-between items-start flex-wrap gap-2 mb-2">
                    <h4 className="font-bold text-lg text-slate-900">E-Commerce Dashboard</h4>
                  </div>
                  <p className="text-xs text-slate-500 font-mono mb-2">React • Node.js • MongoDB</p>
                  <ul className="list-disc list-inside text-sm text-slate-700 space-y-1">
                    <li>Built a comprehensive dashboard for inventory management and sales tracking.</li>
                    <li>Optimized data fetching strategies to reduce page load times by 40% using React Query.</li>
                    <li>Implemented secure user authentication and role-based access control.</li>
                  </ul>
                </div>

                {/* Project 3 */}
                <div className="relative pl-4 border-l-2 border-slate-200 hover:border-blue-500 transition duration-300">
                  <div className="flex justify-between items-start flex-wrap gap-2 mb-2">
                    <h4 className="font-bold text-lg text-slate-900">Travel App UI</h4>
                  </div>
                  <p className="text-xs text-slate-500 font-mono mb-2">Figma • UX Research • Prototyping</p>
                  <ul className="list-disc list-inside text-sm text-slate-700 space-y-1">
                    <li>Designed high-fidelity wireframes and interactive prototypes for a travel booking application.</li>
                    <li>Conducted user research to improve navigation flow, resulting in a 20% increase in user engagement during testing.</li>
                  </ul>
                </div>

              </div>
            </section>

          </div>
        </div>
      </div>
    </div>
  );
}