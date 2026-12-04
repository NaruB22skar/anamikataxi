import { useState } from 'react';
import { STRINGS } from '../constants/strings';
import {
  buildWhatsAppUrl,
  formatBookingWhatsAppMessage,
  resolveDestinationDisplay,
} from '../utils/whatsapp';
import {
  CalendarIcon,
  CheckCircleIcon,
  ClockIcon,
  MapPinIcon,
  PhoneIcon,
  UsersIcon,
  WhatsAppIcon,
} from './Icons';
import { SectionHeader } from './SectionHeader';
import './BookingForm.css';

function getTodayDateString() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function BookingForm({
  selectedRoute,
  onRouteChange,
  selectedCar,
  onCarChange,
  onBookingConfirmed,
}) {
  const { bookingSection, routesSection, fleetSection } = STRINGS;
  const { fields, validation, otherRouteOption } = bookingSection;
  const { allIndiaRouteName } = routesSection;

  const [formState, setFormState] = useState({
    pickupLocation: '',
    customFrom: '',
    customTo: '',
    travelDate: getTodayDateString(),
    travelTime: '08:00',
    passengers: fields.passengers.options[3],
    customerName: '',
    phoneNumber: '',
    notes: '',
  });

  const [errors, setErrors] = useState({});

  const requiresCustomRoute =
    selectedRoute === allIndiaRouteName || selectedRoute === otherRouteOption;

  const updateField = (key, value) => {
    setFormState((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const handleRouteSelect = (routeValue) => {
    onRouteChange(routeValue);
    if (routeValue === allIndiaRouteName) {
      setFormState((prev) => ({
        ...prev,
        customFrom: prev.customFrom || 'Indore',
      }));
    }
    if (errors.customFrom || errors.customTo) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next.customFrom;
        delete next.customTo;
        return next;
      });
    }
  };

  const validateForm = () => {
    const nextErrors = {};

    if (!formState.pickupLocation.trim()) {
      nextErrors.pickupLocation = validation.pickupRequired;
    }

    if (!selectedRoute) {
      nextErrors.destination = validation.destinationRequired;
    }

    if (requiresCustomRoute && !formState.customFrom.trim()) {
      nextErrors.customFrom = validation.customFromRequired;
    }

    if (requiresCustomRoute && !formState.customTo.trim()) {
      nextErrors.customTo = validation.customToRequired;
    }

    if (!formState.travelDate) {
      nextErrors.travelDate = validation.dateRequired;
    }

    if (!formState.travelTime) {
      nextErrors.travelTime = validation.timeRequired;
    }

    if (!formState.customerName.trim()) {
      nextErrors.customerName = validation.nameRequired;
    }

    const digitsOnly = formState.phoneNumber.replace(/\D/g, '');
    const normalizedDigits =
      digitsOnly.length === 12 && digitsOnly.startsWith('91')
        ? digitsOnly.slice(2)
        : digitsOnly;

    if (normalizedDigits.length < 10) {
      nextErrors.phoneNumber = validation.phoneRequired;
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const buildPayload = () => ({
    ...formState,
    destination: selectedRoute,
    carType: selectedCar || fields.carType.anyOption,
  });

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validateForm()) return;
    onBookingConfirmed(buildPayload());
  };

  const handleDirectWhatsApp = () => {
    if (!validateForm()) return;
    const payload = buildPayload();
    const url = buildWhatsAppUrl(formatBookingWhatsAppMessage(payload));
    window.open(url, '_blank', 'noopener,noreferrer');
    onBookingConfirmed(payload);
  };

  const handleReset = () => {
    setFormState({
      pickupLocation: '',
      customFrom: '',
      customTo: '',
      travelDate: getTodayDateString(),
      travelTime: '08:00',
      passengers: fields.passengers.options[3],
      customerName: '',
      phoneNumber: '',
      notes: '',
    });
    setErrors({});
  };

  const summaryDestination = resolveDestinationDisplay(
    selectedRoute,
    formState.customFrom,
    formState.customTo,
  );

  return (
    <section id="book" className="section section--alt">
      <div className="container">
        <SectionHeader
          eyebrow={bookingSection.eyebrow}
          title={bookingSection.title}
          subtitle={bookingSection.subtitle}
        />

        <div className="booking-layout">
          <aside className="booking-sidebar">
            <span className="booking-sidebar__badge">{bookingSection.panelBadge}</span>
            <h3 className="booking-sidebar__title">{bookingSection.panelTitle}</h3>
            <p className="booking-sidebar__subtitle">{bookingSection.panelSubtitle}</p>

            <div className="booking-sidebar__pills-block">
              <p className="booking-sidebar__pills-label">
                {bookingSection.quickRoutePillsLabel}
              </p>
              <div className="booking-pills">
                {routesSection.routes.map((route) => {
                  const active = selectedRoute === route.name;
                  return (
                    <button
                      key={route.id}
                      type="button"
                      className={`booking-pill ${active ? 'booking-pill--active' : ''}`}
                      onClick={() => handleRouteSelect(route.name)}
                    >
                      {route.name}
                    </button>
                  );
                })}
                <button
                  type="button"
                  className={`booking-pill ${selectedRoute === otherRouteOption ? 'booking-pill--active' : ''}`}
                  onClick={() => handleRouteSelect(otherRouteOption)}
                >
                  {otherRouteOption}
                </button>
              </div>
            </div>

            <div className="booking-sidebar__summary">
              <div className="booking-sidebar__summary-row">
                <MapPinIcon size={17} />
                <div>
                  <span>{fields.destination.label}</span>
                  <strong>{summaryDestination}</strong>
                </div>
              </div>
              <div className="booking-sidebar__summary-row">
                <CheckCircleIcon size={17} />
                <div>
                  <span>{fields.carType.label}</span>
                  <strong>{selectedCar || fields.carType.anyOption}</strong>
                </div>
              </div>
              <div className="booking-sidebar__summary-row">
                <PhoneIcon size={17} />
                <div>
                  <span>{STRINGS.contact.dispatchNote}</span>
                  <strong>{STRINGS.contact.phoneDisplay}</strong>
                </div>
              </div>
            </div>
          </aside>

          <form className="booking-form" onSubmit={handleSubmit} noValidate>
            <div className="booking-form__grid">
              <div className="form-field form-field--full">
                <label htmlFor="pickupLocation" className="form-field__label">
                  <MapPinIcon size={15} />
                  <span>{fields.pickupLocation.label}</span>
                </label>
                <input
                  id="pickupLocation"
                  type="text"
                  className={`form-field__input ${errors.pickupLocation ? 'form-field__input--error' : ''}`}
                  placeholder={fields.pickupLocation.placeholder}
                  value={formState.pickupLocation}
                  onChange={(e) => updateField('pickupLocation', e.target.value)}
                />
                {errors.pickupLocation && (
                  <span className="form-field__error">{errors.pickupLocation}</span>
                )}
              </div>

              <div className="form-field form-field--full">
                <label htmlFor="destination" className="form-field__label">
                  <MapPinIcon size={15} />
                  <span>{fields.destination.label}</span>
                </label>
                <select
                  id="destination"
                  className={`form-field__input ${errors.destination ? 'form-field__input--error' : ''}`}
                  value={selectedRoute}
                  onChange={(e) => handleRouteSelect(e.target.value)}
                >
                  {routesSection.routes.map((route) => (
                    <option key={route.id} value={route.name}>
                      {route.name}
                    </option>
                  ))}
                  <option value={otherRouteOption}>{otherRouteOption}</option>
                </select>
                {errors.destination && (
                  <span className="form-field__error">{errors.destination}</span>
                )}
              </div>

              {requiresCustomRoute && (
                <>
                  <div className="form-field">
                    <label htmlFor="customFrom" className="form-field__label">
                      <MapPinIcon size={15} />
                      <span>{fields.destination.customFromLabel}</span>
                    </label>
                    <input
                      id="customFrom"
                      type="text"
                      className={`form-field__input ${errors.customFrom ? 'form-field__input--error' : ''}`}
                      placeholder={fields.destination.customFromPlaceholder}
                      value={formState.customFrom}
                      onChange={(e) => updateField('customFrom', e.target.value)}
                    />
                    {errors.customFrom && (
                      <span className="form-field__error">{errors.customFrom}</span>
                    )}
                  </div>

                  <div className="form-field">
                    <label htmlFor="customTo" className="form-field__label">
                      <MapPinIcon size={15} />
                      <span>{fields.destination.customToLabel}</span>
                    </label>
                    <input
                      id="customTo"
                      type="text"
                      className={`form-field__input ${errors.customTo ? 'form-field__input--error' : ''}`}
                      placeholder={fields.destination.customToPlaceholder}
                      value={formState.customTo}
                      onChange={(e) => updateField('customTo', e.target.value)}
                    />
                    {errors.customTo && (
                      <span className="form-field__error">{errors.customTo}</span>
                    )}
                  </div>
                </>
              )}

              <div className="form-field">
                <label htmlFor="travelDate" className="form-field__label">
                  <CalendarIcon size={15} />
                  <span>{fields.travelDate.label}</span>
                </label>
                <input
                  id="travelDate"
                  type="date"
                  min={getTodayDateString()}
                  className={`form-field__input ${errors.travelDate ? 'form-field__input--error' : ''}`}
                  value={formState.travelDate}
                  onChange={(e) => updateField('travelDate', e.target.value)}
                />
                {errors.travelDate && (
                  <span className="form-field__error">{errors.travelDate}</span>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="travelTime" className="form-field__label">
                  <ClockIcon size={15} />
                  <span>{fields.travelTime.label}</span>
                </label>
                <input
                  id="travelTime"
                  type="time"
                  className={`form-field__input ${errors.travelTime ? 'form-field__input--error' : ''}`}
                  value={formState.travelTime}
                  onChange={(e) => updateField('travelTime', e.target.value)}
                />
                {errors.travelTime && (
                  <span className="form-field__error">{errors.travelTime}</span>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="passengers" className="form-field__label">
                  <UsersIcon size={15} />
                  <span>{fields.passengers.label}</span>
                </label>
                <select
                  id="passengers"
                  className="form-field__input"
                  value={formState.passengers}
                  onChange={(e) => updateField('passengers', e.target.value)}
                >
                  {fields.passengers.options.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="carType" className="form-field__label">
                  <span>{fields.carType.label}</span>
                </label>
                <select
                  id="carType"
                  className="form-field__input"
                  value={selectedCar}
                  onChange={(e) => onCarChange(e.target.value)}
                >
                  <option value="">{fields.carType.anyOption}</option>
                  {fleetSection.cars.map((car) => (
                    <option key={car.id} value={car.name}>
                      {car.name} ({car.seats})
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="customerName" className="form-field__label">
                  <span>{fields.customerName.label}</span>
                </label>
                <input
                  id="customerName"
                  type="text"
                  className={`form-field__input ${errors.customerName ? 'form-field__input--error' : ''}`}
                  placeholder={fields.customerName.placeholder}
                  value={formState.customerName}
                  onChange={(e) => updateField('customerName', e.target.value)}
                />
                {errors.customerName && (
                  <span className="form-field__error">{errors.customerName}</span>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="phoneNumber" className="form-field__label">
                  <PhoneIcon size={15} />
                  <span>{fields.phoneNumber.label}</span>
                </label>
                <input
                  id="phoneNumber"
                  type="tel"
                  className={`form-field__input ${errors.phoneNumber ? 'form-field__input--error' : ''}`}
                  placeholder={fields.phoneNumber.placeholder}
                  value={formState.phoneNumber}
                  onChange={(e) => updateField('phoneNumber', e.target.value)}
                />
                {errors.phoneNumber && (
                  <span className="form-field__error">{errors.phoneNumber}</span>
                )}
              </div>

              <div className="form-field form-field--full">
                <label htmlFor="notes" className="form-field__label">
                  <span>{fields.notes.label}</span>
                </label>
                <textarea
                  id="notes"
                  rows={2}
                  className="form-field__input form-field__textarea"
                  placeholder={fields.notes.placeholder}
                  value={formState.notes}
                  onChange={(e) => updateField('notes', e.target.value)}
                />
              </div>
            </div>

            <div className="booking-form__actions">
              <button type="submit" className="btn btn--primary">
                <span>{bookingSection.buttons.submitBooking}</span>
              </button>
              <button
                type="button"
                className="btn btn--whatsapp"
                onClick={handleDirectWhatsApp}
              >
                <WhatsAppIcon size={18} />
                <span>{bookingSection.buttons.bookViaWhatsApp}</span>
              </button>
              <button
                type="button"
                className="btn btn--outline"
                onClick={handleReset}
              >
                <span>{bookingSection.buttons.resetForm}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
