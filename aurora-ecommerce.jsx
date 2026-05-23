
import { useState, useEffect, useRef } from "react";
import {
  ShoppingCart, X, Plus, Minus, Heart, Search, Instagram,
  MessageCircle, Star, ChevronRight, ChevronLeft, Menu,
  ArrowRight, Sparkles, Package, Truck, Shield, Check,
  ChevronDown, Home, Store, BookOpen, User
} from "lucide-react";

// ─── DATA ─────────────────────────────────────────────────────────────────────
const PRODUCTS = [
  { id: 1, name: "Llaveros de Tulipanes", category: "Keychains", price: 3, emoji: "🌷", colors: ["#FFB7C5","#FF8FAB","#FFF0F3","#FFD6E0","#C9B1BD"], description: "Sweet tulip keychains, hand-crocheted with premium cotton yarn. Each petal is lovingly stitched for a perfectly fluffy finish.", personalize: false, badge: "Bestseller" },
  { id: 2, name: "Llaveritos de Pollitos", category: "Keychains", price: 3, emoji: "🐣", colors: ["#FFF3B0","#FFE66D","#FFD93D","#F4D03F"], description: "Adorable baby chick keychains. Tiny, squishy, and full of sunshine energy. A perfect gift for any occasion.", personalize: false, badge: null },
  { id: 3, name: "Llaveros de Flores", category: "Keychains", price: 3, emoji: "🌸", colors: ["#FFB7C5","#B5EAD7","#C7CEEA","#FFDAC1","#FF9AA2"], description: "Delicate floral keychains available in a rainbow of pastel colors. Mix and match to create the perfect set.", personalize: false, badge: "New" },
  { id: 4, name: "Llaveritos de Campanas", category: "Keychains", price: 3, emoji: "🔔", colors: ["#E8D5B7","#F5CBA7","#FAD7A0","#F8C471"], description: "Charming bell-shaped keychains with a delicate jingle. Handcrafted to perfection with warm golden tones.", personalize: false, badge: null },
  { id: 5, name: "Llaveros de Abejitas", category: "Keychains", price: 3, emoji: "🐝", colors: ["#FFF3B0","#FFD93D","#F4D03F","#1C1C1C"], description: "Buzzing little bee keychains — striped with care and packed with personality. They won't sting, we promise!", personalize: false, badge: null },
  { id: 6, name: "Amigurumi Vaquitas", category: "Amigurumis", price: 15, emoji: "🐄", colors: ["#FFFFFF","#1C1C1C","#F5CBA7"], description: "Our most beloved creation! Chunky cow amigurumis with signature black spots. 100% hand-knitted with premium soft cotton yarn. Each one is unique.", personalize: false, badge: "Fan Fav" },
  { id: 7, name: "Amigurumi Pollitos", category: "Amigurumis", price: 15, emoji: "🐥", colors: ["#FFF3B0","#FFE66D","#FFD93D"], description: "Round, squishy chick amigurumis that fit in the palm of your hand. Stuffed with premium fiber fill for the ultimate squeezable softness.", personalize: false, badge: null },
  { id: 8, name: "Maceta Girasol", category: "Decoration", price: 4, emoji: "🌻", colors: ["#FFD93D","#F39C12","#27AE60","#795548"], description: "A cheerful sunflower in a crocheted pot — the perfect desk companion. Add a personalized note for color and wrapping preferences.", personalize: true, badge: null },
  { id: 9, name: "Maceta de Plantas", category: "Decoration", price: 5, emoji: "🪴", colors: ["#B5EAD7","#27AE60","#795548","#A5D6A7"], description: "Mini crocheted plant pots with lush greenery. Customize the plant type and pot color. Zero watering required!", personalize: true, badge: "Custom" },
  { id: 10, name: "Ganchitos (Horquillas)", category: "Decoration", price: 2, emoji: "🎀", colors: ["#FFB7C5","#B5EAD7","#C7CEEA","#FFDAC1"], description: "Dainty crocheted hairpins in pastel shades. A tiny touch of handmade magic for your hair.", personalize: false, badge: null },
  { id: 11, name: "Limpiapipas Flores Shrek", category: "Pipe-cleaner", price: 1.50, emoji: "🌿", colors: ["#27AE60","#F4D03F","#E74C3C"], description: "Whimsical Shrek-themed pipe cleaner flowers. A quirky, fun accent piece for your collection.", personalize: false, badge: "Fun Pick" },
  { id: 12, name: "Limpiapipas Lavandas", category: "Pipe-cleaner", price: 1.50, emoji: "💜", colors: ["#9B59B6","#D2B4DE","#A569BD","#7D3C98"], description: "Delicate lavender stems crafted from pipe cleaners. Brings a calming, whimsical vibe to any space.", personalize: false, badge: null },
  { id: 13, name: "Ramos Personalizados", category: "Pipe-cleaner", price: 2, emoji: "💐", colors: ["#FFB7C5","#B5EAD7","#C7CEEA","#FFDAC1","#FF9AA2","#FFD93D"], description: "Custom bouquets made to order! Choose your colors, size, and wrapping style. Perfect for birthdays, graduations, or just because.", personalize: true, badge: "Custom" },
  { id: 14, name: "Llaveros de Medusas", category: "Pipe-cleaner", price: 4, emoji: "🪼", colors: ["#C7CEEA","#B5EAD7","#FFB7C5","#FFDAC1"], description: "Ethereal jellyfish keychains crafted from pipe cleaners with wispy tentacles. Floaty, dreamy, and totally one-of-a-kind.", personalize: false, badge: "New" },
];

const CATEGORIES = ["All", "Keychains", "Amigurumis", "Decoration", "Pipe-cleaner"];

