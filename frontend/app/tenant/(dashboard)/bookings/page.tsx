import BookingsList from "@/components/BookingsList";

export default function TenantBookingsPage() {
  return (
    <div>
      <h1 className="text-2xl font-semibold text-navy">Bookings</h1>
      <p className="mt-1 text-sm text-muted">
        Confirm or cancel requests for your buildings. No payment is processed here.
      </p>
      <div className="mt-6">
        <BookingsList />
      </div>
    </div>
  );
}
