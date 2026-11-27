export type MemberCategory =
  | 'Autoridades y Servicios Públicos'
  | 'Puerto y Concesionario'
  | 'Gremios y Exportadores'
  | 'Operadores y Transporte';

export interface CommunityMember {
  name: string;
  category: MemberCategory;
  description: string;
}

export const communityMembers: CommunityMember[] = [
  {
    name: 'Empresa Portuaria Coquimbo (EPCO)',
    category: 'Puerto y Concesionario',
    description: 'Empresa estatal administradora del Puerto de Coquimbo e impulsora de la coordinación comunitaria.',
  },
  {
    name: 'Terminal Puerto Coquimbo (TPC) / Ultraport',
    category: 'Puerto y Concesionario',
    description: 'Concesionario y operador portuario multipropósito para carga frutícola, graneles y cruceros.',
  },
  {
    name: 'Servicio Nacional de Aduanas',
    category: 'Autoridades y Servicios Públicos',
    description: 'Facilitación del comercio exterior, control documental y fiscalización aduanera.',
  },
  {
    name: 'Servicio Agrícola y Ganadero (SAG)',
    category: 'Autoridades y Servicios Públicos',
    description: 'Certificación e inspección fito y zoosanitaria para exportaciones e importaciones.',
  },
  {
    name: 'Gobernación Marítima de Coquimbo',
    category: 'Autoridades y Servicios Públicos',
    description: 'Autoridad marítima y resguardo de la seguridad en la bahía y recintos portuarios.',
  },
  {
    name: 'ProChile Coquimbo',
    category: 'Autoridades y Servicios Públicos',
    description: 'Promoción e internacionalización de la oferta exportadora regional.',
  },
  {
    name: 'Sociedad Agrícola del Norte (SAN)',
    category: 'Gremios y Exportadores',
    description: 'Gremio fundador que agrupa a productores y exportadores agrícolas de la Región de Coquimbo.',
  },
  {
    name: 'Frutas de Chile (ex Asoex)',
    category: 'Gremios y Exportadores',
    description: 'Representación de exportadores frutícolas en campañas de temporada estival.',
  },
  {
    name: 'ASIDUCAM Coquimbo',
    category: 'Operadores y Transporte',
    description: 'Asociación gremial de dueños de camiones vinculada al transporte terrestre de carga.',
  },
  {
    name: 'Teck Carmen de Andacollo / Famesa / Molinera Coquimbo',
    category: 'Gremios y Exportadores',
    description: 'Empresas generadoras de carga minera e industrial que operan a través del sistema portuario.',
  },
  {
    name: 'Agencias de Aduana y Navieras',
    category: 'Operadores y Transporte',
    description: 'Gestión documental, despacho de mercancías y atención de naves en el puerto.',
  },
];
