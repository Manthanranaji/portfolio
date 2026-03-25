import Navbar from "./navbar";
import Link from "next/link";
import useReveal from "../hooks/Reveal";
import Footer from "./footer";

const sites = [
  {
    key: "cafe",
    title: "Plate & Palettes",
    description: "A demo cafe site that attracts customers with a modern, clean design.",
    link: "https://plate-and-palletes.vercel.app",
  },
  {
    key: "startup",
    title: "MR Legacies",
    description: "A modern tech-forward startup website with clean UI/UX.",
    link: "https://mrlegacies-official.vercel.app",
  }
];

function Logo({ className, style }) { 
  return ( 
    <svg style={style} className={className} viewBox="0 0 140 140" xmlns="http://www.w3.org/2000/svg"> 

      <rect x="10" y="10" width="120" height="120" rx="16" fill="#0D0D0D"/> 
      <rect x="10" y="10" width="120" height="26" rx="16" fill="#111111"/> 

      <circle cx="28" cy="23" r="4" fill="#FF5F56"/> 
      <circle cx="42" cy="23" r="4" fill="#FFBD2E"/> 
      <circle cx="56" cy="23" r="4" fill="#27C93F"/> 

      <rect x="10" y="36" width="120" height="2" fill="#10B981"/>

      <text 
        x="50%" 
        y="78" 
        textAnchor="middle" 
        fill="#E5E7EB" 
        fontSize="32" 
        fontFamily="monospace"
      >
        {"</>"} 
      </text> 

    </svg> 
  ); 
}

// ✅ NEW COMPONENT (fixes hook issue)
function SiteCard({ site }) {
  const ref = useReveal();

  return (
    <div 
      ref={ref} 
      className="opacity-0 bg-[#F5F3EE] border border-[#E8E4DE] hover:border-[#D4D3FF] transition py-8 px-8 rounded-xl flex flex-col gap-3"
    >
      <h3 className="text-2xl font-playfair font-bold text-[#1A1A2E]">
        {site.title}
      </h3>

      <p className="text-base font-body text-[#6B6B7B] leading-relaxed flex-1">
        {site.description}
      </p>

      <Link
        href={site.link}
        target="_blank"
        rel="noopener noreferrer"
        className="text-sm text-[#6C63FF] font-medium font-body hover:underline w-fit mt-2"
      >
        Visit site →
      </Link>
    </div>
  );
}

export default function Home() {
  const r = 150;

  return (
    <div className="min-h-screen w-full bg-[#FFFEFB]">
      <Navbar />

      {/* HERO SECTION */}
      <div className="py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">

          <div className="flex flex-col md:flex-row items-center justify-between gap-12">

            {/* LEFT */}
            <div className="flex-1 max-w-xl">

              <div className="opacity-0 inline-block bg-[#EDEDFF] rounded-full px-4 py-1 animate-fadeInUp border border-[#D4D3FF] mb-6 md:mb-12">
                <p className="text-sm text-[#6C63FF] font-medium font-body">
                  Available for freelance
                </p>
              </div>

              <h1 
                style={{ animationDelay: `${r * 2}ms` }}
                className="opacity-0 text-5xl md:text-8xl text-[#1A1A2E] animate-fadeInUp font-extrabold font-playfair leading-none tracking-tight mb-4 md:mb-8"
              >
                Manthan
              </h1>

              <p 
                style={{ animationDelay: `${r * 3}ms` }}
                className="opacity-0 animate-fadeInUp text-[#6B6B7B] font-body text-sm md:text-xl max-w-lg leading-relaxed mb-10"
              >
                15-year-old Next.js + Tailwind freelancer. I build fast, modern websites — clean code, no CMS, no shortcuts.
              </p>

              <div 
                style={{ animationDelay: `${r * 4}ms` }}
                className="flex items-center gap-6 opacity-0 animate-fadeInUp"
              >
                <Link 
                  href="/about"
                  className="bg-[#6C63FF] text-white font-body font-medium px-6 py-3 rounded-lg hover:bg-[#5A52E0] transition"
                >
                  Hire Me
                </Link>

                <p className="text-[#6B6B7B] font-body text-sm">
                  See my work ↓
                </p>
              </div>

            </div>

            {/* RIGHT */}
            <div className="hidden md:flex flex-1 justify-center items-center">
              <Logo 
                style={{ animationDelay: `${r * 7}ms` }}
                className="opacity-0 animate-fadeInUp w-64 h-64 hover:scale-105 transition-transform duration-300"
              />
            </div>

          </div>

          {/* WORK SECTION */}
          <div id="work" className="grid grid-cols-1 gap-6 mt-24 md:mt-32">
            {sites.map((site) => (
              <SiteCard key={site.key} site={site} />
            ))}
          </div>

        </div>
      </div>
      <Footer/>
    </div>
  );
}