import React from "react";
import Button from "../components/Button";
import CardList from "../components/CardList";
import SlideIn from "../components/SlideIn";

// ข้อมูลตัวอย่างสินค้า (แก้เป็นของจริงได้)
const products = [
  {
    id: 1,
    tag: "สคริปต์",
    title: "CS Crafting",
    subtitle: "โต๊ะคราฟ/ดิบวก",
    price: 3900,
    image: "/src/images/1.png",
  },
  {
    id: 2,
    tag: "สคริปต์",
    title: "[Casino] CS Sicbo",
    subtitle: "สูง ต่ำ เขย่าๆ",
    price: 3200,
    image: "/src/images/img01.png",
  },
  {
    id: 3,
    tag: "สคริปต์",
    title: "CS Itemset",
    subtitle: "[All-in-One] แพ็กเดจ, กาชา/กล่องสุ่ม, กล่องเลือก",
    price: 2700,
    image: "/src/images/img02.png",
  },
  {
    id: 4,
    tag: "สคริปต์",
    title: "[Casino] CS Baccarat",
    subtitle: "โต๊ะบาคาร่า เจอพาบางจงโกะ",
    price: 2900,
    image: "/src/images/img03.png",
  },
  {
    id: 5,
    tag: "สคริปต์",
    title: "CS Music Player",
    subtitle: "เครื่องเสียงและลำโพง",
    price: 2800,
    image: "/src/images/img06.png",
  },
];

