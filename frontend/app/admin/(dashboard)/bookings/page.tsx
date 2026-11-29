import BookingsList from "@/components/BookingsList";

export default function AdminBookingsPage() {
  return (
    <div>
      <h1 className="text-2xl font-semibold text-navy">All bookings</h1>
      <p className="mt-1 text-sm text-muted">
        Booking requests across every tenant. Confirm or cancel as needed.
      </p>
      <div className="mt-6">
        <BookingsList />
      </div>
    </div>
  );
}
