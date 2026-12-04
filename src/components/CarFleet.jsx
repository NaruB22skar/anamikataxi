import { STRINGS } from '../constants/strings';
import { CarCard } from './CarCard';
import { SectionHeader } from './SectionHeader';
import './CarFleet.css';

export function CarFleet({ selectedCar, onSelectCar }) {
  const { fleetSection } = STRINGS;

  return (
    <section id="fleet" className="section">
      <div className="container">
        <SectionHeader
          eyebrow={fleetSection.eyebrow}
          title={fleetSection.title}
          subtitle={fleetSection.subtitle}
        />

        <div className="fleet-grid">
          {fleetSection.cars.map((car) => (
            <CarCard
              key={car.id}
              car={car}
              isSelected={selectedCar === car.name}
              onSelectCar={onSelectCar}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
