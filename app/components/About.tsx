const stats = [
    { value: "12+", label: "Years of Craft" },
    { value: "40+", label: "Farm Partners" },
    { value: "98%", label: "Happy Customers" },
    { value: "6", label: "Continents Sourced" },
];

const pillars = [
    {
        icon: "🌱",
        title: "Ethically Sourced",
        desc: "Every bean is traceable to a family-owned farm that pays fair wages and protects local ecosystems.",
    },
    {
        icon: "🔥",
        title: "Artisan Roasted",
        desc: "Small-batch roasting on a 1965 vintage drum roaster, dialed in by hand for each origin's peak flavor.",
    },
    {
        icon: "📦",
        title: "Delivered Fresh",
        desc: "Roasted to order and shipped within 24 hours so you always taste coffee at its absolute best.",
    },
];

const About = () => {
    return (
        <section id="about" className="bg-primary py-24 px-6">
            <div className="max-w-6xl mx-auto">

                {/* Header */}
                <div className="text-center mb-16">
                    <span className="inline-block text-sm font-semibold tracking-[0.3em] uppercase text-accent mb-3">
                        Who We Are
                    </span>
                    <h2 className="text-5xl font-extrabold text-secondary leading-tight">
                        Brewed from <br /> Passion & Purpose
                    </h2>
                    <div className="mt-4 mx-auto w-16 h-1 rounded-full bg-accent" />
                </div>

                {/* Two-column: story + stats */}
                <div className="grid md:grid-cols-2 gap-16 items-center mb-20">
                    <div>
                        <p className="text-secondary/80 text-lg leading-relaxed mb-6">
                            It started with a craving for something honest — coffee that didn't hide behind
                            fancy branding but let the origin speak for itself. In 2012, we packed two bags
                            and flew to the highlands of Ethiopia to find that cup.
                        </p>
                        <p className="text-secondary/80 text-lg leading-relaxed">
                            What we found was more than a flavor — it was a philosophy. We came home,
                            built a roastery in our garage, and haven't stopped chasing that feeling since.
                            Today, every bag we ship carries that same obsession with craft, traceability,
                            and the people behind every harvest.
                        </p>
                    </div>

                    {/* Stats grid */}
                    <div className="grid grid-cols-2 gap-6">
                        {stats.map((s) => (
                            <div
                                key={s.label}
                                className="bg-secondary/10 rounded-2xl p-6 text-center border border-secondary/10 hover:bg-secondary/20 transition-colors"
                            >
                                <p className="text-4xl font-extrabold text-accent">{s.value}</p>
                                <p className="text-sm font-medium text-secondary/70 mt-1 uppercase tracking-widest">
                                    {s.label}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Pillars */}
                <div className="grid md:grid-cols-3 gap-8">
                    {pillars.map((p) => (
                        <div
                            key={p.title}
                            className="group bg-secondary rounded-2xl p-8 hover:-translate-y-1 transition-transform duration-300"
                        >
                            <span className="text-4xl">{p.icon}</span>
                            <h3 className="text-xl font-bold text-primary mt-4 mb-2">{p.title}</h3>
                            <p className="text-primary/60 leading-relaxed text-sm">{p.desc}</p>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default About;