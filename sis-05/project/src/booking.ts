type Interval = {
    start: number;
    end: number;
  };
  
  type BookingRequest = {
    start: number;
    end: number;
    now: number;
    blocked: boolean;
    bookings: Interval[];
  };
  function isValidInterval(start: number, end: number): boolean {
    return 0 <= start && start < end && end <= 1440;
  }
  export function canBook({ start, end, now, blocked, bookings }: {
    start: number;
    end: number;
    now: number;
    blocked: boolean;
    bookings: { start: number; end: number }[];
  }): boolean {
    if (!isValidInterval(start, end)) return false;
    if (!(start > now)) return false;
    if (end - start > 120) return false;
    if (blocked) return false;
    for (const b of bookings) {
      if (!isValidInterval(b.start, b.end)) return false;
      if (start < b.end && end > b.start) return false;
    }
    
    return true;
  }