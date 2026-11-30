export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 md:px-6">
      <h1 className="text-3xl font-semibold text-navy">About AI-based Hotel & Guest House</h1>
      <p className="mt-4 text-sm leading-7 text-muted">
        AI-based Hotel & Guest House is a university Business Information Technology project titled
        <strong> AI-Based Online Hotel and Guest House Recommendation System: A Case Study</strong>.
        It helps travellers compare hotels and guest houses across Rwanda using location, budget (RWF), and facilities.
      </p>
      <p className="mt-4 text-sm leading-7 text-muted">
        The recommendation engine is a rule-based scoring model, not machine learning. That keeps
        the logic easy to explain: a stay scores higher when it is in the preferred location, within
        budget, and offers the facilities a user selected.
      </p>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {[
          { title: "Information management", text: "Listings, facilities, and administrator records are stored in PostgreSQL." },
          { title: "Web application", text: "Users search and filter stays through a Next.js interface connected to Express APIs." },
          { title: "Basic AI concept", text: "A matching score ranks accommodation according to user preferences." },
        ].map((item) => (
          <div key={item.title} className="rounded-2xl border border-line bg-white p-4">
            <h2 className="font-semibold text-navy">{item.title}</h2>
            <p className="mt-2 text-sm leading-6 text-muted">{item.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
