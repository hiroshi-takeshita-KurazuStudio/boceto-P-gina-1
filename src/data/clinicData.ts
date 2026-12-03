export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  bookingOptionId: string;
  lead: string;
  specialist: string;
  features: string[];
}

export interface StatItem {
  value: string;
  description: string;
}

export interface ComparisonCase {
  id: string;
  title: string;
  category: string;
  duration: string;
  beforeImage: string;
  afterImage: string;
  beforeAlt: string;
  afterAlt: string;
}

export interface Founder {
  id: string;
  role: string;
  name: string;
  bio: string;
}

export interface TeamMember {
  id: string;
  initials: string;
  role: string;
  name: string;
  bio: string;
  photo?: string;
}

export interface ClinicSpace {
  id: string;
  number: string;
  title: string;
  description: string;
  kind: 'reception' | 'lounge' | 'operatory' | 'xray';
  image: string;
  imageAlt: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  source: string;
  quote: string;
}

export interface ConsultationPath {
  number: string;
  title: string;
  description: string;
  ctaLabel: string;
  actionType: 'booking' | 'whatsapp';
  serviceId?: string;
}

export const CLINIC_IMAGES = {
  heroFounders: '/src/assets/images/alvera_hero_founders_1796078695194.jpg',
  foundersDuo: '/src/assets/images/alvera_founders_duo_1796078694942.jpg',
  docEmilia: '/src/assets/images/alvera_doc_sofia_1796078696200.jpg',
  docElena: '/src/assets/images/alvera_doc_valentina_1796078696666.jpg',
  docMateo: '/src/assets/images/alvera_doc_mateo_1796078696571.jpg',
  teamSofiaM: '/src/assets/images/alvera_team_mariana_1796078696770.jpg',
  case1Before: '/src/assets/images/case1_before_smile_1796078261989.jpg',
  case1After: '/src/assets/images/case1_after_smile_1796078261891.jpg',
  case2Before: '/src/assets/images/case2_before_smile_1796078261718.jpg',
  case2After: '/src/assets/images/case2_after_smile_1796078262441.jpg',
  clinicPanoramic: '/src/assets/images/clinic_interior_panoramic_1796078263796.jpg',
  spaceRecepcion: '/src/assets/images/ore_space_recepcion_1796228591661.jpg',
  spaceEspera: '/src/assets/images/ore_space_espera_1796228592158.jpg',
  spaceConsultorio: '/src/assets/images/ore_space_consultorio_1796228592987.jpg',
  spaceRayosX: '/src/assets/images/ore_space_rayosx_1796228593202.jpg',
} as const;

export const CLINIC_CONTACT = {
  phoneDisplay: '+57 300 000 0100',
  phoneHref: 'tel:+573000000100',
  sectorShort: 'El Parque con 104',
  sectorHeadline: 'Avenida El Parque con 104.',
  streetAddress: 'Avenida El Parque #00‑00',
  shortAddress: 'Av. El Parque #00‑00, Of. 402',
  buildingAndOffice: 'Edificio Torre Ámbar, oficina 402',
  buildingBadge: 'Edificio Torre Ámbar · Oficina 402',
  fullAddress: 'Avenida El Parque #00‑00 — Edificio Torre Ámbar, oficina 402, Bogotá.',
  locationSummary: 'Avenida El Parque #00‑00, Zona Norte, Bogotá · Parqueadero disponible en el edificio.',
  privacyAddress: 'Avenida El Parque #00‑00, oficina 402',
  mapUrl: 'https://maps.google.com/?q=Bogota,+Colombia',
} as const;

export const WHATSAPP_URL =
  'https://wa.me/573000000100?text=Hola%2C%20quiero%20agendar%20una%20valoraci%C3%B3n%20en%20Cl%C3%ADnica%20OR%C3%89';

export const INVISALIGN_PROFILE_URL = '#contacto';

