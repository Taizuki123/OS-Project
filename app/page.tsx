import Navbar from "@/app/src/components/Navbar";
import Hero from "@/app/src/components/Hero";
import Projects from "@/app/src/components/Projects";
import Certificates from "@/app/src/components/Certificates";
export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar />

      <Hero />

      <Projects />

      <Certificates />

      <section id="about" className="py-20 bg-slate-900 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6 text-blue-500">About Me</h2>
          <p className="text-lg text-slate-300 leading-relaxed">
            I started my journey tinkering with code in my dorm room.
            Now, I build accessible, pixel-perfect web experiences.
            I specialize in <strong>React, TypeScript, and Next.js</strong>.
          </p>
        </div>
      </section>

   
      <footer id="contact" className="py-16 px-4 bg-slate-950 border-t border-slate-800">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-8 text-blue-500">Get In Touch</h2>
          <p className="text-slate-400 mb-8 max-w-lg mx-auto">
            I am currently open for freelance opportunities and full-time roles.
            Whether you have a question or just want to say hi, I'll try my best to get back to you!
          </p>

          <div className="flex justify-center gap-8 mb-12">
            
          
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=rovicortes143@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center gap-2 hover:text-blue-400 transition"
            >
              <div className="p-4 bg-slate-900 rounded-full border border-slate-800 group-hover:border-blue-500 transition">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
              </div>
              <span className="text-xs font-bold uppercase tracking-wider">Email</span>
            </a>

   
            <a
              href="https://github.com/Taizuki123"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center gap-2 hover:text-blue-400 transition"
            >
              <div className="p-4 bg-slate-900 rounded-full border border-slate-800 group-hover:border-blue-500 transition">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg>
              </div>
              <span className="text-xs font-bold uppercase tracking-wider">GitHub</span>
            </a>


            <a
              href="https://linkedin.com/in/rovic-cortes-3a4910398/"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center gap-2 hover:text-blue-400 transition"
            >
              <div className="p-4 bg-slate-900 rounded-full border border-slate-800 group-hover:border-blue-500 transition">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>
              </div>
              <span className="text-xs font-bold uppercase tracking-wider">LinkedIn</span>
            </a>

  
            <a
              href="https://facebook.com/Rovicortes2"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center gap-2 hover:text-blue-400 transition"
            >
              <div className="p-4 bg-slate-900 rounded-full border border-slate-800 group-hover:border-blue-500 transition">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" /></svg>
              </div>
              <span className="text-xs font-bold uppercase tracking-wider">Facebook</span>
            </a>

          </div>

          <p className="mt-8 text-sm text-slate-600">&copy; 2024 My Portfolio. Built with Next.js & Tailwind.</p>
        </div>
      </footer>

    </main>
  );
}