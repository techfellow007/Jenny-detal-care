import { CLINIC_INFO } from '../config/clinicInfo';

export function getClinicStatus() {
  const now = new Date();
  const hour = now.getHours();
  const minute = now.getMinutes();
  const timeInMinutes = hour * 60 + minute;

  // Open all 7 days (Mon - Sun): 9:00 AM (540) - 10:00 PM (1320)
  const openTime = 9 * 60; // 540
  const closeTime = 22 * 60; // 1320

  if (timeInMinutes >= openTime && timeInMinutes < closeTime) {
    return {
      isOpen: true,
      statusText: 'Open Now until 10:00 PM',
      detailText: 'Open all 7 days • Accepting appointments & walk-ins'
    };
  }

  if (timeInMinutes < openTime) {
    return {
      isOpen: false,
      statusText: 'Opens Today at 9:00 AM',
      detailText: `${CLINIC_INFO.hours.summary} • Urgent call: ${CLINIC_INFO.phoneDisplay}`
    };
  }

  return {
    isOpen: false,
    statusText: 'Closed for the Night',
    detailText: `Opens Tomorrow at 9:00 AM • Emergency line: ${CLINIC_INFO.phoneDisplay}`
  };
}
