```tsx
export default function Home() {
  return (
    <main className="min-h-screen bg-[#e8dcc3] text-[#26382f]">
      {/* TOP BAR */}
      <div className="bg-[#8b302b] px-4 py-2 text-center text-[11px] font-medium uppercase tracking-[0.25em] text-[#f3e7ce]">
        HCAFE · MỘT BIỆT THỰ CỔ GIỮA LÒNG HÀ NỘI
      </div>

      {/* HEADER */}
      <header className="sticky top-0 z-50 border-b-2 border-[#26382f] bg-[#e8dcc3]">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-10">
          <a
            href="#"
            className="text-3xl font-black uppercase tracking-[-0.08em]"
          >
            HCAFE
          </a>

          <nav className="hidden items-center gap-8 text-xs font-bold uppercase tracking-[0.12em] md:flex">
            <a href="#story" className="transition hover:text-[#8b302b]">
              Câu chuyện
            </a>
            <a href="#menu" className="transition hover:text-[#8b302b]">
              Thực đơn
            </a>
            <a href="#space" className="transition hover:text-[#8b302b]">
              Không gian
            </a>
            <a href="#journal" className="transition hover:text-[#8b302b]">
              Bảng tin
            </a>
          </nav>

          <a
            href="#contact"
            className="border-2 border-[#26382f] bg-[#26382f] px-5 py-3 text-xs font-bold uppercase tracking-[0.12em] text-[#e8dcc3] transition hover:bg-[#8b302b] hover:text-white"
          >
            Ghé HCafe
          </a>
        </div>
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden border-b-2 border-[#26382f] bg-[#26382f] text-[#e8dcc3]">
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
              Một biệt
              <br />
              thự cổ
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

          <div className="relative flex min-h-[500px] items-end bg-[#b49a67] p-6 lg:min-h-0 lg:p-10">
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

      {/* STORY */}
      <section id="story" className="border-b-2 border-[#26382f] bg-[#e8dcc3]">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
          <div className="grid gap-16 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#8b302b]">
                Câu chuyện HCafe
              </p>

              <h2 className="mt-6 text-5xl font-black uppercase leading-[0.9] tracking-[-0.06em] md:text-7xl">
                Căn nhà
                <br />
                có câu
                <br />
                chuyện.
              </h2>
            </div>

            <div className="border-l-4 border-[#8b302b] pl-7 lg:pl-12">
              <p className="text-2xl font-medium leading-9 md:text-3xl md:leading-10">
                Có những nơi người ta đến vì một ly cà phê. Có những nơi người
                ta nhớ vì cảm giác mình đã có ở đó.
              </p>

              <p className="mt-8 text-base leading-8 text-[#5c554b]">
                HCafe nằm trong một căn biệt thự cổ giữa lòng Hà Nội. Chúng tôi
                muốn giữ lại vẻ đẹp của căn nhà, những dấu vết của thời gian và
                biến nơi ấy thành một không gian dành cho những cuộc gặp.
              </p>

              <p className="mt-6 text-base leading-8 text-[#5c554b]">
                Bạn có thể đến để uống một ly cà phê Việt, ngồi làm việc trong
                một buổi chiều yên tĩnh, gặp một người bạn hoặc đơn giản là
                dành cho mình một khoảng thời gian không cần vội.
              </p>

              <div className="mt-10 inline-block bg-[#26382f] px-5 py-3 text-xs font-bold uppercase tracking-[0.15em] text-[#e8dcc3]">
                Chậm lại · Gặp nhau · Kết nối
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="border-b-2 border-[#26382f] bg-[#8b302b] text-[#f0e5cc]">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#d6bd8b]">
              HCafe Experience
            </p>

            <h2 className="mt-6 text-5xl font-black uppercase leading-[0.9] tracking-[-0.06em] md:text-7xl">
              Không chỉ là
              <br />
              một quán cà phê.
            </h2>
          </div>

          <div className="mt-20 grid border-2 border-[#f0e5cc] md:grid-cols-2">
            {[
              [
                "01",
                "Cà phê Việt",
                "Hương vị quen thuộc của cà phê Việt trong một không gian có câu chuyện riêng.",
              ],
              [
                "02",
                "Một căn biệt thự",
                "Kiến trúc, ánh sáng và những góc nhỏ tạo nên cảm giác rất Hà Nội.",
              ],
              [
                "03",
                "Gặp gỡ",
                "Một chiếc bàn cho cuộc trò chuyện, một buổi làm việc hay một cuộc gặp bất ngờ.",
              ],
              [
                "04",
                "Chậm lại",
                "Đôi khi điều chúng ta cần chỉ là một nơi đủ yên để ngồi xuống.",
              ],
            ].map(([number, title, text]) => (
              <div
                key={number}
                className="border-b-2 border-[#f0e5cc] p-8 last:border-b-0 md:p-12 md:nth-[odd]:border-r-2 md:nth-[3]:border-b-0 md:nth-[4]:border-b-0"
              >
                <div className="flex items-start justify-between">
                  <span className="text-sm font-bold text-[#d6bd8b]">
                    {number}
                  </span>

                  <span className="text-2xl">✦</span>
                </div>

                <h3 className="mt-16 text-3xl font-black uppercase tracking-[-0.04em]">
                  {title}
                </h3>

                <p className="mt-5 max-w-md leading-7 text-[#e2d4b9]">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MENU */}
      <section id="menu" className="border-b-2 border-[#26382f] bg-[#26382f] text-[#e8dcc3]">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#b49a67]">
                Thực đơn
              </p>

              <h2 className="mt-6 text-5xl font-black uppercase leading-[0.9] tracking-[-0.06em] md:text-7xl">
                Cà phê Việt.
                <br />
                Đồ uống.
                <br />
                Chuyện trò.
              </h2>
            </div>

            <a
              href="#"
              className="w-fit border-b-2 border-[#e8dcc3] pb-2 text-xs font-bold uppercase tracking-[0.15em]"
            >
              Xem toàn bộ thực đơn →
            </a>
          </div>

          <div className="mt-20 border-y-2 border-[#e8dcc3]/30">
            {[
              ["01", "Cà phê Việt", "Phin · Espresso · Cold Brew"],
              ["02", "Trà", "Trà Việt · Trà trái cây"],
              ["03", "Đồ uống HCafe", "Signature · Refreshing"],
              ["04", "Bánh & món nhẹ", "Những món nhỏ để ở lại lâu hơn"],
            ].map(([number, title, description]) => (
              <div
                key={number}
                className="grid gap-4 border-b border-[#e8dcc3]/20 py-8 last:border-b-0 md:grid-cols-[80px_1fr_1fr_40px] md:items-center"
              >
                <span className="text-sm font-bold text-[#b49a67]">
                  {number}
                </span>

                <h3 className="text-3xl font-black uppercase tracking-[-0.04em]">
                  {title}
                </h3>

                <p className="text-sm text-[#bdb19d]">{description}</p>

                <span className="text-xl text-[#b49a67]">→</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SPACE */}
      <section id="space" className="border-b-2 border-[#26382f] bg-[#b49a67]">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
          <div className="grid gap-0 border-2 border-[#26382f] lg:grid-cols-2">
            <div className="min-h-[500px] bg-[#d4c5a9] p-8 md:p-12">
              <div className="flex h-full flex-col justify-between">
                <div className="flex justify-between text-xs font-bold uppercase tracking-[0.25em]">
                  <span>Không gian</span>
                  <span>HCafe</span>
                </div>

                <h2 className="max-w-xl text-5xl font-black uppercase leading-[0.9] tracking-[-0.06em] md:text-7xl">
                  Một căn
                  <br />
                  biệt thự
                  <br />
                  <span className="text-[#8b302b]">giữa phố.</span>
                </h2>
              </div>
            </div>

            <div className="border-t-2 border-[#26382f] bg-[#e8dcc3] p-8 md:p-12 lg:border-l-2 lg:border-t-0">
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#8b302b]">
                Những góc nhỏ
              </p>

              <div className="mt-12 space-y-10">
                <div className="border-t-2 border-[#26382f] pt-5">
                  <h3 className="text-2xl font-black uppercase">
                    Một chiếc bàn
                  </h3>
                  <p className="mt-3 leading-7 text-[#62594e]">
                    Đủ yên cho một buổi làm việc, đủ gần cho một cuộc trò
                    chuyện.
                  </p>
                </div>

                <div className="border-t-2 border-[#26382f] pt-5">
                  <h3 className="text-2xl font-black uppercase">
                    Một ô cửa
                  </h3>
                  <p className="mt-3 leading-7 text-[#62594e]">
                    Để nhìn Hà Nội đi qua chậm rãi bên ngoài.
                  </p>
                </div>

                <div className="border-t-2 border-[#26382f] pt-5">
                  <h3 className="text-2xl font-black uppercase">
                    Một khoảng chậm
                  </h3>
                  <p className="mt-3 leading-7 text-[#62594e]">
                    Để không cần phải vội vàng đi đâu cả.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* JOURNAL */}
      <section id="journal" className="border-b-2 border-[#26382f] bg-[#e8dcc3]">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#8b302b]">
                Bảng tin HCafe
              </p>

              <h2 className="mt-6 text-5xl font-black uppercase leading-[0.9] tracking-[-0.06em] md:text-7xl">
                Chuyện
                <br />
                Hà Nội.
              </h2>
            </div>

            <a
              href="#"
              className="w-fit border-b-2 border-[#26382f] pb-2 text-xs font-bold uppercase tracking-[0.15em]"
            >
              Xem tất cả →
            </a>
          </div>

          <div className="mt-20 grid gap-8 md:grid-cols-3">
            {[
              "Một buổi chiều rất Hà Nội",
              "Cà phê phin và những cuộc trò chuyện",
              "Những căn biệt thự cũ của Hà Nội",
            ].map((title, index) => (
              <article
                key={title}
                className="border-2 border-[#26382f] bg-[#d6c8aa]"
              >
                <div className="flex aspect-[4/3] items-center justify-center bg-[#26382f] text-[#b49a67]">
                  <span className="text-5xl font-black">H</span>
                </div>

                <div className="p-6">
                  <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#8b302b]">
                    0{index + 1} · HCafe Journal
                  </p>

                  <h3 className="mt-4 text-2xl font-black uppercase leading-tight tracking-[-0.04em]">
                    {title}
                  </h3>

                  <a
                    href="#"
                    className="mt-6 inline-block text-xs font-bold uppercase tracking-[0.15em] underline underline-offset-4"
                  >
                    Đọc câu chuyện →
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="contact" className="bg-[#8b302b] text-[#f0e5cc]">
        <div className="mx-auto max-w-5xl px-6 py-28 text-center lg:py-36">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#d6bd8b]">
            See you at HCafe
          </p>

          <h2 className="mt-7 text-6xl font-black uppercase leading-[0.85] tracking-[-0.07em] md:text-8xl">
            Hẹn nhau
            <br />
            <span className="text-[#26382f]">ở HCafe.</span>
          </h2>

          <p className="mx-auto mt-8 max-w-lg text-lg leading-8 text-[#eadfc9]">
            Một ly cà phê Việt.
            <br />
            Một căn biệt thự cũ.
            <br />
            Một khoảng thời gian dành cho nhau.
          </p>

          <a
            href="#menu"
            className="mt-10 inline-block bg-[#26382f] px-8 py-4 text-xs font-bold uppercase tracking-[0.15em] text-[#e8dcc3] transition hover:bg-[#17251f]"
          >
            Khám phá HCafe
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#17251f] text-[#e8dcc3]">
        <div className="mx-auto max-w-7xl px-6 py-12 lg:px-10">
          <div className="grid gap-10 md:grid-cols-3">
            <div>
              <div className="text-4xl font-black uppercase tracking-[-0.08em]">
                HCAFE
              </div>

              <p className="mt-4 max-w-xs text-sm leading-6 text-[#a99f8d]">
                Một biệt thự cổ giữa lòng thủ đô. Nơi cà phê Việt, gặp gỡ và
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
                <p>Hà Nội, Việt Nam</p>
                <p>Hotline: —</p>
                <p>Email: —</p>
              </div>
            </div>
          </div>

          <div className="mt-12 border-t border-[#e8dcc3]/10 pt-6 text-[10px] font-bold uppercase tracking-[0.2em] text-[#716b60]">
            © 2026 HCafe · Coffee · Heritage · Hanoi
          </div>
        </div>
      </footer>
    </main>
  );
}
```
