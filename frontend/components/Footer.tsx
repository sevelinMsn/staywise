import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-line bg-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-3 md:px-6">
        <div>
          <p className="font-display text-2xl text-navy">StayWise</p>
          <p className="mt-3 max-w-sm text-sm leading-6 text-muted">
            An academic hotel and guest house recommendation system that matches
            travellers with stays based on location, budget, and facilities.
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold text-navy">Explore</p>
          <div className="mt-3 flex flex-col gap-2 text-sm text-muted">
            <Link href="/explore">Hotels and guest houses</Link>
            <Link href="/recommendations">Get recommendations</Link>
            <Link href="/about">About the project</Link>
          </div>
        </div>
        <div>
          <p className="text-sm font-semibold text-navy">Sign in</p>
          <div className="mt-3 flex flex-col gap-2 text-sm text-muted">
            <Link href="/login">Admin or tenant login</Link>
            <p>Admin: admin@staywise.com / admin123</p>
            <p>Landlord: kigali@staywise.com / tenant123</p>
            <p>Landlord: kivu@staywise.com / tenant123</p>
          </div>
        </div>
      </div>
      <div className="border-t border-line py-4 text-center text-xs text-muted">
        StayWise · BIT academic project · AI-Based Online Hotel and Guest House Recommendation System
      </div>
    </footer>
  );
}
