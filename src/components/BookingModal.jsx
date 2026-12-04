import { STRINGS } from '../constants/strings';
import {
  buildWhatsAppUrl,
  formatBookingWhatsAppMessage,
  resolveDestinationDisplay,
} from '../utils/whatsapp';
import { CheckCircleIcon, CloseIcon, PhoneIcon, WhatsAppIcon } from './Icons';
import './BookingModal.css';

export function BookingModal({ booking, onClose }) {
  if (!booking) return null;

  const { bookingModal } = STRINGS.bookingSection;
  const whatsappHref = buildWhatsAppUrl(formatBookingWhatsAppMessage(booking));
  const destinationValue = resolveDestinationDisplay(
    booking.destination,
    booking.customFrom,
    booking.customTo,
  );

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={onClose}
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-card__close"
          onClick={onClose}
          aria-label={bookingModal.closeButton}
        >
          <CloseIcon size={20} />
        </button>

        <div className="modal-card__header">
          <span className="modal-card__icon">
            <CheckCircleIcon size={26} />
          </span>
          <span className="modal-card__badge">{bookingModal.badge}</span>
          <h3 id="booking-modal-title" className="modal-card__title">
            {bookingModal.title}
          </h3>
          <p className="modal-card__subtitle">{bookingModal.subtitle}</p>
        </div>

        <dl className="modal-summary">
          <div className="modal-summary__row">
            <dt>{bookingModal.labels.passengerName}</dt>
            <dd>{booking.customerName}</dd>
          </div>
          <div className="modal-summary__row">
            <dt>{bookingModal.labels.phone}</dt>
            <dd>{booking.phoneNumber}</dd>
          </div>
          <div className="modal-summary__row">
            <dt>{bookingModal.labels.pickup}</dt>
            <dd>{booking.pickupLocation}</dd>
          </div>
          <div className="modal-summary__row">
            <dt>{bookingModal.labels.destination}</dt>
            <dd>{destinationValue}</dd>
          </div>
          <div className="modal-summary__row">
            <dt>{bookingModal.labels.schedule}</dt>
            <dd>
              {booking.travelDate} • {booking.travelTime}
            </dd>
          </div>
          <div className="modal-summary__row">
            <dt>{bookingModal.labels.passengers}</dt>
            <dd>{booking.passengers}</dd>
          </div>
          <div className="modal-summary__row">
            <dt>{bookingModal.labels.vehicle}</dt>
            <dd>{booking.carType}</dd>
          </div>
          {booking.notes && booking.notes.trim() && (
            <div className="modal-summary__row">
              <dt>{bookingModal.labels.notes}</dt>
              <dd>{booking.notes}</dd>
            </div>
          )}
        </dl>

        <p className="modal-card__notice">{bookingModal.copiedNotice}</p>

        <div className="modal-card__actions">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--whatsapp"
          >
            <WhatsAppIcon size={18} />
            <span>{bookingModal.sendWhatsAppButton}</span>
          </a>
          <a href={`tel:${STRINGS.contact.phoneRaw}`} className="btn btn--dark">
            <PhoneIcon size={17} />
            <span>{bookingModal.callDispatchButton}</span>
          </a>
          <button type="button" className="btn btn--outline" onClick={onClose}>
            {bookingModal.closeButton}
          </button>
        </div>
      </div>
    </div>
  );
}
