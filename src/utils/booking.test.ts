import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getUpcomingClinicDays,
  getAvailableTimeSlots,
  getBookingOptionById,
  validateBookingForm,
  hasValidationErrors,
  generateBookingCode,
} from './booking';

test('getUpcomingClinicDays skips Sundays and returns requested count', () => {
  // Saturday 2026-11-28 -> next day is Sunday 29 (must skip), then Mon Nov 30
  const base = new Date(2026, 10, 28);
  const days = getUpcomingClinicDays(base, 6);
  assert.equal(days.length, 6);
  assert.equal(days[0].isoDate, '2026-11-30');
  assert.equal(days[0].weekdayLabel, 'Lun');
  assert.equal(days[5].weekdayLabel, 'Sáb');
  assert.equal(days[5].isSaturday, true);
});

test('getAvailableTimeSlots respects Saturday morning-only schedule', () => {
  const satSlots = getAvailableTimeSlots('2026-12-05', true);
  assert.ok(satSlots.every((s) => s.includes('a.m.') || s.startsWith('12:')));
  const weekdaySlots = getAvailableTimeSlots('2026-12-01', false);
  assert.ok(weekdaySlots.length >= 5);
  assert.ok(weekdaySlots.some((s) => s.includes('p.m.')));
});

test('validateBookingForm catches missing/invalid fields and accepts valid input', () => {
  const bad = validateBookingForm({ name: 'Jo', phone: '123', email: 'not-an-email', notes: '' });
  assert.equal(hasValidationErrors(bad), true);
  assert.ok(bad.name);
  assert.ok(bad.phone);
  assert.ok(bad.email);

  const good = validateBookingForm({
    name: 'Camila Rodríguez',
    phone: '+57 311 638 2845',
    email: 'camila@ejemplo.co',
    notes: 'Prefiero horario de mañana',
  });
  assert.equal(hasValidationErrors(good), false);
});

test('getBookingOptionById and generateBookingCode return expected formats', () => {
  const implantes = getBookingOptionById('implantes');
  assert.equal(implantes.specialist, 'Dr. Sebastián Rojas');
  const code = generateBookingCode('implantes', '2026-12-01', '09:30 a.m.');
  assert.equal(code, 'ORE-IMP-1201-0930');
});
