import PageHeader from "@/components/ui/PageHeader";
import { siteConfig } from "@/config/site";

export const metadata = {
    title: "Contact | Lusso",
    description: "Contact Lusso to request an appointment or ask about treatments.",
};

export default function ContactPage() {
    return (
        <main>
            <PageHeader label="Get in Touch" title="Contact & Booking" description="Request an appointment or send us a message. We’ll help you find the
                    right treatment plan." background="luxury-glow" />

            <section className="luxury-glow py-16">
            <div className="mx-auto grid max-w-7xl items-start gap-10 px-6 md:grid-cols-2">
                <div className="lusso-email-panel">
                    <p className="text-sm font-medium uppercase tracking-[0.3em] text-rose-500">Questions</p>
                    <h2 className="mt-4 font-serif text-3xl font-semibold text-stone-900">We’re here to help.</h2>
                    <p className="mt-6 leading-8 text-stone-600">
                        If you have any questions, send us an email to{" "}
                        <a className="font-medium text-stone-900 underline decoration-rose-300 underline-offset-4" href="mailto:concierge.lussomedspa@gmail.com">
                            concierge.lussomedspa@gmail.com
                        </a>
                    </p>
                </div>

                <div className="space-y-6">
                    <div className="lusso-highlight-card rounded-3xl p-8">
                        <h2 className="font-serif text-3xl font-semibold text-stone-900">
                            Visit Us
                        </h2>

                        <div className="mt-6 space-y-4 text-stone-600">
                            <p>
                                <strong className="text-stone-900">Address:</strong>{" "}
                                <span>{siteConfig.address}</span>
                            </p>
                            <p>
                                <span className="font-medium text-stone-900">Call us at:</span>{" "}
                                <a href="tel:+19166644490">{siteConfig.phone}</a>
                            </p>
                            <p>
                                <span className="font-medium text-stone-900">Email:</span>{" "}
                                <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
                            </p>
                            <p>
                                <span className="font-medium text-stone-900">Hours:</span>{" "}
                                Mon - Sat, 9:00 - 19:00; Sunday: By appointment only
                            </p>
                            <div className="flex items-center gap-3"><a href="https://www.instagram.com/lusso_medspa?stkn=MWxhZDI0Ymt4M28zNw==" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-stone-400/60"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true"><rect width="18" height="18" x="3" y="3" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".7" fill="currentColor"/></svg></a><a href="https://www.facebook.com/people/Lusso-Medspa/pfbid02EeZRvKyP6V9aXc8P2NS2qo3MdyjDjQwLqc6LMoLgt314T57yKzMQr6KxWGghSmuUl/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-stone-400/60"><svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true"><path d="M14 21v-8h2.7l.4-3H14V8c0-.9.3-1.5 1.6-1.5H17V3.8c-.3 0-1.2-.1-2.3-.1-2.5 0-4.2 1.5-4.2 4.3v2H8v3h2.5v8z"/></svg></a></div>
                            {siteConfig.googleReviewUrl ? <a
                                href={siteConfig.googleReviewUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-6 inline-flex rounded-full border border-stone-900 px-5 py-3 text-sm font-medium text-stone-900 transition hover:bg-stone-900 hover:text-white"
                            >
                                Rate us on Google
                            </a> : <div className="mt-6"><button type="button" disabled className="rounded border border-stone-900/20 px-5 py-3 text-stone-500">Google reviews — coming soon</button><p className="mt-2 text-sm text-stone-500">Our direct Google review link will be available here.</p></div>}
                        </div>
                    </div>

                    <div className="overflow-hidden rounded-3xl border border-stone-200 bg-stone-200 shadow-sm">
                        <iframe
                            title="Lusso location map"
                            src={`https://www.google.com/maps?q=${encodeURIComponent(siteConfig.address)}&output=embed`}
                            className="h-[360px] w-full border-0"
                            loading="lazy"
                        />
                    </div>
                </div>
            </div>
            </section>
        </main>
    );
}
