export function Footer() {
  return (
    <footer className="mt-auto border-t border-[#E8ECE6] bg-white">
      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-4 text-sm text-[#5A635A] sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <span className="text-black">AbroadSync&reg;</span>
            <span className="text-black">&#10033;</span>
            <span>留学申请综合平台</span>
          </div>
          <p className="text-xs text-[#738273]">
            &copy; {new Date().getFullYear()} AbroadSync. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
