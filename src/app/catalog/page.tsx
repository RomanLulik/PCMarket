"use client";
import { useState } from "react";
import Header from "@/components/Header";

const ITEMS = [
  { id: 1, name: "AMD Ryzen 5 5600", cat: "Процесор", brand: "AMD", info: "6 ядер / 12 потоків, 3.5-4.4 ГГц, AM4, 65W", price: 4599 },
  { id: 2, name: "AMD Ryzen 5 7500F", cat: "Процесор", brand: "AMD", info: "6 ядер / 12 потоків, 3.7-5.0 ГГц, AM5, 65W", price: 6899 },
  { id: 3, name: "AMD Ryzen 7 7800X3D", cat: "Процесор", brand: "AMD", info: "8 ядер / 16 потоків, 96MB кеш, AM5, 120W", price: 18999 },
  { id: 4, name: "Intel Core i5-12400F", cat: "Процесор", brand: "Intel", info: "6 ядер / 12 потоків, до 4.4 ГГц, LGA1700", price: 5199 },
  { id: 5, name: "Intel Core i5-14400F", cat: "Процесор", brand: "Intel", info: "10 ядер / 16 потоків, до 4.7 ГГц, LGA1700", price: 8499 },
  { id: 6, name: "Intel Core i7-14700KF", cat: "Процесор", brand: "Intel", info: "20 ядер / 28 потоків, до 5.6 ГГц, LGA1700", price: 16999 },
  { id: 7, name: "ASUS PRIME B550M-A", cat: "Плата", brand: "ASUS", info: "AM4, Micro-ATX, 4xDDR4, 2xM.2", price: 3899 },
  { id: 8, name: "MSI B650 Gaming Plus WiFi", cat: "Плата", brand: "MSI", info: "AM5, ATX, DDR5, Wi-Fi 6E", price: 7299 },
  { id: 9, name: "Gigabyte B650 AORUS Elite", cat: "Плата", brand: "Gigabyte", info: "AM5, ATX, DDR5, 14+2+1 фаз", price: 8999 },
  { id: 10, name: "MSI PRO B760M-P DDR4", cat: "Плата", brand: "MSI", info: "LGA1700, Micro-ATX, DDR4, 2xM.2", price: 4299 },
  { id: 11, name: "ASUS TUF B760-Plus WiFi", cat: "Плата", brand: "ASUS", info: "LGA1700, ATX, DDR5, Wi-Fi 6", price: 7599 },
  { id: 12, name: "MSI GeForce RTX 3060 12GB", cat: "Відеокарта", brand: "MSI", info: "12GB GDDR6, 192-bit, 2 кулери", price: 11999 },
  { id: 13, name: "ASUS GeForce RTX 4060 Dual", cat: "Відеокарта", brand: "ASUS", info: "8GB GDDR6, DLSS 3, 128-bit", price: 13499 },
  { id: 14, name: "Gigabyte RTX 4070 Super", cat: "Відеокарта", brand: "Gigabyte", info: "12GB GDDR6X, 3 кулери Windforce", price: 27999 },
  { id: 15, name: "ASUS TUF RTX 4070 Ti Super", cat: "Відеокарта", brand: "ASUS", info: "16GB GDDR6X, 256-bit, метал", price: 38999 },
  { id: 16, name: "Sapphire RX 6600 Pulse 8GB", cat: "Відеокарта", brand: "Sapphire", info: "8GB GDDR6, 128-bit, тиха", price: 9299 },
  { id: 17, name: "Sapphire RX 7700 XT 12GB", cat: "Відеокарта", brand: "Sapphire", info: "12GB GDDR6, 192-bit, 2K геймінг", price: 19499 },
  { id: 18, name: "Kingston Fury DDR4 16GB", cat: "ОЗП", brand: "Kingston", info: "2x8GB, 3200 МГц, CL16", price: 1799 },
  { id: 19, name: "G.Skill Ripjaws DDR4 32GB", cat: "ОЗП", brand: "G.Skill", info: "2x16GB, 3600 МГц, CL18", price: 3199 },
  { id: 20, name: "Kingston Fury DDR5 32GB", cat: "ОЗП", brand: "Kingston", info: "2x16GB, 6000 МГц, CL30 EXPO", price: 4899 },
  { id: 21, name: "Corsair Vengeance DDR5 32GB", cat: "ОЗП", brand: "Corsair", info: "2x16GB, 6000 МГц, RGB підсвітка", price: 5499 },
  { id: 22, name: "Kingston NV2 500GB", cat: "SSD", brand: "Kingston", info: "M.2 NVMe, 3500 / 2100 МБ/с", price: 1699 },
  { id: 23, name: "Kingston KC3000 1TB", cat: "SSD", brand: "Kingston", info: "M.2 PCIe 4.0, 7000 МБ/с", price: 3699 },
  { id: 24, name: "Samsung 990 PRO 2TB", cat: "SSD", brand: "Samsung", info: "M.2 PCIe 4.0, 7450 МБ/с", price: 7499 },
  { id: 25, name: "MSI MAG A650BN 650W", cat: "БЖ", brand: "MSI", info: "650 Вт, 80 PLUS Bronze, 120мм", price: 2599 },
  { id: 26, name: "be quiet! System Power 10 750W", cat: "БЖ", brand: "be quiet!", info: "750 Вт, 80 PLUS Bronze, тихий", price: 3499 },
  { id: 27, name: "DeepCool AK400", cat: "Кулер", brand: "DeepCool", info: "4 теплові трубки, до 220W TDP", price: 1399 },
  { id: 28, name: "DeepCool CC560 Black", cat: "Корпус", brand: "DeepCool", info: "Mid-Tower, 4 LED вентилятори", price: 2499 },
  { id: 29, name: "NZXT H5 Flow Black", cat: "Корпус", brand: "NZXT", info: "Mid-Tower, перфорація, скло", price: 4299 },
];