// ─── HELPERS ──────────────────────────────────────────────────────────────────
const formatPrice = (p) => `$${Number(p).toFixed(2)}`;

// ─── PLACEHOLDER IMAGE ────────────────────────────────────────────────────────
const ProductImage = ({ product, className = "", size = "md" }) => {
  const sizes = { sm: "text-4xl", md: "text-6xl", lg: "text-8xl" };
  const gradients = {
    Keychains:   "from-pink-50 to-rose-100",
    Amigurumis:  "from-amber-50 to-yellow-100",
    Decoration:  "from-green-50 to-emerald-100",
    "Pipe-cleaner": "from-purple-50 to-violet-100",
  };
  const bg = gradients[product.category] || "from-pink-50 to-rose-100";
  return (
    <div className={`bg-gradient-to-br ${bg} flex items-center justify-center relative overflow-hidden ${className}`}>
      <div className="absolute inset-0 opacity-10" style={{backgroundImage:`radial-gradient(circle at 20% 80%, #FFB7C5 0%, transparent 50%), radial-gradient(circle at 80% 20%, #FFF0F3 0%, transparent 50%)`}} />
      <span className={`${sizes[size]} select-none drop-shadow-sm`}>{product.emoji}</span>
    </div>
  );
};

// ─── TOAST ────────────────────────────────────────────────────────────────────
const Toast = ({ message, visible }) => (
  <div className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-[200] transition-all duration-500 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"}`}>
    <div className="bg-rose-500 text-white px-5 py-3 rounded-full shadow-xl flex items-center gap-2 text-sm font-medium whitespace-nowrap">
      <Check size={15} strokeWidth={2.5} /> {message}
    </div>
  </div>
);

