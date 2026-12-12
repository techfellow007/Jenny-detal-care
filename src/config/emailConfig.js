export const EMAILJS_CONFIG = {
  enabled: true,
  serviceId: 'service_d8wwwa9',
  publicKey: 'k0n28cpfs5qbZ47MJ',
  bookingTemplateId: 'template_nu6mb9i',
  enquiryTemplateId: 'template_nu6mb9i',
  toEmail: 'kaushalypreetidental@gmail.com',
  toName: 'Jenny Dental Care'
};

export function canSendEmail() {
  return (
    EMAILJS_CONFIG.enabled &&
    EMAILJS_CONFIG.serviceId &&
    EMAILJS_CONFIG.publicKey &&
    EMAILJS_CONFIG.bookingTemplateId &&
    EMAILJS_CONFIG.enquiryTemplateId &&
    EMAILJS_CONFIG.serviceId !== 'service_xxxxxxxxx' &&
    EMAILJS_CONFIG.publicKey !== 'public_key_xxxxxxxxx' &&
    EMAILJS_CONFIG.bookingTemplateId !== 'template_xxxxxxxxx' &&
    EMAILJS_CONFIG.enquiryTemplateId !== 'template_xxxxxxxxx'
  );
}
