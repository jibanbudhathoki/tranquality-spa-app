// POST {APPOINTMENT_API_URL}/getTimeSlotForService. Each slot also carries empList/roomList,
// which we drop server-side (they hold staff names and phone numbers).
export interface TimeSlotResponse {
  isSuccess: boolean;
  status: string;
  result: { Start: string; End: string }[];
}

export interface TimeSlot {
  start: string; // "06:00 AM"
  end: string; // "07:00 AM"
}