// ─── NAVBAR ───────────────────────────────────────────────────────────────────
const Navbar = ({ cartCount, onCartOpen, page, setPage }) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  const links = [
    { label: "Home", id: "home" },
    { label: "Shop", id: "shop" },
    { label: "Our Story", id: "story" },
  ];
  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-white/95 backdrop-blur-md shadow-sm" : "bg-white/80 backdrop-blur-sm"}`}>
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <button onClick={() => setPage("home")} className="flex items-center gap-2 group">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-rose-300 to-pink-400 flex items-center justify-center shadow-sm">
            <Sparkles size={16} className="text-white" />
          </div>
          <span className="font-bold text-xl tracking-tight text-rose-800" style={{fontFamily:"Georgia, serif", letterSpacing:"-0.01em"}}>Aurora</span>
          <span className="hidden sm:block text-xs text-rose-400 font-light mt-0.5" style={{fontFamily:"Georgia, serif"}}>Tesoros Artesanales</span>
        </button>
        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-7">
          {links.map(l => (
            <button key={l.id} onClick={() => setPage(l.id)}
              className={`text-sm font-medium transition-colors hover:text-rose-500 ${page === l.id ? "text-rose-500" : "text-stone-600"}`}
              style={{fontFamily:"Georgia, serif"}}>
              {l.label}
            </button>
          ))}
        </nav>
        {/* Actions */}
        <div className="flex items-center gap-2">
          <button onClick={onCartOpen} className="relative p-2 rounded-full hover:bg-rose-50 transition-colors">
            <ShoppingCart size={20} className="text-stone-700" />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-rose-400 text-white text-[10px] font-bold rounded-full flex items-center justify-center animate-bounce-once">
                {cartCount}
              </span>
            )}
          </button>
          <button className="md:hidden p-2 rounded-full hover:bg-rose-50 transition-colors" onClick={() => setMenuOpen(v=>!v)}>
            <Menu size={20} className="text-stone-700" />
          </button>
        </div>
      </div>
      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-rose-100 px-4 py-3 flex flex-col gap-3">
          {links.map(l => (
            <button key={l.id} onClick={() => { setPage(l.id); setMenuOpen(false); }}
              className={`text-sm font-medium py-1 text-left transition-colors hover:text-rose-500 ${page === l.id ? "text-rose-500" : "text-stone-600"}`}
              style={{fontFamily:"Georgia, serif"}}>
              {l.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
};

// ─── CART DRAWER ──────────────────────────────────────────────────────────────
const CartDrawer = ({ open, onClose, cart, onUpdate, onCheckout }) => {
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  return (
    <>
      <div className={`fixed inset-0 bg-black/30 z-[100] transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0 pointer-events-none"}`} onClick={onClose} />
      <div className={`fixed top-0 right-0 h-full w-full max-w-sm bg-white z-[110] shadow-2xl flex flex-col transition-transform duration-400 ${open ? "translate-x-0" : "translate-x-full"}`}>
        <div className="flex items-center justify-between px-5 py-4 border-b border-rose-100">
          <div className="flex items-center gap-2">
            <ShoppingCart size={18} className="text-rose-400" />
            <h2 className="font-semibold text-stone-800" style={{fontFamily:"Georgia, serif"}}>My Cart</h2>
            {cart.length > 0 && <span className="bg-rose-100 text-rose-500 text-xs px-2 py-0.5 rounded-full font-medium">{cart.reduce((s,i)=>s+i.qty,0)} items</span>}
          </div>
          <button onClick={onClose} className="p-1.5 rounded-full hover:bg-rose-50 transition-colors"><X size={18} className="text-stone-500" /></button>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center gap-4 opacity-60">
              <div className="text-6xl">🧶</div>
              <p className="text-stone-500 text-sm" style={{fontFamily:"Georgia, serif"}}>Your cart is empty.<br/>Add something handmade!</p>
            </div>
          ) : cart.map(item => (
            <div key={item.cartId} className="flex gap-3 bg-rose-50/60 rounded-xl p-3">
              <ProductImage product={item} className="w-16 h-16 rounded-lg flex-shrink-0" size="sm" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-stone-800 leading-tight truncate" style={{fontFamily:"Georgia, serif"}}>{item.name}</p>
                {item.color && <p className="text-xs text-stone-400 mt-0.5">Color: {item.color}</p>}
                {item.notes && <p className="text-xs text-stone-400 mt-0.5 truncate">Note: {item.notes}</p>}
                <div className="flex items-center justify-between mt-2">
                  <div className="flex items-center gap-1.5">
                    <button onClick={() => onUpdate(item.cartId, item.qty - 1)} className="w-6 h-6 rounded-full bg-white border border-rose-200 flex items-center justify-center hover:bg-rose-50 transition-colors">
                      <Minus size={10} />
                    </button>
                    <span className="text-sm font-semibold w-5 text-center">{item.qty}</span>
                    <button onClick={() => onUpdate(item.cartId, item.qty + 1)} className="w-6 h-6 rounded-full bg-white border border-rose-200 flex items-center justify-center hover:bg-rose-50 transition-colors">
                      <Plus size={10} />
                    </button>
                  </div>
                  <span className="text-sm font-bold text-rose-500">{formatPrice(item.price * item.qty)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        {cart.length > 0 && (
          <div className="border-t border-rose-100 p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-stone-500 text-sm">Subtotal</span>
              <span className="font-bold text-stone-800 text-lg">{formatPrice(total)}</span>
            </div>
            <p className="text-xs text-stone-400 text-center">🌸 Free gift wrapping on every order</p>
            <button onClick={onCheckout} className="w-full bg-gradient-to-r from-rose-400 to-pink-400 text-white py-3 rounded-xl font-semibold text-sm hover:from-rose-500 hover:to-pink-500 transition-all shadow-md hover:shadow-lg active:scale-98">
              Proceed to Checkout →
            </button>
          </div>
        )}
      </div>
    </>
  );
};

// ─── CHECKOUT PAGE ────────────────────────────────────────────────────────────
const CheckoutPage = ({ cart, onBack, onSuccess }) => {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ name:"", email:"", phone:"", address:"", city:"", zip:"", payment:"card" });
  const [errors, setErrors] = useState({});
  const total = cart.reduce((s,i) => s + i.price * i.qty, 0);
  const set = (k, v) => setForm(f => ({...f, [k]: v}));
  const validate = () => {
    const e = {};
    if (step === 1) {
      if (!form.name.trim()) e.name = "Required";
      if (!form.email.includes("@")) e.email = "Valid email required";
      if (!form.phone.trim()) e.phone = "Required";
    }
    if (step === 2) {
      if (!form.address.trim()) e.address = "Required";
      if (!form.city.trim()) e.city = "Required";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };
  const next = () => { if (validate()) setStep(s => s + 1); };
  const Field = ({ label, name, type = "text", placeholder }) => (
    <div>
      <label className="block text-xs font-medium text-stone-500 mb-1">{label}</label>
      <input type={type} value={form[name]} onChange={e => set(name, e.target.value)} placeholder={placeholder}
        className={`w-full border ${errors[name] ? "border-rose-400 bg-rose-50" : "border-stone-200"} rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-rose-300 transition-all`} />
      {errors[name] && <p className="text-xs text-rose-400 mt-1">{errors[name]}</p>}
    </div>
  );
  return (
    <div className="min-h-screen bg-rose-50/30 pt-20 px-4 pb-10">
      <div className="max-w-xl mx-auto">
        <button onClick={onBack} className="flex items-center gap-1 text-sm text-stone-400 hover:text-rose-500 mb-6 transition-colors">
          <ChevronLeft size={14} /> Back to cart
        </button>
        {/* Steps */}
        <div className="flex items-center gap-2 mb-8">
          {["Contact","Shipping","Payment"].map((s, i) => (
            <div key={s} className="flex items-center gap-2">
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${step > i+1 ? "bg-rose-400 text-white" : step === i+1 ? "bg-rose-400 text-white ring-4 ring-rose-100" : "bg-stone-200 text-stone-400"}`}>
                {step > i+1 ? <Check size={12}/> : i+1}
              </div>
              <span className={`text-xs font-medium ${step === i+1 ? "text-rose-500" : "text-stone-400"}`}>{s}</span>
              {i < 2 && <div className={`flex-1 h-0.5 mx-1 ${step > i+1 ? "bg-rose-300" : "bg-stone-200"}`} style={{width:"2rem"}} />}
            </div>
          ))}
        </div>
        <div className="bg-white rounded-2xl shadow-sm border border-rose-100 p-6 mb-4">
          {step === 1 && (
            <div className="space-y-4">
              <h2 className="font-semibold text-stone-800 mb-4" style={{fontFamily:"Georgia, serif"}}>Contact Information</h2>
              <Field label="Full Name" name="name" placeholder="María García" />
              <Field label="Email" name="email" type="email" placeholder="maria@email.com" />
              <Field label="Phone / WhatsApp" name="phone" placeholder="+503 7XXX XXXX" />
            </div>
          )}
          {step === 2 && (
            <div className="space-y-4">
              <h2 className="font-semibold text-stone-800 mb-4" style={{fontFamily:"Georgia, serif"}}>Shipping Address</h2>
              <Field label="Street Address" name="address" placeholder="Calle Principal #123" />
              <Field label="City / Municipio" name="city" placeholder="San Salvador" />
              <Field label="ZIP / Reference Code" name="zip" placeholder="Optional" />
            </div>
          )}
          {step === 3 && (
            <div className="space-y-4">
              <h2 className="font-semibold text-stone-800 mb-4" style={{fontFamily:"Georgia, serif"}}>Payment Method</h2>
              {[
                { id: "card", icon: "💳", label: "Credit / Debit Card" },
                { id: "transfer", icon: "🏦", label: "Bank Transfer" },
                { id: "wallet", icon: "📱", label: "Digital Wallet (Nequi / Daviplata)" },
              ].map(pm => (
                <label key={pm.id} className={`flex items-center gap-3 border-2 rounded-xl p-4 cursor-pointer transition-all ${form.payment === pm.id ? "border-rose-300 bg-rose-50" : "border-stone-200 hover:border-rose-200"}`}>
                  <input type="radio" name="payment" value={pm.id} checked={form.payment === pm.id} onChange={() => set("payment", pm.id)} className="text-rose-400" />
                  <span className="text-xl">{pm.icon}</span>
                  <span className="text-sm font-medium text-stone-700">{pm.label}</span>
                </label>
              ))}
              {/* Order Summary */}
              <div className="border-t border-rose-100 pt-4 mt-4">
                <h3 className="text-xs font-semibold text-stone-400 uppercase tracking-wider mb-3">Order Summary</h3>
                {cart.map(item => (
                  <div key={item.cartId} className="flex justify-between text-sm py-1">
                    <span className="text-stone-600">{item.name} ×{item.qty}</span>
                    <span className="text-stone-700 font-medium">{formatPrice(item.price * item.qty)}</span>
                  </div>
                ))}
                <div className="flex justify-between font-bold text-stone-800 pt-2 border-t border-rose-100 mt-2">
                  <span>Total</span><span className="text-rose-500">{formatPrice(total)}</span>
                </div>
              </div>
            </div>
          )}
        </div>
        {step < 3
          ? <button onClick={next} className="w-full bg-gradient-to-r from-rose-400 to-pink-400 text-white py-3 rounded-xl font-semibold hover:from-rose-500 hover:to-pink-500 transition-all shadow-md">
              Continue →
            </button>
          : <button onClick={onSuccess} className="w-full bg-gradient-to-r from-rose-400 to-pink-400 text-white py-3 rounded-xl font-semibold hover:from-rose-500 hover:to-pink-500 transition-all shadow-md">
              Place Order 🌸
            </button>
        }
      </div>
    </div>
  );
};

// ─── SUCCESS MODAL ────────────────────────────────────────────────────────────
const SuccessModal = ({ onClose }) => (
  <div className="fixed inset-0 bg-black/40 z-[200] flex items-center justify-center p-4">
    <div className="bg-white rounded-3xl p-8 max-w-sm w-full text-center shadow-2xl animate-in">
      <div className="text-6xl mb-4">🌸</div>
      <h2 className="text-2xl font-bold text-stone-800 mb-2" style={{fontFamily:"Georgia, serif"}}>¡Gracias!</h2>
      <p className="text-stone-500 text-sm mb-1">Your order has been received.</p>
      <p className="text-stone-400 text-xs mb-6">We'll reach out via WhatsApp to confirm details and production time. Each piece is made with love, just for you! 🧶</p>
      <div className="bg-rose-50 rounded-xl p-3 mb-6 text-xs text-rose-400">⏰ Production time: 2–5 business days</div>
      <button onClick={onClose} className="w-full bg-gradient-to-r from-rose-400 to-pink-400 text-white py-3 rounded-xl font-semibold hover:from-rose-500 hover:to-pink-500 transition-all">
        Continue Shopping
      </button>
    </div>
  </div>
);

// ─── PRODUCT CARD ─────────────────────────────────────────────────────────────
const ProductCard = ({ product, onAdd, onView }) => {
  const [liked, setLiked] = useState(false);
  const [adding, setAdding] = useState(false);
  const handleAdd = () => {
    onAdd(product);
    setAdding(true);
    setTimeout(() => setAdding(false), 600);
  };
  return (
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden group border border-rose-50 hover:border-rose-100 hover:-translate-y-1">
      <div className="relative cursor-pointer" onClick={() => onView(product)}>
        <ProductImage product={product} className="w-full h-44 sm:h-48" size="md" />
        {product.badge && (
          <span className="absolute top-2.5 left-2.5 bg-white/90 backdrop-blur-sm text-rose-500 text-[10px] font-bold px-2 py-1 rounded-full shadow-sm">{product.badge}</span>
        )}
        <button onClick={e => { e.stopPropagation(); setLiked(v=>!v); }}
          className="absolute top-2.5 right-2.5 w-8 h-8 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center shadow-sm hover:bg-white transition-colors">
          <Heart size={14} className={liked ? "fill-rose-400 text-rose-400" : "text-stone-400"} />
        </button>
      </div>
      <div className="p-4">
        <h3 className="text-sm font-semibold text-stone-800 leading-tight mb-1 cursor-pointer hover:text-rose-500 transition-colors" style={{fontFamily:"Georgia, serif"}} onClick={() => onView(product)}>
          {product.name}
        </h3>
        <p className="text-xs text-stone-400 mb-3 line-clamp-2">{product.description}</p>
        <div className="flex items-center justify-between">
          <span className="text-rose-500 font-bold text-base">{formatPrice(product.price)}</span>
          <button onClick={handleAdd}
            className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full transition-all ${adding ? "bg-rose-400 text-white" : "bg-rose-50 text-rose-500 hover:bg-rose-400 hover:text-white"}`}>
            {adding ? <><Check size={11}/> Added</> : <><Plus size={11}/> Add</>}
          </button>
        </div>
      </div>
    </div>
  );
};

// ─── PRODUCT DETAIL ───────────────────────────────────────────────────────────
const ProductDetail = ({ product, onAdd, onBack }) => {
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [qty, setQty] = useState(1);
  const [notes, setNotes] = useState("");
  const [adding, setAdding] = useState(false);
  const handleAdd = () => {
    onAdd(product, qty, selectedColor, notes);
    setAdding(true);
    setTimeout(() => setAdding(false), 800);
  };
  return (
    <div className="min-h-screen bg-white pt-20 px-4 pb-16">
      <div className="max-w-4xl mx-auto">
        <button onClick={onBack} className="flex items-center gap-1 text-sm text-stone-400 hover:text-rose-500 mb-6 transition-colors mt-2">
          <ChevronLeft size={14}/> Back to shop
        </button>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Left: Images */}
          <div className="space-y-3">
            <ProductImage product={product} className="w-full h-80 md:h-96 rounded-2xl" size="lg" />
            <div className="grid grid-cols-3 gap-2">
              {[0,1,2].map(i => (
                <ProductImage key={i} product={product} className="w-full h-24 rounded-xl cursor-pointer opacity-60 hover:opacity-100 transition-opacity" size="sm" />
              ))}
            </div>
          </div>
          {/* Right: Info */}
          <div className="space-y-5">
            {product.badge && <span className="inline-block bg-rose-100 text-rose-500 text-xs font-bold px-3 py-1 rounded-full">{product.badge}</span>}
            <h1 className="text-2xl md:text-3xl font-bold text-stone-800 leading-tight" style={{fontFamily:"Georgia, serif"}}>{product.name}</h1>
            <div className="flex items-center gap-3">
              <span className="text-3xl font-bold text-rose-500">{formatPrice(product.price)}</span>
              <div className="flex gap-0.5">{[1,2,3,4,5].map(s=><Star key={s} size={13} className="fill-amber-400 text-amber-400"/>)}</div>
            </div>
            <p className="text-stone-500 text-sm leading-relaxed">{product.description}</p>
            <div className="bg-rose-50 rounded-xl p-3 text-xs text-rose-500 flex items-center gap-2">
              <Sparkles size={13}/> 100% hand-knitted with premium soft cotton yarn
            </div>
            {/* Color Swatches */}
            <div>
              <p className="text-xs font-semibold text-stone-500 uppercase tracking-wider mb-2">Color</p>
              <div className="flex gap-2 flex-wrap">
                {product.colors.map(c => (
                  <button key={c} onClick={() => setSelectedColor(c)}
                    className={`w-8 h-8 rounded-full border-2 transition-all hover:scale-110 ${selectedColor === c ? "border-rose-400 scale-110 shadow-md" : "border-stone-200"}`}
                    style={{backgroundColor: c}} />
                ))}
              </div>
            </div>
            {/* Personalization */}
            {product.personalize && (
              <div>
                <p className="text-xs font-semibold text-stone-500 uppercase tracking-wider mb-2">Personalization Notes</p>
                <textarea value={notes} onChange={e => setNotes(e.target.value)} rows={3}
                  placeholder="Add personalization notes (colors, wrapping preferences, size, etc.)…"
                  className="w-full border border-stone-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-rose-300 resize-none text-stone-700 placeholder-stone-300 transition-all" />
              </div>
            )}
            {/* Qty */}
            <div>
              <p className="text-xs font-semibold text-stone-500 uppercase tracking-wider mb-2">Quantity</p>
              <div className="flex items-center gap-3">
                <button onClick={() => setQty(q => Math.max(1, q-1))} className="w-10 h-10 rounded-full border-2 border-stone-200 flex items-center justify-center hover:border-rose-300 transition-colors"><Minus size={14}/></button>
                <span className="text-lg font-bold w-6 text-center">{qty}</span>
                <button onClick={() => setQty(q => q+1)} className="w-10 h-10 rounded-full border-2 border-stone-200 flex items-center justify-center hover:border-rose-300 transition-colors"><Plus size={14}/></button>
              </div>
            </div>
            <button onClick={handleAdd} className={`w-full py-4 rounded-xl font-semibold text-sm transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 ${adding ? "bg-rose-400 text-white" : "bg-gradient-to-r from-rose-400 to-pink-400 text-white hover:from-rose-500 hover:to-pink-500"}`}>
              {adding ? <><Check size={16}/>Added to cart!</> : <><ShoppingCart size={16}/>Add to Cart — {formatPrice(product.price * qty)}</>}
            </button>
            <div className="grid grid-cols-3 gap-3 pt-2">
              {[["🎁","Gift Ready"],["🧶","Handmade"],["✉️","Made-to-Order"]].map(([ic,lb])=>(
                <div key={lb} className="text-center bg-rose-50 rounded-xl py-3 px-2">
                  <span className="text-lg">{ic}</span>
                  <p className="text-xs text-stone-500 mt-1 font-medium">{lb}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── HOME PAGE ────────────────────────────────────────────────────────────────
const HomePage = ({ onShop, onView, onAdd }) => {
  const featured = PRODUCTS.filter(p => [1,6,3,13,14,7].includes(p.id));
  return (
    <div className="pt-16">
      {/* Hero */}
      <section className="relative min-h-[92vh] flex items-center overflow-hidden bg-gradient-to-br from-rose-50 via-pink-50 to-amber-50">
        <div className="absolute inset-0" style={{backgroundImage:"radial-gradient(ellipse at 70% 50%, rgba(255,183,197,0.3) 0%, transparent 60%), radial-gradient(ellipse at 20% 80%, rgba(255,240,243,0.5) 0%, transparent 50%)"}} />
        {/* Decorative blobs */}
        <div className="absolute right-0 top-0 w-1/2 h-full opacity-20 hidden lg:block">
          <div className="absolute top-20 right-20 text-[12rem] select-none">🧶</div>
          <div className="absolute bottom-32 right-48 text-[5rem] select-none animate-bounce-slow">🌷</div>
          <div className="absolute top-48 right-64 text-[3rem] select-none">✨</div>
        </div>
        <div className="relative max-w-6xl mx-auto px-4 py-20">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm text-rose-400 text-xs font-semibold px-4 py-2 rounded-full shadow-sm mb-6 border border-rose-100">
              <Sparkles size={12}/> Handcrafted with Love in El Salvador
            </span>
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold text-stone-800 leading-[1.08] mb-5" style={{fontFamily:"Georgia, serif"}}>
              Detalles<br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-pink-500">tejidos</span><br/>
              con amor
            </h1>
            <p className="text-stone-500 text-lg mb-8 max-w-md leading-relaxed">
              Handmade treasures crafted stitch by stitch. Every piece tells a story of dedication, warmth, and artisan pride.
            </p>
            <div className="flex flex-wrap gap-3">
              <button onClick={onShop} className="flex items-center gap-2 bg-gradient-to-r from-rose-400 to-pink-400 text-white px-7 py-3.5 rounded-full font-semibold hover:from-rose-500 hover:to-pink-500 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5">
                Shop Now <ArrowRight size={16}/>
              </button>
              <button onClick={() => document.getElementById("story-section").scrollIntoView({behavior:"smooth"})} className="flex items-center gap-2 bg-white text-stone-700 px-7 py-3.5 rounded-full font-semibold border border-stone-200 hover:border-rose-200 hover:text-rose-500 transition-all">
                Our Story
              </button>
            </div>
            <div className="flex gap-6 mt-10">
              {[["500+","Happy Customers"],["100%","Handmade"],["2–5","Days delivery"]].map(([n,l])=>(
                <div key={l}>
                  <p className="text-2xl font-bold text-stone-800" style={{fontFamily:"Georgia, serif"}}>{n}</p>
                  <p className="text-xs text-stone-400">{l}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Category Quick Grid */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-stone-800 mb-2" style={{fontFamily:"Georgia, serif"}}>Shop by Category</h2>
            <p className="text-stone-400 text-sm">Choose your favorite handmade style</p>
          </div>
          <div className="grid grid-cols-3 gap-4 sm:gap-6 md:gap-8">
            {[
              { emoji:"🌷", label:"Crochet Keychains", sub:"From $3", cat:"Keychains", bg:"from-rose-100 to-pink-200" },
              { emoji:"🐄", label:"Amigurumis", sub:"From $15", cat:"Amigurumis", bg:"from-amber-100 to-yellow-200" },
              { emoji:"🪼", label:"Pipe-cleaner Crafts", sub:"From $1.50", cat:"Pipe-cleaner", bg:"from-violet-100 to-purple-200" },
            ].map(cat => (
              <button key={cat.label} onClick={onShop}
                className={`group flex flex-col items-center justify-center bg-gradient-to-br ${cat.bg} rounded-2xl sm:rounded-3xl aspect-square p-4 sm:p-6 hover:shadow-lg transition-all hover:-translate-y-1 cursor-pointer`}>
                <span className="text-3xl sm:text-5xl mb-2 sm:mb-3 group-hover:scale-110 transition-transform">{cat.emoji}</span>
                <span className="text-xs sm:text-sm font-bold text-stone-700 text-center leading-tight" style={{fontFamily:"Georgia, serif"}}>{cat.label}</span>
                <span className="text-[10px] sm:text-xs text-stone-500 mt-1">{cat.sub}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 px-4 bg-rose-50/40">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="text-3xl font-bold text-stone-800" style={{fontFamily:"Georgia, serif"}}>Featured Picks</h2>
              <p className="text-stone-400 text-sm mt-1">Customer favorites, made with extra love</p>
            </div>
            <button onClick={onShop} className="text-sm text-rose-400 hover:text-rose-600 font-medium flex items-center gap-1 transition-colors">
              View all <ChevronRight size={14}/>
            </button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-4 sm:gap-5">
            {featured.map(p => <ProductCard key={p.id} product={p} onAdd={onAdd} onView={onView} />)}
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section id="story-section" className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="bg-gradient-to-br from-rose-100 to-pink-200 rounded-3xl h-72 flex items-center justify-center text-8xl shadow-inner">🧶</div>
            <div>
              <span className="text-rose-400 text-xs font-bold uppercase tracking-widest">Our Story</span>
              <h2 className="text-3xl font-bold text-stone-800 mt-2 mb-4 leading-snug" style={{fontFamily:"Georgia, serif"}}>Every Stitch is a<br/>Labor of Love</h2>
              <p className="text-stone-500 text-sm leading-relaxed mb-4">
                Aurora: Tesoros Artesanales was born from a passion for crochet and the joy of creating something beautiful with your hands. Each piece — from the tiniest keychain to the most elaborate amigurumi — is crafted by hand using premium cotton yarns.
              </p>
              <p className="text-stone-500 text-sm leading-relaxed mb-6">
                We believe in slow craft: no mass production, no shortcuts. Just artisan dedication, one stitch at a time. When you receive your Aurora piece, you're holding hours of careful, loving work.
              </p>
              <div className="flex gap-4">
                {[["🌷","Handcrafted"],["💝","With Love"],["✨","Premium Yarn"]].map(([ic,lb])=>(
                  <div key={lb} className="text-center">
                    <span className="text-2xl">{ic}</span>
                    <p className="text-xs text-stone-400 mt-1 font-medium">{lb}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Banner */}
      <section className="py-12 px-4 bg-gradient-to-r from-rose-400 to-pink-400">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            [<Package size={20}/>, "Gift Wrapped", "Every order"],
            [<Truck size={20}/>, "Local Delivery", "El Salvador"],
            [<Shield size={20}/>, "Made-to-Order", "Just for you"],
            [<Heart size={20}/>, "Handmade", "100% artisan"],
          ].map(([icon, title, sub]) => (
            <div key={title} className="flex flex-col items-center text-center text-white">
              <div className="opacity-80 mb-2">{icon}</div>
              <p className="font-semibold text-sm">{title}</p>
              <p className="text-white/70 text-xs">{sub}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

// ─── SHOP PAGE ────────────────────────────────────────────────────────────────
const ShopPage = ({ onAdd, onView }) => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [sortBy, setSortBy] = useState("default");
  const [search, setSearch] = useState("");
  const filtered = PRODUCTS
    .filter(p => (activeCategory === "All" || p.category === activeCategory) && (search === "" || p.name.toLowerCase().includes(search.toLowerCase())))
    .sort((a,b) => sortBy === "low" ? a.price - b.price : sortBy === "high" ? b.price - a.price : 0);
  return (
    <div className="pt-20 min-h-screen bg-rose-50/20">
      {/* Header */}
      <div className="bg-white border-b border-rose-100 px-4 py-6">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl font-bold text-stone-800 mb-1" style={{fontFamily:"Georgia, serif"}}>The Shop</h1>
          <p className="text-stone-400 text-sm">All handmade, all with love — {filtered.length} items</p>
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-4 py-6">
        {/* Filters Row */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          {/* Search */}
          <div className="relative flex-1">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search products…"
              className="w-full border border-stone-200 rounded-xl pl-9 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-rose-300 bg-white" />
          </div>
          {/* Sort */}
          <div className="relative">
            <select value={sortBy} onChange={e => setSortBy(e.target.value)}
              className="appearance-none border border-stone-200 rounded-xl px-4 py-2.5 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-rose-300 bg-white text-stone-600 cursor-pointer">
              <option value="default">Sort: Featured</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
            </select>
            <ChevronDown size={13} className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 pointer-events-none" />
          </div>
        </div>
        {/* Category Pills */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-6 scrollbar-hide">
          {CATEGORIES.map(cat => (
            <button key={cat} onClick={() => setActiveCategory(cat)}
              className={`flex-shrink-0 text-xs font-semibold px-4 py-2 rounded-full border transition-all ${activeCategory === cat ? "bg-rose-400 text-white border-rose-400 shadow-sm" : "bg-white text-stone-500 border-stone-200 hover:border-rose-200 hover:text-rose-500"}`}>
              {cat}
            </button>
          ))}
        </div>
        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-20 text-stone-400">
            <p className="text-5xl mb-4">🧶</p>
            <p style={{fontFamily:"Georgia, serif"}}>No products found.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {filtered.map(p => <ProductCard key={p.id} product={p} onAdd={onAdd} onView={onView} />)}
          </div>
        )}
      </div>
    </div>
  );
};

// ─── STORY PAGE ───────────────────────────────────────────────────────────────
const StoryPage = () => (
  <div className="pt-20 min-h-screen bg-white">
    <div className="max-w-3xl mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <span className="text-rose-400 text-xs font-bold uppercase tracking-widest">Behind the brand</span>
        <h1 className="text-4xl font-bold text-stone-800 mt-3 mb-4" style={{fontFamily:"Georgia, serif"}}>Our Story</h1>
        <div className="w-16 h-1 bg-gradient-to-r from-rose-300 to-pink-300 rounded-full mx-auto" />
      </div>
      <div className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-3xl p-8 md:p-12 mb-10 text-center">
        <div className="text-7xl mb-6">🌸</div>
        <p className="text-stone-600 text-lg leading-relaxed mb-4" style={{fontFamily:"Georgia, serif", fontStyle:"italic"}}>
          "Every stitch is a whisper of love, every knot a promise of quality."
        </p>
      </div>
      {[
        ["🧶","Born from Passion","Aurora: Tesoros Artesanales was born from a deep love of crochet. What started as a hobby quickly became a calling — creating tiny, joyful pieces that bring warmth to people's everyday lives."],
        ["✋","Handmade, Always","We don't use machines. Every keychain, every amigurumi, every flower is crafted entirely by hand using premium cotton and acrylic yarns selected for their softness and durability."],
        ["🌍","Local Pride","Based in El Salvador, we're proud to represent the rich tradition of artisan craft. Each Aurora piece carries a piece of our culture and our hands."],
        ["💌","Made Just For You","Many of our pieces are made to order. This means your item is created fresh, with your preferences in mind — the right colors, the right size, wrapped with care just for you."],
      ].map(([emoji, title, text]) => (
        <div key={title} className="flex gap-5 mb-8">
          <div className="text-3xl flex-shrink-0 mt-1">{emoji}</div>
          <div>
            <h3 className="font-bold text-stone-800 mb-2" style={{fontFamily:"Georgia, serif"}}>{title}</h3>
            <p className="text-stone-500 text-sm leading-relaxed">{text}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
);

// ─── FOOTER ───────────────────────────────────────────────────────────────────
const Footer = ({ setPage }) => (
  <footer className="bg-stone-800 text-stone-300 pt-12 pb-6 px-4">
    <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-8 mb-10">
      <div>
        <div className="flex items-center gap-2 mb-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-rose-300 to-pink-400 flex items-center justify-center">
            <Sparkles size={14} className="text-white" />
          </div>
          <span className="text-white font-bold text-lg" style={{fontFamily:"Georgia, serif"}}>Aurora</span>
        </div>
        <p className="text-xs text-stone-400 leading-relaxed max-w-xs">Handmade treasures from El Salvador. Each piece crafted with love, one stitch at a time.</p>
        <div className="flex gap-3 mt-4">
          <a href="#" className="w-9 h-9 bg-stone-700 hover:bg-rose-400 rounded-full flex items-center justify-center transition-colors"><Instagram size={15}/></a>
          <a href="#" className="w-9 h-9 bg-stone-700 hover:bg-green-500 rounded-full flex items-center justify-center transition-colors"><MessageCircle size={15}/></a>
        </div>
      </div>
      <div>
        <h4 className="text-white font-semibold mb-3 text-sm" style={{fontFamily:"Georgia, serif"}}>Navigate</h4>
        <div className="space-y-2">
          {[["Home","home"],["Shop","shop"],["Our Story","story"]].map(([l,p])=>(
            <button key={p} onClick={()=>setPage(p)} className="block text-xs text-stone-400 hover:text-rose-300 transition-colors">{l}</button>
          ))}
        </div>
      </div>
      <div>
        <h4 className="text-white font-semibold mb-3 text-sm" style={{fontFamily:"Georgia, serif"}}>Handmade Info</h4>
        <div className="space-y-2 text-xs text-stone-400">
          <p>⏰ Production: 2–5 business days</p>
          <p>🎁 Gift wrapping included</p>
          <p>📍 El Salvador — local delivery</p>
          <p>💬 WhatsApp order confirmation</p>
        </div>
      </div>
    </div>
    <div className="border-t border-stone-700 pt-6 text-center text-xs text-stone-500">
      © 2025 Aurora: Tesoros Artesanales · Handmade with ❤️ in El Salvador
    </div>
  </footer>
);

// ─── ROOT APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("home");
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [detailProduct, setDetailProduct] = useState(null);
  const [checkout, setCheckout] = useState(false);
  const [success, setSuccess] = useState(false);
  const [toast, setToast] = useState({ msg:"", visible: false });
  const toastTimer = useRef(null);

  const showToast = (msg) => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
    setToast({ msg, visible: true });
    toastTimer.current = setTimeout(() => setToast(t => ({...t, visible: false})), 2200);
  };

  const addToCart = (product, qty = 1, color = null, notes = "") => {
    const cartId = `${product.id}-${color || "default"}-${Date.now()}`;
    setCart(c => {
      // Try to find existing identical item
      const existing = c.find(i => i.id === product.id && i.color === color && i.notes === notes);
      if (existing) return c.map(i => i === existing ? {...i, qty: i.qty + qty} : i);
      return [...c, {...product, qty, color, notes, cartId}];
    });
    showToast(`${product.name} added to cart! 🌸`);
  };

  const updateCart = (cartId, newQty) => {
    if (newQty <= 0) setCart(c => c.filter(i => i.cartId !== cartId));
    else setCart(c => c.map(i => i.cartId === cartId ? {...i, qty: newQty} : i));
  };

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  const handleSuccess = () => {
    setSuccess(true);
    setCheckout(false);
    setCart([]);
  };

  const handleSuccessClose = () => {
    setSuccess(false);
    setPage("home");
    window.scrollTo(0,0);
  };

  const navigateTo = (p) => {
    setPage(p);
    setDetailProduct(null);
    setCheckout(false);
    window.scrollTo(0,0);
  };

  // Render correct view
  const renderMain = () => {
    if (checkout) return <CheckoutPage cart={cart} onBack={() => { setCheckout(false); setCartOpen(true); }} onSuccess={handleSuccess} />;
    if (detailProduct) return <ProductDetail product={detailProduct} onAdd={(p,q,c,n) => { addToCart(p,q,c,n); }} onBack={() => setDetailProduct(null)} />;
    if (page === "home") return <HomePage onShop={() => navigateTo("shop")} onView={p => { setDetailProduct(p); window.scrollTo(0,0); }} onAdd={addToCart} />;
    if (page === "shop") return <ShopPage onAdd={addToCart} onView={p => { setDetailProduct(p); window.scrollTo(0,0); }} />;
    if (page === "story") return <StoryPage />;
    return null;
  };

  return (
    <div className="font-sans antialiased text-stone-800 min-h-screen flex flex-col" style={{fontFamily:"'Georgia', serif"}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Lato:wght@300;400;700&display=swap');
        body { font-family: 'Lato', sans-serif; }
        h1,h2,h3,h4,h5 { font-family: 'Playfair Display', Georgia, serif; }
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
        @keyframes bounce-slow { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-12px); } }
        .animate-bounce-slow { animation: bounce-slow 3s ease-in-out infinite; }
        @keyframes animate-in { from { opacity:0; transform:scale(0.9) translateY(20px); } to { opacity:1; transform:scale(1) translateY(0); } }
        .animate-in { animation: animate-in 0.4s ease-out; }
        .line-clamp-2 { display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; }
      `}</style>

      <Navbar cartCount={cartCount} onCartOpen={() => setCartOpen(true)} page={page} setPage={navigateTo} />

      <main className="flex-1">
        {renderMain()}
      </main>

      {!checkout && !detailProduct && <Footer setPage={navigateTo} />}

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} cart={cart} onUpdate={updateCart}
        onCheckout={() => { setCartOpen(false); setCheckout(true); window.scrollTo(0,0); }} />

      {success && <SuccessModal onClose={handleSuccessClose} />}
      <Toast message={toast.msg} visible={toast.visible} />
    </div>
  );
}
