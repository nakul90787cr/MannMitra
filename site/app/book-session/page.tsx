"use client";

import React from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import AuthenticatedHeader from "@/components/AuthenticatedHeader";
import BookingCalendar from "@/components/BookingCalendar";

export default function BookSessionPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [selectedCounselor, setSelectedCounselor] = React.useState<number | null>(null);
  const [selectedDate, setSelectedDate] = React.useState<Date | null>(null);
  const [isBooking, setIsBooking] = React.useState(false);
  const [bookingSuccess, setBookingSuccess] = React.useState(false);

  React.useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  const counselors = [
    { id: 1, name: "Dr. Priya Sharma", specialization: "Anxiety & Stress", rating: 4.9 },
    { id: 2, name: "Dr. Rajesh Kumar", specialization: "Depression & Mood", rating: 4.8 },
    { id: 3, name: "Dr. Ananya Patel", specialization: "Academic Stress", rating: 4.9 },
  ];

  const handleDateSelect = (date: Date) => {
    setSelectedDate(date);
  };

  const handleBooking = async () => {
    if (!selectedCounselor || !selectedDate) {
      alert("Please select a counselor and time slot");
      return;
    }

    setIsBooking(true);
    try {
      const endTime = new Date(selectedDate);
      endTime.setHours(endTime.getHours() + 1); // 1 hour session

      const response = await fetch("/api/bookings/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          counselorId: selectedCounselor,
          startTime: selectedDate.toISOString(),
          endTime: endTime.toISOString(),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to create booking");
      }

      setBookingSuccess(true);
      setSelectedDate(null);
      
      // Refresh calendar after booking
      setTimeout(() => {
        setBookingSuccess(false);
        window.location.reload();
      }, 3000);
    } catch (error: any) {
      alert(error.message || "Failed to book session. Please try again.");
    } finally {
      setIsBooking(false);
    }
  };

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Loading...</div>
      </div>
    );
  }

  if (!session) return null;

  const selectedCounselorData = counselors.find((c) => c.id === selectedCounselor);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <AuthenticatedHeader />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">Book a Session</h1>
          <p className="text-slate-600 mt-2">Schedule a counseling session with our experts</p>
        </div>

        {bookingSuccess && (
          <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg text-green-800">
            <p className="font-medium">✓ Booking confirmed successfully!</p>
            <p className="text-sm mt-1">Your session has been scheduled.</p>
          </div>
        )}

        <div className="grid gap-6 md:grid-cols-3">
          <div className="md:col-span-2 space-y-6">
            {/* Counselor Selection */}
            <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
              <h2 className="text-xl font-semibold text-slate-900 mb-4">Select Counselor</h2>
              <div className="space-y-4">
                {counselors.map((counselor) => (
                  <div
                    key={counselor.id}
                    onClick={() => setSelectedCounselor(counselor.id)}
                    className={`p-4 border rounded-lg transition-all cursor-pointer ${
                      selectedCounselor === counselor.id
                        ? "border-teal-500 bg-teal-50"
                        : "border-slate-200 hover:border-teal-300"
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-semibold text-slate-900">{counselor.name}</h3>
                        <p className="text-sm text-slate-600">{counselor.specialization}</p>
                        <p className="text-sm text-slate-500 mt-1">⭐ {counselor.rating}</p>
                      </div>
                      {selectedCounselor === counselor.id && (
                        <div className="text-teal-500 font-semibold">✓ Selected</div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Calendar */}
            {selectedCounselor && (
              <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
                <h2 className="text-xl font-semibold text-slate-900 mb-4">Select Date & Time</h2>
                <p className="text-sm text-slate-600 mb-4">
                  Click and drag on the calendar to select your preferred time slot
                </p>
                <BookingCalendar
                  counselorId={selectedCounselor}
                  onDateSelect={handleDateSelect}
                  onTimeSelect={handleDateSelect}
                  selectedDate={selectedDate}
                />
              </div>
            )}

            {!selectedCounselor && (
              <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200 text-center">
                <p className="text-slate-600">Please select a counselor first to view available time slots</p>
              </div>
            )}
          </div>

          {/* Booking Summary */}
          <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200 h-fit sticky top-24">
            <h2 className="text-xl font-semibold text-slate-900 mb-4">Booking Summary</h2>
            <div className="space-y-4">
              {selectedCounselorData && (
                <div>
                  <p className="text-sm text-slate-600">Counselor</p>
                  <p className="font-medium text-slate-900">{selectedCounselorData.name}</p>
                  <p className="text-xs text-slate-500">{selectedCounselorData.specialization}</p>
                </div>
              )}
              
              {selectedDate && (
                <>
                  <div>
                    <p className="text-sm text-slate-600">Date</p>
                    <p className="font-medium text-slate-900">
                      {selectedDate.toLocaleDateString("en-US", {
                        weekday: "long",
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600">Time</p>
                    <p className="font-medium text-slate-900">
                      {selectedDate.toLocaleTimeString("en-US", {
                        hour: "numeric",
                        minute: "2-digit",
                        hour12: true,
                      })}
                    </p>
                  </div>
                </>
              )}

              {!selectedCounselorData && (
                <p className="text-sm text-slate-500">No counselor selected</p>
              )}

              {!selectedDate && selectedCounselorData && (
                <p className="text-sm text-slate-500">No time slot selected</p>
              )}

              <div className="border-t border-slate-200 pt-4">
                <div className="flex justify-between mb-2">
                  <span className="text-slate-600">Session Fee</span>
                  <span className="font-semibold text-slate-900">₹500</span>
                </div>
                <div className="flex justify-between mb-2">
                  <span className="text-slate-600">Duration</span>
                  <span className="font-semibold text-slate-900">1 hour</span>
                </div>
                <button
                  onClick={handleBooking}
                  disabled={!selectedCounselor || !selectedDate || isBooking}
                  className="w-full mt-4 px-4 py-3 bg-teal-500 text-white rounded-lg hover:bg-teal-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-medium"
                >
                  {isBooking ? "Booking..." : "Confirm Booking"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