export const STATS: StatItem[] = [
  {
    value: '15 años',
    description: 'De ejercicio clínico entre Europa y Colombia.',
  },
  {
    value: '+600',
    description: 'Casos de ortodoncia resueltos con alineadores.',
  },
  {
    value: '+5.000',
    description: 'Implantes colocados en los últimos diez años.',
  },
  {
    value: '100%',
    description: 'Flujo digital: escáner intraoral, planeación e impresión 3D.',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'ortodoncia',
    number: '01',
    title: 'Ortodoncia invisible',
    bookingOptionId: 'ortodoncia',
    lead: 'Alineadores transparentes planeados en digital, con la Dra. Camila Mendoza, categoría Emerald de Invisalign.',
    specialist: 'Dra. Camila Mendoza · Categoría Emerald',
    features: [
      'Te los quitas para cepillarte y usar hilo dental',
      'Casi invisibles: ideales si no quieres que se note',
      'Material suave, sin piezas que lastimen',
      'Se retiran para comer, sin alimentos prohibidos',
      'Planeación digital del tratamiento',
    ],
  },
  {
    id: 'implantes',
    number: '02',
    title: 'Implantes dentales',
    bookingOptionId: 'implantes',
    lead: 'Diagnóstico con tomografía 3D y cirugía guiada para recuperar dientes perdidos con el Dr. Sebastián Rojas.',
    specialist: 'Dr. Sebastián Rojas · Implantología Oral',
    features: [
      'Estudio con tomografía 3D en la misma sede',
      'Cirugía guiada digitalmente de alta precisión',
      'Implantes de titanio biocompatible de gama clínica',
      'Rehabilitación estética diseñada a la medida',
      'Seguimiento cercano desde la cirugía hasta la corona final',
    ],
  },
  {
    id: 'diseno',
    number: '03',
    title: 'Diseño de sonrisa',
    bookingOptionId: 'diseno',
    lead: 'Carillas cerámicas, resinas de alta estética y blanqueamiento con simulación previa antes de tocar un diente.',
    specialist: 'Dra. Emilia Ramírez y Dr. Mateo Ramírez · Estética Digital',
    features: [
      'Escaneo intraoral 3D sin impresiones tradicionales',
      'Prueba estética previa (mock-up) antes de intervenir',
      'Enfoque mínimamente invasivo que preserva el esmalte',
      'Tonos y proporciones naturales adaptadas al rostro',
      'Integración previa con ortodoncia o periodoncia si se requiere',
    ],
  },
  {
    id: 'periodoncia',
    number: '04',
    title: 'Periodoncia',
    bookingOptionId: 'general',
    lead: 'La salud de las encías: la base sin la cual ningún implante ni ortodoncia se sostiene en el tiempo.',
    specialist: 'Dra. Elena Rodríguez · Periodoncia',
    features: [
      'Diagnóstico periodontal integral y mapa de encías',
      'Tratamiento de gingivitis, periodontitis y sangrado',
      'Cirugía plástica periodontal y recubrimiento radicular',
      'Mantenimiento periódico para proteger implantes',
      'Coordinación directa con ortodoncia e implantología',
    ],
  },
  {
    id: 'general',
    number: '05',
    title: 'Odontología general',
    bookingOptionId: 'general',
    lead: 'El cuidado preventivo que evita los tratamientos costosos y sostiene el resto del trabajo.',
    specialist: 'Equipo clínico ORÉ · Bogotá',
    features: [
      'Valoración diagnóstica completa con apoyo radiográfico',
      'Higiene clínica profunda y profilaxis con ultrasonido',
      'Resinas estéticas libres de metal de alta durabilidad',
      'Detección temprana de desgaste, caries o bruxismo',
      'Plan de tratamiento claro con tiempos y prioridades',
    ],
  },
];

