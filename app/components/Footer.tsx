const Footer = () => {
    return (
        <footer className="bg-secondary text-primary pt-16 pb-8 px-6">
            <div className="max-w-6xl mx-auto">
                <div className="grid md:grid-cols-3 gap-12 mb-12">

                    {/* Brand */}
                    <div>
                        <h3 className="text-2xl font-extrabold italic mb-3 text-accent">Nusantara Brew</h3>
                        <p className="text-primary/60 text-sm leading-relaxed max-w-xs">
                            Kopi dan susu lokal pilihan, dari tangan petani Indonesia ke cangkirmu.
                            Diproses dengan cinta, dikirim dengan cepat.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-xs font-semibold uppercase tracking-widest text-accent mb-4">Navigasi</h4>
                        <ul className="space-y-2">
                            {[
                                { label: "Beranda", href: "#home" },
                                { label: "Tentang Kami", href: "#about" },
                                { label: "Produk", href: "#product" },
                            ].map((link) => (
                                <li key={link.href}>
                                    <a
                                        href={link.href}
                                        className="text-primary/60 hover:text-accent text-sm transition-colors"
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact / Socials */}
                    <div>
                        <h4 className="text-xs font-semibold uppercase tracking-widest text-accent mb-4">Ikuti Kami</h4>
                        <div className="flex gap-4">
                            {[
                                {
                                    label: "Instagram",
                                    href: "#",
                                    icon: (
                                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.326 3.608 1.301.975.975 1.24 2.242 1.301 3.608.058 1.265.069 1.645.069 4.849s-.012 3.584-.07 4.85c-.062 1.366-.326 2.633-1.301 3.608-.975.975-2.242 1.24-3.608 1.301-1.265.058-1.645.069-4.849.069s-3.584-.012-4.85-.07c-1.366-.062-2.633-.326-3.608-1.301-.975-.975-1.24-2.242-1.301-3.608C2.175 15.584 2.163 15.204 2.163 12s.012-3.584.07-4.85c.062-1.366.326-2.633 1.301-3.608C4.509 2.489 5.776 2.225 7.142 2.163 8.408 2.105 8.788 2.163 12 2.163zm0-2.163c-3.259 0-3.667.014-4.947.072C5.513.157 3.9.741 2.636 2.001 1.376 3.261.793 4.874.233 6.424.014 7.704 0 8.113 0 12c0 3.259.014 3.667.072 4.947.157 1.54.741 3.153 2.001 4.413 1.26 1.26 2.873 1.843 4.423 2.003C7.704 23.986 8.113 24 12 24c3.259 0 3.667-.014 4.947-.072 1.54-.157 3.153-.741 4.413-2.001 1.26-1.26 1.843-2.873 2.003-4.423C23.986 16.296 24 15.887 24 12c0-3.259-.014-3.667-.072-4.947-.157-1.54-.741-3.153-2.001-4.413C20.667.741 19.054.157 17.504 0 16.296.014 15.887 0 12 0zM12 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zm0 10.162a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                                        </svg>
                                    ),
                                },
                                {
                                    label: "WhatsApp",
                                    href: "#",
                                    icon: (
                                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                                        </svg>
                                    ),
                                },
                            ].map((s) => (
                                <a
                                    key={s.label}
                                    href={s.href}
                                    aria-label={s.label}
                                    className="text-primary/50 hover:text-accent transition-colors"
                                >
                                    {s.icon}
                                </a>
                            ))}
                        </div>
                        <p className="mt-6 text-primary/50 text-sm">hello@nusantarabrew.id</p>
                    </div>
                </div>

                {/* Bottom bar */}
                <div className="border-t border-primary/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-2 text-primary/30 text-xs">
                    <p>© {new Date().getFullYear()} Nusantara Brew. All rights reserved.</p>
                    <p>Made with ☕ in Indonesia</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
