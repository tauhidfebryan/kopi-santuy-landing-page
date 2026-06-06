const testimonials = [
    {
        name: "Ari Wibowo",
        location: "Jakarta",
        rating: 5,
        text: "Kopi Toraja dari Nusantara Brew benar-benar berbeda. Aroma cokelatnya terasa sampai ke ujung cangkir. Satu-satunya kopi yang bikin saya rela bangun lebih pagi!",
        avatar: "AW",
    },
    {
        name: "Siti Rahayu",
        location: "Bandung",
        rating: 5,
        text: "Susunya dari Lembang, segar banget! Saya pakai buat latte setiap pagi dan hasilnya selalu creamy dan enak. Tidak bakal beli susu brand lain lagi.",
        avatar: "SR",
    },
    {
        name: "Budi Santoso",
        location: "Surabaya",
        rating: 5,
        text: "Paket biji kopi + susu adalah kombinasi sempurna. Pengiriman cepat, produk dikemas rapi, dan rasanya konsisten setiap bulan. Langganan tetap dari saya!",
        avatar: "BS",
    },
];

const Stars = ({ count }: { count: number }) => (
    <div className="flex gap-0.5">
        {Array.from({ length: count }).map((_, i) => (
            <svg key={i} className="w-4 h-4 text-accent fill-accent" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
        ))}
    </div>
);

const Testimonials = () => {
    return (
        <section className="bg-primary py-24 px-6">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div className="text-center mb-16">
                    <span className="inline-block text-sm font-semibold tracking-[0.3em] uppercase text-accent mb-3">
                        Ulasan Pelanggan
                    </span>
                    <h2 className="text-5xl font-extrabold text-secondary leading-tight">
                        Kata Mereka
                    </h2>
                    <div className="mt-4 mx-auto w-16 h-1 rounded-full bg-accent" />
                </div>

                {/* Cards */}
                <div className="grid md:grid-cols-3 gap-8">
                    {testimonials.map((t) => (
                        <div
                            key={t.name}
                            className="bg-secondary/5 border border-secondary/10 rounded-3xl p-8 hover:-translate-y-1 transition-transform duration-300"
                        >
                            <Stars count={t.rating} />
                            <p className="mt-4 mb-6 text-secondary/75 leading-relaxed text-sm italic">
                                &ldquo;{t.text}&rdquo;
                            </p>
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center text-secondary font-bold text-sm">
                                    {t.avatar}
                                </div>
                                <div>
                                    <p className="font-semibold text-secondary text-sm">{t.name}</p>
                                    <p className="text-secondary/50 text-xs">{t.location}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