export const COMPARISON_CASES: ComparisonCase[] = [
  {
    id: 'caso-1',
    title: 'Caso 1',
    category: 'Ortodoncia invisible',
    duration: '14 meses con alineadores Invisalign',
    beforeImage: CLINIC_IMAGES.case1Before,
    afterImage: CLINIC_IMAGES.case1After,
    beforeAlt: 'Sonrisa del paciente antes del tratamiento de ortodoncia',
    afterAlt: 'La misma sonrisa después del tratamiento con alineadores',
  },
  {
    id: 'caso-2',
    title: 'Caso 2',
    category: 'Ortodoncia invisible',
    duration: '11 meses con alineadores Invisalign',
    beforeImage: CLINIC_IMAGES.case2Before,
    afterImage: CLINIC_IMAGES.case2After,
    beforeAlt: 'Sonrisa de la paciente antes del tratamiento de ortodoncia',
    afterAlt: 'La misma sonrisa después del tratamiento con alineadores',
  },
];

export const FOUNDERS: Founder[] = [
  {
    id: 'camila',
    role: 'ORTODONCIA · COFUNDADORA',
    name: 'Dra. Camila Mendoza',
    bio: 'Especialista en ortodoncia y ortopedia maxilofacial. Doctora categoría Emerald de Invisalign y conferencista en ortodoncia digital. Dirigió programas de ortodoncia en clínicas de Europa y América Latina.',
  },
  {
    id: 'sebastian',
    role: 'IMPLANTOLOGÍA · COFUNDADOR',
    name: 'Dr. Sebastián Rojas',
    bio: 'Especialista en implantología oral y máster en salud pública oral, con quince años de práctica privada en Europa. Jefe de cirugía en centros de referencia y asesor clínico en Colombia.',
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'emilia',
    initials: 'ER',
    role: 'REHABILITACIÓN ORAL',
    name: 'Dra. Emilia Ramírez',
    bio: 'Rehabilitación sobre implantes y casos de alta estética. Docente universitaria en Colombia.',
    photo: CLINIC_IMAGES.docEmilia,
  },
  {
    id: 'elena',
    initials: 'ER',
    role: 'PERIODONCIA',
    name: 'Dra. Elena Rodríguez',
    bio: 'Diagnóstico y tratamiento de enfermedad periodontal, integrado con implantología.',
    photo: CLINIC_IMAGES.docElena,
  },
  {
    id: 'mateo',
    initials: 'MR',
    role: 'ESTÉTICA Y CONSERVADORA',
    name: 'Dr. Mateo Ramírez',
    bio: 'Odontología mínimamente invasiva y lectura de tomografía para planear con precisión.',
    photo: CLINIC_IMAGES.docMateo,
  },
  {
    id: 'sofia-m',
    initials: 'SM',
    role: 'ATENCIÓN AL PACIENTE',
    name: 'Sofía Morales',
    bio: 'Coordina la agenda y acompaña al paciente desde el primer contacto hasta el cierre del tratamiento.',
    photo: CLINIC_IMAGES.teamSofiaM,
  },
  {
    id: 'paula',
    initials: 'PC',
    role: 'AUXILIAR DE CLÍNICA',
    name: 'Paula Castro',
    bio: 'Atención de pacientes y gestión de compras e insumos de la clínica.',
  },
  {
    id: 'natalia',
    initials: 'NV',
    role: 'AUXILIAR DE CLÍNICA',
    name: 'Natalia Vargas',
    bio: 'Laboratorio y esterilización, garantizando un entorno seguro en cada procedimiento.',
  },
  {
    id: 'diana',
    initials: 'DG',
    role: 'RADIOLOGÍA Y CIRUGÍA',
    name: 'Diana Gómez',
    bio: 'Asistencia quirúrgica, toma de radiografías y preparación de instrumental.',
  },
  {
    id: 'andrea',
    initials: 'AS',
    role: 'FLUJO DIGITAL',
    name: 'Andrea Salcedo',
    bio: 'Escáner intraoral, impresión 3D y protocolos de bioseguridad.',
  },
];

