"use client";

import React, { useEffect, useRef, useState } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import type { DateSelectArg, EventClickArg, EventInput } from "@fullcalendar/core";

interface BookingCalendarProps {
  counselorId?: number;
  onDateSelect?: (date: Date) => void;
  onTimeSelect?: (date: Date) => void;
  selectedDate?: Date | null;
}

export default function BookingCalendar({
  counselorId,
  onDateSelect,
  onTimeSelect,
  selectedDate,
}: BookingCalendarProps) {
  // Add basic FullCalendar styles inline since CSS imports are problematic
  useEffect(() => {
    const style = document.createElement('style');
    style.textContent = `
      .fc {
        font-family: inherit;
      }
      .fc-toolbar-title {
        font-size: 1.2em;
        margin: 0;
      }
      .fc-button {
        background: #0f766e;
        border: 1px solid #0f766e;
        color: white;
        padding: 0.4em 0.65em;
        border-radius: 0.25em;
        cursor: pointer;
        font-size: 0.9em;
        margin: 0 0.1em;
      }
      .fc-button:hover {
        background: #115e59;
      }
      .fc-button:disabled {
        background: #6b7280;
        border-color: #6b7280;
        cursor: not-allowed;
      }
      .fc-daygrid-day {
        border: 1px solid #e5e7eb;
      }
      .fc-daygrid-day:hover {
        background-color: #f3f4f6;
      }
      .fc-day-today {
        background-color: #f0fdfa;
      }
      .fc-event {
        background-color: #ef4444;
        border: 1px solid #dc2626;
        color: white;
        padding: 2px 4px;
        border-radius: 3px;
        font-size: 0.85em;
        cursor: pointer;
      }
      .fc-timegrid-slot {
        height: 60px;
      }
      .fc-timegrid-axis {
        font-size: 0.8em;
      }
      .fc-highlight {
        background-color: #0d9488 !important;
        opacity: 0.3;
      }
      .fc-daygrid-day.fc-day-selected {
        background-color: #0d9488 !important;
        opacity: 0.2;
      }
    `;
    document.head.appendChild(style);
    
    return () => {
      document.head.removeChild(style);
    };
  }, []);
  const calendarRef = useRef<FullCalendar>(null);
  const [events, setEvents] = useState<EventInput[]>([]);
  const [availableSlots, setAvailableSlots] = useState<Date[]>([]);
  const [loading, setLoading] = useState(false);

  // Fetch available slots and existing bookings
  useEffect(() => {
    fetchAvailability();
    // Poll for updates every 30 seconds
    const interval = setInterval(fetchAvailability, 30000);
    return () => clearInterval(interval);
  }, [counselorId]);

  const fetchAvailability = async () => {
    try {
      setLoading(true);
      const response = await fetch(`/api/bookings/availability?counselorId=${counselorId || ""}`);
      const data = await response.json();
      
      // Set booked slots as events
      const bookedEvents: EventInput[] = data.bookings.map((booking: any) => ({
        id: booking.id,
        title: "Booked",
        start: booking.startTime,
        end: booking.endTime,
        backgroundColor: "#ef4444",
        borderColor: "#dc2626",
        display: "block",
      }));

      // Set available slots
      setAvailableSlots(data.availableSlots.map((slot: string) => new Date(slot)));
      setEvents(bookedEvents);
    } catch (error) {
      console.error("Error fetching availability:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDateSelect = (selectInfo: DateSelectArg) => {
    const selectedStart = selectInfo.start;
    const selectedEnd = selectInfo.end || new Date(selectedStart.getTime() + 60 * 60 * 1000); // Default 1 hour
    
    // Check if the selected time slot overlaps with any booked events
    const hasConflict = events.some((event) => {
      if (!event.start || !event.end) return false;
      const eventStart = new Date(event.start as string);
      const eventEnd = new Date(event.end as string);
      
      // Check for overlap
      return (
        (selectedStart >= eventStart && selectedStart < eventEnd) ||
        (selectedEnd > eventStart && selectedEnd <= eventEnd) ||
        (selectedStart <= eventStart && selectedEnd >= eventEnd)
      );
    });

    if (hasConflict) {
      alert("This time slot is already booked. Please select another time.");
      calendarRef.current?.getApi().unselect();
      return;
    }

    // Check if it's in the available slots list
    const isInAvailableSlots = availableSlots.some(
      (slot) => {
        const slotTime = slot.getTime();
        const selectedTime = selectedStart.getTime();
        // Allow selection if within 1 hour of an available slot
        return Math.abs(slotTime - selectedTime) < 60 * 60 * 1000;
      }
    );

    if (!isInAvailableSlots && availableSlots.length > 0) {
      alert("This time slot is not available. Please select another time.");
      calendarRef.current?.getApi().unselect();
      return;
    }

    if (onDateSelect) {
      onDateSelect(selectedStart);
    }
    if (onTimeSelect) {
      onTimeSelect(selectedStart);
    }

    calendarRef.current?.getApi().unselect();
  };

  const handleEventClick = (clickInfo: EventClickArg) => {
    alert("This slot is already booked. Please select another time.");
  };

  // Generate time slots for the day
  const generateTimeSlots = (date: Date): Date[] => {
    const slots: Date[] = [];
    const startHour = 9; // 9 AM
    const endHour = 17; // 5 PM
    const slotDuration = 60; // 60 minutes

    for (let hour = startHour; hour < endHour; hour++) {
      for (let minute = 0; minute < 60; minute += slotDuration) {
        const slot = new Date(date);
        slot.setHours(hour, minute, 0, 0);
        slots.push(slot);
      }
    }

    return slots;
  };

  return (
    <div className="w-full">
      {loading && (
        <div className="mb-4 text-sm text-slate-600">Loading availability...</div>
      )}
      <div className="bg-white rounded-lg p-4 border border-slate-200">
        <FullCalendar
          ref={calendarRef}
          plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
          initialView="timeGridWeek"
          headerToolbar={{
            left: "prev,next today",
            center: "title",
            right: "dayGridMonth,timeGridWeek,timeGridDay",
          }}
          height="auto"
          selectable={true}
          selectMirror={true}
          dayMaxEvents={true}
          weekends={true}
          select={handleDateSelect}
          eventClick={handleEventClick}
          events={events}
          slotMinTime="09:00:00"
          slotMaxTime="18:00:00"
          slotDuration="01:00:00"
          businessHours={{
            daysOfWeek: [1, 2, 3, 4, 5], // Monday to Friday
            startTime: "09:00",
            endTime: "17:00",
          }}
          selectConstraint="businessHours"
          eventConstraint="businessHours"
          allDaySlot={false}
          nowIndicator={true}
          editable={false}
          eventDisplay="block"
        />
      </div>
      <div className="mt-4 flex gap-4 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-red-500 rounded"></div>
          <span className="text-slate-600">Booked</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-teal-500 rounded"></div>
          <span className="text-slate-600">Available</span>
        </div>
      </div>
    </div>
  );
}

