import { STRINGS } from '../constants/strings';

/**
 * Builds a pre-filled WhatsApp click-to-chat URL.
 * @param {string} message - Plain text message to encode.
 * @returns {string} WhatsApp URL.
 */
export function buildWhatsAppUrl(message) {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${STRINGS.contact.whatsappNumber}?text=${encoded}`;
}

/**
 * Resolves the display destination string for custom "Other" or "All Over India" bookings.
 * @param {string} destination - Selected route option.
 * @param {string} customDestination - Manually entered custom destination.
 * @returns {string} Display destination.
 */
export function resolveDestinationDisplay(destination, customDestination) {
  const trimmedCustom = customDestination ? customDestination.trim() : '';
  const { otherRouteOption } = STRINGS.bookingSection;
  const { allIndiaRouteName } = STRINGS.routesSection;

  if (destination === otherRouteOption && trimmedCustom) {
    return `${otherRouteOption}: ${trimmedCustom}`;
  }

  if (destination === allIndiaRouteName && trimmedCustom) {
    return `${destination} (${trimmedCustom})`;
  }

  return destination;
}

/**
 * Formats booking form fields into a structured WhatsApp message using centralized strings.
 * @param {object} booking - Booking details object.
 * @returns {string} Formatted multi-line message.
 */
export function formatBookingWhatsAppMessage(booking) {
  const { whatsappTemplate } = STRINGS.bookingSection;
  const destinationDisplay = resolveDestinationDisplay(
    booking.destination,
    booking.customDestination,
  );

  const lines = [
    whatsappTemplate.greeting,
    '',
    `*${whatsappTemplate.namePrefix}:* ${booking.customerName}`,
    `*${whatsappTemplate.phonePrefix}:* ${booking.phoneNumber}`,
    `*${whatsappTemplate.pickupPrefix}:* ${booking.pickupLocation}`,
    `*${whatsappTemplate.destinationPrefix}:* ${destinationDisplay}`,
    `*${whatsappTemplate.datePrefix}:* ${booking.travelDate}`,
    `*${whatsappTemplate.timePrefix}:* ${booking.travelTime}`,
    `*${whatsappTemplate.passengersPrefix}:* ${booking.passengers}`,
    `*${whatsappTemplate.carPrefix}:* ${booking.carType}`,
  ];

  if (booking.notes && booking.notes.trim()) {
    lines.push(`*${whatsappTemplate.notesPrefix}:* ${booking.notes.trim()}`);
  }

  lines.push('', whatsappTemplate.closing);
  return lines.join('\n');
}
