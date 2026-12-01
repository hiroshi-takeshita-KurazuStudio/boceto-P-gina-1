export interface BookingOption {
  id: string;
  title: string;
  subtitle: string;
  specialist: string;
}

export interface DayOption {
  isoDate: string;
  weekdayLabel: string;
  dayNumber: string;
  monthLabel: string;
  isSaturday: boolean;
}

export interface BookingFormValues {
  name: string;
  phone: string;
  email: string;
  notes: string;
}

export interface BookingValidationErrors {
  name?: string;
  phone?: string;
  email?: string;
}

export const BOOKING_OPTIONS: BookingOption[] = [
  {
    id: 'ortodoncia',
    title: 'Ortodoncia invisible',
    subtitle: 'Alineadores Invisalign, con la Dra. Camila Mendoza.',
    specialist: 'Dra. Camila Mendoza',
  },
  {
    id: 'implantes',
    title: 'Implantes dentales',
    subtitle: 'Recuperar dientes perdidos, con el Dr. Sebastián Rojas.',
    specialist: 'Dr. Sebastián Rojas',
  },
  {
    id: 'diseno',
    title: 'Diseño de sonrisa',
    subtitle: 'Carillas, resinas y blanqueamiento.',
    specialist: 'Dra. Emilia Ramírez y Dr. Mateo Ramírez',
  },
  {
    id: 'general',
    title: 'Valoración general',
    subtitle: 'Revisión completa y plan de tratamiento.',
    specialist: 'Equipo clínico ORÉ',
  },
];

const WEEKDAY_SHORT = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
const MONTH_SHORT = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];

/**
 * Generates the next `count` open clinic days (Mon–Sat, excluding Sunday)
 * starting from the day after `baseDate`.
 */
export function getUpcomingClinicDays(baseDate: Date, count = 6): DayOption[] {
  const days: DayOption[] = [];
  const cursor = new Date(baseDate.getFullYear(), baseDate.getMonth(), baseDate.getDate());

  while (days.length < count) {
    cursor.setDate(cursor.getDate() + 1);
    const dayOfWeek = cursor.getDay();
    if (dayOfWeek === 0) continue; // Closed Sundays

    const year = cursor.getFullYear();
    const month = String(cursor.getMonth() + 1).padStart(2, '0');
    const day = String(cursor.getDate()).padStart(2, '0');

    days.push({
      isoDate: `${year}-${month}-${day}`,
      weekdayLabel: WEEKDAY_SHORT[dayOfWeek],
      dayNumber: day,
      monthLabel: MONTH_SHORT[cursor.getMonth()],
      isSaturday: dayOfWeek === 6,
    });
  }

  return days;
}

/**
 * Returns deterministic available clinic time slots for a selected date.
 * Clinic hours: Mon–Fri 8:00 a.m. – 6:00 p.m., Sat 9:00 a.m. – 1:00 p.m.
 */
export function getAvailableTimeSlots(isoDate: string, isSaturday: boolean): string[] {
  if (isSaturday) {
    return ['09:00 a.m.', '10:00 a.m.', '11:30 a.m.', '12:30 p.m.'];
  }

  const daySeed = Number(isoDate.slice(-2)) || 1;
  const weekdaySlots = [
    '08:30 a.m.',
    '09:30 a.m.',
    '10:30 a.m.',
    '11:30 a.m.',
    '02:30 p.m.',
    '03:30 p.m.',
    '04:30 p.m.',
    '05:15 p.m.',
  ];

  // Rotate one slot out deterministically so dates feel naturally scheduled
  return weekdaySlots.filter((_, idx) => (idx + daySeed) % 5 !== 0);
}

export function getBookingOptionById(id: string): BookingOption {
  return BOOKING_OPTIONS.find((opt) => opt.id === id) ?? BOOKING_OPTIONS[0];
}

export function validateBookingForm(values: BookingFormValues): BookingValidationErrors {
  const errors: BookingValidationErrors = {};
  const trimmedName = values.name.trim();
  const digitsPhone = values.phone.replace(/\D/g, '');
  const trimmedEmail = values.email.trim();

  if (trimmedName.length < 3) {
    errors.name = 'Ingresa tu nombre completo.';
  }

  if (digitsPhone.length < 7 || digitsPhone.length > 15) {
    errors.phone = 'Ingresa un número de WhatsApp o teléfono válido.';
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
    errors.email = 'Ingresa un correo electrónico válido.';
  }

  return errors;
}

export function hasValidationErrors(errors: BookingValidationErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function generateBookingCode(serviceId: string, isoDate: string, slot: string): string {
  const prefix = serviceId.slice(0, 3).toUpperCase();
  const datePart = isoDate.replace(/-/g, '').slice(-4);
  const slotDigits = slot.replace(/\D/g, '').padStart(4, '0').slice(0, 4);
  return `ORE-${prefix}-${datePart}-${slotDigits}`;
}
