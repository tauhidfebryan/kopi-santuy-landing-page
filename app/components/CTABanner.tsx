const CTABanner = () => {
    return (
        <section className="bg-accent py-20 px-6">
            <div className="max-w-4xl mx-auto text-center">
                <p className="text-sm font-semibold tracking-[0.3em] uppercase text-secondary/60 mb-3">
                    Terbatas Setiap Minggu
                </p>
                <h2 className="text-5xl font-extrabold text-secondary leading-tight mb-5">
                    Siap Merasakan <br /> Cita Rasa Nusantara?
                </h2>
                <p className="text-secondary/70 text-lg mb-10 max-w-xl mx-auto">
                    Pesan sekarang dan nikmati pengiriman gratis untuk setiap pembelian di atas <strong>Rp 150.000</strong>.
                    Dikirim segar langsung ke pintumu.
                </p>
                <a
                    href="#product"
                    className="inline-block bg-secondary text-primary font-bold text-sm px-10 py-4 rounded-full hover:-translate-y-1 hover:shadow-xl transition-all duration-200 tracking-widest uppercase"
                >
                    Pesan Sekarang
                </a>
            </div>
        </section>      
    );
};

export default CTABanner;
