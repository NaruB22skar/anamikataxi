import { STRINGS } from '../constants/strings';
import { RouteCard } from './RouteCard';
import { SectionHeader } from './SectionHeader';
import './PopularRoutes.css';

export function PopularRoutes({ selectedRoute, onSelectRoute }) {
  const { routesSection } = STRINGS;

  return (
    <section id="routes" className="section section--alt">
      <div className="container">
        <SectionHeader
          eyebrow={routesSection.eyebrow}
          title={routesSection.title}
          subtitle={routesSection.subtitle}
        />

        <div className="routes-grid">
          {routesSection.routes.map((route) => (
            <RouteCard
              key={route.id}
              route={route}
              isSelected={selectedRoute === route.name}
              onSelectRoute={onSelectRoute}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
