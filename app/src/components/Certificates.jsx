import Image from 'next/image';

const certificates = [
  {
    title: "Meta Front-End Developer",
    issuer: "Coursera",
    date: "2024",
    image: null, 
    link: "https://coursera.org"
  },
  {
    title: "JavaScript Algorithms",
    issuer: "FreeCodeCamp",
    date: "2023",
    image: null,
    link: "https://freecodecamp.org"
  },
  {
    title: "AWS Cloud Practitioner",
    issuer: "Amazon Web Services",
    date: "2023",
    image: null,
    link: "https://aws.amazon.com"
  },
  {
    title: "FreeCodeCamp Cert",
    issuer: "freecodecamp",
    date: "2023",
    image: null,
    link: "https://www.freecodecamp.org/certification/fcc878ce8ff-8af3-499c-b5d4-e2b7f6e80926/responsive-web-design"
  }
];

export default function Certificates() {
  return (
    <section id="certificates" className="py-20 px-4 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold text-center mb-12 text-blue-500">
        Certifications
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {certificates.map((cert, index) => (
          <a 
            key={index}
            href={cert.link}
            target="_blank" 
            rel="noopener noreferrer"
            className="group relative block h-full"
          >
            {/* Retro Glow Effect */}
            <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg opacity-0 group-hover:opacity-75 transition duration-500 blur"></div>
            
            <div className="relative bg-slate-900/80 backdrop-blur-md border border-slate-700/50 p-6 rounded-lg h-full flex flex-col items-center text-center transition hover:-translate-y-1">
              
              <div className="w-16 h-16 mb-4 bg-slate-800 rounded-full flex items-center justify-center border border-slate-700 text-3xl group-hover:border-blue-500/50 transition">
                {cert.image ? (
                   <Image src={cert.image} alt={cert.title} width={40} height={40} />
                ) : (
                   <span>📜</span>
                )}
              </div>

              <h3 className="font-bold text-white mb-1 group-hover:text-blue-400 transition">
                {cert.title}
              </h3>
              
              <p className="text-sm text-slate-400 mb-2">
                {cert.issuer}
              </p>
              
              <span className="text-xs text-slate-500 font-mono border border-slate-800 bg-slate-950/50 px-2 py-1 rounded">
                Issued: {cert.date}
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}