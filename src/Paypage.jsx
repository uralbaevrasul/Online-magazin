import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CardContext } from './CardContext';
import { ArrowLeft, CreditCard, Lock, CheckCircle2, ChevronRight, Smartphone, Building2 } from 'lucide-react';

const INPUT_CLASS =
  "w-full border border-gray-200 rounded-2xl px-4 py-3 text-sm font-medium text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-white";

const LABEL_CLASS = "block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5";

export default function PayPage() {
  const { cart, clearCart } = useContext(CardContext);
  const navigate = useNavigate();

  const [paymentMethod, setPaymentMethod] = useState('card');
  const [step, setStep] = useState(1); // 1 = form, 2 = success
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    cardNumber: '',
    expiry: '',
    cvv: '',
    cardHolder: '',
    phone: '',
  });

  const totalAmount = cart.reduce((sum, item) => sum + item.price, 0);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === 'cardNumber') {
      const clean = value.replace(/\D/g, '').slice(0, 16);
      const formatted = clean.replace(/(.{4})/g, '$1 ').trim();
      setForm((prev) => ({ ...prev, cardNumber: formatted }));
      return;
    }
    if (name === 'expiry') {
      const clean = value.replace(/\D/g, '').slice(0, 4);
      const formatted = clean.length > 2 ? clean.slice(0, 2) + '/' + clean.slice(2) : clean;
      setForm((prev) => ({ ...prev, expiry: formatted }));
      return;
    }
    if (name === 'cvv') {
      const clean = value.replace(/\D/g, '').slice(0, 3);
      setForm((prev) => ({ ...prev, cvv: clean }));
      return;
    }

    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep(2);
      if (clearCart) clearCart();
    }, 2000);
  };

  // ─── Success Screen ───────────────────────────────────────────────────────
  if (step === 2) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6">
        <div className="bg-white p-10 rounded-3xl shadow-sm text-center max-w-md w-full border border-gray-100">
          <div className="bg-green-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="text-green-500 w-10 h-10" />
          </div>
          <h2 className="text-2xl font-black text-gray-900 mb-2">To'lov muvaffaqiyatli!</h2>
          <p className="text-gray-500 text-sm leading-relaxed mb-2">
            Buyurtmangiz qabul qilindi. Tez orada elektron pochtangizga tasdiqlash xati yuboriladi.
          </p>
          <p className="text-blue-600 font-black text-lg mb-8">${totalAmount.toFixed(2)}</p>
          <button
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 px-8 rounded-2xl transition-all active:scale-95 shadow-lg shadow-blue-200"
          >
            <ArrowLeft size={18} /> Bosh sahifaga qaytish
          </button>
        </div>
      </div>
    );
  }

  // ─── Payment Form ─────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Navbar */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm mb-12">
        <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
          <span className="text-blue-600 font-black text-xl tracking-tight">🛍 ShopZone</span>
          <Link
            to="/Savat"
            className="flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-blue-600 transition-colors"
          >
            <ArrowLeft size={16} /> Savatga qaytish
          </Link>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-6 pb-16">
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* ── Left: Form ─────────────────────────────────────────────── */}
            <div className="lg:col-span-2 space-y-6">

              {/* Contact Info */}
              <div className="bg-white p-7 rounded-3xl shadow-sm border border-gray-100">
                <h2 className="text-base font-black text-gray-900 mb-6 flex items-center gap-2">
                  <span className="bg-blue-600 text-white w-6 h-6 rounded-full text-xs flex items-center justify-center font-black">1</span>
                  Aloqa ma'lumotlari
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={LABEL_CLASS}>To'liq ism</label>
                    <input
                      name="fullName"
                      value={form.fullName}
                      onChange={handleChange}
                      placeholder="Abdullayev Jasur"
                      className={INPUT_CLASS}
                      required
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>Email</label>
                    <input
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="jasur@example.com"
                      className={INPUT_CLASS}
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <div className="bg-white p-7 rounded-3xl shadow-sm border border-gray-100">
                <h2 className="text-base font-black text-gray-900 mb-6 flex items-center gap-2">
                  <span className="bg-blue-600 text-white w-6 h-6 rounded-full text-xs flex items-center justify-center font-black">2</span>
                  To'lov usuli
                </h2>

                {/* Method tabs */}
                <div className="flex gap-3 mb-6">
                  {[
                    { id: 'card', icon: <CreditCard size={16} />, label: "Karta" },
                    { id: 'payme', icon: <Smartphone size={16} />, label: "Payme" },
                    { id: 'click', icon: <Building2 size={16} />, label: "Click" },
                  ].map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setPaymentMethod(m.id)}
                      className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl text-sm font-bold border transition-all ${
                        paymentMethod === m.id
                          ? 'bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-100'
                          : 'bg-white text-gray-600 border-gray-200 hover:border-blue-300'
                      }`}
                    >
                      {m.icon} {m.label}
                    </button>
                  ))}
                </div>

                {/* Card Form */}
                {paymentMethod === 'card' && (
                  <div className="space-y-4">
                    <div>
                      <label className={LABEL_CLASS}>Karta raqami</label>
                      <div className="relative">
                        <input
                          name="cardNumber"
                          value={form.cardNumber}
                          onChange={handleChange}
                          placeholder="0000 0000 0000 0000"
                          className={INPUT_CLASS + " pr-12"}
                          required
                        />
                        <CreditCard
                          size={18}
                          className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-300"
                        />
                      </div>
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>Karta egasining ismi</label>
                      <input
                        name="cardHolder"
                        value={form.cardHolder}
                        onChange={handleChange}
                        placeholder="JASUR ABDULLAYEV"
                        className={INPUT_CLASS}
                        required
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className={LABEL_CLASS}>Amal qilish muddati</label>
                        <input
                          name="expiry"
                          value={form.expiry}
                          onChange={handleChange}
                          placeholder="MM/YY"
                          className={INPUT_CLASS}
                          required
                        />
                      </div>
                      <div>
                        <label className={LABEL_CLASS}>CVV</label>
                        <input
                          name="cvv"
                          value={form.cvv}
                          onChange={handleChange}
                          placeholder="•••"
                          type="password"
                          className={INPUT_CLASS}
                          required
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Payme */}
                {paymentMethod === 'payme' && (
                  <div className="space-y-4">
                    <div>
                      <label className={LABEL_CLASS}>Telefon raqam</label>
                      <input
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+998 90 000 00 00"
                        className={INPUT_CLASS}
                        required
                      />
                    </div>
                    <div className="bg-blue-50 rounded-2xl p-4 text-sm text-blue-700 font-medium">
                      Payme ilovasi orqali to'lov tasdiqlashingiz so'raladi. Telefon raqamingizni kiriting.
                    </div>
                  </div>
                )}

                {/* Click */}
                {paymentMethod === 'click' && (
                  <div className="space-y-4">
                    <div>
                      <label className={LABEL_CLASS}>Telefon raqam</label>
                      <input
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+998 90 000 00 00"
                        className={INPUT_CLASS}
                        required
                      />
                    </div>
                    <div className="bg-green-50 rounded-2xl p-4 text-sm text-green-700 font-medium">
                      Click ilovasi orqali to'lov tasdiqlashingiz so'raladi. Telefon raqamingizni kiriting.
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* ── Right: Order Summary ────────────────────────────────────── */}
            <div className="lg:col-span-1">
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 sticky top-24">
                <h3 className="text-base font-black text-gray-900 mb-6">Buyurtma xulosasi</h3>

                {/* Items mini list */}
                <div className="space-y-3 mb-6">
                  {cart.map((item, index) => (
                    <div key={`${item.id}-${index}`} className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gray-50 rounded-xl flex-shrink-0 p-1">
                        <img
                          src={item.thumbnail || item.images?.[0]}
                          alt={item.title}
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <p className="text-xs font-semibold text-gray-700 flex-grow truncate">{item.title}</p>
                      <span className="text-xs font-black text-blue-600 flex-shrink-0">${item.price}</span>
                    </div>
                  ))}
                </div>

                {/* Totals */}
                <div className="space-y-4 border-t border-gray-100 pt-5 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500 font-medium">Mahsulotlar ({cart.length})</span>
                    <span className="text-gray-900 font-bold">${totalAmount.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500 font-medium">Yetkazib berish</span>
                    <span className="text-green-600 font-bold uppercase text-[10px] tracking-widest bg-green-50 px-2 py-1 rounded">
                      Bepul
                    </span>
                  </div>
                </div>

                <div className="flex justify-between items-end mb-8">
                  <span className="text-gray-900 font-bold">Jami:</span>
                  <span className="text-3xl font-black text-blue-600 leading-none">
                    ${totalAmount.toFixed(2)}
                  </span>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-70 text-white font-bold py-4 rounded-2xl transition-all shadow-lg shadow-blue-100 active:scale-[0.98] mb-4 flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                      </svg>
                      Jarayonda...
                    </>
                  ) : (
                    <>
                      <Lock size={16} /> To'lovni tasdiqlash
                    </>
                  )}
                </button>

                {/* Trust badges */}
                <div className="flex items-center justify-center gap-2 mb-3">
                  <Lock size={12} className="text-gray-400" />
                  <p className="text-[10px] text-gray-400 font-semibold">256-bit SSL himoyalangan</p>
                </div>
                <p className="text-[10px] text-gray-400 text-center leading-relaxed">
                  Tugmani bosish orqali siz xizmat ko'rsatish shartlariga rozilik bildirgan hisoblanasiz.
                </p>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}