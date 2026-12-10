
"use client";

import { useEffect, useState } from "react";

type Product = {
  id: number;
  name: string;
  price: number;
  description: string;
  icon: string;
  color: string;
};

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");

  // Mengambil data layanan dari PostgreSQL
  useEffect(() => {
    async function fetchProducts() {
      try {
        const response = await fetch("/api/products");

        if (!response.ok) {
          throw new Error("Gagal mengambil data layanan");
        }

        const data = await response.json();

        const formattedProducts: Product[] = data.map(
          (product: Omit<Product, "icon" | "color">) => ({
            ...product,
            icon: "🧺",
            color: "bg-orange-100",
          })
        );

        setProducts(formattedProducts);
      } catch (err) {
        console.error(err);
        setError("Tidak dapat mengambil data layanan.");
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, []);

  // Menambahkan layanan baru ke PostgreSQL
  async function addProduct(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setError("");
    setSuccess("");
    setSaving(true);

    try {
      const response = await fetch("/api/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          price: Number(price),
          description,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Gagal menyimpan layanan");
      }

      const newProduct: Product = {
        ...result,
        icon: "🧺",
        color: "bg-orange-100",
      };

      setProducts((prev) => [newProduct, ...prev]);

      setName("");
      setPrice("");
      setDescription("");

      setSuccess("Layanan berhasil ditambahkan!");
    } catch (err) {
      console.error(err);
      setError(
        err instanceof Error
          ? err.message
          : "Layanan gagal disimpan. Silakan coba lagi."
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#FFF9F0] text-[#292331]">
      {/* NAVBAR */}
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-10">
        <a href="#" className="text-2xl font-black tracking-tight">
          wish you <span className="text-[#F0442F]">wash here.</span>
        </a>

        <div className="hidden items-center gap-9 text-sm font-semibold md:flex">
          <a href="#home" className="transition hover:text-[#F0442F]">
            Home
          </a>
          <a href="#services" className="transition hover:text-[#F0442F]">
            Our Services
          </a>
          <a href="#about" className="transition hover:text-[#F0442F]">
            About Us
          </a>
        </div>

        <a
          href="#services"
          className="rounded-full bg-[#7964B8] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#624C9D]"
        >
          Explore Services ↗
        </a>
      </nav>

      {/* HERO */}
      <section
        id="home"
        className="mx-auto max-w-7xl px-6 pb-16 pt-8 lg:px-10 lg:pb-24"
      >
        <div className="relative overflow-hidden rounded-[36px] bg-[#F0442F] px-7 py-14 text-white md:px-14 md:py-20">
          <div className="absolute -right-20 -top-24 h-80 w-80 rounded-full bg-[#FF8A62] opacity-50" />
          <div className="absolute -bottom-32 right-48 h-72 w-72 rounded-full bg-[#D9362B] opacity-50" />

          <div className="relative z-10 grid items-center gap-12 md:grid-cols-2">
            <div>
              <span className="inline-block rounded-full border border-white/40 bg-white/15 px-4 py-2 text-xs font-bold tracking-widest">
                ✦ YOUR EVERYDAY LAUNDRY PARTNER
              </span>

              <h1 className="mt-7 max-w-xl text-5xl font-black leading-[1.08] tracking-tight md:text-7xl">
                Fresh clothes,
                <br />
                fresh <span className="text-[#FFE6B8]">feelings.</span>
              </h1>

              <p className="mt-6 max-w-md text-base leading-7 text-white/85 md:text-lg">
                Pakaian bersih, wangi, dan rapi tanpa harus menghabiskan
                waktu. Serahkan urusan laundry kepada kami!
              </p>

              <a
                href="#services"
                className="mt-9 inline-flex rounded-full bg-[#FFF1D9] px-8 py-4 font-bold text-[#292331] shadow-lg transition hover:-translate-y-1 hover:bg-white"
              >
                Discover Our Services →
              </a>
            </div>

            <div className="relative flex items-center justify-center">
              <div className="flex h-64 w-64 rotate-6 items-center justify-center rounded-[45px] bg-[#FFE5C3] text-[115px] shadow-2xl md:h-80 md:w-80 md:text-[145px]">
                🧺
              </div>

              <div className="absolute -bottom-5 -left-2 rotate-[-8deg] rounded-2xl bg-white px-5 py-3 text-sm font-black text-[#292331] shadow-xl md:left-0">
                CLEAN • FRESH • HAPPY
              </div>

              <div className="absolute -right-2 top-5 rounded-full bg-[#7964B8] px-5 py-3 text-sm font-bold text-white shadow-lg md:right-5">
                ✨ Super Fresh!
              </div>
            </div>
          </div>
        </div>

        {/* QUICK INFO */}
        <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-3xl border border-[#EEE5D9] bg-white p-5">
            <p className="text-3xl">🫧</p>
            <h3 className="mt-3 font-extrabold">Deep Cleaning</h3>
            <p className="mt-1 text-sm text-gray-500">
              Bersih maksimal setiap saat.
            </p>
          </div>

          <div className="rounded-3xl border border-[#EEE5D9] bg-white p-5">
            <p className="text-3xl">🌸</p>
            <h3 className="mt-3 font-extrabold">Fresh Fragrance</h3>
            <p className="mt-1 text-sm text-gray-500">
              Wangi segar dan tahan lama.
            </p>
          </div>

          <div className="rounded-3xl border border-[#EEE5D9] bg-white p-5">
            <p className="text-3xl">⏱️</p>
            <h3 className="mt-3 font-extrabold">Save Your Time</h3>
            <p className="mt-1 text-sm text-gray-500">
              Praktis untuk aktivitasmu.
            </p>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section
        id="services"
        className="mx-auto max-w-7xl px-6 py-16 lg:px-10"
      >
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-black tracking-[0.2em] text-[#F0442F]">
              WHAT WE OFFER
            </p>

            <h2 className="mt-3 text-4xl font-black tracking-tight md:text-5xl">
              Laundry made <span className="text-[#7964B8]">easy.</span>
            </h2>

            <p className="mt-3 max-w-lg text-gray-500">
              Pilih layanan terbaik untuk menjaga pakaianmu tetap bersih dan
              nyaman.
            </p>
          </div>

          <span className="w-fit rounded-full bg-[#EEE9FA] px-5 py-3 text-sm font-bold text-[#7964B8]">
            {products.length} Available Services
          </span>
        </div>

        {/* STATUS DATA */}
        {loading && (
          <p className="mt-8 text-center text-gray-500">
            Memuat layanan...
          </p>
        )}

        {error && (
          <p className="mt-8 rounded-xl bg-red-100 p-4 text-center text-sm text-red-600">
            {error}
          </p>
        )}

        {!loading && !error && products.length === 0 && (
          <p className="mt-8 text-center text-gray-500">
            Belum ada layanan laundry tersedia.
          </p>
        )}

        {/* PRODUCT LIST */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <div
              key={product.id}
              className="group rounded-[28px] border border-[#EEE5D9] bg-white p-7 transition duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <div
                className={`flex h-20 w-20 items-center justify-center rounded-3xl ${product.color} text-4xl`}
              >
                {product.icon}
              </div>

              <h3 className="mt-6 text-2xl font-black">{product.name}</h3>

              <p className="mt-3 min-h-12 text-sm leading-6 text-gray-500">
                {product.description}
              </p>

              <div className="mt-7 flex items-center justify-between border-t border-dashed border-gray-200 pt-5">
                <div>
                  <p className="text-xs font-semibold text-gray-400">
                    STARTING FROM
                  </p>

                  <p className="mt-1 text-2xl font-black text-[#F0442F]">
                    Rp{Number(product.price).toLocaleString("id-ID")}
                    <span className="text-xs font-medium text-gray-400">
                      {" "}
                      /kg
                    </span>
                  </p>
                </div>

                <span className="rounded-full bg-[#FFF0E9] px-4 py-2 text-sm font-bold text-[#F0442F]">
                  Available
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ADD SERVICE */}
      <section className="mx-auto max-w-7xl px-6 py-12 lg:px-10">
        <div className="grid gap-10 rounded-[32px] bg-[#7964B8] p-8 text-white md:grid-cols-2 md:p-12">
          <div className="flex flex-col justify-center">
            <p className="text-sm font-bold tracking-[0.2em] text-[#E5DDFB]">
              GROW OUR SERVICES
            </p>

            <h2 className="mt-4 text-4xl font-black leading-tight">
              Add a new
              <br />
              laundry service.
            </h2>

            <p className="mt-5 max-w-md leading-7 text-white/80">
              Tambahkan pilihan layanan laundry baru agar pelanggan memiliki
              lebih banyak pilihan sesuai kebutuhan.
            </p>

            <div className="mt-8 text-6xl">🧼</div>
          </div>

          <form
            onSubmit={addProduct}
            className="rounded-[26px] bg-white p-6 text-[#292331] md:p-8"
          >
            <h3 className="text-2xl font-black">New Service</h3>

            <p className="mt-2 text-sm text-gray-500">
              Isi informasi layanan yang ingin ditambahkan.
            </p>

            <label className="mt-6 block text-sm font-bold">
              Service Name
            </label>

            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Contoh: Bed Cover Laundry"
              className="mt-2 w-full rounded-xl border border-gray-200 bg-[#FFFCF8] px-4 py-3 outline-none transition focus:border-[#7964B8]"
              required
            />

            <label className="mt-5 block text-sm font-bold">
              Price (Rupiah)
            </label>

            <input
              type="number"
              min="1"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="Contoh: 20000"
              className="mt-2 w-full rounded-xl border border-gray-200 bg-[#FFFCF8] px-4 py-3 outline-none transition focus:border-[#7964B8]"
              required
            />

            <label className="mt-5 block text-sm font-bold">
              Description
            </label>

            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Jelaskan layanan laundry..."
              rows={3}
              className="mt-2 w-full resize-none rounded-xl border border-gray-200 bg-[#FFFCF8] px-4 py-3 outline-none transition focus:border-[#7964B8]"
              required
            />

            {/* SUCCESS MESSAGE */}
            {success && (
              <p className="mt-4 rounded-lg bg-green-100 p-3 text-sm text-green-700">
                {success}
              </p>
            )}

            {/* ERROR MESSAGE */}
            {error && (
              <p className="mt-4 rounded-lg bg-red-100 p-3 text-sm text-red-600">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={saving}
              className="mt-6 w-full rounded-xl bg-[#F0442F] py-4 font-bold text-white transition hover:bg-[#D9362B] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {saving ? "Saving..." : "+ Add New Service"}
            </button>
          </form>
        </div>
      </section>

      {/* ABOUT */}
      <section
        id="about"
        className="mx-auto max-w-7xl px-6 py-16 text-center lg:px-10"
      >
        <p className="text-sm font-black tracking-[0.2em] text-[#F0442F]">
          ABOUT US
        </p>

        <h2 className="mx-auto mt-4 max-w-2xl text-4xl font-black leading-tight md:text-5xl">
          We take care of your clothes, so you can enjoy your day.
        </h2>

        <p className="mx-auto mt-5 max-w-xl leading-7 text-gray-500">
          Wish you wash here hadir sebagai solusi layanan laundry yang
          praktis, nyaman, dan membantu menjaga pakaian tetap bersih setiap
          hari.
        </p>
      </section>

      {/* FOOTER */}
      <footer className="mt-10 bg-[#292331] px-6 py-10 text-white lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 md:flex-row md:items-center">
          <div>
            <h2 className="text-2xl font-black">
              wish you <span className="text-[#FF7963]">wash here.</span>
            </h2>

            <p className="mt-2 text-sm text-white/50">
              Fresh clothes, fresh feelings.
              <br />
              Muhammad Nurfaizi - 241011701112.
            </p>
          </div>

          <p className="text-sm text-white/60">
            © 2026 Wish you wash here. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}
