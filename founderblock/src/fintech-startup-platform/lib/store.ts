import { create } from 'zustand'

export type UserType = 
  | 'startup' 
  | 'angel' 
  | 'public-entity' 
  | 'private-entity' 
  | 'public-private-entity' 
  | 'accelerator'
  | null

export type AppStep = 
  | 'landing' 
  | 'form' 
  | 'validating' 
  | 'validated' 
  | 'dashboard' 
  | 'settings'

export interface StartupProfile {
  name: string
  description: string
  problem: string
  solution: string
  market: string
  businessModel: string
  team: string
  traction: string
  investmentMin: number
  investmentMax: number
  region: string
  industry: string
  stage: string
  website: string
  email: string
  phone: string
  solanaWallet: string
}

export interface InvestorProfile {
  name: string
  email: string
  phone: string
  company: string
  investmentMin: number
  investmentMax: number
  industries: string[]
  regions: string[]
  preferredStages: string[]
  description: string
  solanaWallet: string
}

export interface EntityProfile {
  name: string
  entityType: string
  email: string
  phone: string
  website: string
  investmentMin: number
  investmentMax: number
  industries: string[]
  regions: string[]
  preferredStages: string[]
  description: string
  requirements: string
  solanaWallet: string
}

export interface ContactRequest {
  id: string
  fromName: string
  fromType: 'startup' | 'investor' | 'entity'
  message: string
  date: string
  status: 'pending' | 'accepted' | 'rejected'
}

interface AppState {
  userType: UserType
  currentStep: AppStep
  startupProfile: StartupProfile | null
  investorProfile: InvestorProfile | null
  entityProfile: EntityProfile | null
  contactRequests: ContactRequest[]
  setUserType: (type: UserType) => void
  setCurrentStep: (step: AppStep) => void
  setStartupProfile: (profile: StartupProfile) => void
  setInvestorProfile: (profile: InvestorProfile) => void
  setEntityProfile: (profile: EntityProfile) => void
  addContactRequest: (request: ContactRequest) => void
  updateContactRequest: (id: string, status: ContactRequest['status']) => void
  reset: () => void
}

const initialState = {
  userType: null as UserType,
  currentStep: 'landing' as AppStep,
  startupProfile: null,
  investorProfile: null,
  entityProfile: null,
  contactRequests: [],
}

export const useAppStore = create<AppState>((set) => ({
  ...initialState,
  setUserType: (type) => set({ userType: type, currentStep: type ? 'form' : 'landing' }),
  setCurrentStep: (step) => set({ currentStep: step }),
  setStartupProfile: (profile) => set({ startupProfile: profile }),
  setInvestorProfile: (profile) => set({ investorProfile: profile }),
  setEntityProfile: (profile) => set({ entityProfile: profile }),
  addContactRequest: (request) => set((state) => ({ 
    contactRequests: [...state.contactRequests, request] 
  })),
  updateContactRequest: (id, status) => set((state) => ({
    contactRequests: state.contactRequests.map((r) => 
      r.id === id ? { ...r, status } : r
    )
  })),
  reset: () => set(initialState),
}))

// Mock data for investors and entities
export const mockInvestors = [
  {
    id: '1',
    name: 'Capital Ventures Chile',
    type: 'VC',
    investmentRange: '$50,000 - $500,000',
    industries: ['Tecnología', 'Fintech', 'SaaS'],
    regions: ['Chile', 'Latinoamérica'],
    description: 'Fondo de capital de riesgo enfocado en startups tecnológicas en etapa temprana.',
    openCalls: true,
  },
  {
    id: '2',
    name: 'María González',
    type: 'Ángel',
    investmentRange: '$10,000 - $100,000',
    industries: ['E-commerce', 'Marketplace', 'Retail'],
    regions: ['Chile'],
    description: 'Inversionista ángel con experiencia en retail y comercio electrónico.',
    openCalls: true,
  },
  {
    id: '3',
    name: 'CORFO Seed',
    type: 'Público',
    investmentRange: '$20,000 - $80,000',
    industries: ['Todas'],
    regions: ['Chile'],
    description: 'Programa de financiamiento estatal para startups innovadoras.',
    openCalls: true,
  },
  {
    id: '4',
    name: 'Startup Chile',
    type: 'Aceleradora',
    investmentRange: '$15,000 - $100,000',
    industries: ['Tecnología', 'Impacto Social'],
    regions: ['Global'],
    description: 'Aceleradora gubernamental que atrae talento emprendedor global.',
    openCalls: true,
  },
  {
    id: '5',
    name: 'Andrés Moreno',
    type: 'Ángel',
    investmentRange: '$25,000 - $150,000',
    industries: ['Healthtech', 'Biotech'],
    regions: ['Chile', 'Perú', 'Colombia'],
    description: 'Médico e inversionista especializado en tecnologías de salud.',
    openCalls: false,
  },
  {
    id: '6',
    name: 'SERCOTEC',
    type: 'Público',
    investmentRange: '$5,000 - $30,000',
    industries: ['PYMES', 'Comercio'],
    regions: ['Chile'],
    description: 'Servicio de cooperación técnica para pequeñas empresas.',
    openCalls: true,
  },
  {
    id: '7',
    name: 'Magma Partners',
    type: 'VC',
    investmentRange: '$100,000 - $2,000,000',
    industries: ['Fintech', 'Proptech', 'Logistics'],
    regions: ['Latinoamérica'],
    description: 'Fondo de inversión enfocado en startups latinoamericanas de alto crecimiento.',
    openCalls: true,
  },
  {
    id: '8',
    name: 'Platanus Ventures',
    type: 'VC',
    investmentRange: '$50,000 - $300,000',
    industries: ['Software', 'B2B SaaS'],
    regions: ['Chile', 'México'],
    description: 'Venture capital especializado en software empresarial.',
    openCalls: true,
  },
  {
    id: '9',
    name: 'FIA - Fundación para la Innovación Agraria',
    type: 'Público',
    investmentRange: '$10,000 - $50,000',
    industries: ['Agtech', 'Foodtech'],
    regions: ['Chile'],
    description: 'Financiamiento para innovación en el sector agroalimentario.',
    openCalls: true,
  },
  {
    id: '10',
    name: 'Imagine Lab',
    type: 'Aceleradora',
    investmentRange: '$20,000 - $60,000',
    industries: ['Tecnología', 'IoT', 'AI'],
    regions: ['Chile'],
    description: 'Aceleradora corporativa enfocada en tecnologías emergentes.',
    openCalls: false,
  },
]