const Home = () => {
  return (
    <>
      {/* ====== ฮีโร่เดิม (คงไว้) ====== */}
      <section className="bg-[#353A46] flex items-start justify-center pt-10 pb-25">
        <div className="bg-white rounded-xl shadow-lg p-8 max-w-2xl w-full">
          <h2 className="text-4xl font-bold mb-4">
            ร้านของเรา <span className="text-orange-500">FiveM</span>{" "}
            เพื่อเพิ่มประสบการณ์ดีๆใน Server คุณ
          </h2>
          <p className="text-gray-500 mb-6">{/* ข้อความเพิ่มเติม */}</p>

          {/* ส่วนคะแนนและปุ่ม Discord (คงไว้) */}
          <div className="bg-gray-800 rounded-lg p-4 flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">แต้มสะสมของคุณ</p>
              <p className="text-teal-400 font-bold text-lg">0 Points</p>
            </div>
            <a
              href="https://discord.gg/Syv58X6bpZ"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-indigo-500 hover:bg-indigo-600 text-white font-semibold py-2 px-4 rounded-lg flex items-center"
            >
              <img src="/dis.png" alt="Discord" className="w-5 h-6 mr-2" />
              DISCORD
            </a>
          </div>
        </div>
      </section>

      {/* ====== ส่วนใหม่: สินค้าใหม่ล่าสุด (เพิ่มเข้ามา) ====== */}
      <section className="bg-[#353A46]">
        <div className="container mx-auto px-4 pb-12">
          {/* หัวข้อกลาง + ลิงก์ขวา */}
          <div className="relative mb-6">
            <h2 className="text-start text-white/95 text-2xl md:text-3xl font-semibold">
              สินค้าใหม่ล่าสุด
            </h2>
            <a
              href="/products"
              className="absolute right-0 top-1/2 -translate-y-1/2 text-teal-300 hover:text-teal-200 hover:underline font-semibold"
            >
              ดูทั้งหมด
            </a>
          </div>

          {/* กริดการ์ดสินค้า */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((p) => (
              <article
                key={p.id}
                className="bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col transition hover:-translate-y-0.5 hover:shadow-2xl"
              >
                {/* เนื้อหาการ์ด */}
                <div className="p-6">
                  <p className="text-gray-400 text-sm mb-1">{p.tag}</p>
                  <h3 className="text-[#101318] text-2xl font-bold leading-snug">
                    {p.title}
                  </h3>
                  <p className="text-gray-500 mt-2 line-clamp-1">
                    {p.subtitle}
                  </p>
                  <p className="text-teal-400 font-extrabold text-xl mt-5">
                    {p.price.toLocaleString()} Points
                  </p>
                </div>

                {/* รูปภาพด้านล่างการ์ด */}
                <div className="px-5 pb-5">
                  <div className="rounded-xl overflow-hidden">
                    <img
                      src={p.image}
                      alt={p.title}
                      className="w-full h-52 object-cover"
                    />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ====== สคริปต์ที่ใครๆก็ต้องมี (จัดกึ่งกลาง) ====== */}
      <section className="bg-[#2C313A]">
        <div className="max-w-6xl mx-auto px-4 pb-10">
          <h2 className="text-white/95 text-2xl md:text-3xl font-semibold mb-4 text-center">
            สคริปต์ที่ใครๆก็ต้องมี
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* ซ้าย: รูปใหญ่ — ให้ col-span อยู่ที่ตัวลูกของกริด */}
            <div className="md:col-span-2">
              <SlideIn direction="left">
                <div className="rounded-2xl overflow-hidden shadow-xl bg-[#2b3039]">
                  <img
                    src="/src/images/1.png"
                    alt="Inventory"
                    className="w-full h-[300px] md:h-[340px] object-cover"
                  />
                </div>
              </SlideIn>
            </div>

            {/* ขวา: สองรูปซ้อนกัน */}
            <div>
              <div className="flex flex-col gap-4">
                <SlideIn direction="right" delay={80}>
                  <div className="rounded-2xl overflow-hidden shadow-xl bg-[#2b3039]">
                    <img
                      src="/src/images/img06.png"
                      alt="Music Player"
                      className="w-full h-[140px] md:h-[160px] object-cover"
                    />
                  </div>
                </SlideIn>

                <SlideIn direction="right" delay={160}>
                  <div className="rounded-2xl overflow-hidden shadow-xl bg-[#2b3039]">
                    <img
                      src="/src/images/img02.png"
                      alt="Itemset"
                      className="w-full h-[140px] md:h-[160px] object-cover"
                    />
                  </div>
                </SlideIn>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====== CS Developer (โปรไฟล์ผู้พัฒนา) ====== */}
      <section className="bg-[#353A46] py-12">
        <div className="max-w-6xl mx-auto px-4">
          {/* กล่องครอบใหญ่ */}
          <div className="bg-[#232830] rounded-3xl p-6 md:p-10 shadow-2xl">
            {/* หัวข้อมีตัวขีดตกแต่ง */}
            <div className="flex items-center justify-center gap-3 mb-6">
              <span className="h-2 w-8 rounded-full bg-teal-400/60" />
              <span className="h-2 w-8 rounded-full bg-teal-400/60" />
              <h2 className="text-white text-xl md:text-2xl font-extrabold tracking-wide">
                CS Developer
              </h2>
              <span className="h-2 w-8 rounded-full bg-teal-400/60" />
              <span className="h-2 w-8 rounded-full bg-teal-400/60" />
            </div>

            {/* การ์ดโปรไฟล์ตรงกลาง */}
            <div className="mx-auto max-w-xl bg-[#2B313A] rounded-2xl p-6 md:p-8 shadow-xl">
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">
                {/* รูปโปรไฟล์ */}
                <img
                  src="/src/images/nameuser.jpg" /* แก้พาธรูปโปรไฟล์ของคุณ */
                  alt="CS Developer"
                  className="w-28 h-28 rounded-xl object-cover border-4 border-teal-400/60"
                />

                {/* ข้อมูล */}
                <div className="text-center sm:text-left">
                  <p className="text-white text-xl font-bold leading-tight">
                    กฤตกานต์ กรพิพัฒน์
                  </p>
                  <p className="text-gray-200 text-2xl font-extrabold tracking-wide mt-1">
                    SCRIPT UX/UI
                  </p>

                  {/* ปุ่มโซเชียล */}
                  <div className="mt-4 flex flex-wrap items-center justify-center sm:justify-start gap-3">
                    <a
                      href="https://www.facebook.com/kittakan.konpipat/" /* ใส่ลิงก์จริง */
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-teal-400/60 text-teal-300 hover:bg-teal-400/10 transition"
                    >
                      {/* ไอคอน Facebook (SVG) */}
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M22 12.07C22 6.48 17.52 2 11.93 2S2 6.48 2 12.07c0 4.99 3.66 9.13 8.44 9.93v-7.02H7.9v-2.9h2.54V9.41c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.23.2 2.23.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.87h2.78l-.44 2.9h-2.34V22c4.78-.8 8.44-4.94 8.44-9.93z" />
                      </svg>
                      Facebook
                    </a>

                    <a
                      href="https://instagram.com/yourprofile" /* ใส่ลิงก์จริง */
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-teal-400/60 text-teal-300 hover:bg-teal-400/10 transition"
                    >
                      {/* ไอคอน Instagram (SVG) */}
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7zm5 3.5A5.5 5.5 0 1 1 6.5 13 5.5 5.5 0 0 1 12 7.5zm0 2A3.5 3.5 0 1 0 15.5 13 3.5 3.5 0 0 0 12 9.5zm5.75-2.75a1.25 1.25 0 1 1-1.25 1.25 1.25 1.25 0 0 1 1.25-1.25z" />
                      </svg>
                      Instagram
                    </a>
                  </div>
                </div>
              </div>
            </div>
            {/* /การ์ดโปรไฟล์ */}
          </div>
        </div>
      </section>

      {/* ====== Footer ====== */}
      <footer className="bg-[#2C313A] text-gray-300">
        <div className="max-w-6xl mx-auto px-4 py-10">
          <div className="grid gap-8 md:grid-cols-3">
            {/* Brand */}
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                {/* ถ้ามีโลโก้ให้ใช้ img นี้; ถ้าไม่มีลบ <img> ทิ้งได้ */}
                <img
                  src="/src/images/logo.png"
                  alt="CS Developer"
                  className="w-10 h-10 rounded-xl object-cover ring-2 ring-teal-400/50"
                />
                <span className="text-white font-extrabold text-lg">
                  CS Developer
                </span>
              </div>
              <p className="text-gray-400">
                ร้านสคริปต์ FiveM และงานพัฒนาระบบ UX/UI
                เพื่อยกระดับประสบการณ์ในเซิร์ฟเวอร์ของคุณ
              </p>
            </div>

            {/* Quick links */}
            <div>
              <h3 className="text-white font-semibold mb-3">เมนู</h3>
              <ul className="space-y-2">
                <li>
                  <a href="/scripts" className="hover:text-teal-300">
                    สคริปต์
                  </a>
                </li>
                <li>
                  <a href="/themes" className="hover:text-teal-300">
                    Theme
                  </a>
                </li>
                <li>
                  <a href="/terms" className="hover:text-teal-300">
                    เงื่อนไขการให้บริการ
                  </a>
                </li>
                <li>
                  <a href="/contact" className="hover:text-teal-300">
                    ติดต่อเรา
                  </a>
                </li>
                <li>
                  <a
                    href="https://discord.gg/Syv58X6bpZ"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-teal-300"
                  >
                    Discord
                  </a>
                </li>
              </ul>
            </div>

            {/* Socials */}
            <div>
              <h3 className="text-white font-semibold mb-3">ติดตามเรา</h3>
              <div className="flex flex-wrap gap-3">
                <a
                  href="https://www.facebook.com/kittakan.konpipat/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-teal-400/40 hover:bg-teal-400/10"
                >
                  {/* Facebook icon */}
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M22 12.07C22 6.48 17.52 2 11.93 2S2 6.48 2 12.07c0 4.99 3.66 9.13 8.44 9.93v-7.02H7.9v-2.9h2.54V9.41c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.23.2 2.23.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.87h2.78l-.44 2.9h-2.34V22c4.78-.8 8.44-4.94 8.44-9.93z" />
                  </svg>
                  Facebook
                </a>
                <a
                  href="https://instagram.com/yourprofile"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-teal-400/40 hover:bg-teal-400/10"
                >
                  {/* Instagram icon */}
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7zm5 3.5A5.5 5.5 0 1 1 6.5 13 5.5 5.5 0 0 1 12 7.5zm0 2A3.5 3.5 0 1 0 15.5 13 3.5 3.5 0 0 0 12 9.5zm5.75-2.75a1.25 1.25 0 1 1-1.25 1.25 1.25 1.25 0 0 1 1.25-1.25z" />
                  </svg>
                  Instagram
                </a>
                <a
                  href="mailto:kittakan77@gmail.com"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-teal-400/40 hover:bg-teal-400/10"
                >
                  {/* Mail icon */}
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm0 2v.01L12 13 4 6.01V6h16ZM4 18V8.236l7.386 6.317a1 1 0 0 0 1.228 0L20 8.236V18H4Z" />
                  </svg>
                  Email
                </a>
              </div>
            </div>
          </div>

          {/* bottom bar */}
          <div className="mt-8 border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between text-sm text-gray-400">
            <p>
              © {new Date().getFullYear()} CS Developer. All rights reserved.
            </p>
            <a
              href="#top"
              className="mt-3 md:mt-0 text-teal-300 hover:text-teal-200"
            >
              กลับขึ้นด้านบน ↑
            </a>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Home;
