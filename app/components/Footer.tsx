"use client";

export default function Footer() {
  return (

<footer className="bg-[#17251f] text-[#e8dcc3]">
        <div className="mx-auto max-w-7xl px-6 py-12 lg:px-10">
          <div className="grid gap-10 md:grid-cols-3">
            <div>
              <div className="text-4xl font-black uppercase tracking-[-0.08em]">
                HCAFE
              </div>

              <p className="mt-4 max-w-xs text-sm leading-6 text-[#a99f8d]">
                Cafe biệt thự cổ, sân vườn giữa lòng thủ đô. Nơi cà phê Việt, gặp gỡ và
                những khoảng chậm cùng hiện diện.
              </p>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#b49a67]">
                Khám phá
              </p>

              <div className="mt-5 space-y-3 text-sm">
                <a href="#story" className="block hover:text-[#b49a67]">
                  Câu chuyện
                </a>
                <a href="#menu" className="block hover:text-[#b49a67]">
                  Thực đơn
                </a>
                <a href="#space" className="block hover:text-[#b49a67]">
                  Không gian
                </a>
                <a href="#journal" className="block hover:text-[#b49a67]">
                  Bảng tin
                </a>
              </div>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#b49a67]">
                Ghé HCafe
              </p>

              <div className="mt-5 text-sm leading-7 text-[#a99f8d]">
                <p> 47 Phan Bội Châu, Phường Cửa Nam, TP. Hà Nội</p>
                <p> Hotline:{" "} <a href="tel:0946694747" className="text-white"> 0946 694 747 </a> </p>
                <p> Email:{" "} <a href="mailto:hcafe47pbc@gmail.com" className="text-white"> hcafe47pbc@gmail.com </a> </p>
              </div>

            </div>
          </div>

          <div className="mt-12 border-t border-[#e8dcc3]/10 pt-6 text-[10px] font-bold uppercase tracking-[0.2em] text-[#716b60]">
            © 2026 HCafe · Coffee · Heritage · Hanoi
          </div>
        </div>
      </footer>
       );
}