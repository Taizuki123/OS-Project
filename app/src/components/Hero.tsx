import Link from 'next/link';

export default function Hero() {
  return (
    <section id="home" className="h-screen flex flex-col justify-center items-center text-center px-4 pt-16">
      
      {/* Profile Image */}
      <div className="w-32 h-32 bg-slate-700 rounded-full mb-6 border-4 border-blue-500 overflow-hidden shadow-xl shadow-blue-500/20">
        <img 
          src="https://scontent.fceb1-3.fna.fbcdn.net/v/t39.30808-6/476644002_1676153103311556_291920033689065087_n.jpg?_nc_cat=103&ccb=1-7&_nc_sid=6ee11a&_nc_eui2=AeE4hGOlTGK02AHW8lyQdc4mXsqCX6KGMkBeyoJfooYyQFiHuRLP7O3DDsA4vDxo74v9ZDYnMBCVE5Q6ZWvFS6R7&_nc_ohc=cLnBk_1YblIQ7kNvwGvvVqA&_nc_oc=AdkfbM5TJNDtRTLJxuCGyWwbpHjoqLHmXk8iTKNCzOu0-8omVCroJO8P9Me0Xl4NFD8&_nc_zt=23&_nc_ht=scontent.fceb1-3.fna&_nc_gid=0n8ldqh0qOPnV_tc8NfsrA&oh=00_Afg_NdaxISgeC0fhHTZR7suLqF37_EE-QwD5a4gy2v69kw&oe=693192C0" 
          alt="Profile" 
          className="w-full h-full object-cover" 
        />
      </div>
      
      <h1 className="text-4xl md:text-6xl font-bold mb-4 text-white">
        Hello, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600">Rovic Cortes</span>
      </h1>
      
      <p className="text-lg text-slate-400 max-w-xl mb-8 leading-relaxed">
        A Creative Developer building digital products that solve real problems with clean code.
      </p>
      
      <div className="flex gap-4">
        {/* Link to Projects */}
        <Link 
          href="#projects" 
          className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-bold transition shadow-lg shadow-blue-500/25"
        >
          View My Work
        </Link>
        
        {/* --- DOWNLOAD RESUME BUTTON --- */}
        {/* This looks for 'resume.pdf' in your public folder */}
        <a 
          href="/resume.pdf"        
          download="Rovic_Cortes_Resume.pdf" // This forces the browser to download it
          className="px-6 py-3 bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 rounded-lg font-bold transition flex items-center gap-2 group cursor-pointer"
        >
          {/* Download Icon */}
          <svg className="w-5 h-5 group-hover:text-blue-400 transition" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
          </svg>
          Download CV
        </a>
      </div>
    </section>
  );
}