export const CLINIC_SPACES: ClinicSpace[] = [
  {
    id: 'recepcion',
    number: '01',
    title: 'Recepción',
    description: 'Te recibimos y confirmamos tu cita.',
    kind: 'reception',
    image: CLINIC_IMAGES.spaceRecepcion,
    imageAlt: 'Área de recepción de Clínica ORÉ en piedra travertino, madera cálida y luz arquitectónica',
  },
  {
    id: 'espera',
    number: '02',
    title: 'Sala de espera',
    description: 'Luz natural y un lugar tranquilo.',
    kind: 'lounge',
    image: CLINIC_IMAGES.spaceEspera,
    imageAlt: 'Sala de espera tranquila con ventanales amplios y mobiliario en tonos crema y madera',
  },
  {
    id: 'consultorio',
    number: '03',
    title: 'Consultorio',
    description: 'Tu tratamiento, con vista a la ciudad.',
    kind: 'operatory',
    image: CLINIC_IMAGES.spaceConsultorio,
    imageAlt: 'Consultorio odontológico equipado con unidad clínica ergonómica, escáner digital 3D y luz natural',
  },
  {
    id: 'rayos-x',
    number: '04',
    title: 'Rayos X',
    description: 'Radiografía y tomografía en la misma sede.',
    kind: 'xray',
    image: CLINIC_IMAGES.spaceRayosX,
    imageAlt: 'Sala de diagnóstico por imagen con equipo de tomografía 3D CBCT y radiografía panorámica',
  },
];

export const REVIEWS: ReviewItem[] = [
  {
    id: 'r1',
    author: 'Carlos Restrepo',
    source: 'Google',
    quote: 'Desde la primera valoración recibí una atención clara, amable y sin afanes para resolver cada duda.',
  },
  {
    id: 'r2',
    author: 'Daniel Martínez',
    source: 'Google',
    quote: 'Muy satisfecho con el profesionalismo de todo el equipo clínico y la precisión del escaneo digital.',
  },
  {
    id: 'r3',
    author: 'Mariana Castillo',
    source: 'Google',
    quote: 'Me sentí muy tranquila desde que entré y el seguimiento de mis alineadores ha sido impecable.',
  },
  {
    id: 'r4',
    author: 'Juliana Arévalo',
    source: 'Google',
    quote: 'Excelente servicio, puntualidad y trato cercano en cada control.',
  },
];

export const CONSULTATION_PATHS: ConsultationPath[] = [
  {
    number: '01',
    title: 'Ortodoncia invisible',
    description: 'Valoración con la Dra. Camila Mendoza para saber si eres candidato a alineadores.',
    ctaLabel: 'Agendar ortodoncia',
    actionType: 'booking',
    serviceId: 'ortodoncia',
  },
  {
    number: '02',
    title: 'Implantes dentales',
    description: 'Diagnóstico con estudios de imagen para definir el plan y el número de implantes.',
    ctaLabel: 'Agendar implantes',
    actionType: 'booking',
    serviceId: 'implantes',
  },
  {
    number: '03',
    title: 'Otro tratamiento',
    description: 'Diseño de sonrisa, periodoncia u odontología general: cuéntanos tu caso.',
    ctaLabel: 'Agendar valoración',
    actionType: 'booking',
    serviceId: 'diseno',
  },
  {
    number: '04',
    title: 'Ya soy paciente',
    description: 'Para reprogramar una cita o resolver una duda de tu tratamiento en curso.',
    ctaLabel: 'Escribir por WhatsApp',
    actionType: 'whatsapp',
  },
];

export const SOCIAL_LINKS = [
  { platform: 'Instagram', handle: '@dracamilamendoza', url: 'https://www.instagram.com/' },
  { platform: 'TikTok', handle: '@dracamilamendoza', url: 'https://www.tiktok.com/' },
  { platform: 'Instagram', handle: '@drsebastianrojas', url: 'https://www.instagram.com/' },
  { platform: 'TikTok', handle: '@drsebastianrojas', url: 'https://www.tiktok.com/' },
];
