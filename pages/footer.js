export default function Footer() {
    return (
      <footer className="w-full bg-[#F5F3EE] border-t border-[#E8E4DE] py-6">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-3 text-center md:text-left">
          
          <p className="text-sm text-[#6B6B7B]">
            © {new Date().getFullYear()} Manthan. All rights reserved.
          </p>
  
          <p className="text-xs text-[#9A9AA5]">
            Built with Next.js & Tailwind
          </p>
  
        </div>
      </footer>
    );
  }