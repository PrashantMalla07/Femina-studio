export const WHATSAPP_NUMBERS = {
  primary: '9779846028811',
  secondary: '9779846363572',
};

export function openWhatsApp(phoneNumber = WHATSAPP_NUMBERS.primary, message = '') {
  const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank', 'noopener,noreferrer');
}
