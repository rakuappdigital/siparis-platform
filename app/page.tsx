"use client";

import { useState } from "react";

const NAV_LINKS = [
  { label: "Nasıl Çalışır", href: "#nasil-calisir" },
  { label: "Özellikler", href: "#ozellikler" },
  { label: "Bira Kataloğu", href: "#bira-katalogu" },
  { label: "Fiyatlar", href: "#fiyatlar" },
  { label: "İletişim", href: "#iletisim" },
];

const STEPS = [
  {
    no: "01",
    title: "İşletmenizi Kaydedin",
    desc: "Birkaç dakikada hesap oluşturun, ürünlerinizi hazır katalogdan seçin ve fiyatlarınızı girin.",
    icon: "🏪",
  },
  {
    no: "02",
    title: "QR Kodu Paylaşın",
    desc: "Müşterilerinize özel QR kodunuzu verin. Telefonu okutanlar anında sipariş sayfanıza gelir.",
    icon: "📲",
  },
  {
    no: "03",
    title: "Siparişleri Yönetin",
    desc: "Gelen siparişleri anlık görün, onaylayın ve hazırlayın. Her şey tek ekranda.",
    icon: "✅",
  },
];

const FEATURES = [
  {
    icon: "📦",
    title: "Hazır Ürün Kataloğu",
    desc: "Binlerce tekel, bakkal ve market ürünü sistemde hazır. Siz sadece bende var deyip fiyat girin.",
  },
  {
    icon: "📱",
    title: "Müşteri Uygulaması",
    desc: "Müşterileriniz kayıt olur, sepet oluşturur, sipariş verir. Hesap geçmişi, tekrar sipariş — hepsi dahil.",
  },
  {
    icon: "🔔",
    title: "Anlık Bildirim",
    desc: "Yeni sipariş geldiğinde sesiniz anında çıkar. Müşteriye sipariş durumu otomatik iletilir.",
  },
  {
    icon: "📊",
    title: "Satış Raporları",
    desc: "Günlük, haftalık, aylık satış raporları. Hangi ürün ne kadar satıyor, bir bakışta görün.",
  },
  {
    icon: "🛡️",
    title: "Güvenli Altyapı",
    desc: "Verileriniz Supabase'de şifreli saklanır. Her işletme kendi datasını görür, başkası göremez.",
  },
  {
    icon: "🎨",
    title: "Beyaz Etiket",
    desc: "Pro planlarda kendi logonuz ve renginizle özelleştirilmiş sayfa. Müşteri sizin markanızı görür.",
  },
];

const PLANS = [
  {
    name: "Başlangıç",
    price: "499",
    desc: "Az müşterili, yeni başlayan işletmeler için",
    features: [
      "50 ürüne kadar",
      "100 sipariş/ay",
      "Web sipariş sayfası",
      "QR kod",
      "Temel raporlama",
    ],
    highlight: false,
    cta: "Ücretsiz Dene",
  },
  {
    name: "Büyüme",
    price: "899",
    desc: "Aktif müşteri kitlesi olan işletmeler için",
    features: [
      "Sınırsız ürün",
      "Sınırsız sipariş",
      "Push bildirim",
      "Müşteri hesapları",
      "Gelişmiş raporlama",
    ],
    highlight: true,
    cta: "Başla",
  },
  {
    name: "Pro",
    price: "1.499",
    desc: "Markasını öne çıkarmak isteyen işletmeler için",
    features: [
      "Her şey dahil",
      "Beyaz etiket logo",
      "SMS bildirim",
      "Öncelikli destek",
      "Özel renk teması",
    ],
    highlight: false,
    cta: "İletişime Geç",
  },
];

const STATS = [
  { value: "3 dk", label: "Ortalama kurulum süresi" },
  { value: "%100", label: "Mobil uyumlu" },
  { value: "7/24", label: "Sistem erişimi" },
  { value: "0 ₺", label: "İlk ay ücretsiz" },
];

