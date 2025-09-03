import React, { useState } from "react";

/** การ์ดกฎแบบพับ/กาง */
function RuleSection({ id, title, icon, items, defaultOpen = true }) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <section id={id} className="bg-[#232830] rounded-2xl shadow-xl overflow-hidden">
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between gap-3 px-5 py-4 text-left hover:bg-white/5"
      >
        <div className="flex items-center gap-3">
          <span className="text-teal-300">{icon}</span>
          <h3 className="text-white text-lg md:text-xl font-bold">{title}</h3>
        </div>
        <span
          className={`transition-transform text-teal-300 ${open ? "rotate-180" : ""}`}
          aria-hidden
        >
          ▾
        </span>
      </button>

      {open && (
        <ul className="px-6 pb-5 space-y-3 text-gray-200 list-decimal list-inside">
          {items.map((t, i) => (
            <li key={i} className="leading-relaxed">
              {t}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

const Rules = () => {
  return (
    <main className="bg-[#2C313A] min-h-screen">
      <div className="max-w-6xl mx-auto px-5 md:px-6 lg:px-8 py-10 md:py-12">
        {/* Hero */}
        <header className="text-center mb-8 md:mb-10">
          <h1 className="text-3xl md:text-4xl font-extrabold text-white">
            กฎระเบียบการใช้งานเซิร์ฟเวอร์
          </h1>
          <p className="text-gray-300 mt-2">
            กรุณาอ่านอย่างรอบคอบ การเข้าร่วมถือว่ายอมรับเงื่อนไขทั้งหมดแล้ว
          </p>

          {/* ลิงก์ลัดไปยังส่วนต่าง ๆ */}
          <nav className="mt-5 flex flex-wrap items-center justify-center gap-2">
            {[
              { to: "#conduct", label: "มารยาททั่วไป" },
              { to: "#gameplay", label: "กฎการเล่น" },
              { to: "#comm", label: "การสื่อสาร" },
              { to: "#economy", label: "เศรษฐกิจ/แลกเปลี่ยน" },
              { to: "#penalty", label: "บทลงโทษ" },
            ].map((x) => (
              <a
                key={x.to}
                href={x.to}
                className="px-3 py-1.5 rounded-full text-sm text-teal-200 border border-teal-400/40 hover:bg-teal-400/10"
              >
                {x.label}
              </a>
            ))}
          </nav>
        </header>

        {/* Sections */}
        <div className="grid grid-cols-1 gap-5 md:gap-6">
          <RuleSection
            id="conduct"
            title="มารยาททั่วไป"
            defaultOpen
            icon={
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2a5 5 0 0 1 5 5v1h1a3 3 0 0 1 3 3v7a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4v-7a3 3 0 0 1 3-3h1V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v1h6V7a3 3 0 0 0-3-3Z" />
              </svg>
            }
            items={[
              "เคารพผู้เล่นทุกคน ห้ามเหยียด/คุกคาม/ก่อกวนทุกกรณี",
              "ห้ามโกง โปะแปะ ใช้บั๊ก หรือโปรแกรมช่วยเล่นทุกรูปแบบ",
              "ห้ามโฆษณา/ชวนเชิญไปยังเซิร์ฟเวอร์อื่นโดยไม่ได้รับอนุญาต",
              "ห้ามใช้ชื่อ/รูปภาพ/โปรไฟล์ที่ไม่เหมาะสม",
              "ปฏิบัติตามคำสั่งทีมงาน หากมีปัญหาให้ติดต่อช่องทางที่กำหนด",
            ]}
          />

          <RuleSection
            id="gameplay"
            title="กฎการเล่น (Roleplay)"
            icon={
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2 2 7l10 5 10-5-10-5Zm0 7L2 4v13l10 5 10-5V4l-10 5Z" />
              </svg>
            }
            items={[
              "ห้าม Combat Logging (ออกเกม/รีสตาร์ทเพื่อหนีเหตุการณ์)",
              "Value of Life: ให้ความสำคัญกับชีวิตตัวละคร ห้ามทำสิ่งไร้เหตุผล",
              "ห้าม RDM/VDM (ฆ่า/ชน โดยไร้เหตุผล), ห้าม Powergaming/Metagaming",
              "NLR (New Life Rule): เมื่อตัวละครตายจำเหตุการณ์เดิมไม่ได้",
              "Fear RP: หากเสียเปรียบอย่างชัดเจนต้องยอมตามเนื้อเรื่อง",
              "เคารพข้อตกลง/เนื้อเรื่องของผู้อื่น หลีกเลี่ยงการทำลายบรรยากาศ RP",
            ]}
          />

          <RuleSection
            id="comm"
            title="การสื่อสาร/เสียง"
            icon={
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                <path d="M4 9v6h4l5 5V4L8 9H4Z" />
              </svg>
            }
            items={[
              "ห้ามเปิดเสียงดังรบกวน/เสียงไม่เหมาะสม/อี๋อ๊า/หวีดใส่ไมค์",
              "พูดคุยให้สอดคล้องกับสถานการณ์ RP (งด OOC แทรกฉากสำคัญ)",
              "หากต้อง OOC ให้ใช้แชนเนล/คีย์ที่กำหนดโดยทีมงาน",
            ]}
          />

          <RuleSection
            id="economy"
            title="เศรษฐกิจ/แลกเปลี่ยน"
            icon={
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                <path d="M3 6h18v2H3V6Zm0 5h18v2H3v-2Zm0 5h18v2H3v-2Z" />
              </svg>
            }
            items={[
              "ห้าม Dup/บั๊กเพื่อปั๊มเงิน/ไอเทม",
              "ห้ามแลกเปลี่ยนไอเทม/เงิน กับเงินจริง (RMT) เด็ดขาด",
              "การหลอกลวงนอกบริบท RP ถือว่าผิด (เช่น หลอกโอนแล้วหนี)",
              "ธุรกรรมใหญ่ๆ ควรบันทึกหลักฐาน (ภาพ/วิดีโอ) เพื่อความปลอดภัย",
            ]}
          />

          {/* บทลงโทษสรุป */}
          <section id="penalty" className="bg-[#232830] rounded-2xl shadow-xl p-6">
            <h3 className="text-white text-xl font-bold mb-4">บทลงโทษ (โดยประมาณ)</h3>
            <div className="overflow-x-auto">
              <table className="min-w-full text-left text-gray-200">
                <thead>
                  <tr className="text-teal-300 border-b border-white/10">
                    <th className="py-2 pr-4">ความผิด</th>
                    <th className="py-2 pr-4">ตัวอย่าง</th>
                    <th className="py-2">โทษเบื้องต้น</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  <tr>
                    <td className="py-3 pr-4">โกง/โปรแกรมช่วยเล่น</td>
                    <td className="py-3 pr-4">ESP, Aimbot, บั๊คดึงของ</td>
                    <td className="py-3">แบนถาวร</td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4">RDM/VDM, Power/Metagaming</td>
                    <td className="py-3 pr-4">ชน/ฆ่าไร้เหตุผล, ใช้ข้อมูลนอกเกม</td>
                    <td className="py-3">คุมความประพฤติ → แบนชั่วคราว</td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4">โฆษณา/ชวนเชิญ/คุกคาม</td>
                    <td className="py-3 pr-4">ชวนย้ายเซิร์ฟเวอร์, เหยียด</td>
                    <td className="py-3">เตือน → แบนชั่วคราว/ถาวร</td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4">RMT/ค้าขายนอกระบบ</td>
                    <td className="py-3 pr-4">ขายเงินเกมเป็นเงินจริง</td>
                    <td className="py-3">แบนถาวร + ยึดของ</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-gray-400 text-sm mt-3">
              * ทีมงานสงวนสิทธิ์พิจารณาและปรับโทษตามสถานการณ์เพื่อความยุติธรรมของผู้เล่นทั้งหมด
            </p>
          </section>
        </div>

        {/* FAQ */}
        <section className="mt-8 md:mt-10 bg-[#232830] rounded-2xl shadow-xl p-6">
          <h3 className="text-white text-xl font-bold mb-4">FAQ</h3>
          <div className="space-y-3">
            <details className="bg-black/10 rounded-xl p-4">
              <summary className="cursor-pointer text-teal-300 font-semibold">
                โดนรบกวน/โกง ควรทำอย่างไร?
              </summary>
              <p className="mt-2 text-gray-200">
                เก็บหลักฐานภาพ/วิดีโอและเวลาเกิดเหตุ จากนั้นติดต่อทีมงานผ่าน Discord พร้อมรายละเอียดให้ครบถ้วน
              </p>
            </details>
            <details className="bg-black/10 rounded-xl p-4">
              <summary className="cursor-pointer text-teal-300 font-semibold">
                ไม่แน่ใจว่าผิดกฎไหม?
              </summary>
              <p className="mt-2 text-gray-200">
                ถ้าไม่ชัวร์ให้เลี่ยงพฤติกรรมนั้นและสอบถามทีมงานก่อนเสมอ เพื่อหลีกเลี่ยงการถูกลงโทษโดยไม่ตั้งใจ
              </p>
            </details>
          </div>
        </section>

        {/* Call-to-action */}
        <div className="text-center mt-10">
          <a
            href="https://discord.gg/Syv58X6bpZ"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-teal-500 hover:bg-teal-600 text-white font-semibold shadow-lg"
          >
            เข้าร่วม Discord เพื่อสอบถาม/แจ้งปัญหา
          </a>
          <p className="text-gray-400 mt-3 text-sm">
            การอยู่ในเซิร์ฟเวอร์ต่อไปถือว่ายอมรับกฎทั้งหมดแล้ว
          </p>
        </div>
      </div>
    </main>
  );
};

export default Rules;
