"use client";
import { useState, useEffect } from "react";
import Header from "@/components/Header";

export default function CheckoutPage() {
  const [cart, setCart] = useState<any[]>([]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("pcmarket_cart");
    if (saved) setCart(JSON.parse(saved));
  }, []);

  const removeItem = (idx: number) => {
    const updated = cart.filter((_, i) => i !== idx);
    setCart(updated);
    localStorage.setItem("pcmarket_cart", JSON.stringify(updated));
  };

  const clearCart = () => {
    setCart([]);
    localStorage.removeItem("pcmarket_cart");
  };

  const total = cart.reduce((s, item) => s + (item.price || 0), 0);

  const handleOrder = (e: any) => {
    e.preventDefault();
    alert("Дякуємо, " + name + "! Ваше замовлення на " + total + " грн прийнято.");
    clearCart();
    setName("");
    setPhone("");
  };

  return (
    <div className="min-h-screen bg-neutral-50">
      <Header />
      <main className="mx-auto max-w-[1100px] p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Кошик та оформлення ({cart.length})</h1>
          {cart.length > 0 ? <button onClick={clearCart} className="text-sm text-red-500 hover:underline">Очистити кошик</button> : null}
        </div>

        {cart.length === 0 ? (
          <div className="bg-white p-10 rounded-2xl border text-center space-y-3">
            <p className="text-neutral-500">Ваш кошик поки що порожній.</p>
            <div className="flex justify-center gap-3">
              <a href="/" className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm">До конфігуратора</a>
              <a href="/catalog" className="bg-neutral-100 text-neutral-800 px-4 py-2 rounded-lg text-sm">У каталог</a>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-3">
              {cart.map((item, idx) => (
                <div key={idx} className="bg-white p-4 rounded-xl border flex justify-between items-center">
                  <div>
                    <div className="text-xs text-neutral-500">{item.cat}</div>
                    <div className="font-bold">{item.name}</div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="font-bold">{item.price} грн</span>
                    <button onClick={() => removeItem(idx)} className="text-red-500 font-bold px-2">X</button>
                  </div>
                </div>
              ))}
            </div>

            <form onSubmit={handleOrder} className="bg-white p-6 rounded-xl border h-fit space-y-3">
              <h2 className="font-bold text-lg border-b pb-3">Оформлення замовлення</h2>
              <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Ваше ім'я" className="w-full border rounded-xl p-3 text-sm" />
              <input required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Номер телефону" className="w-full border rounded-xl p-3 text-sm" />
              <div className="flex justify-between font-bold text-lg pt-2 border-t">
                <span>Разом:</span>
                <span>{total} грн</span>
              </div>
              <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold text-sm">Підтвердити замовлення</button>
            </form>
          </div>
        )}
      </main>
    </div>
  );
}