export const mockStartups = [
  {
    id: '1',
    name: 'EcoDelivery',
    description: 'Plataforma de delivery sustentable con vehículos eléctricos.',
    problem: 'El delivery tradicional contamina significativamente las ciudades con emisiones de CO2.',
    solution: 'Flota 100% eléctrica con optimización de rutas por IA para reducir tiempos y emisiones.',
    market: 'Mercado de delivery en Chile valorado en $500M USD con crecimiento del 20% anual.',
    businessModel: 'Comisión del 15% por entrega + suscripción mensual para restaurantes.',
    team: 'CEO con 10 años en logística, CTO ex-Google, COO ex-Cornershop.',
    industry: 'Logística',
    region: 'Chile',
    investmentSought: '$100,000 - $250,000',
    stage: 'Seed',
    traction: '500 entregas mensuales',
    website: 'https://ecodelivery.cl',
    email: 'contacto@ecodelivery.cl',
    phone: '+56 9 1234 5678',
    solanaWallet: '7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU',
    validated: true,
  },
  {
    id: '2',
    name: 'FinBot',
    description: 'Asistente financiero con IA para PYMES.',
    problem: 'Las PYMES no tienen acceso a asesoría financiera profesional y cometen errores costosos.',
    solution: 'Chatbot con IA que analiza finanzas, sugiere optimizaciones y automatiza reportes.',
    market: 'Más de 1 millón de PYMES en Chile, mercado de software financiero de $200M USD.',
    businessModel: 'Suscripción mensual de $29-99 USD según tamaño de empresa.',
    team: 'Fundador CPA con MBA, CTO ex-fintech unicornio, Head of AI PhD en Machine Learning.',
    industry: 'Fintech',
    region: 'Chile',
    investmentSought: '$50,000 - $150,000',
    stage: 'Pre-seed',
    traction: '200 usuarios activos',
    website: 'https://finbot.ai',
    email: 'hola@finbot.ai',
    phone: '+56 9 8765 4321',
    solanaWallet: '9aE2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU7xKX',
    validated: true,
  },
  {
    id: '3',
    name: 'AgriSense',
    description: 'Sensores IoT para optimización de riego en agricultura.',
    problem: 'El 70% del agua en agricultura se desperdicia por riego ineficiente.',
    solution: 'Red de sensores IoT con IA predictiva que optimiza el riego automáticamente.',
    market: 'Chile tiene 2.5M hectáreas de cultivo, mercado de agtech de $150M USD.',
    businessModel: 'Venta de hardware + SaaS mensual de $50/hectárea monitoreada.',
    team: 'Agrónomo con 20 años de experiencia, ingeniero electrónico, data scientist.',
    industry: 'Agtech',
    region: 'Chile',
    investmentSought: '$200,000 - $500,000',
    stage: 'Serie A',
    traction: '50 hectáreas monitoreadas',
    website: 'https://agrisense.cl',
    email: 'info@agrisense.cl',
    phone: '+56 9 5555 1234',
    solanaWallet: 'CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU7xKXtg2',
    validated: true,
  },
  {
    id: '4',
    name: 'MediConnect',
    description: 'Telemedicina para zonas rurales de Latinoamérica.',
    problem: 'El 40% de la población rural no tiene acceso a atención médica especializada.',
    solution: 'Plataforma de telemedicina con consultas por video y seguimiento remoto.',
    market: 'Mercado de telemedicina LATAM proyectado en $3B USD para 2025.',
    businessModel: 'B2B con hospitales y clínicas + B2C con consultas individuales.',
    team: 'Médico cirujano fundador, CTO ex-Amazon Health, Head of Growth ex-Uber.',
    industry: 'Healthtech',
    region: 'Latinoamérica',
    investmentSought: '$150,000 - $400,000',
    stage: 'Seed',
    traction: '1,000 consultas realizadas',
    website: 'https://mediconnect.lat',
    email: 'contacto@mediconnect.lat',
    phone: '+56 9 4444 5678',
    solanaWallet: 'd97TXJSDpbD5jBkheTqA83TZRuJosgAsU7xKXtg2CW87',
    validated: true,
  },
  {
    id: '5',
    name: 'LearnCode',
    description: 'Plataforma de educación en programación para principiantes.',
    problem: 'Aprender a programar es difícil y los cursos tradicionales tienen alta deserción.',
    solution: 'Gamificación + proyectos reales + mentoría personalizada con IA.',
    market: 'Mercado de edtech en LATAM de $2.5B USD con 15% de crecimiento anual.',
    businessModel: 'Freemium con suscripción premium de $15/mes.',
    team: 'Ex-profesor de CS Stanford, diseñadora UX Apple, growth hacker.',
    industry: 'Edtech',
    region: 'Chile',
    investmentSought: '$30,000 - $80,000',
    stage: 'Pre-seed',
    traction: '800 estudiantes',
    website: 'https://learncode.cl',
    email: 'hola@learncode.cl',
    phone: '+56 9 3333 7890',
    solanaWallet: 'TXJSDpbD5jBkheTqA83TZRuJosgAsU7xKXtg2CW87d97',
    validated: true,
  },
  {
    id: '6',
    name: 'PropManager',
    description: 'Software de gestión de propiedades para inmobiliarias.',
    problem: 'Las inmobiliarias usan Excel y procesos manuales que generan errores y pérdida de tiempo.',
    solution: 'Software todo-en-uno: CRM, contratos, pagos, mantenciones y reportes.',
    market: '5,000 inmobiliarias en Chile, mercado de proptech de $100M USD.',
    businessModel: 'SaaS mensual de $99-499 según propiedades gestionadas.',
    team: 'Ex-corredor de propiedades, ingeniero civil informático, diseñador UX.',
    industry: 'Proptech',
    region: 'Chile',
    investmentSought: '$75,000 - $200,000',
    stage: 'Seed',
    traction: '30 inmobiliarias clientes',
    website: 'https://propmanager.cl',
    email: 'ventas@propmanager.cl',
    phone: '+56 9 2222 3456',
    solanaWallet: 'JSDpbD5jBkheTqA83TZRuJosgAsU7xKXtg2CW87d97TX',
    validated: true,
  },
  {
    id: '7',
    name: 'GreenEnergy',
    description: 'Soluciones de energía solar para hogares.',
    problem: 'La energía eléctrica es cara y contaminante, pero la solar tiene alta barrera de entrada.',
    solution: 'Financiamiento flexible + instalación + monitoreo para hogares.',
    market: 'Mercado de energía solar residencial en Chile de $300M USD.',
    businessModel: 'Venta de sistemas + financiamiento propio + mantenimiento mensual.',
    team: 'Ingeniero eléctrico ex-Enel, MBA Wharton, experto en ventas B2C.',
    industry: 'Cleantech',
    region: 'Chile',
    investmentSought: '$300,000 - $600,000',
    stage: 'Serie A',
    traction: '100 instalaciones',
    website: 'https://greenenergy.cl',
    email: 'info@greenenergy.cl',
    phone: '+56 9 1111 2345',
    solanaWallet: 'pbD5jBkheTqA83TZRuJosgAsU7xKXtg2CW87d97TXJSD',
    validated: true,
  },
  {
    id: '8',
    name: 'FoodWaste',
    description: 'App para reducir el desperdicio de alimentos en restaurantes.',
    problem: 'Los restaurantes desperdician el 30% de sus alimentos, perdiendo dinero y contaminando.',
    solution: 'IA que predice demanda + marketplace de excedentes a precio reducido.',
    market: 'Chile desperdicia $1B USD en alimentos al año, mercado regulatorio creciente.',
    businessModel: 'SaaS $49/mes + comisión del 10% en marketplace.',
    team: 'Chef con 15 años de experiencia, data scientist, experto en sustentabilidad.',
    industry: 'Foodtech',
    region: 'Chile',
    investmentSought: '$40,000 - $100,000',
    stage: 'Pre-seed',
    traction: '50 restaurantes',
    website: 'https://foodwaste.cl',
    email: 'hola@foodwaste.cl',
    phone: '+56 9 6666 7890',
    solanaWallet: 'D5jBkheTqA83TZRuJosgAsU7xKXtg2CW87d97TXJSDpb',
    validated: true,
  },
]
