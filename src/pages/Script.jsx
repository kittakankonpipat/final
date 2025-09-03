import React from "react";
import { Link } from "react-router-dom"; // << เพิ่ม

/** เปลี่ยน path รูป/ข้อมูลให้เป็นของจริงได้ตามต้องการ */
const products = [
  { id: 1, tag: "สคริปต์", title: "CS Crafting", subtitle: "โต๊ะคราฟ/ดิบวก", price: 3900, image: "/src/images/1.png" },
  { id: 2, tag: "สคริปต์", title: "[Casino] CS Sicbo", subtitle: "สูง ต่ำ เขย่าๆ", price: 3200, image: "/src/images/img01.png" },
  { id: 3, tag: "สคริปต์", title: "CS Itemset", subtitle: "[All-in-One] แพ็กเดจ, กาชา/กล่องสุ่ม, กล่องเลือก", price: 2700, image: "/src/images/img02.png" },
  { id: 4, tag: "สคริปต์", title: "[Casino] CS Baccarat", subtitle: "โต๊ะบาคาร่า เจอพาบางจงโกะ", price: 2900, image: "/src/images/img03.png" },
  { id: 5, tag: "สคริปต์", title: "cS Music Players", subtitle: "เครื่องเสียงและลำโพง", price: 2800, image: "/src/images/img06.png" },
  { id: 6, tag: "สคริปต์", title: "CS Garage", subtitle: "ระบบโรงรถ กุญแจ ยานพาหนะ", price: 2500, image: "/src/images/garage.png" },
];

const Script = () => {
  return (
    <main className="bg-[#2C313A] min-h-screen">
      <div className="max-w-6xl mx-auto px-5 md:px-6 lg:px-8 py-8 md:py-10">

        {/* หัวข้อ + เส้นคั่น */}
        <div className="flex items-center gap-3 mb-3">
          <svg width="26" height="26" viewBox="0 0 24 24" className="text-teal-300" fill="currentColor">
            <path d="M3 4h18v2l-1.5 5.5A3 3 0 0 1 16.6 14H7.4a3 3 0 0 1-2.9-2.5L3 6V4Zm2.3 8.2c.2.9 1 1.6 2 1.6h9.4c.9 0 1.7-.7 1.9-1.5L20 6H4l1.3 6.2ZM6 16h5v4H6v-4Zm7 0h5v4h-5v-4Z" />
          </svg>
          <h1 className="text-white text-2xl md:text-3xl font-extrabold">สคริปต์ของเรา</h1>
        </div>
        <div className="border-t border-white/10 mb-6" />

        {/* กริดการ์ดสินค้า */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((p) => (
            <Link
              key={p.id}
              to={`/scripts/${p.id}`}           // << เส้นทางไปหน้า detail
              className="group block focus:outline-none"
            >
              <article
                className="bg-white rounded-2xl shadow-[0_10px_25px_rgba(0,0,0,0.25)] overflow-hidden flex flex-col
                           transition hover:-translate-y-0.5 hover:shadow-[0_16px_30px_rgba(0,0,0,0.35)]
                           cursor-pointer focus-visible:ring-2 focus-visible:ring-teal-300/60"
              >
                <div className="p-6">
                  <p className="text-gray-400 text-sm mb-1">{p.tag}</p>
                  <h3 className="text-[#0f1216] text-2xl font-extrabold leading-snug">{p.title}</h3>
                  <p className="text-gray-500 mt-2">{p.subtitle}</p>
                  <p className="text-teal-400 font-extrabold text-xl mt-5">
                    {p.price.toLocaleString()} Points
                  </p>
                </div>
                <div className="px-5 pb-5">
                  <div className="rounded-xl overflow-hidden">
                    <img src={p.image} alt={p.title} className="w-full h-52 object-cover" />
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </section>
      </div>
    </main>
  );
};

export default Script;
