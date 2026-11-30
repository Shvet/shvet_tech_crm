import { Link } from '@inertiajs/react';
import type { ReactNode } from 'react';
import LegalFooter from './LegalFooter';

/** Chrome for the public marketing pages (no tenant, no sign-in required). */
export default function SiteLayout({ children, signupEnabled = true }: { children: ReactNode; signupEnabled?: boolean }) {
    return (
        <div className="flex min-h-screen flex-col bg-white text-slate-900">
            <header className="border-b border-slate-200">
                <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
                    <Link href="/" className="text-lg font-semibold text-indigo-700">
                        Shvet CRM
                    </Link>
                    <nav aria-label="Main" className="flex items-center gap-5 text-sm">
                        <Link href="/pricing" className="hover:underline">
                            Pricing
                        </Link>
                        <Link href="/login" className="hover:underline">
                            Sign in
                        </Link>
                        {signupEnabled && (
                            <Link href="/signup" className="rounded-md bg-indigo-700 px-3 py-1.5 font-medium text-white hover:bg-indigo-800">
                                Start free trial
                            </Link>
                        )}
                    </nav>
                </div>
            </header>
            <main className="flex-1">{children}</main>
            <footer className="border-t border-slate-200 py-6">
                <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4">
                    <span className="text-xs text-slate-500">© {new Date().getFullYear()} Shvet Technologies</span>
                    <LegalFooter />
                </div>
            </footer>
        </div>
    );
}
