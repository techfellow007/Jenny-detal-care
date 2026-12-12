import { CLINIC_INFO } from '../config/clinicInfo';

export function getClinicStatus() {
  const now = new Date();
  const day = now.getDay(); // 0 = Sun, 1 = Mon, ..., 6 = Sat
  const hour = now.getHours();
  const minute = now.getMinutes();
  const timeInMinutes = hour * 60 + minute;

  // Mon - Fri: 8:00 AM (480) - 7:00 PM (1140)
  if (day >= 1 && day <= 5) {
    const openTime = 8 * 60; // 480
    const closeTime = 19 * 60; // 1140
    if (timeInMinutes >= openTime && timeInMinutes < closeTime) {
      return { isOpen: true, statusText: 'Open Now until 7:00 PM', detailText: 'Accepting appointments & walk-ins' };
    } else if (timeInMinutes < openTime) {
      return { isOpen: false, statusText: 'Opens Today at 8:00 AM', detailText: '24/7 Phone Triage Available' };
    } else {
      return { isOpen: false, statusText: 'Closed for the Evening', detailText: 'Opens Tomorrow at 8:00 AM' };
    }
  }

  // Saturday: 9:00 AM (540) - 4:00 PM (960)
  if (day === 6) {
    const openTime = 9 * 60; // 540
    const closeTime = 16 * 60; // 960
    if (timeInMinutes >= openTime && timeInMinutes < closeTime) {
      return { isOpen: true, statusText: 'Open Today until 4:00 PM', detailText: 'Weekend priority care active' };
    } else if (timeInMinutes < openTime) {
      return { isOpen: false, statusText: 'Opens Today at 9:00 AM', detailText: 'Weekend schedule active' };
    } else {
      return { isOpen: false, statusText: 'Closed for Saturday Evening', detailText: 'Emergency On-Call Active' };
    }
  }

  // Sunday: Closed
  return {
    isOpen: false,
    statusText: 'Closed Today (Sunday)',
    detailText: `Emergency Line Active: ${CLINIC_INFO.phoneDisplay}`
  };
}
