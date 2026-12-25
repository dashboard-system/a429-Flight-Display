import type { FlightData } from '../types/flight';

export interface FlightDataBarProps {
  flightData: Pick<FlightData, 'mach' | 'total_air_temperature' | 'groundspeed'>;
  className?: string;
}

export function FlightDataBar({ flightData, className = '' }: FlightDataBarProps) {
  return (
    <div className={`flex flex-wrap justify-center gap-4 text-white ${className}`}>
      <div className="bg-gray-800 px-4 py-2 rounded border border-gray-700">
        <span className="text-gray-400">MACH:</span>
        <span className="text-cyan-400 ml-2 font-mono">{flightData.mach.toFixed(3)}</span>
      </div>
      <div className="bg-gray-800 px-4 py-2 rounded border border-gray-700">
        <span className="text-gray-400">OAT:</span>
        <span className="text-blue-300 ml-2 font-mono">
          {Math.round(flightData.total_air_temperature)}°C
        </span>
      </div>
      <div className="bg-gray-800 px-4 py-2 rounded border border-gray-700">
        <span className="text-gray-400">GS:</span>
        <span className="text-green-400 ml-2 font-mono">
          {Math.round(flightData.groundspeed)} KT
        </span>
      </div>
    </div>
  );
}

export default FlightDataBar;
