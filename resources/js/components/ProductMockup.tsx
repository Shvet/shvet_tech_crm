/** Pure-CSS product illustrations for the marketing site (no screenshots or third-party art). */

const COLS = [
    { name: 'New', tone: 'bg-sky-500', cards: [['Riya Sharma', '₹48,000', 'Facebook'], ['Karan Mehta', '₹22,500', 'Instagram']] },
    { name: 'Qualified', tone: 'bg-violet-500', cards: [['Aarav Traders', '₹1,20,000', 'WhatsApp']] },
    { name: 'Negotiation', tone: 'bg-amber-500', cards: [['Nisha Interiors', '₹86,000', 'Referral'], ['Dev Logistics', '₹2,40,000', 'Facebook']] },
    { name: 'Won', tone: 'bg-emerald-500', cards: [['Sana Boutique', '₹54,000', 'WhatsApp']] },
];

export function PipelineMockup() {
    return (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-indigo-500/10" role="img" aria-label="Illustration of the CRM sales pipeline board">
            <div className="flex items-center gap-2 border-b border-slate-100 bg-slate-50 px-4 py-3">
                <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                <span className="ml-3 rounded-md bg-white px-3 py-1 text-xs text-slate-400 ring-1 ring-slate-200">app.shvetcrm.com/pipeline</span>
            </div>
            <div className="grid grid-cols-2 gap-3 bg-slate-50/60 p-4 md:grid-cols-4">
                {COLS.map((col) => (
                    <div key={col.name} className="space-y-2">
                        <div className="flex items-center justify-between text-xs font-semibold text-slate-600">
                            <span className="flex items-center gap-1.5">
                                <span className={`h-2 w-2 rounded-full ${col.tone}`} />
                                {col.name}
                            </span>
                            <span className="rounded-full bg-white px-1.5 text-slate-400 ring-1 ring-slate-200">{col.cards.length}</span>
                        </div>
                        {col.cards.map(([n, v, s]) => (
                            <div key={n} className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
                                <p className="text-sm font-semibold text-slate-800">{n}</p>
                                <p className="mt-0.5 text-xs text-slate-500">{s}</p>
                                <p className="mt-2 text-xs font-semibold text-indigo-700">{v}</p>
                            </div>
                        ))}
                    </div>
                ))}
            </div>
        </div>
    );
}

export function ChatMockup() {
    const msgs: [boolean, string][] = [
        [false, 'Hi! I saw your ad. Can I get a quote for 50 units?'],
        [true, 'Hello Riya, of course. Sending the details now.'],
        [false, 'Great, please share by today evening.'],
        [true, 'Done. I have also booked a follow-up for tomorrow.'],
    ];
    return (
        <div className="w-full max-w-sm overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl shadow-emerald-500/10" role="img" aria-label="Illustration of a WhatsApp conversation inside the CRM">
            <div className="flex items-center gap-3 bg-emerald-600 px-4 py-3 text-white">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-white/20 font-semibold">R</span>
                <div>
                    <p className="text-sm font-semibold">Riya Sharma</p>
                    <p className="text-xs text-emerald-100">Lead · Facebook Ads</p>
                </div>
            </div>
            <div className="space-y-2.5 bg-[#efeae2] p-4">
                {msgs.map(([mine, text], i) => (
                    <div key={i} className={`bubble-in flex ${mine ? 'justify-end' : ''}`} style={{ animationDelay: `${i * 450}ms` }}>
                        <p className={`max-w-[80%] rounded-2xl px-3 py-2 text-sm shadow-sm ${mine ? 'rounded-br-sm bg-[#d9fdd3]' : 'rounded-bl-sm bg-white'}`}>{text}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export function StatChip({ label, value, className = '' }: { label: string; value: string; className?: string }) {
    return (
        <div className={`rounded-2xl border border-slate-200 bg-white/90 px-4 py-3 shadow-xl backdrop-blur ${className}`}>
            <p className="text-xs text-slate-500">{label}</p>
            <p className="text-lg font-bold text-slate-900">{value}</p>
        </div>
    );
}
