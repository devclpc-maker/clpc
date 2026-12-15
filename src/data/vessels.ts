export type VesselType = 'Crucero' | 'Carga Frutícola' | 'Granel / Minería';
export type VesselStatus = 'En ruta' | 'Programado' | 'En muelle';

export interface VesselItinerary {
  name: string;
  type: VesselType;
  eta: string;
  originOrDestination: string;
  status: VesselStatus;
}

export const vesselItineraries: VesselItinerary[] = [
  {
    name: 'M/N Oosterdam',
    type: 'Crucero',
    eta: '03 Dic 2026',
    originOrDestination: 'Inicio Temporada 2026–2027',
    status: 'Programado',
  },
  {
    name: 'Recalado Doble Histórico',
    type: 'Crucero',
    eta: '18 Ene 2027',
    originOrDestination: '2 naves simultáneas · Terminal Pasajeros',
    status: 'Programado',
  },
  {
    name: 'Buque Frutícola Estival',
    type: 'Carga Frutícola',
    eta: 'Dic 2026 – Mar 2027',
    originOrDestination: 'Uva de mesa · Destino Norteamérica',
    status: 'En ruta',
  },
  {
    name: 'Naves Multipropósito TPC',
    type: 'Granel / Minería',
    eta: 'Operación continua',
    originOrDestination: 'Concentrado mineral y carga general',
    status: 'En muelle',
  },
];
