import { FormEvent, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { CONSULTATION_PATHS, SOCIAL_LINKS, WHATSAPP_URL } from '../data/clinicData';
import {
  BOOKING_OPTIONS,
  BookingFormValues,
  BookingValidationErrors,
  generateBookingCode,
  getAvailableTimeSlots,
  getBookingOptionById,
  getUpcomingClinicDays,
  hasValidationErrors,
  validateBookingForm,
} from '../utils/booking';

interface BookingSectionProps {
  preselectedServiceId: string;
  onSelectServiceId: (id: string) => void;
}

export function BookingSection({ preselectedServiceId, onSelectServiceId }: BookingSectionProps) {
  const days = useMemo(() => getUpcomingClinicDays(new Date(2026, 10, 30), 6), []);

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [selectedServiceId, setSelectedServiceId] = useState<string>(preselectedServiceId);
  const [selectedDayIso, setSelectedDayIso] = useState<string>(days[0].isoDate);
  const [selectedTime, setSelectedTime] = useState<string>('09:30 a.m.');
  const [formValues, setFormValues] = useState<BookingFormValues>({
    name: '',
    phone: '',
    email: '',
    notes: '',
  });
  const [errors, setErrors] = useState<BookingValidationErrors>({});
  const [confirmedCode, setConfirmedCode] = useState<string>('');

  useEffect(() => {
    setSelectedServiceId(preselectedServiceId);
    setStep(1);
    setConfirmedCode('');
  }, [preselectedServiceId]);

  const activeDay = days.find((d) => d.isoDate === selectedDayIso) ?? days[0];
  const availableSlots = useMemo(
    () => getAvailableTimeSlots(activeDay.isoDate, activeDay.isSaturday),
    [activeDay]
  );

  useEffect(() => {
    if (!availableSlots.includes(selectedTime)) {
      setSelectedTime(availableSlots[0]);
    }
  }, [availableSlots, selectedTime]);

  const selectedOption = getBookingOptionById(selectedServiceId);

  const handleConfirmBooking = (e: FormEvent) => {
    e.preventDefault();
    const validation = validateBookingForm(formValues);
    setErrors(validation);
    if (hasValidationErrors(validation)) return;

    const code = generateBookingCode(selectedServiceId, activeDay.isoDate, selectedTime);
    setConfirmedCode(code);
    setStep(4);
  };

  const handleResetWizard = () => {
    setFormValues({ name: '', phone: '', email: '', notes: '' });
    setErrors({});
    setConfirmedCode('');
    setStep(1);
  };

  const handleTriageClick = (serviceId?: string) => {
    if (serviceId) {
      onSelectServiceId(serviceId);
      setSelectedServiceId(serviceId);
      setConfirmedCode('');
      setStep(2);
      document.getElementById('agenda-wizard')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <section id="contacto" className="scroll-mt-20 bg-[#FBF9F6] text-[#23272A] py-20 lg:py-28">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        {/* Heading */}
        <div className="max-w-2xl">
          <div className="flex items-center gap-3 text-xs tracking-[0.2em] uppercase text-[#7D6752] font-medium mb-4">
            <span className="w-7 h-px bg-[#7D6752]" aria-hidden="true" />
            <span>Contacto</span>
          </div>
          <h2 className="text-3xl md:text-[2.5rem] leading-tight font-semibold tracking-tight text-[#23272A] text-balance">
            Agenda tu{' '}
            <em className="font-editorial-em text-[#7D6752] italic">valoración</em>
          </h2>
          <p className="mt-3 text-base text-[#5A5E61]">
            Elige día y hora entre los horarios libres y tu cita queda lista al momento. Si prefieres hablar ya, escríbenos por WhatsApp.
          </p>
        </div>

        {/* Main 2-column grid: Booking Wizard + Direct Contact */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: 3-Step Booking Wizard */}
          <div
            id="agenda-wizard"
            className="scroll-mt-24 lg:col-span-7 bg-white rounded-2xl border border-[#23272A]/10 p-6 md:p-9"
          >
            {/* Progress indicator */}
            {step <= 3 && (
              <div className="mb-7">
                <div
                  role="progressbar"
                  aria-label={`Paso ${step} de 3`}
                  aria-valuemin={1}
                  aria-valuemax={3}
                  aria-valuenow={step}
                  className="h-1.5 w-full rounded-full bg-[#F2EDE7] overflow-hidden"
                >
                  <div
                    className="h-full bg-[#7D6752] transition-all duration-200"
                    style={{ width: `${(step / 3) * 100}%` }}
                  />
                </div>
                <p className="mt-3 text-xs tracking-[0.16em] uppercase font-semibold text-[#7D6752] tabular-nums">
                  Paso {step} de 3
                </p>
              </div>
            )}

            {/* Step 1: Select treatment */}
            {step === 1 && (
              <div>
                <h3 className="text-2xl font-semibold tracking-tight text-[#23272A]">
                  ¿Qué valoración necesitas?
                </h3>

                <div role="radiogroup" aria-label="Valoración" className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {BOOKING_OPTIONS.map((option) => {
                    const isChecked = selectedServiceId === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        role="radio"
                        aria-checked={isChecked}
                        onClick={() => setSelectedServiceId(option.id)}
                        className={`text-left p-5 rounded-xl border transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7D6752] ${
                          isChecked
                            ? 'bg-[#FBF9F6] border-[#7D6752] ring-1 ring-[#7D6752]'
                            : 'bg-white border-[#23272A]/12 hover:border-[#23272A]/30'
                        }`}
                      >
                        <span className="block text-sm font-semibold text-[#23272A]">
                          {option.title}
                        </span>
                        <span className="mt-1.5 block text-xs leading-relaxed text-[#5A5E61]">
                          {option.subtitle}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <ul className="mt-6 pt-5 border-t border-[#23272A]/10 space-y-2 text-xs text-[#5A5E61]">
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#7D6752] shrink-0" aria-hidden="true" />
                    <span>Horarios reales de la agenda de la clínica</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#7D6752] shrink-0" aria-hidden="true" />
                    <span>Tu cita queda agendada al instante</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#7D6752] shrink-0" aria-hidden="true" />
                    <span>Si necesitas cambiarla, nos escribes por WhatsApp</span>
                  </li>
                </ul>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                  <p className="text-xs text-[#5A5E61]">
                    ¿Tienes dudas antes de agendar?{' '}
                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#7D6752] underline underline-offset-4 hover:text-[#23272A]"
                    >
                      Escríbenos por WhatsApp
                    </a>
                    .
                  </p>

                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2B3033] text-[#FBF9F6] text-sm font-semibold hover:bg-[#7D6752] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Elegir fecha y hora</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}

            {/* Step 2: Select Day & Time */}
            {step === 2 && (
              <div>
                <h3 className="text-2xl font-semibold tracking-tight text-[#23272A]">
                  Elige día y hora
                </h3>
                <p className="mt-1.5 text-sm text-[#5A5E61]">
                  {selectedOption.title} · {selectedOption.specialist}
                </p>

                <div className="mt-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#5A5E61] mb-3">
                    Próximos días disponibles
                  </p>
                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
                    {days.map((day) => {
                      const active = day.isoDate === activeDay.isoDate;
                      return (
                        <button
                          key={day.isoDate}
                          type="button"
                          onClick={() => setSelectedDayIso(day.isoDate)}
                          className={`py-3 px-2 rounded-xl border text-center transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#2B3033] text-[#FBF9F6] border-[#2B3033]'
                              : 'bg-[#FBF9F6] text-[#23272A] border-[#23272A]/12 hover:border-[#7D6752]'
                          }`}
                        >
                          <span className="block text-[11px] uppercase opacity-75">
                            {day.weekdayLabel}
                          </span>
                          <span className="mt-0.5 block text-lg font-semibold tabular-nums">
                            {day.dayNumber}
                          </span>
                          <span className="block text-[11px] opacity-75">
                            {day.monthLabel}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#5A5E61] mb-3">
                    Horarios libres ({activeDay.weekdayLabel} {activeDay.dayNumber} {activeDay.monthLabel})
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {availableSlots.map((slot) => {
                      const active = slot === selectedTime;
                      return (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setSelectedTime(slot)}
                          className={`py-2.5 px-3 rounded-lg border text-xs font-semibold tabular-nums transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#7D6752] text-white border-[#7D6752]'
                              : 'bg-white text-[#23272A] border-[#23272A]/15 hover:border-[#7D6752]'
                          }`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-[#23272A]/10 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[#23272A]/20 text-xs font-semibold text-[#23272A] hover:bg-[#F2EDE7] transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Volver</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2B3033] text-[#FBF9F6] text-sm font-semibold hover:bg-[#7D6752] transition-colors cursor-pointer"
                  >
                    <span>Continuar</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Patient Details */}
            {step === 3 && (
              <form onSubmit={handleConfirmBooking} noValidate>
                <h3 className="text-2xl font-semibold tracking-tight text-[#23272A]">
                  Tus datos para confirmar
                </h3>
                <p className="mt-1.5 text-sm text-[#5A5E61] tabular-nums">
                  {selectedOption.title} · {activeDay.weekdayLabel} {activeDay.dayNumber} {activeDay.monthLabel}, {selectedTime}
                </p>

                <div className="mt-6 space-y-4">
                  <div>
                    <label htmlFor="booking-name" className="block text-xs font-semibold text-[#23272A] mb-1.5">
                      Nombre completo
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      required
                      value={formValues.name}
                      onChange={(e) => {
                        setFormValues({ ...formValues, name: e.target.value });
                        if (errors.name) setErrors({ ...errors, name: undefined });
                      }}
                      placeholder="Ej. Laura Martínez"
                      className="w-full px-4 py-2.5 rounded-xl border border-[#23272A]/20 bg-[#FBF9F6] text-sm text-[#23272A] focus:outline-none focus:border-[#7D6752]"
                    />
                    {errors.name && (
                      <p role="alert" className="mt-1 text-xs font-medium text-red-700">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="booking-phone" className="block text-xs font-semibold text-[#23272A] mb-1.5">
                        WhatsApp o teléfono
                      </label>
                      <input
                        id="booking-phone"
                        type="tel"
                        required
                        value={formValues.phone}
                        onChange={(e) => {
                          setFormValues({ ...formValues, phone: e.target.value });
                          if (errors.phone) setErrors({ ...errors, phone: undefined });
                        }}
                        placeholder="+57 300 000 0000"
                        className="w-full px-4 py-2.5 rounded-xl border border-[#23272A]/20 bg-[#FBF9F6] text-sm text-[#23272A] focus:outline-none focus:border-[#7D6752]"
                      />
                      {errors.phone && (
                        <p role="alert" className="mt-1 text-xs font-medium text-red-700">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="booking-email" className="block text-xs font-semibold text-[#23272A] mb-1.5">
                        Correo electrónico
                      </label>
                      <input
                        id="booking-email"
                        type="email"
                        required
                        value={formValues.email}
                        onChange={(e) => {
                          setFormValues({ ...formValues, email: e.target.value });
                          if (errors.email) setErrors({ ...errors, email: undefined });
                        }}
                        placeholder="tu@correo.com"
                        className="w-full px-4 py-2.5 rounded-xl border border-[#23272A]/20 bg-[#FBF9F6] text-sm text-[#23272A] focus:outline-none focus:border-[#7D6752]"
                      />
                      {errors.email && (
                        <p role="alert" className="mt-1 text-xs font-medium text-red-700">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="booking-notes" className="block text-xs font-semibold text-[#23272A] mb-1.5">
                      Motivo de consulta (opcional)
                    </label>
                    <textarea
                      id="booking-notes"
                      rows={2}
                      value={formValues.notes}
                      onChange={(e) => setFormValues({ ...formValues, notes: e.target.value })}
                      placeholder="Cuéntanos brevemente qué te gustaría mejorar..."
                      className="w-full px-4 py-2.5 rounded-xl border border-[#23272A]/20 bg-[#FBF9F6] text-sm text-[#23272A] focus:outline-none focus:border-[#7D6752]"
                    />
                  </div>
                </div>

                <div className="mt-7 pt-6 border-t border-[#23272A]/10 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[#23272A]/20 text-xs font-semibold text-[#23272A] hover:bg-[#F2EDE7] transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Cambiar hora</span>
                  </button>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2B3033] text-[#FBF9F6] text-sm font-semibold hover:bg-[#7D6752] transition-colors cursor-pointer"
                  >
                    <span>Confirmar cita</span>
                    <Check className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </form>
            )}

            {/* Step 4: Confirmed */}
            {step === 4 && (
              <div className="py-2">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-emerald-800">
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  <span>Cita reservada</span>
                </div>
                <h3 className="mt-2 text-2xl font-semibold text-[#23272A]">
                  ¡Te esperamos, {formValues.name.trim().split(' ')[0]}!
                </h3>
                <p className="mt-2 text-sm text-[#5A5E61]">
                  Tu valoración ha quedado registrada en la agenda de Clínica ORÉ. Código de reserva:{' '}
                  <strong className="font-semibold text-[#23272A] tabular-nums">{confirmedCode}</strong>.
                </p>

                <dl className="mt-6 rounded-xl bg-[#FBF9F6] border border-[#23272A]/10 p-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div>
                    <dt className="text-xs text-[#5A5E61]">Especialidad</dt>
                    <dd className="mt-0.5 font-semibold text-[#23272A]">{selectedOption.title}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#5A5E61]">Especialista</dt>
                    <dd className="mt-0.5 font-semibold text-[#23272A]">{selectedOption.specialist}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#5A5E61]">Fecha y hora</dt>
                    <dd className="mt-0.5 font-semibold text-[#23272A] tabular-nums">
                      {activeDay.weekdayLabel} {activeDay.dayNumber} {activeDay.monthLabel} · {selectedTime}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#5A5E61]">Sede</dt>
                    <dd className="mt-0.5 font-semibold text-[#23272A]">Av. Carrera 7 #127-48, Of. 708</dd>
                  </div>
                </dl>

                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2B3033] text-[#FBF9F6] text-xs font-semibold hover:bg-[#7D6752] transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Confirmar por WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleResetWizard}
                    className="px-4 py-2.5 rounded-full border border-[#23272A]/20 text-xs font-semibold text-[#23272A] hover:bg-[#F2EDE7] transition-colors cursor-pointer"
                  >
                    Agendar otra valoración
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right: Direct Clinic Information */}
          <aside className="lg:col-span-5 bg-[#F2EDE7] rounded-2xl border border-[#23272A]/10 p-6 md:p-9 space-y-6">
            <div>
              <p className="text-xs tracking-[0.18em] uppercase font-medium text-[#7D6752]">
                Información directa
              </p>
              <h3 className="mt-2 text-2xl font-semibold text-[#23272A]">
                Avenida Carrera 7 con 127.
              </h3>
            </div>

            <div className="pt-5 border-t border-[#23272A]/10 flex items-start gap-3.5">
              <MapPin className="w-4 h-4 text-[#7D6752] mt-1 shrink-0" aria-hidden="true" />
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#7D6752]">
                  Dirección
                </h4>
                <p className="mt-1 text-sm text-[#23272A] leading-relaxed">
                  Avenida Carrera 7 #127‑48 — Edificio Centro Empresarial 128, oficina 708, Bogotá.
                </p>
              </div>
            </div>

            <div className="pt-5 border-t border-[#23272A]/10 flex items-start gap-3.5">
              <Phone className="w-4 h-4 text-[#7D6752] mt-1 shrink-0" aria-hidden="true" />
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#7D6752]">
                  Teléfono y WhatsApp
                </h4>
                <p className="mt-1 text-sm text-[#23272A] tabular-nums">
                  <a href="tel:+573105550194" className="font-semibold hover:text-[#7D6752]">
                    +57 310 555 0194
                  </a>{' '}
                  <span aria-hidden="true">·</span>{' '}
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#7D6752] underline underline-offset-4 hover:text-[#23272A]"
                  >
                    Escribir por WhatsApp
                  </a>
                </p>
              </div>
            </div>

            <div className="pt-5 border-t border-[#23272A]/10 flex items-start gap-3.5">
              <Clock className="w-4 h-4 text-[#7D6752] mt-1 shrink-0" aria-hidden="true" />
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#7D6752]">
                  Horario de atención
                </h4>
                <p className="mt-1 text-sm text-[#23272A] tabular-nums">
                  Lunes a viernes · 8:00 a.m. – 6:00 p.m.
                  <br />
                  Sábados · 9:00 a.m. – 1:00 p.m.
                </p>
              </div>
            </div>

            <div className="pt-5 border-t border-[#23272A]/10">
              <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#7D6752] mb-3">
                Síguenos
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SOCIAL_LINKS.map((item) => (
                  <li key={`${item.platform}-${item.handle}`}>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-3 rounded-xl bg-[#FBF9F6] border border-[#23272A]/10 hover:border-[#7D6752] transition-colors"
                    >
                      <div>
                        <span className="block text-[11px] uppercase tracking-wider text-[#5A5E61]">
                          {item.platform}
                        </span>
                        <span className="block text-xs font-semibold text-[#23272A]">
                          {item.handle}
                        </span>
                      </div>
                      <ExternalLink className="w-3.5 h-3.5 text-[#7D6752]" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>

        {/* Consultation paths ("Cada consulta, por su camino") + Location card */}
        <div className="mt-20 pt-16 border-t border-[#23272A]/10">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 text-xs tracking-[0.2em] uppercase text-[#7D6752] font-medium mb-4">
              <span className="w-7 h-px bg-[#7D6752]" aria-hidden="true" />
              <span>Según lo que necesites</span>
            </div>
            <h3 className="text-2xl md:text-3xl font-semibold tracking-tight text-[#23272A]">
              Cada consulta,{' '}
              <em className="font-editorial-em text-[#7D6752] italic">por su camino</em>
            </h3>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CONSULTATION_PATHS.map((path) => (
              <article
                key={path.number}
                className="bg-white rounded-2xl border border-[#23272A]/10 p-6 flex flex-col justify-between"
              >
                <div>
                  <span
                    aria-hidden="true"
                    className="text-xs font-semibold tracking-[0.16em] text-[#7D6752] tabular-nums"
                  >
                    {path.number}
                  </span>
                  <h4 className="mt-2 text-lg font-semibold text-[#23272A]">
                    {path.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#5A5E61]">
                    {path.description}
                  </p>
                </div>

                {path.actionType === 'whatsapp' ? (
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#7D6752] hover:text-[#23272A] transition-colors"
                  >
                    <span>{path.ctaLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleTriageClick(path.serviceId)}
                    className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#7D6752] hover:text-[#23272A] transition-colors cursor-pointer w-fit"
                  >
                    <span>{path.ctaLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                )}
              </article>
            ))}
          </div>

          {/* Clean Bogotá architectural location strip */}
          <div className="mt-8 rounded-2xl bg-[#F2EDE7] border border-[#23272A]/10 p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-[#2B3033] text-[#BDA893] flex items-center justify-center shrink-0">
                <Calendar className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h4 className="text-base font-semibold text-[#23272A]">
                  Edificio Centro Empresarial 128 · Oficina 708
                </h4>
                <p className="mt-1 text-sm text-[#5A5E61]">
                  Avenida Carrera 7 #127‑48, Usaquén, Bogotá · Parqueadero disponible en el edificio.
                </p>
              </div>
            </div>

            <a
              href="https://maps.google.com/?q=Avenida+Carrera+7+%23127-48,+Bogota,+Colombia"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-[#23272A]/15 text-xs font-semibold text-[#23272A] hover:border-[#7D6752] transition-colors whitespace-nowrap shrink-0 w-fit"
            >
              <span>Abrir ubicación en mapa</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#7D6752]" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
