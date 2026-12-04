import { CAR_IMAGES } from '../assets/media';
import { STRINGS } from '../constants/strings';
import { CheckCircleIcon, UsersIcon } from './Icons';

export function CarCard({ car, isSelected, onSelectCar }) {
  const { fleetSection } = STRINGS;
  const imageSrc = CAR_IMAGES[car.imageKey];

  return (
    <article className={`car-card ${isSelected ? 'car-card--selected' : ''}`}>
      <div className="car-card__media">
        <img
          src={imageSrc}
          alt={car.imageAlt}
          className="car-card__image"
          loading="lazy"
        />
        <span className="car-card__category">{car.category}</span>
        <span className="car-card__rate">{car.rateHint}</span>
      </div>

      <div className="car-card__body">
        <h3 className="car-card__title">{car.name}</h3>
        <p className="car-card__best-for">{car.bestFor}</p>

        <div className="car-card__specs">
          <div className="car-card__spec">
            <span className="car-card__spec-label">{fleetSection.seatsLabel}</span>
            <strong className="car-card__spec-value">
              <UsersIcon size={14} /> {car.seats}
            </strong>
          </div>
          <div className="car-card__spec">
            <span className="car-card__spec-label">{fleetSection.luggageLabel}</span>
            <strong className="car-card__spec-value">{car.luggage}</strong>
          </div>
          <div className="car-card__spec">
            <span className="car-card__spec-label">{fleetSection.acLabel}</span>
            <strong className="car-card__spec-value">{car.climate}</strong>
          </div>
        </div>

        <ul className="car-card__features">
          {car.features.map((feature) => (
            <li key={feature} className="car-card__feature-item">
              <CheckCircleIcon size={14} />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className={`btn ${isSelected ? 'btn--whatsapp' : 'btn--outline'} car-card__btn`}
          onClick={() => onSelectCar(car.name)}
        >
          {isSelected ? fleetSection.selectedCarButton : fleetSection.selectCarButton}
        </button>
      </div>
    </article>
  );
}
