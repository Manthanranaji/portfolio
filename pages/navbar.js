import Link from "next/link";

export default function Navbar() {
  return (
    <div className="z-50 sticky top-0 w-full bg-[#F5F3EE]/30 backdrop-blur-lg border-b border-[#E8E4DE] flex justify-between items-center px-6 md:px-28 py-5">
      <Link href="/" className="font-playfair font-bold text-[#1A1A2E] text-lg tracking-tight">
        Manthan
      </Link>
      <Link href="/about" className="bg-[#6C63FF] hover:bg-[#5A52E0] transition-colors px-5 py-2 rounded-lg text-white font-body text-sm font-medium hover:bg-[#5A52E0] transition">
        Hire Me
      </Link>
    </div>
  );
}