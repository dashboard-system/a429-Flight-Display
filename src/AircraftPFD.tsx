import ARINC429DataBus from './components/ARINC429DataBus/ARINC429DataBus';
import FlightDisplay from './components/FlightDisplay';
import type { FlightData } from './types/flight';

export interface AircraftPFDProps {
  flightData: FlightData;
  showDataBus?: boolean;
  showTimestamp?: boolean;
  showDataBar?: boolean;
  compact?: boolean;
  background?: 'black' | 'horizon';
  className?: string;
}

const AircraftPFD = ({
  flightData,
  showDataBus = true,
  showTimestamp = true,
  showDataBar = true,
  compact = false,
  background = 'black',
  className = '',
}: AircraftPFDProps) => {
  const wrapperClass = compact
    ? `w-full ${className}`
    : `min-h-screen bg-gray-800 p-6 ${className}`;

  return (
    <div className={wrapperClass}>
      <div className={compact ? 'w-full' : 'max-w-7xl mx-auto'}>
        {showTimestamp && (
          <div className="mb-6 text-center">
            <div className="bg-gray-900 rounded-lg p-4 inline-block">
              <div className="text-green-400 font-mono text-lg">
                {flightData.timestamp.toLocaleDateString()} - {flightData.timestamp.toLocaleTimeString()}
              </div>
            </div>
          </div>
        )}

        <FlightDisplay
          flightData={flightData}
          showDataBar={showDataBar}
          background={background}
          className={showDataBus ? 'mb-6' : ''}
        />

        {showDataBus && <ARINC429DataBus flightData={flightData} />}
      </div>
    </div>
  );
};

export default AircraftPFD;
