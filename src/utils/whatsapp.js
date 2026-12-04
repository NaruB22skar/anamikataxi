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
 * @param {string} customFrom - Starting city/place when custom route is selected.
 * @param {string} customTo - Destination city/place when custom route is selected.
 * @returns {string} Clean display route string.
 */
export function resolveDestinationDisplay(destination, customFrom, customTo) {
  const from = customFrom ? customFrom.trim() : '';
  const to = customTo ? customTo.trim() : '';
  const { otherRouteOption } = STRINGS.bookingSection;
  const { allIndiaRouteName } = STRINGS.routesSection;

  if (destination === otherRouteOption || destination === allIndiaRouteName) {
    if (from && to) {
      return `${from} to ${to}`;
    }
    if (to) {
      return `Indore to ${to}`;
    }
    if (from) {
      return from;
    }
  }

  return destination;
}

/**
 * Formats booking form fields into a clean, readable WhatsApp message using centralized strings.
 * @param {object} booking - Booking details object.
 * @returns {string} Formatted multi-line message.
 */
export function formatBookingWhatsAppMessage(booking) {
  const { whatsappTemplate, otherRouteOption } = STRINGS.bookingSection;
  const { allIndiaRouteName } = STRINGS.routesSection;
  const isCustomRoute =
    booking.destination === otherRouteOption || booking.destination === allIndiaRouteName;

  const destinationDisplay = resolveDestinationDisplay(
    booking.destination,
    booking.customFrom,
    booking.customTo,
  );

  const lines = [
    whatsappTemplate.greeting,
    '',
    `${whatsappTemplate.namePrefix}: ${booking.customerName}`,
    `${whatsappTemplate.phonePrefix}: ${booking.phoneNumber}`,
    `${whatsappTemplate.pickupPrefix}: ${booking.pickupLocation}`,
    `${whatsappTemplate.destinationPrefix}: ${destinationDisplay}`,
  ];

  if (isCustomRoute && booking.customFrom?.trim() && booking.customTo?.trim()) {
    lines.push(
      `${whatsappTemplate.fromPrefix}: ${booking.customFrom.trim()}`,
      `${whatsappTemplate.toPrefix}: ${booking.customTo.trim()}`,
    );
  }

  lines.push(
    `${whatsappTemplate.datePrefix}: ${booking.travelDate}`,
    `${whatsappTemplate.timePrefix}: ${booking.travelTime}`,
    `${whatsappTemplate.passengersPrefix}: ${booking.passengers}`,
    `${whatsappTemplate.carPrefix}: ${booking.carType}`,
  );

  if (booking.notes && booking.notes.trim()) {
    lines.push(`${whatsappTemplate.notesPrefix}: ${booking.notes.trim()}`);
  }

  lines.push('', whatsappTemplate.closing);
  return lines.join('\n');
}
