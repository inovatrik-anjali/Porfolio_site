export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-fblue1 to-fblue2 text-gray-300 text-sm px-6 py-8">
      <div className="w-full mx-auto flex flex-col md:flex-row items-center justify-center md:justify-between gap-2 md:gap-4 text-center">

        {/* Left side text */}
        <div className="md:text-left">
          © 2025 <span className="font-semibold text-white">Personal Shape.</span> All rights reserved.
        </div>

        {/* Right side text Section:mobile and desktop */}
        <div className="flex flex-col md:flex-row gap-2 md:gap-4 mt-2 md:mt-0">
          <a href="#" className="hover:text-white transition">Privacy Policy</a>
          <a href="#" className="hover:text-white transition">Terms of Use</a>
          <a href="#" className="hover:text-white transition">Sitemap</a>
          <a href="#" className="hover:text-white transition">Provided by TemplateMo</a>
        </div>
      </div>
    </footer>
  );
}
