export interface TeamMember {
  name: string;
  role: string;
  organization: string;
  bio: string;
  image?: string;
}

export const teamMembers: TeamMember[] = [
  {
    name: 'Benita Monárdez',
    role: 'Gerente',
    organization: 'Comunidad Logística Portuaria Coquimbo (CLPC)',
    bio: 'Lidera la coordinación ejecutiva de la comunidad, la articulación de mesas técnicas y la representación en la Comisión Nacional de Comunidades Logísticas Portuarias (CNCLP).',
  },
  {
    name: 'Ernesto Piwonka',
    role: 'Directorio / Representante EPCO',
    organization: 'Empresa Portuaria Coquimbo (EPCO)',
    bio: 'Impulsa la estrategia de desarrollo portuario, descentralización logística y vinculación institucional ciudad-puerto.',
  },
  {
    name: 'María Inés Figari',
    role: 'Directora',
    organization: 'Sociedad Agrícola del Norte A.G. (SAN)',
    bio: 'Representa al sector agrícola y exportador regional, fortaleciendo la cadena logística desde los valles hacia el terminal marítimo.',
  },
];