const CATS = ["Усі", "Процесор", "Плата", "Відеокарта", "ОЗП", "SSD", "БЖ", "Кулер", "Корпус"];

const PartPic = ({ cat, brand }: { cat: string; brand: string }) => {
  const icons: any = { "Процесор": "🔲", "Плата": "🎛️", "Відеокарта": "🎮", "ОЗП": "⚡", "SSD": "💾", "БЖ": "🔌", "Кулер": "❄️", "Корпус": "🖥️" };
  return (
    <div className="h-32 bg-gradient-to-br from-slate-800 to-neutral-900 rounded-xl mb-3 flex flex-col items-center justify-center text-white">
      <div className="text-4xl mb-1">{icons[cat] || "📦"}</div>
      <div className="text-[11px] uppercase tracking-wider text-blue-300 font-bold">{brand} - {cat}</div>
    </div>
  );
};
export default function CatalogPage() {
  const [filter, setFilter] = useState("Усі");
  const [q, setQ] = useState("");
  const [view, setView] = useState<any>(null);

  const addToCart = (item: any) => {
    const saved = JSON.parse(localStorage.getItem("pcmarket_cart") || "[]");
    localStorage.setItem("pcmarket_cart", JSON.stringify([...saved, item]));
    if (confirm("Додано в кошик: " + item.name + ". Перейти до кошика?")) {
      window.location.href = "/checkout";
    }
  };

  const list = ITEMS.filter((i) => (filter === "Усі" || i.cat === filter) && (i.name.toLowerCase().includes(q.toLowerCase()) || i.info.toLowerCase().includes(q.toLowerCase())));

  return (
    <div className="min-h-screen bg-neutral-50" onInput={(e: any) => { if (e.target.tagName === "INPUT") setQ(e.target.value); }} onSubmit={(e) => e.preventDefault()}>
      <Header />
      <main className="mx-auto max-w-[1450px] p-6">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-2xl font-bold">Каталог комплектуючих ({list.length})</h1>
          {q ? <button onClick={() => setQ("")} className="px-3 py-1 rounded-lg bg-red-100 text-red-600 text-xs">Пошук: {q} X</button> : null}
        </div>
        <div className="flex flex-wrap gap-2 mb-6">
          {CATS.map((c) => <button key={c} onClick={() => setFilter(c)} className={filter === c ? "px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium" : "px-4 py-2 rounded-lg bg-white border text-sm hover:bg-neutral-100"}>{c}</button>)}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {list.map((item) => (
            <div key={item.id} className="bg-white p-4 rounded-xl border flex flex-col justify-between hover:shadow-md transition">
              <div>
                <div onClick={() => setView(item)} className="cursor-pointer">
                  <PartPic cat={item.cat} brand={item.brand} />
                  <h2 className="font-bold text-base hover:text-blue-600">{item.name}</h2>
                </div>
                <p className="text-xs text-neutral-500 mt-1">{item.info}</p>
              </div>
              <div className="flex justify-between items-center mt-4 pt-3 border-t">
                <span className="font-bold text-lg">{item.price} грн</span>
                <button onClick={() => addToCart(item)} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm">Купити</button>
              </div>
            </div>
          ))}
        </div>
      </main>

      {view ? (
        <div onClick={() => setView(null)} className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50">
          <div onClick={(e) => e.stopPropagation()} className="bg-white rounded-2xl max-w-md w-full p-6 space-y-4 shadow-xl">
            <div className="flex justify-between items-center border-b pb-3">
              <span className="text-xs font-bold uppercase text-blue-600">{view.brand} - {view.cat}</span>
              <button onClick={() => setView(null)} className="text-neutral-500 hover:text-black font-bold">X</button>
            </div>
            <PartPic cat={view.cat} brand={view.brand} />
            <h3 className="text-xl font-bold">{view.name}</h3>
            <div className="text-sm text-neutral-600"><b>Характеристики:</b> {view.info}</div>
            <div className="flex justify-between items-center pt-3 border-t">
              <span className="text-2xl font-bold">{view.price} грн</span>
              <button onClick={() => { addToCart(view); setView(null); }} className="bg-blue-600 text-white px-5 py-2.5 rounded-xl font-semibold text-sm">Купити товар</button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