const BEER_BRANDS = [
  {
    id: "efes",
    name: "Efes",
    emoji: "🔵",
    tagline: "Türkiye'nin 1 numarası",
    products: [
      { name: "Efes Pilsen 50cl Kutu", price: 60 },
      { name: "Efes Pilsen 33cl Kutu", price: 45 },
      { name: "Efes Pilsen 1lt Şişe", price: 95 },
      { name: "Efes Dark 50cl Kutu", price: 65 },
      { name: "Efes Malt 50cl Kutu", price: 60 },
      { name: "Efes Extra 50cl Kutu", price: 65 },
    ],
  },
  {
    id: "tuborg",
    name: "Tuborg",
    emoji: "🟢",
    tagline: "Serinleyen keyif",
    products: [
      { name: "Tuborg Gold 50cl Kutu", price: 60 },
      { name: "Tuborg Gold 33cl Kutu", price: 45 },
      { name: "Tuborg Black 50cl Kutu", price: 65 },
      { name: "Tuborg Green 33cl Şişe", price: 50 },
      { name: "Tuborg Gold 1lt Şişe", price: 95 },
    ],
  },
  {
    id: "miller",
    name: "Miller",
    emoji: "🔴",
    tagline: "Asıl bira tadı",
    products: [
      { name: "Miller Genuine Draft 50cl Kutu", price: 70 },
      { name: "Miller Genuine Draft 33cl Kutu", price: 55 },
      { name: "Miller Lite 33cl Kutu", price: 60 },
      { name: "Miller MGD 6lı Paket 33cl", price: 310 },
    ],
  },
  {
    id: "heineken",
    name: "Heineken",
    emoji: "🟩",
    tagline: "Hollanda'nın gururu",
    products: [
      { name: "Heineken 50cl Kutu", price: 75 },
      { name: "Heineken 33cl Şişe", price: 60 },
      { name: "Heineken 33cl Kutu", price: 60 },
      { name: "Heineken 0.0 33cl Kutu", price: 55 },
      { name: "Heineken 6lı Paket 33cl", price: 340 },
    ],
  },
  {
    id: "corona",
    name: "Corona",
    emoji: "🌴",
    tagline: "Meksika'dan limon aroması",
    products: [
      { name: "Corona Extra 35.5cl Şişe", price: 85 },
      { name: "Corona Cero 35.5cl Şişe", price: 80 },
      { name: "Corona Extra 6lı Paket", price: 480 },
      { name: "Corona Sunbrew 35.5cl Şişe", price: 90 },
    ],
  },
];

