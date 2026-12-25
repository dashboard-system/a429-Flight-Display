import AttitudeIndicator from './AttitudeIndicator/AttitudeIndicator';
import AirspeedIndicator from './AirspeedIndicator/AirspeedIndicator';
import AltitudeIndicator from './AltitudeIndicator/AltitudeIndicator';
import HeadingIndicator from './HeadingIndicator/HeadingIndicator';
import VerticalSpeedIndicator from './VerticalSpeedIndicator/VerticalSpeedIndicator';
import FlightDataBar from './FlightDataBar';
import type { FlightData } from '../types/flight';

export interface FlightDisplayProps {
  flightData: FlightData;
  showDataBar?: boolean;
  className?: string;
}

function FlightDisplay({
  flightData,
  showDataBar = true,
  className = '',
}: FlightDisplayProps) {
  return (
    <div className={`bg-black rounded-xl p-6 shadow-2xl overflow-x-auto ${className}`}>
      <div className="flex justify-center items-center gap-6 min-w-fit">
        <AirspeedIndicator airspeed={flightData.airspeed} />

        <div className="flex flex-col items-center gap-4">
          <AttitudeIndicator
            pitch={flightData.pitch_angle}
            roll={flightData.roll_angle}
          />
          <HeadingIndicator heading={flightData.true_heading} />
        </div>

        <AltitudeIndicator altitude={flightData.altitude} />

        <VerticalSpeedIndicator verticalSpeed={flightData.vertical_speed} />
      </div>

      {showDataBar && <FlightDataBar flightData={flightData} className="mt-6" />}
    </div>
  );
}

export default FlightDisplay;
