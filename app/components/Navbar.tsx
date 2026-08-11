"use client";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b-2 border-[#26382f] bg-[#e8dcc3]">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-10">
        
        {/* LOGO */}
            <a
            href="#"
            className="flex flex-col"
            >
            <span className="text-3xl font-black uppercase leading-none tracking-[-0.08em]">
                HCAFE
            </span>

            <span className="mt-1 text-[9px] font-medium uppercase tracking-[0.08em] text-[#5c554b]">
                47 Phan Bội Châu, Phường Cửa Nam, TP. Hà Nội
            </span>
            </a>

        {/* MENU */}
        <nav className="hidden items-center gap-8 text-xs font-bold uppercase tracking-[0.12em] md:flex">
          <a
            href="#story"
            className="transition hover:text-[#8b302b]"
          >
            Câu chuyện
          </a>

          <a
            href="#menu"
            className="transition hover:text-[#8b302b]"
          >
            Thực đơn
          </a>

          <a
            href="#space"
            className="transition hover:text-[#8b302b]"
          >
            Không gian
          </a>

          <a
            href="#journal"
            className="transition hover:text-[#8b302b]"
          >
            Bảng tin
          </a>
        </nav>

        {/* CTA */}
        <a
          href="#contact"
          className="border-2 border-[#26382f] bg-[#26382f] px-5 py-3 text-xs font-bold uppercase tracking-[0.12em] text-[#e8dcc3] transition hover:bg-[#8b302b] hover:text-white"
        >
          Ghé HCafe
        </a>

      </div>
    </header>
  );
}