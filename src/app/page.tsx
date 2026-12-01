"use client";
import { useState } from "react";
import Header from "@/components/Header";

const PARTS = [
  { id: 1, name: "AMD Ryzen 5 5600", cat: "Процесор", brand: "AMD", info: "6 ядер / 12 потоків, 3.5-4.4 ГГц", sock: "AM4", ram: "DDR4", tdp: "65 Вт", war: "36 міс", price: 4599 },
  { id: 2, name: "AMD Ryzen 5 7500F", cat: "Процесор", brand: "AMD", info: "6 ядер / 12 потоків, 3.7-5.0 ГГц", sock: "AM5", ram: "DDR5", tdp: "65 Вт", war: "36 міс", price: 6899 },
  { id: 3, name: "AMD Ryzen 7 7800X3D", cat: "Процесор", brand: "AMD", info: "8 ядер / 16 потоків, 96MB L3 кеш", sock: "AM5", ram: "DDR5", tdp: "120 Вт", war: "36 міс", price: 18999 },
  { id: 4, name: "Intel Core i5-12400F", cat: "Процесор", brand: "Intel", info: "6 ядер / 12 потоків, до 4.4 ГГц", sock: "LGA1700", ram: "DDR4", tdp: "65 Вт", war: "36 міс", price: 5199 },
  { id: 5, name: "Intel Core i5-14400F", cat: "Процесор", brand: "Intel", info: "10 ядер / 16 потоків, до 4.7 ГГц", sock: "LGA1700", ram: "DDR5", tdp: "65 Вт", war: "36 міс", price: 8499 },
  { id: 6, name: "Intel Core i7-14700KF", cat: "Процесор", brand: "Intel", info: "20 ядер / 28 потоків, до 5.6 ГГц", sock: "LGA1700", ram: "DDR5", tdp: "125 Вт", war: "36 міс", price: 16999 },
  { id: 7, name: "ASUS PRIME B550M-A", cat: "Плата", brand: "ASUS", info: "Micro-ATX, 4xDDR4, 2xM.2", sock: "AM4", ram: "DDR4", tdp: "30 Вт", war: "36 міс", price: 3899 },
  { id: 8, name: "MSI B650 Gaming Plus WiFi", cat: "Плата", brand: "MSI", info: "ATX, Wi-Fi 6E, 2.5G LAN", sock: "AM5", ram: "DDR5", tdp: "35 Вт", war: "36 міс", price: 7299 },
  { id: 9, name: "Gigabyte B650 AORUS Elite", cat: "Плата", brand: "Gigabyte", info: "ATX, 14+2+1 фаз живлення", sock: "AM5", ram: "DDR5", tdp: "35 Вт", war: "36 міс", price: 8999 },
  { id: 10, name: "MSI PRO B760M-P DDR4", cat: "Плата", brand: "MSI", info: "Micro-ATX, PCIe 4.0, 2xM.2", sock: "LGA1700", ram: "DDR4", tdp: "30 Вт", war: "36 міс", price: 4299 },
  { id: 11, name: "ASUS TUF B760-Plus WiFi", cat: "Плата", brand: "ASUS", info: "ATX, Wi-Fi 6, PCIe 5.0", sock: "LGA1700", ram: "DDR5", tdp: "35 Вт", war: "36 міс", price: 7599 },
  { id: 12, name: "MSI GeForce RTX 3060 12GB", cat: "Відеокарта", brand: "MSI", info: "12GB GDDR6, 192-bit, 2 кулери", sock: "PCIe 4.0", ram: "GDDR6", tdp: "170 Вт", war: "36 міс", price: 11999 },
  { id: 13, name: "ASUS GeForce RTX 4060 Dual", cat: "Відеокарта", brand: "ASUS", info: "8GB GDDR6, DLSS 3, 128-bit", sock: "PCIe 4.0", ram: "GDDR6", tdp: "115 Вт", war: "36 міс", price: 13499 },
  { id: 14, name: "Gigabyte RTX 4070 Super", cat: "Відеокарта", brand: "Gigabyte", info: "12GB GDDR6X, 3 кулери Windforce", sock: "PCIe 4.0", ram: "GDDR6X", tdp: "220 Вт", war: "36 міс", price: 27999 },
  { id: 15, name: "ASUS TUF RTX 4070 Ti Super", cat: "Відеокарта", brand: "ASUS", info: "16GB GDDR6X, 256-bit, метал", sock: "PCIe 4.0", ram: "GDDR6X", tdp: "285 Вт", war: "36 міс", price: 38999 },
  { id: 16, name: "Sapphire RX 6600 Pulse 8GB", cat: "Відеокарта", brand: "Sapphire", info: "8GB GDDR6, 128-bit, тиха", sock: "PCIe 4.0", ram: "GDDR6", tdp: "132 Вт", war: "24 міс", price: 9299 },
  { id: 17, name: "Sapphire RX 7700 XT 12GB", cat: "Відеокарта", brand: "Sapphire", info: "12GB GDDR6, 192-bit, 2K геймінг", sock: "PCIe 4.0", ram: "GDDR6", tdp: "245 Вт", war: "24 міс", price: 19499 },
  { id: 18, name: "Kingston Fury DDR4 16GB", cat: "ОЗП", brand: "Kingston", info: "2x8GB, 3200 МГц, CL16", sock: "DIMM", ram: "DDR4", tdp: "5 Вт", war: "60 міс", price: 1799 },
  { id: 19, name: "G.Skill Ripjaws DDR4 32GB", cat: "ОЗП", brand: "G.Skill", info: "2x16GB, 3600 МГц, CL18", sock: "DIMM", ram: "DDR4", tdp: "5 Вт", war: "60 міс", price: 3199 },
  { id: 20, name: "Kingston Fury DDR5 32GB", cat: "ОЗП", brand: "Kingston", info: "2x16GB, 6000 МГц, CL30 EXPO", sock: "DIMM", ram: "DDR5", tdp: "8 Вт", war: "60 міс", price: 4899 },
  { id: 21, name: "Corsair Vengeance DDR5 32GB", cat: "ОЗП", brand: "Corsair", info: "2x16GB, 6000 МГц, RGB підсвітка", sock: "DIMM", ram: "DDR5", tdp: "10 Вт", war: "60 міс", price: 5499 },
  { id: 22, name: "Kingston NV2 500GB", cat: "SSD", brand: "Kingston", info: "Читання 3500 / Запис 2100 МБ/с", sock: "M.2 NVMe", ram: "3D NAND", tdp: "3 Вт", war: "36 міс", price: 1699 },
  { id: 23, name: "Kingston KC3000 1TB", cat: "SSD", brand: "Kingston", info: "Читання 7000 / Запис 6000 МБ/с", sock: "M.2 PCIe 4.0", ram: "TLC + DRAM", tdp: "5 Вт", war: "60 міс", price: 3699 },
  { id: 24, name: "Samsung 990 PRO 2TB", cat: "SSD", brand: "Samsung", info: "Читання 7450 / Запис 6900 МБ/с", sock: "M.2 PCIe 4.0", ram: "V-NAND TLC", tdp: "6 Вт", war: "60 міс", price: 7499 },
  { id: 25, name: "MSI MAG A650BN 650W", cat: "БЖ", brand: "MSI", info: "650 Вт, 80 PLUS Bronze, 120мм кулер", sock: "ATX", ram: "DC-DC", tdp: "650 Вт", war: "60 міс", price: 2599 },
  { id: 26, name: "be quiet! System Power 10 750W", cat: "БЖ", brand: "be quiet!", info: "750 Вт, 80 PLUS Bronze, тихий", sock: "ATX", ram: "4x PCIe", tdp: "750 Вт", war: "60 міс", price: 3499 },
  { id: 27, name: "DeepCool AK400", cat: "Кулер", brand: "DeepCool", info: "4 теплові трубки, до 220W TDP", sock: "AM4/AM5/1700", ram: "1850 об/хв", tdp: "220 Вт", war: "36 міс", price: 1399 },
  { id: 28, name: "DeepCool CC560 Black", cat: "Корпус", brand: "DeepCool", info: "Mid-Tower, 4 LED вентилятори, скло", sock: "ATX / mATX", ram: "GPU до 370мм", tdp: "-", war: "12 міс", price: 2499 },
  { id: 29, name: "NZXT H5 Flow Black", cat: "Корпус", brand: "NZXT", info: "Mid-Tower, перфорація, обдув GPU", sock: "ATX / mATX", ram: "GPU до 365мм", tdp: "-", war: "24 міс", price: 4299 },
];

