import { EMAILJS_CONFIG } from './config/emailConfig';

export async function setupEmailJS() {
  try {
    const emailjsModule = await import('@emailjs/browser');
    const emailjs = emailjsModule.default || emailjsModule;

    if (EMAILJS_CONFIG.publicKey && EMAILJS_CONFIG.publicKey !== 'public_key_xxxxxxxxx') {
      emailjs.init({ publicKey: EMAILJS_CONFIG.publicKey });
    }

    window.emailjs = emailjs;
    return;
  } catch (error) {
    console.info('EmailJS is not configured or not available yet. Falling back to local demo mode.', error);
  }

  if (!window.emailjs) {
    window.emailjs = {
      send: async () => {
        console.info('EmailJS is not configured. Booking and enquiry data were saved locally only.');
        return { status: 200, text: 'Demo mode' };
      }
    };
  }
}
