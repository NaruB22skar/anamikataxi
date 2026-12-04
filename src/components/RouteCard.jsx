import { DESTINATION_IMAGES } from '../assets/media';
import { STRINGS } from '../constants/strings';
import { ArrowRightIcon, ClockIcon, RouteIcon } from './Icons';

export function RouteCard({ route, isSelected, onSelectRoute }) {
  const { routesSection } = STRINGS;
  const imageSrc = DESTINATION_IMAGES[route.imageKey];

  return (
    <article className={`route-card ${isSelected ? 'route-card--selected' : ''}`}>
      <div className="route-card__media">
        <img
          src={imageSrc}
          alt={route.imageAlt}
          className="route-card__image"
          loading="lazy"
        />
        <span className="route-card__badge">{route.badge}</span>
        {isSelected && (
          <span className="route-card__selected-pill">
            {routesSection.selectedRouteBadge}
          </span>
        )}
      </div>

      <div className="route-card__body">
        <h3 className="route-card__title">{route.name}</h3>
        <p className="route-card__desc">{route.description}</p>

        <div className="route-card__meta">
          <span className="route-card__meta-item">
            <RouteIcon size={15} />
            <span>
              <strong>{routesSection.distanceLabel}:</strong> {route.distance}
            </span>
          </span>
          <span className="route-card__meta-item">
            <ClockIcon size={15} />
            <span>
              <strong>{routesSection.durationLabel}:</strong> {route.duration}
            </span>
          </span>
        </div>

        <p className="route-card__trip-type">
          <span>{routesSection.tripTypeLabel}:</span> {route.tripType}
        </p>

        <button
          type="button"
          className={`btn ${isSelected ? 'btn--dark' : 'btn--primary'} route-card__btn`}
          onClick={() => onSelectRoute(route.name)}
        >
          <span>{routesSection.bookRouteButton}</span>
          <ArrowRightIcon size={16} />
        </button>
      </div>
    </article>
  );
}
