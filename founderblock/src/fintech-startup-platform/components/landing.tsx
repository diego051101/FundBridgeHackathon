'use client'

import { useAppStore, UserType } from '@/lib/store'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Rocket, User, Building2, Landmark, Building, Zap, ArrowRight, CheckCircle, Bot, TrendingUp } from 'lucide-react'

const userTypeOptions: { type: NonNullable<UserType>; label: string; description: string; icon: React.ReactNode }[] = [
  {
    type: 'startup',
    label: 'Startup',
    description: 'Busco financiamiento para mi negocio',
    icon: <Rocket className="h-8 w-8" />,
  },
  {
    type: 'angel',
    label: 'Inversionista Ángel',
    description: 'Quiero invertir en startups prometedoras',
    icon: <User className="h-8 w-8" />,
  },
  {
    type: 'public-entity',
    label: 'Entidad Financiera Pública',
    description: 'CORFO, SERCOTEC, FIA, etc.',
    icon: <Landmark className="h-8 w-8" />,
  },
  {
    type: 'private-entity',
    label: 'Entidad Financiera Privada',
    description: 'Fondos de inversión privados',
    icon: <Building2 className="h-8 w-8" />,
  },
  {
    type: 'public-private-entity',
    label: 'Entidad Pública-Privada',
    description: 'Fondos mixtos de inversión',
    icon: <Building className="h-8 w-8" />,
  },
  {
    type: 'accelerator',
    label: 'Aceleradora de Negocios',
    description: 'Programas de aceleración',
    icon: <Zap className="h-8 w-8" />,
  },
]

const benefits = [
  {
    icon: <Bot className="h-6 w-6" />,
    title: 'Validación con IA',
    description: 'Nuestro agente de IA analiza tu negocio y te indica si está listo para recibir inversión.',
  },
  {
    icon: <CheckCircle className="h-6 w-6" />,
    title: 'Sello de Calidad',
    description: 'Las startups validadas reciben un sello que aumenta su credibilidad ante inversionistas.',
  },
  {
    icon: <TrendingUp className="h-6 w-6" />,
    title: 'Reducción de Mortalidad',
    description: 'Evitamos financiar startups sin potencial, ahorrando recursos a todos.',
  },
]

export function Landing() {
  const { setUserType } = useAppStore()

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-accent/10 px-4 py-2 text-sm font-medium text-accent">
              <span className="h-2 w-2 rounded-full bg-accent"></span>
              Democratizando la inversión en startups
            </div>
            <h1 className="mb-6 text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Conectamos startups validadas con{' '}
              <span className="text-accent">el capital que necesitan</span>
            </h1>
            <p className="mx-auto mb-12 max-w-2xl text-pretty text-lg text-muted-foreground">
              Un solo lugar para que startups accedan a fondos públicos, privados, inversionistas ángeles 
              y aceleradoras. Con validación de IA que reduce la mortalidad de startups financiadas.
            </p>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="border-y border-border bg-card py-16">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 md:grid-cols-3">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
                  {benefit.icon}
                </div>
                <div>
                  <h3 className="mb-1 font-semibold text-foreground">{benefit.title}</h3>
                  <p className="text-sm text-muted-foreground">{benefit.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Selection Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-4 text-center text-3xl font-bold text-foreground">
              Comienza ahora
            </h2>
            <p className="mb-12 text-center text-muted-foreground">
              Selecciona tu perfil para continuar
            </p>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {userTypeOptions.map((option) => (
                <Card
                  key={option.type}
                  className="group cursor-pointer transition-all hover:border-accent hover:shadow-lg"
                  onClick={() => setUserType(option.type)}
                >
                  <CardHeader>
                    <div className="mb-2 flex h-14 w-14 items-center justify-center rounded-lg bg-secondary text-foreground transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                      {option.icon}
                    </div>
                    <CardTitle className="text-lg">{option.label}</CardTitle>
                    <CardDescription>{option.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-2 text-sm font-medium text-accent opacity-0 transition-opacity group-hover:opacity-100">
                      Comenzar <ArrowRight className="h-4 w-4" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