const SLOTS = ["Процесор", "Плата", "Відеокарта", "ОЗП", "SSD", "БЖ", "Кулер", "Корпус"];
export default function Home() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("Усі");
  const [build, setBuild] = useState<any>({});
  const [favs, setFavs] = useState<number[]>([]);
  const [comp, setComp] = useState<number[]>([]);

  const tog = (arr: number[], fn: any, id: number) => fn(arr.includes(id) ? arr.filter((x) => x !== id) : [...arr, id]);

  const autoPick = () => {
    const n = { ...build };
    if (!n["Процесор"]) n["Процесор"] = PARTS.find((p) => p.cat === "Процесор" && p.sock === "AM5");
    if (!n["Плата"]) n["Плата"] = PARTS.find((p) => p.cat === "Плата" && p.sock === n["Процесор"]?.sock);
    if (!n["ОЗП"]) n["ОЗП"] = PARTS.find((p) => p.cat === "ОЗП" && p.ram === (n["Плата"]?.ram || n["Процесор"]?.ram));
    SLOTS.forEach((s) => { if (!n[s]) n[s] = PARTS.find((p) => p.cat === s); });
    setBuild(n);
  };

  const onHead = (e: any) => {
    const el = e.target.closest("a, button");
    if (!el) return;
    const h = el.getAttribute("href") || "", t = (el.textContent || "").toLowerCase();
    if (h.includes("comp") || t.includes("порівн")) { e.preventDefault(); setCat("Порівняння"); }
    else if (h.includes("fav") || h.includes("wish") || t.includes("обран")) { e.preventDefault(); setCat("Обране"); }
    else if (h.includes("catalog") || t.includes("каталог")) { e.preventDefault(); setCat("Усі"); setQ(""); }
    else if (h.includes("checkout") || t.includes("кошик") || t.includes("оформ")) {
      e.preventDefault();
      if (total > 0) { alert("Замовлення на " + total + " грн оформлено!"); setBuild({}); }
    }
  };

  const list = PARTS.filter((p) => {
    if (cat === "Обране") return favs.includes(p.id);
    if (cat === "Порівняння") return comp.includes(p.id);
    const cpu = build["Процесор"], mobo = build["Плата"], ram = build["ОЗП"];
    if (cat !== "Усі" && p.cat !== cat) return false;
    if (p.cat === "Плата" && cpu && p.sock !== cpu.sock) return false;
    if (p.cat === "Процесор" && mobo && p.sock !== mobo.sock) return false;
    if (p.cat === "ОЗП" && (mobo || cpu) && p.ram !== (mobo?.ram || cpu?.ram)) return false;
    return p.name.toLowerCase().includes(q.toLowerCase()) || p.cat.toLowerCase().includes(q.toLowerCase()) || p.info.toLowerCase().includes(q.toLowerCase());
  });

  const total = Object.values(build).reduce((s: number, item: any) => s + (item?.price || 0), 0);

  return (
    <div className="min-h-screen bg-neutral-50" onInput={(e: any) => { if (e.target.tagName === "INPUT") setQ(e.target.value); }} onSubmit={(e) => e.preventDefault()}>
      <div onClick={onHead}><Header /></div>
      <main className="mx-auto max-w-[1450px] p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            {["Усі", ...SLOTS].map((c) => <button key={c} onClick={() => setCat(c)} className={"px-3 py-1.5 rounded-lg text-sm font-medium " + (cat === c ? "bg-blue-600 text-white" : "bg-white border")}>{c}</button>)}
            <button onClick={() => setCat("Обране")} className={"px-3 py-1.5 rounded-lg text-sm font-medium " + (cat === "Обране" ? "bg-rose-600 text-white" : "bg-white border text-rose-600")}>Обране ({favs.length})</button>
            <button onClick={() => setCat("Порівняння")} className={"px-3 py-1.5 rounded-lg text-sm font-medium " + (cat === "Порівняння" ? "bg-amber-600 text-white" : "bg-white border text-amber-700")}>Порівняння ({comp.length})</button>
            {q && <button onClick={() => setQ("")} className="px-3 py-1.5 rounded-lg text-xs bg-red-100 text-red-600">Пошук: {q} X</button>}
          </div>
          {list.length === 0 && <div className="bg-white p-8 rounded-xl border text-center text-neutral-500 text-sm">Список порожній. Натисніть «Порівняти» біля кількох деталей!</div>}
          {cat === "Порівняння" && list.length > 0 ? (
            <div className="bg-white rounded-xl border overflow-x-auto">
              <table className="w-full text-sm text-left">
                <tbody>
                  <tr className="bg-neutral-100 border-b"><th className="p-3 w-40">Модель</th>{list.map((p) => <td key={p.id} className="p-3 font-bold text-base">{p.name}</td>)}</tr>
                  <tr className="border-b"><th className="p-3 text-neutral-500">Бренд</th>{list.map((p) => <td key={p.id} className="p-3 font-medium">{p.brand}</td>)}</tr>
                  <tr className="border-b"><th className="p-3 text-neutral-500">Категорія</th>{list.map((p) => <td key={p.id} className="p-3">{p.cat}</td>)}</tr>
                  <tr className="border-b"><th className="p-3 text-neutral-500">Характеристики</th>{list.map((p) => <td key={p.id} className="p-3">{p.info}</td>)}</tr>
                  <tr className="border-b"><th className="p-3 text-neutral-500">Сокет / Роз'єм</th>{list.map((p) => <td key={p.id} className="p-3">{p.sock}</td>)}</tr>
                  <tr className="border-b"><th className="p-3 text-neutral-500">Тип пам'яті / Особл.</th>{list.map((p) => <td key={p.id} className="p-3">{p.ram}</td>)}</tr>
                  <tr className="border-b"><th className="p-3 text-neutral-500">TDP / Потужність</th>{list.map((p) => <td key={p.id} className="p-3">{p.tdp}</td>)}</tr>
                  <tr className="border-b"><th className="p-3 text-neutral-500">Гарантія</th>{list.map((p) => <td key={p.id} className="p-3 text-green-700 font-medium">{p.war}</td>)}</tr>
                  <tr className="border-b bg-blue-50/40"><th className="p-3">Ціна</th>{list.map((p) => <td key={p.id} className="p-3 font-bold text-lg text-blue-700">{p.price} грн</td>)}</tr>
                  <tr><th className="p-3">Дія</th>{list.map((p) => <td key={p.id} className="p-3"><div className="flex gap-2"><button onClick={() => setBuild({ ...build, [p.cat]: p })} className="bg-blue-600 text-white px-3 py-1.5 rounded-lg text-xs">+ У збірку</button><button onClick={() => tog(comp, setComp, p.id)} className="border px-2.5 py-1.5 rounded-lg text-xs text-red-500">Прибрати</button></div></td>)}</tr>
                </tbody>
              </table>
            </div>
          ) : list.map((p) => (
            <div key={p.id} className="flex justify-between items-center bg-white p-4 rounded-xl border">
              <div><div className="text-xs text-neutral-500">{p.cat} • {p.brand} • {p.info}</div><div className="font-bold">{p.name}</div></div>
              <div className="flex items-center gap-2"><span className="font-bold mr-1">{p.price} грн</span><button onClick={() => tog(comp, setComp, p.id)} className={"px-2.5 py-1.5 rounded-lg border text-xs " + (comp.includes(p.id) ? "bg-amber-100 border-amber-400 font-bold" : "")}>Порівняти</button><button onClick={() => tog(favs, setFavs, p.id)} className={"px-2.5 py-1.5 rounded-lg border text-xs " + (favs.includes(p.id) ? "bg-rose-100 border-rose-400 text-rose-600 font-bold" : "")}>{favs.includes(p.id) ? "В обраному" : "В обране"}</button><button onClick={() => setBuild({ ...build, [p.cat]: p })} className={"px-4 py-2 rounded-lg text-sm text-white " + (build[p.cat]?.id === p.id ? "bg-green-600" : "bg-blue-600")}>{build[p.cat]?.id === p.id ? "Обрано" : "+ Додати"}</button></div>
            </div>
          ))}
        </div>
        <div className="bg-white p-6 rounded-xl border h-fit sticky top-6">
          <div className="flex justify-between items-center mb-4"><h2 className="font-bold text-lg">Ваша збірка ПК</h2><div className="flex gap-2"><button onClick={autoPick} className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-lg text-xs font-bold">Підібрати</button>{total > 0 && <button onClick={() => setBuild({})} className="text-xs text-red-500 px-2">Очистити</button>}</div></div>
          <div className="space-y-2 mb-4">{SLOTS.map((s) => <div key={s} onClick={() => setCat(s)} className="p-2.5 border rounded-lg text-sm flex justify-between items-center cursor-pointer hover:bg-neutral-50"><span className="text-neutral-500">{s}:</span><div className="flex items-center gap-2"><span className="font-medium text-right">{build[s] ? build[s].name + " (" + build[s].price + " грн)" : "+ Обрати"}</span>{build[s] && <button onClick={(e) => { e.stopPropagation(); const c = { ...build }; delete c[s]; setBuild(c); }} className="text-red-500 font-bold px-1">X</button>}</div></div>)}</div>
          <div className="border-t pt-3 font-bold text-lg flex justify-between mb-3"><span>Разом:</span><span>{total} грн</span></div>
          <button disabled={total === 0} onClick={() => { alert("Замовлення на " + total + " грн оформлено!"); setBuild({}); }} className="w-full bg-neutral-900 text-white py-3 rounded-xl font-semibold disabled:bg-neutral-300">Оформити збірку</button>
        </div>
      </main>
    </div>
  );
}
