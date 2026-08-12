"use client";

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b-2 border-[#26382f] text-[#e8dcc3]">
      {/* Ảnh thực tế quán */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/images/hcafe-hero.jpg')",
        }}
      />

      {/* Lớp phủ xanh đậm */}
      <div className="absolute inset-0 bg-[#26382f]/40" />

      {/* Decorative circles */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute -left-20 top-20 h-80 w-80 rounded-full border-[30px] border-[#b49a67]" />
        <div className="absolute -right-20 bottom-[-100px] h-[500px] w-[500px] rounded-full border-[40px] border-[#8b302b]" />
      </div>

      <div className="relative mx-auto grid min-h-[calc(100vh-108px)] max-w-7xl lg:grid-cols-[1.15fr_0.85fr]">
        <div className="flex flex-col justify-center border-b-2 border-[#e8dcc3]/20 px-6 py-20 lg:border-b-0 lg:border-r-2 lg:px-12">
          <p className="mb-8 text-xs font-bold uppercase tracking-[0.35em] text-[#b49a67]">
            Coffee · Heritage · Hanoi
          </p>

          <h1 className="max-w-4xl text-6xl font-black uppercase leading-[0.86] tracking-[-0.07em] sm:text-7xl md:text-8xl lg:text-[105px]">
            <span
              className="text-[#8f7547] [text-shadow:1px_1px_2px_rgba(0,0,0,0.45)]"
            >
              Biệt thự cổ,
            </span>
            <br />
            sân vườn
            <br />
            <span className="text-[#b49a67]">giữa lòng</span>
            <br />
            Hà Nội.
          </h1>

          <p className="mt-10 max-w-lg text-lg leading-8 text-[#d9cdb4]">
            Cà phê Việt, những cuộc gặp và những khoảng thời gian chậm lại
            trong một căn biệt thự mang dấu ấn của thủ đô.
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href="#menu"
              className="bg-[#8b302b] px-7 py-4 text-xs font-bold uppercase tracking-[0.15em] text-white transition hover:bg-[#a53c36]"
            >
              Xem thực đơn
            </a>

            <a
              href="#story"
              className="border-2 border-[#e8dcc3] px-7 py-4 text-xs font-bold uppercase tracking-[0.15em] transition hover:bg-[#e8dcc3] hover:text-[#26382f]"
            >
              Câu chuyện HCafe
            </a>
          </div>
        </div>

        <div className="relative flex min-h-[500px] items-end bg-[#b49a67]/60 p-6 lg:min-h-0 lg:p-10">
          <div className="absolute inset-8 border-2 border-[#26382f]" />

          <div className="relative z-10 w-full bg-[#e8dcc3] p-7 text-[#26382f]">
            <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#8b302b]">
              Hà Nội · Việt Nam
            </p>

            <p className="mt-5 text-4xl font-black uppercase leading-[0.95] tracking-[-0.05em]">
              Một căn nhà
              <br />
              để gặp nhau.
            </p>

            <div className="mt-6 border-t-2 border-[#26382f] pt-4 text-xs font-bold uppercase tracking-[0.12em]">
              Est. 2026 · HCafe
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}