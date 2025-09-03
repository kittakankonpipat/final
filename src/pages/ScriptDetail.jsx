import React from "react";
import { useParams, Link } from "react-router-dom";

// ใช้ข้อมูลเดียวกับหน้า list (จะย้ายไปไฟล์ data กลางก็ได้)
const products = [
  { id: 1, tag: "สคริปต์", title: "NC Crafting",  subtitle: "โต๊ะคราฟ/ดิบวก", price: 3900, image: "/src/images/1.png" },
  { id: 2, tag: "สคริปต์", title: "[Casino] NC Sicbo", subtitle: "สูง ต่ำ เขย่าๆ", price: 3200, image: "/src/images/img01.png" },
  { id: 3, tag: "สคริปต์", title: "NC Itemset", subtitle: "[All-in-One] แพ็กเดจ, กาชา/กล่องสุ่ม, กล่องเลือก", price: 2700, image: "/src/images/img02.png" },
  { id: 4, tag: "สคริปต์", title: "[Casino] NC Baccarat", subtitle: "โต๊ะบาคาร่า เจอพาบางจงโกะ", price: 2900, image: "/src/images/img03.png" },
  { id: 5, tag: "สคริปต์", title: "NC Music Players", subtitle: "เครื่องเสียงและลำโพง", price: 2800, image: "/src/images/img06.png" },
  { id: 6, tag: "สคริปต์", title: "CS Garage", subtitle: "ระบบโรงรถ กุญแจ ยานพาหนะ", price: 2500, image: "/src/images/garage.png" },
];

const ScriptDetail = () => {
  const { id } = useParams();
  const product = products.find((p) => String(p.id) === String(id));

  if (!product) {
    return (
      <main className="bg-[#2C313A] min-h-screen flex items-center justify-center">
        <div className="text-center text-white">
          <p className="text-2xl font-bold mb-3">ไม่พบสินค้า</p>
          <Link to="/scripts" className="text-teal-300 hover:text-teal-200 underline">← กลับไปหน้าสคริปต์</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="bg-[#2C313A] min-h-screen">
      <div className="max-w-5xl mx-auto px-5 md:px-6 lg:px-8 py-8 md:py-10">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-white text-2xl md:text-3xl font-extrabold">{product.title}</h1>
          <Link to="/scripts" className="text-teal-300 hover:text-teal-200 underline">← กลับ</Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white/5 rounded-2xl p-3 shadow-xl">
            <img src={product.image} alt={product.title} className="w-full h-[360px] object-cover rounded-xl" />
          </div>

          <div className="bg-[#232830] rounded-2xl p-6 shadow-xl text-gray-100">
            <p className="text-teal-300 font-semibold mb-2">{product.tag}</p>
            <p className="text-gray-300">{product.subtitle}</p>
            <p className="text-teal-300 text-2xl font-extrabold mt-6">
              {product.price.toLocaleString()} Points
            </p>

            <div className="mt-6 space-y-2 text-gray-300">
              <p>🧩 ฟีเจอร์เด่น: รองรับระบบหลัก, UI ใช้งานง่าย, ปรับแต่งได้</p>
              <p>🛠️ ความต้องการ: รองรับ FiveM ล่าสุด</p>
              <p>📦 สิ่งที่ได้รับ: ไฟล์สคริปต์ + วิธีติดตั้ง</p>
            </div>

            <div className="mt-6 flex gap-3">
              <a
                href="https://discord.gg/Syv58X6bpZ"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-5 py-2 rounded-xl bg-teal-500 hover:bg-teal-600 text-white font-semibold"
              >
                ติดต่อ/สั่งซื้อผ่าน Discord
              </a>
              <Link
                to="/scripts"
                className="inline-flex items-center justify-center px-5 py-2 rounded-xl border border-white/20 text-white hover:bg-white/10"
              >
                ดูสคริปต์อื่น ๆ
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default ScriptDetail;
