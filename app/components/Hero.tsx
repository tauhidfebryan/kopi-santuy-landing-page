import Image from "next/image";

const Hero = () => {
    return (
        <section className="min-h-[60vh] flex flex-col md:flex-row justify-center items-center gap-12 px-12 py-16 bg-secondary">
            <div className="text-center md:text-left flex-1">
                <h1 className="text-6xl font-extrabold mb-4 leading-[1.2] text-primary">
                    COFFEE <br /> THAT SPEAKS <br /> TO YOUR SOUL
                </h1>
                <p className="text-lg text-primary/70">Premium beans, artisan roasted, delivered fresh.</p>
            </div>
            <div className="flex-1 flex justify-center">
                <Image
                    src="/coffee-hero.png"
                    alt="Artisan coffee beans and milk"
                    width={600}
                    height={420}
                    className="rounded-2xl shadow-2xl object-cover w-full max-w-lg"
                    priority
                />
            </div>
        </section>
    );
};

export default Hero;
