'use client'

import Image from "next/image";
import { useState } from "react";
import { useCart } from "../context/CartContext";

const products = [
    {
        id: "coffee-beans",
        image: "/product-coffee-beans.png",
        tag: "Best Seller",
        name: "Artisan Coffee Beans",
        origin: "Toraja, Sulawesi · Single Origin",
        desc: "Bold, earthy, and hauntingly complex. Our Toraja beans are hand-picked from highland farms at 1,500m elevation, slow-roasted to reveal notes of dark chocolate, clove, and a smooth, lingering finish.",
        price: "Rp 285.000",
        unit: "/ 250g",
        badges: ["Dark Roast", "Fair Trade", "Whole Bean"],
    },
    {
        id: "milk",
        image: "/product-milk.png",
        tag: "Fan Favorite",
        name: "Farm Fresh Milk",
        origin: "Lembang, Jawa Barat · Full Cream",
        desc: "Creamy, fresh, and naturally sweet. Sourced daily from free-range Friesian cows in the cool highlands of Lembang — pasteurized gently, bottled within hours, with zero preservatives.",
        price: "Rp 25.000",
        unit: "/ 1 Liter",
        badges: ["Full Cream", "No Additives", "Chilled Fresh"],
    },
];

const ProductCard = ({ p }: { p: typeof products[0] }) => {
    const [qty, setQty] = useState(1);
    const [added, setAdded] = useState(false);
    const { addToCart } = useCart();

    const handleAdd = () => {
        addToCart(qty);
        setAdded(true);
        setTimeout(() => setAdded(false), 1500);
    };

    return (
        <div className="group bg-primary/5 border border-primary/10 rounded-3xl overflow-hidden hover:-translate-y-2 transition-transform duration-300">
            {/* Image */}
            <div className="relative w-full h-64 overflow-hidden">
                <Image
                    src={p.image}
                    alt={p.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-4 left-4 bg-accent text-secondary text-xs font-bold px-3 py-1 rounded-full tracking-wide uppercase">
                    {p.tag}
                </span>
            </div>

            {/* Content */}
            <div className="p-8">
                <p className="text-accent text-xs font-semibold tracking-widest uppercase mb-1">{p.origin}</p>
                <h3 className="text-2xl font-extrabold text-primary mb-3">{p.name}</h3>
                <p className="text-primary/60 leading-relaxed text-sm mb-6">{p.desc}</p>

                {/* Badges */}
                <div className="flex flex-wrap gap-2 mb-6">
                    {p.badges.map((b) => (
                        <span key={b} className="text-xs border border-primary/20 text-primary/70 px-3 py-1 rounded-full">
                            {b}
                        </span>
                    ))}
                </div>

                {/* Price + Qty + CTA */}
                <div className="flex items-center justify-between gap-4 flex-wrap">
                    <div>
                        <span className="text-3xl font-extrabold text-accent">{p.price}</span>
                        <span className="text-primary/50 text-sm ml-1">{p.unit}</span>
                    </div>

                    <div className="flex items-center gap-3">
                        {/* Quantity */}
                        <div className="flex items-center border border-primary/20 rounded-full overflow-hidden">
                            <button
                                onClick={() => setQty((q) => Math.max(1, q - 1))}
                                className="px-3 py-1 text-primary/70 hover:bg-primary/10 transition-colors text-lg font-bold"
                            >
                                −
                            </button>
                            <span className="px-3 text-primary font-semibold text-sm">{qty}</span>
                            <button
                                onClick={() => setQty((q) => q + 1)}
                                className="px-3 py-1 text-primary/70 hover:bg-primary/10 transition-colors text-lg font-bold"
                            >
                                +
                            </button>
                        </div>

                        {/* Add to Cart */}
                        <button
                            onClick={handleAdd}
                            className={`font-bold text-sm px-5 py-2.5 rounded-full transition-all duration-200 ${
                                added
                                    ? "bg-primary text-secondary scale-95"
                                    : "bg-accent text-secondary hover:bg-primary hover:text-secondary"
                            }`}
                        >
                            {added ? "✓ Added!" : "Add to Cart"}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

const Products = () => {
    return (
        <section id="product" className="bg-secondary py-24 px-6">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div className="text-center mb-16">
                    <span className="inline-block text-sm font-semibold tracking-[0.3em] uppercase text-accent mb-3">
                        Our Products
                    </span>
                    <h2 className="text-5xl font-extrabold text-primary leading-tight">
                        Crafted for the <br /> Discerning Cup
                    </h2>
                    <div className="mt-4 mx-auto w-16 h-1 rounded-full bg-accent" />
                </div>

                <div className="grid md:grid-cols-2 gap-10">
                    {products.map((p) => (
                        <ProductCard key={p.id} p={p} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Products;
