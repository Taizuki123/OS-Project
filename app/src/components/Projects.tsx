import Link from 'next/link';
import Image from 'next/image'; 

const projects = [
  {
    title: "E-Commerce Dashboard",
    tech: "React • Node.js",
    desc: "A dashboard allowing clients to track inventory and sales metrics.",
    color: "bg-blue-500",
    link: "https://e-commerce1-swart.vercel.app/",

    image: "/2.png"
  },
  {
    title: "Travel App UI",
    tech: "Figma • Next.js",
    desc: "High-fidelity wireframes and prototype for a travel booking app.",
    color: "bg-purple-500",
    link: "https://dribbble.com",
    image: null 
  },
  {
    title: "FCFS CPU Scheduling",
    tech: "Next • Algorithmss",
    desc: "A live simulation of the First-Come First-Serve operating system scheduling algorithm.",
    color: "bg-emerald-500",
    link: "/fcfs",
    image: "/fcfs-bg.png" 
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-4 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold text-center mb-12 text-blue-500">Featured Projects</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {projects.map((project, index) => {
          const isInternal = project.link.startsWith('/');
          
          return (
            <Link 
              href={project.link} 
              key={index}
              target={isInternal ? "_self" : "_blank"}
              rel={isInternal ? "" : "noopener noreferrer"}
              className="block group"
            >
              <div className="bg-slate-800 rounded-xl overflow-hidden transition duration-300 hover:-translate-y-2 shadow-lg h-full border border-slate-700 group-hover:border-blue-500/50 cursor-pointer flex flex-col">
                
               
                <div className="h-48 w-full relative overflow-hidden bg-slate-900">
                  
                 
                  {project.image ? (
                    <Image 
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover opacity-80 group-hover:opacity-100 transition duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <div className={`h-full w-full ${project.color} opacity-80 flex items-center justify-center group-hover:opacity-100 transition duration-300`}>
                        <span className="text-4xl text-white/50 font-bold group-hover:text-white transition">
                            {project.title.charAt(0)}
                        </span>
                    </div>
                  )}
                  
                </div>
                
          
                <div className="p-6 flex-grow flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start">
                        <h3 className="text-xl font-bold mb-2 group-hover:text-blue-400 transition">{project.title}</h3>
                        <svg className="w-5 h-5 text-slate-500 group-hover:text-blue-400 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition flex-shrink-0 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
                    </div>
                    <span className="text-xs text-blue-400 font-mono mb-4 block">{project.tech}</span>
                    <p className="text-slate-300 text-sm">{project.desc}</p>
                  </div>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}