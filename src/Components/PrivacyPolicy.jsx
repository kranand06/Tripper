const supportEmail = import.meta.env.VITE_SUPPORT_EMAIL;

function Section({ title, children }) {
    return (
        <section className="space-y-3">
            <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">{title}</h2>
            <div className="space-y-3 leading-7 text-gray-600">{children}</div>
        </section>
    );
}

export default function PrivacyPolicy() {
    return (
        <main className="min-h-screen bg-gray-50 px-6 py-12 sm:px-10 lg:px-20">
            <article className="mx-auto max-w-3xl rounded-2xl bg-white p-7 shadow-sm sm:p-10">
                <a href="/" className="text-sm font-medium text-orange-400 hover:text-orange-600">
                    ← Back to Trip Planner
                </a>

                <header className="mt-8 border-b border-gray-200 pb-8">
                    <p className="text-sm font-semibold uppercase tracking-wider text-orange-400">
                        Trip Planner
                    </p>
                    <h1 className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                        Privacy Policy
                    </h1>
                    <p className="mt-3 text-sm text-gray-500">Last updated: December 10, 2026</p>
                </header>

                <div className="mt-10 space-y-10">
                    <Section title="Overview">
                        <p>
                            Trip Planner helps you create personalized travel itineraries. This policy explains
                            what information we collect, why we use it, and the choices available to you.
                        </p>
                    </Section>

                    <Section title="Information we collect">
                        <p>We collect information you provide when you use the app, including:</p>
                        <ul className="list-disc space-y-2 pl-5">
                            <li>
                                Your Google account profile information used for sign-in, such as your name,
                                email address, and profile photo.
                            </li>
                            <li>
                                Travel preferences you enter, such as destination, trip length, budget, and
                                traveler type.
                            </li>
                            <li>Your saved itineraries and the information included in them.</li>
                        </ul>
                        <p>
                            We do not request access to your Gmail, Google Drive, contacts, calendar, or other
                            Google account data unless we clearly ask for it in the future and update this policy.
                        </p>
                    </Section>

                    <Section title="How we use information">
                        <p>We use your information only to:</p>
                        <ul className="list-disc space-y-2 pl-5">
                            <li>Authenticate your account and keep your saved trips associated with you.</li>
                            <li>Generate and display your travel itineraries.</li>
                            <li>Maintain, secure, and improve the app.</li>
                        </ul>
                        <p>
                            We do not sell your personal information or use Google user data for advertising.
                        </p>
                    </Section>

                    <Section title="How information is stored and shared">
                        <p>
                            Account details and saved trips are stored in the app&apos;s database so they can be
                            retrieved when you return. Your destination search is processed by Google Maps
                            Platform to provide place suggestions. Travel preferences may also be sent to the
                            itinerary-generation service used by the app to create your requested plan.
                        </p>
                        <p>
                            We share information only with service providers that help operate these features,
                            or when required by law. We do not share Google user data with third parties for
                            their own advertising purposes.
                        </p>
                    </Section>

                    <Section title="Your choices">
                        <p>
                            You can stop using the app at any time. You can revoke the app&apos;s Google sign-in
                            access through your Google Account permissions. To request deletion of your saved
                            account information and trips, contact us using the details below.
                        </p>
                    </Section>

                    <Section title="Security">
                        <p>
                            We use reasonable safeguards intended to protect your information. However, no
                            internet service or storage system can be guaranteed completely secure.
                        </p>
                    </Section>

                    <Section title="Changes to this policy">
                        <p>
                            We may update this policy when our practices or the app change. The updated version
                            will be posted on this page with a new “Last updated” date.
                        </p>
                    </Section>

                    <Section title="Contact us">
                        {supportEmail ? (
                            <p>
                                For privacy questions or deletion requests, email{" "}
                                <a className="font-medium text-orange-400 hover:text-orange-600" href={`mailto:${supportEmail}`}>
                                    {supportEmail}
                                </a>.
                            </p>
                        ) : (
                            <p>
                                Set <code className="rounded bg-gray-100 px-1.5 py-0.5 text-sm">VITE_SUPPORT_EMAIL</code>{" "}
                                before publishing this page so users have a contact for privacy and deletion requests.
                            </p>
                        )}
                    </Section>
                </div>
            </article>
        </main>
    );
}
