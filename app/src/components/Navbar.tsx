import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full bg-slate-900/90 border-b border-slate-700 backdrop-blur-sm z-50">
      <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-blue-500"></h1>
        <ul className="flex gap-6 text-sm font-medium">
          <li><Link href="#home" className="hover:text-blue-500 transition">Home</Link></li>
          <li><Link href="#projects" className="hover:text-blue-500 transition">Work</Link></li>
          <li><Link href="#about" className="hover:text-blue-500 transition">About</Link></li>
          <li><Link href="#contact" className="hover:text-blue-500 transition">Contact</Link></li>
          <li>
            <a
              href="/resume"
              download="Rovic_Cortes_Resume.pdf"
              className="hover:text-blue-500 transition cursor-pointer"
            >
              Resume
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}