import Reveal from './Reveal';

const ITEMS: [string, string][] = [
    ['Is there a free trial?', 'Yes. Every plan starts with a free trial and no card is required. You can invite your team and connect Facebook and WhatsApp from day one.'],
    ['Is my data kept separate from other companies?', 'Yes. Every company gets its own workspace with its own users, roles, leads and integrations. Data is isolated at the database level and checked on every request.'],
    ['How do leads from Facebook and Instagram arrive?', 'An admin connects your Facebook Page once. New Lead Ads form submissions are delivered to the CRM in seconds, mapped to your fields and assigned to your pipeline.'],
    ['Can several people use the WhatsApp number?', 'Yes. Conversations land in a shared inbox, can be linked to a lead, and any teammate with access can reply, using approved templates outside the 24-hour window.'],
    ['Can I import my existing leads?', 'Yes. Upload a CSV, review the preview and import. You can export your data at any time.'],
    ['Can I cancel any time?', 'Yes. There are no long contracts. You can also ask us to delete your data, see the data deletion page for how.'],
];

export default function Faq() {
    return (
        <div className="mx-auto max-w-3xl divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
            {ITEMS.map(([q, a], i) => (
                <Reveal key={q} delay={i * 50}>
                    <details className="faq group px-6 py-5">
                        <summary className="flex cursor-pointer items-center justify-between gap-4 text-left font-semibold text-slate-900">
                            {q}
                            <span className="faq-icon grid h-7 w-7 shrink-0 place-items-center rounded-full bg-indigo-50 text-xl leading-none text-indigo-700 transition-transform" aria-hidden="true">
                                +
                            </span>
                        </summary>
                        <p className="mt-3 text-sm leading-6 text-slate-600">{a}</p>
                    </details>
                </Reveal>
            ))}
        </div>
    );
}