export default function Home() {
  const [activeMenu, setActiveMenu] = useState(false);
  const [activeBrand, setActiveBrand] = useState<string | null>(null);

  const selectedBrand = BEER_BRANDS.find((b) => b.id === activeBrand) ?? null;

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* NAV */}
      <nav className="fixed top-0 inset-x-0 z-50 bg-white/90 backdrop-blur border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🛒</span>
            <span className="font-bold text-xl text-orange-600">SiparişApp</span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm text-gray-600 hover:text-orange-600 transition-colors"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#iletisim"
              className="bg-orange-600 text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-orange-700 transition-colors"
            >
              Demo İste
            </a>
          </div>

          <button
            className="md:hidden p-2 text-gray-600"
            onClick={() => setActiveMenu(!activeMenu)}
          >
            <div className="w-5 h-0.5 bg-current mb-1" />
            <div className="w-5 h-0.5 bg-current mb-1" />
            <div className="w-5 h-0.5 bg-current" />
          </button>
        </div>

        {activeMenu && (
          <div className="md:hidden px-4 pb-4 flex flex-col gap-3 border-t border-gray-100 pt-3">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm text-gray-700"
                onClick={() => setActiveMenu(false)}
              >
                {l.label}
              </a>
            ))}
          </div>
        )}
      </nav>

      {/* HERO */}
      <section className="pt-32 pb-20 px-4 bg-gradient-to-br from-orange-50 via-white to-amber-50">
        <div className="max-w-4xl mx-auto text-center">
          <span className="inline-block bg-orange-100 text-orange-700 text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-wide">
            Küçük İşletmeler İçin
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
            Müşterileriniz{" "}
            <span className="text-orange-600">Telefondan Sipariş</span>{" "}
            Versin
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-10 leading-relaxed">
            Tekel, bakkal, market, cafe — müşterileriniz uygulamadan sipariş
            verir, siz hazırlarsınız. Kurulum 3 dakika, ilk ay tamamen
            ücretsiz.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="#iletisim"
              className="bg-orange-600 text-white font-bold px-8 py-4 rounded-xl hover:bg-orange-700 transition-colors text-lg shadow-lg shadow-orange-200"
            >
              Ücretsiz Başla
            </a>
            <a
              href="#nasil-calisir"
              className="bg-white text-gray-700 font-semibold px-8 py-4 rounded-xl border border-gray-200 hover:border-orange-300 transition-colors text-lg"
            >
              Nasıl Çalışır? →
            </a>
          </div>
        </div>

        {/* MOCK PHONE */}
        <div className="mt-16 max-w-xs mx-auto">
          <div className="bg-gray-900 rounded-3xl p-2 shadow-2xl">
            <div className="bg-white rounded-2xl overflow-hidden">
              <div className="bg-orange-600 px-4 py-3 flex items-center gap-2">
                <span className="text-white font-bold text-sm">🛒 Tekel Ahmet</span>
              </div>
              <div className="p-3 space-y-2">
                {["Efes Pilsen 50cl", "Yeni Rakı 70cl", "Tuborg Gold 33cl"].map((p, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between bg-gray-50 rounded-lg px-3 py-2"
                  >
                    <span className="text-xs text-gray-700">{p}</span>
                    <button className="bg-orange-600 text-white text-xs px-2 py-1 rounded-md">
                      Ekle
                    </button>
                  </div>
                ))}
                <div className="bg-orange-600 text-white text-center text-xs font-bold py-2 rounded-lg mt-3">
                  Sipariş Ver
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="py-12 bg-orange-600">
        <div className="max-w-5xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6 text-center text-white">
          {STATS.map((s) => (
            <div key={s.label}>
              <div className="text-3xl font-extrabold">{s.value}</div>
              <div className="text-orange-100 text-sm mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="nasil-calisir" className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-extrabold mb-3">
              3 Adımda Hazır
            </h2>
            <p className="text-gray-500">Teknik bilgiye gerek yok. Telefon yeter.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {STEPS.map((s) => (
              <div key={s.no} className="relative">
                <div className="text-5xl mb-4">{s.icon}</div>
                <div className="text-orange-200 font-extrabold text-6xl absolute top-0 right-0 select-none">
                  {s.no}
                </div>
                <h3 className="text-xl font-bold mb-2">{s.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CATALOG HIGHLIGHT */}
      <section className="py-16 px-4 bg-gradient-to-r from-amber-50 to-orange-50">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1">
            <span className="text-orange-600 font-bold text-sm uppercase tracking-wide">
              En Büyük Fark
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold mt-2 mb-4">
              Ürünleri Siz Girmiyorsunuz
            </h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              Binlerce tekel ve bakkal ürünü sistemde hazır. Efes, Tuborg,
              Yeni Rakı, Tekirdağ, Jack Daniel&apos;s… Siz sadece{" "}
              <strong>&quot;bende var&quot;</strong> deyip fiyatı girersiniz.
              Görsel, açıklama, kategori — hepsi hazır.
            </p>
            <div className="space-y-2">
              {[
                "Ürün adı, görseli ve kategorisi hazır",
                "Siz sadece fiyat giriyorsunuz",
                "Kataloğa yeni ürün ekleyebilirsiniz",
                "Tedarikçi fiyat listesi import özelliği",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2 text-sm text-gray-700">
                  <span className="text-orange-500 font-bold">✓</span>
                  {item}
                </div>
              ))}
            </div>
          </div>
          <div className="flex-1 bg-white rounded-2xl shadow-lg p-5 space-y-3 max-w-sm w-full">
            <div className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-2">
              Ürün Aktivasyon Ekranı
            </div>
            {[
              { name: "Efes Pilsen 50cl Kutu", price: "60" },
              { name: "Yeni Rakı 70cl", price: "750" },
              { name: "Tuborg Gold 50cl Kutu", price: "60" },
              { name: "Jack Daniel's 70cl", price: "1.450" },
            ].map((p) => (
              <div
                key={p.name}
                className="flex items-center justify-between border border-gray-100 rounded-lg px-3 py-2"
              >
                <div>
                  <div className="text-sm font-medium">{p.name}</div>
                  <div className="text-xs text-gray-400">Görsel hazır ✓</div>
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-gray-400 text-xs">₺</span>
                  <div className="border border-orange-300 rounded text-xs px-2 py-1 text-orange-700 font-bold w-16 text-center">
                    {p.price}
                  </div>
                </div>
              </div>
            ))}
            <button className="w-full bg-orange-600 text-white text-sm font-bold py-2 rounded-lg">
              Kaydet ve Yayınla
            </button>
          </div>
        </div>
      </section>

      {/* BEER CATALOG */}
      <section id="bira-katalogu" className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <span className="inline-block bg-amber-100 text-amber-700 text-xs font-semibold px-3 py-1 rounded-full mb-4 uppercase tracking-wide">
              Hazır Katalog
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold mb-3">
              🍺 Bira Kataloğu
            </h2>
            <p className="text-gray-500">
              5 büyük markayı tek tıkla aktive edin. Tüm ürünler sisteme hazır yüklü.
            </p>
          </div>

          {selectedBrand === null ? (
            /* BRAND GRID */
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {BEER_BRANDS.map((brand) => (
                <button
                  key={brand.id}
                  onClick={() => setActiveBrand(brand.id)}
                  className="group flex flex-col items-center gap-3 bg-white border-2 border-gray-100 hover:border-orange-400 rounded-2xl p-6 transition-all hover:shadow-lg hover:-translate-y-0.5"
                >
                  <span className="text-4xl">{brand.emoji}</span>
                  <div className="text-center">
                    <div className="font-bold text-gray-900 group-hover:text-orange-600 transition-colors">
                      {brand.name}
                    </div>
                    <div className="text-xs text-gray-400 mt-0.5">{brand.tagline}</div>
                  </div>
                  <div className="text-xs bg-orange-50 text-orange-600 font-semibold px-3 py-1 rounded-full">
                    {brand.products.length} ürün
                  </div>
                </button>
              ))}
            </div>
          ) : (
            /* BRAND DETAIL */
            <div>
              <button
                onClick={() => setActiveBrand(null)}
                className="flex items-center gap-2 text-sm text-gray-500 hover:text-orange-600 transition-colors mb-6"
              >
                ← Tüm Markalar
              </button>

              <div className="flex items-center gap-3 mb-8">
                <span className="text-4xl">{selectedBrand.emoji}</span>
                <div>
                  <h3 className="text-2xl font-extrabold">{selectedBrand.name}</h3>
                  <p className="text-gray-400 text-sm">{selectedBrand.tagline}</p>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
                {selectedBrand.products.map((product) => (
                  <div
                    key={product.name}
                    className="flex items-center justify-between bg-white border border-gray-100 rounded-xl px-4 py-3 hover:border-orange-200 hover:shadow-sm transition-all"
                  >
                    <div>
                      <div className="text-sm font-medium text-gray-900">{product.name}</div>
                      <div className="text-xs text-gray-400 mt-0.5">Görsel hazır ✓</div>
                    </div>
                    <div className="text-right ml-3">
                      <div className="font-bold text-orange-600 text-sm whitespace-nowrap">
                        {product.price} ₺
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 p-4 bg-orange-50 rounded-xl flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-sm text-gray-600">
                  <strong>{selectedBrand.name}</strong> ürünlerini mağazanıza eklemek için hemen başlayın.
                </p>
                <a
                  href="#iletisim"
                  className="bg-orange-600 text-white text-sm font-bold px-5 py-2.5 rounded-lg hover:bg-orange-700 transition-colors whitespace-nowrap"
                >
                  Şimdi Başla
                </a>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* FEATURES */}
      <section id="ozellikler" className="py-20 px-4 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-extrabold mb-3">
              Her Şey Dahil
            </h2>
            <p className="text-gray-500">Ekstra ücret yok, gizli maliyet yok.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {FEATURES.map((f) => (
              <div
                key={f.title}
                className="border border-gray-100 rounded-2xl p-6 bg-white hover:border-orange-200 hover:shadow-md transition-all"
              >
                <div className="text-3xl mb-3">{f.icon}</div>
                <h3 className="font-bold text-base mb-2">{f.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="fiyatlar" className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-extrabold mb-3">
              Sade Fiyatlandırma
            </h2>
            <p className="text-gray-500">
              İlk 30 gün tüm planlarda ücretsiz. Kredi kartı gerekmez.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {PLANS.map((p) => (
              <div
                key={p.name}
                className={`rounded-2xl p-6 border flex flex-col ${
                  p.highlight
                    ? "bg-orange-600 border-orange-600 text-white shadow-xl shadow-orange-200 scale-105"
                    : "bg-white border-gray-200"
                }`}
              >
                <div className="mb-4">
                  <h3
                    className={`font-bold text-lg ${
                      p.highlight ? "text-white" : "text-gray-900"
                    }`}
                  >
                    {p.name}
                  </h3>
                  <p
                    className={`text-xs mt-1 ${
                      p.highlight ? "text-orange-100" : "text-gray-400"
                    }`}
                  >
                    {p.desc}
                  </p>
                </div>
                <div className="mb-6">
                  <span
                    className={`text-4xl font-extrabold ${
                      p.highlight ? "text-white" : "text-gray-900"
                    }`}
                  >
                    {p.price}₺
                  </span>
                  <span
                    className={`text-sm ${
                      p.highlight ? "text-orange-100" : "text-gray-400"
                    }`}
                  >
                    /ay
                  </span>
                </div>
                <ul className="space-y-2 flex-1 mb-6">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm">
                      <span
                        className={
                          p.highlight ? "text-orange-200" : "text-orange-500"
                        }
                      >
                        ✓
                      </span>
                      <span
                        className={
                          p.highlight ? "text-orange-50" : "text-gray-600"
                        }
                      >
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>
                <a
                  href="#iletisim"
                  className={`block text-center font-bold py-3 rounded-xl transition-colors text-sm ${
                    p.highlight
                      ? "bg-white text-orange-600 hover:bg-orange-50"
                      : "bg-orange-600 text-white hover:bg-orange-700"
                  }`}
                >
                  {p.cta}
                </a>
              </div>
            ))}
          </div>
          <p className="text-center text-xs text-gray-400 mt-6">
            Zincir mağazalar ve 5+ şube için özel kurumsal fiyatlandırma mevcuttur.
          </p>
        </div>
      </section>

      {/* CONTACT / CTA */}
      <section id="iletisim" className="py-20 px-4 bg-gray-50">
        <div className="max-w-xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4">
            Demo İste
          </h2>
          <p className="text-gray-500 mb-10">
            Size özel bir demo hazırlayalım. Hiçbir şey kurmadan, işletmenizin
            nasıl görüneceğini canlı gösterin.
          </p>
          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              alert(
                "Talebiniz alındı! En kısa sürede sizinle iletişime geçeceğiz."
              );
            }}
          >
            <input
              type="text"
              placeholder="İsim Soyisim"
              required
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-orange-400 bg-white"
            />
            <input
              type="tel"
              placeholder="Telefon Numarası"
              required
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-orange-400 bg-white"
            />
            <input
              type="text"
              placeholder="İşletme Adı (ör: Tekel Ahmet)"
              required
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-orange-400 bg-white"
            />
            <select
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-600 focus:outline-none focus:border-orange-400 bg-white"
              defaultValue=""
            >
              <option value="" disabled>
                İşletme Türü
              </option>
              <option>Tekel</option>
              <option>Bakkal</option>
              <option>Market</option>
              <option>Cafe / Restoran</option>
              <option>Diğer</option>
            </select>
            <button
              type="submit"
              className="w-full bg-orange-600 text-white font-bold py-4 rounded-xl hover:bg-orange-700 transition-colors shadow-lg shadow-orange-200"
            >
              Demo Talep Et — Ücretsiz
            </button>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-8 px-4 border-t border-gray-100 text-center text-xs text-gray-400">
        <div className="flex items-center justify-center gap-2 mb-2">
          <span className="text-lg">🛒</span>
          <span className="font-bold text-gray-600">SiparişApp</span>
        </div>
        <p>© 2026 SiparişApp. Tüm hakları saklıdır.</p>
      </footer>
    </div>
  );
}
