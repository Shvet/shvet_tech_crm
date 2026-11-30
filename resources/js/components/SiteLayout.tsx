import { Link } from '@inertiajs/react';
import { useEffect, useState, type ReactNode } from 'react';

export function Logo({ light = false }: { light?: boolean }) {
    return (
        <span className="flex items-center gap-2 text-lg font-bold tracking-tight">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-indigo-600 to-fuchsia-500 text-white shadow-sm" aria-hidden="true">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 12l5 5L20 6" />
                </svg>
            </span>
            <span className={light ? 'text-white' : 'text-slate-900'}>Shvet CRM</span>
        </span>
    );
}

const NAV = [
    ['Features', '/#features'],
    ['WhatsApp & Meta', '/#integrations'],
    ['Pricing', '/pricing'],
    ['FAQ', '/#faq'],
];

/** Chrome for the public marketing pages (no tenant, no sign-in required). */
export default function SiteLayout({ children, signupEnabled = true }: { children: ReactNode; signupEnabled?: boolean }) {
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 8);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <div className="flex min-h-screen flex-col bg-white text-slate-900 antialiased">
            <header className={`sticky top-0 z-40 transition-all ${scrolled ? 'border-b border-slate-200/70 bg-white/80 backdrop-blur-lg' : 'bg-transparent'}`}>
                <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5">
                    <Link href="/" aria-label="Shvet CRM home">
                        <Logo />
                    </Link>
                    <nav aria-label="Main" className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
                        {NAV.map(([label, href]) => (
                            <a key={label} href={href} className="transition hover:text-slate-900">
                                {label}
                            </a>
                        ))}
                    </nav>
                    <div className="hidden items-center gap-3 md:flex">
                        <Link href="/login" className="text-sm font-medium text-slate-700 hover:text-slate-900">
                            Sign in
                        </Link>
                        {signupEnabled && (
                            <Link href="/signup" className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700">
                                Start free trial
                            </Link>
                        )}
                    </div>
                    <button type="button" className="rounded-md p-2 md:hidden" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
                        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                            <path d={open ? 'M6 6l12 12M18 6L6 18' : 'M4 7h16M4 12h16M4 17h16'} />
                        </svg>
                    </button>
                </div>
                {open && (
                    <div className="space-y-1 border-t border-slate-200 bg-white px-5 pb-4 pt-2 md:hidden">
                        {NAV.map(([label, href]) => (
                            <a key={label} href={href} onClick={() => setOpen(false)} className="block rounded-md px-2 py-2 text-slate-700 hover:bg-slate-50">
                                {label}
                            </a>
                        ))}
                        <Link href="/login" className="block rounded-md px-2 py-2 text-slate-700 hover:bg-slate-50">
                            Sign in
                        </Link>
                        {signupEnabled && (
                            <Link href="/signup" className="mt-2 block rounded-full bg-indigo-700 px-4 py-2.5 text-center font-semibold text-white">
                                Start free trial
                            </Link>
                        )}
                    </div>
                )}
            </header>
            <main className="flex-1">{children}</main>
            <SiteFooter />
        </div>
    );
}

function SiteFooter() {
    const cols: Record<string, [string, string][]> = {
        Product: [['Features', '/#features'], ['WhatsApp & Meta', '/#integrations'], ['Pricing', '/pricing'], ['FAQ', '/#faq']],
        Account: [['Sign in', '/login'], ['Start free trial', '/signup'], ['Reset password', '/forgot-password']],
        Legal: [['Privacy Policy', '/privacy'], ['Terms of Service', '/terms'], ['Data deletion', '/data-deletion']],
    };
    return (
        <footer className="bg-slate-950 text-slate-400">
            <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-5">
                <div className="md:col-span-2">
                    <Logo light />
                    <p className="mt-4 max-w-sm text-sm leading-6">The lightweight CRM for teams that win customers from Facebook, Instagram and WhatsApp.</p>
                </div>
                {Object.entries(cols).map(([title, links]) => (
                    <div key={title}>
                        <h2 className="text-sm font-semibold text-white">{title}</h2>
                        <ul className="mt-4 space-y-2 text-sm">
                            {links.map(([label, href]) => (
                                <li key={label}>
                                    <a href={href} className="transition hover:text-white">
                                        {label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
            <div className="border-t border-white/10 py-5 text-center text-xs">© {new Date().getFullYear()} Shvet Technologies. All rights reserved.</div>
        </footer>
    );
}
