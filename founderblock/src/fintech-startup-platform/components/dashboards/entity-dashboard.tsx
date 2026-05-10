'use client'

import { useState } from 'react'
import { useAppStore, mockStartups, ContactRequest, UserType } from '@/lib/store'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { 
  Search, 
  Mail, 
  Globe, 
  DollarSign, 
  MapPin, 
  Rocket,
  CheckCircle,
  Sparkles,
  TrendingUp,
  Clock,
  MessageSquare,
  Building2,
  Landmark,
  Building,
  Zap
} from 'lucide-react'

const entityTypeIcons: Record<string, React.ReactNode> = {
  'public-entity': <Landmark className="h-5 w-5" />,
  'private-entity': <Building2 className="h-5 w-5" />,
  'public-private-entity': <Building className="h-5 w-5" />,
  'accelerator': <Zap className="h-5 w-5" />,
}

// Mock contact requests for entity
const mockEntityContactRequests: ContactRequest[] = [
  {
    id: '1',
    fromName: 'AgriSense',
    fromType: 'startup',
    message: 'Estamos interesados en postular a su programa de financiamiento para expandir nuestra tecnología IoT en el sector agrícola...',
    date: '2024-01-15',
    status: 'pending',
  },
  {
    id: '2',
    fromName: 'GreenEnergy',
    fromType: 'startup',
    message: 'Nos gustaría presentar nuestra solución de energía solar para el hogar y discutir oportunidades de inversión...',
    date: '2024-01-13',
    status: 'pending',
  },
  {
    id: '3',
    fromName: 'MediConnect',
    fromType: 'startup',
    message: 'Somos una startup de telemedicina y queremos expandir nuestros servicios a zonas rurales...',
    date: '2024-01-10',
    status: 'accepted',
  },
]

interface EntityDashboardProps {
  entityType: Exclude<UserType, 'startup' | 'angel' | null>
}

export function EntityDashboard({ entityType }: EntityDashboardProps) {
  const { entityProfile, setCurrentStep } = useAppStore()
  const [searchTerm, setSearchTerm] = useState('')
  const [filterIndustry, setFilterIndustry] = useState<string>('all')
  const [filterRegion, setFilterRegion] = useState<string>('all')
  const [contactRequests, setContactRequests] = useState(mockEntityContactRequests)

  const industries = ['all', ...new Set(mockStartups.map(s => s.industry))]
  const regions = ['all', ...new Set(mockStartups.map(s => s.region))]

  const filteredStartups = mockStartups.filter((startup) => {
    const matchesSearch = startup.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      startup.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesIndustry = filterIndustry === 'all' || startup.industry === filterIndustry
    const matchesRegion = filterRegion === 'all' || startup.region === filterRegion
    return matchesSearch && matchesIndustry && matchesRegion
  })

  const handleRequestAction = (id: string, status: 'accepted' | 'rejected') => {
    setContactRequests(prev => 
      prev.map(r => r.id === id ? { ...r, status } : r)
    )
  }

  return (
    <div className="min-h-screen pb-12">
      {/* Welcome Banner */}
      <div className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10 text-accent">
                {entityTypeIcons[entityType]}
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground">
                  {entityProfile?.name}
                </h1>
                <p className="text-muted-foreground">
                  Panel de administración de inversiones
                </p>
              </div>
            </div>
            <Button onClick={() => setCurrentStep('settings')} variant="outline">
              Configuración
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <Tabs defaultValue="startups" className="space-y-6">
          <TabsList>
            <TabsTrigger value="startups" className="gap-2">
              <Rocket className="h-4 w-4" />
              Startups Disponibles
            </TabsTrigger>
            <TabsTrigger value="requests" className="gap-2">
              <MessageSquare className="h-4 w-4" />
              Propuestas Recibidas
              {contactRequests.filter(r => r.status === 'pending').length > 0 && (
                <Badge className="ml-1 h-5 w-5 rounded-full p-0 text-xs">
                  {contactRequests.filter(r => r.status === 'pending').length}
                </Badge>
              )}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="startups" className="space-y-6">
            {/* Filters */}
            <div className="flex flex-col gap-4 sm:flex-row">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Buscar startups..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9"
                />
              </div>
              <Select value={filterIndustry} onValueChange={setFilterIndustry}>
                <SelectTrigger className="w-full sm:w-[180px]">
                  <SelectValue placeholder="Industria" />
                </SelectTrigger>
                <SelectContent>
                  {industries.map((ind) => (
                    <SelectItem key={ind} value={ind}>
                      {ind === 'all' ? 'Todas las industrias' : ind}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={filterRegion} onValueChange={setFilterRegion}>
                <SelectTrigger className="w-full sm:w-[180px]">
                  <SelectValue placeholder="Región" />
                </SelectTrigger>
                <SelectContent>
                  {regions.map((reg) => (
                    <SelectItem key={reg} value={reg}>
                      {reg === 'all' ? 'Todas las regiones' : reg}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Stats */}
            <div className="grid gap-4 sm:grid-cols-4">
              <Card>
                <CardContent className="flex items-center gap-4 py-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent">
                    <Rocket className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">{mockStartups.length}</p>
                    <p className="text-sm text-muted-foreground">Startups validadas</p>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="flex items-center gap-4 py-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-100 text-green-600">
                    <CheckCircle className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">100%</p>
                    <p className="text-sm text-muted-foreground">Validadas por IA</p>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="flex items-center gap-4 py-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
                    <MessageSquare className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">
                      {contactRequests.filter(r => r.status === 'pending').length}
                    </p>
                    <p className="text-sm text-muted-foreground">Pendientes</p>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="flex items-center gap-4 py-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-100 text-purple-600">
                    <TrendingUp className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">
                      {contactRequests.filter(r => r.status === 'accepted').length}
                    </p>
                    <p className="text-sm text-muted-foreground">Aceptadas</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Startups Grid */}
            <div>
              <h2 className="mb-4 text-xl font-semibold text-foreground">
                Startups Disponibles ({filteredStartups.length})
              </h2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {filteredStartups.map((startup) => (
                  <Card key={startup.id} className="flex flex-col">
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle className="flex items-center gap-2 text-lg">
                            {startup.name}
                          </CardTitle>
                          <CardDescription className="mt-1 flex items-center gap-2">
                            <Badge variant="secondary">{startup.industry}</Badge>
                            <Badge className="bg-green-100 text-green-700 hover:bg-green-100">
                              <Sparkles className="mr-1 h-3 w-3" />
                              Validado
                            </Badge>
                          </CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="flex flex-1 flex-col">
                      <p className="mb-4 flex-1 text-sm text-muted-foreground">
                        {startup.description}
                      </p>
                      
                      <div className="mb-4 space-y-2 text-sm">
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <DollarSign className="h-4 w-4" />
                          <span>{startup.investmentSought}</span>
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <MapPin className="h-4 w-4" />
                          <span>{startup.region}</span>
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <TrendingUp className="h-4 w-4" />
                          <span>{startup.traction}</span>
                        </div>
                      </div>

                      <Dialog>
                        <DialogTrigger asChild>
                          <Button size="sm" className="w-full">
                            Ver detalles y contactar
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
                          <DialogHeader>
                            <DialogTitle className="flex items-center gap-2">
                              {startup.name}
                              <Badge className="bg-green-100 text-green-700">Validado</Badge>
                            </DialogTitle>
                            <DialogDescription>
                              <Badge variant="secondary">{startup.industry}</Badge>
                              <span className="ml-2 text-muted-foreground">{startup.region}</span>
                            </DialogDescription>
                          </DialogHeader>
                          <div className="space-y-6 py-4">
                            {/* Descripción */}
                            <div>
                              <h4 className="mb-2 text-sm font-semibold text-foreground">Descripción</h4>
                              <p className="text-muted-foreground">{startup.description}</p>
                            </div>

                            {/* Problema */}
                            <div>
                              <h4 className="mb-2 text-sm font-semibold text-foreground">Problema que resuelve</h4>
                              <p className="text-muted-foreground">{startup.problem}</p>
                            </div>

                            {/* Solución */}
                            <div>
                              <h4 className="mb-2 text-sm font-semibold text-foreground">Solución</h4>
                              <p className="text-muted-foreground">{startup.solution}</p>
                            </div>

                            {/* Mercado */}
                            <div>
                              <h4 className="mb-2 text-sm font-semibold text-foreground">Mercado</h4>
                              <p className="text-muted-foreground">{startup.market}</p>
                            </div>

                            {/* Modelo de Negocio */}
                            <div>
                              <h4 className="mb-2 text-sm font-semibold text-foreground">Modelo de Negocio</h4>
                              <p className="text-muted-foreground">{startup.businessModel}</p>
                            </div>

                            {/* Equipo */}
                            <div>
                              <h4 className="mb-2 text-sm font-semibold text-foreground">Equipo</h4>
                              <p className="text-muted-foreground">{startup.team}</p>
                            </div>
                            
                            {/* Métricas */}
                            <div className="grid grid-cols-2 gap-4 rounded-lg bg-muted/50 p-4">
                              <div>
                                <h4 className="text-sm font-medium text-muted-foreground">Inversión buscada</h4>
                                <p className="font-semibold text-foreground">{startup.investmentSought}</p>
                              </div>
                              <div>
                                <h4 className="text-sm font-medium text-muted-foreground">Etapa</h4>
                                <p className="font-semibold text-foreground">{startup.stage}</p>
                              </div>
                              <div>
                                <h4 className="text-sm font-medium text-muted-foreground">Tracción</h4>
                                <p className="font-semibold text-foreground">{startup.traction}</p>
                              </div>
                              <div>
                                <h4 className="text-sm font-medium text-muted-foreground">Región</h4>
                                <p className="font-semibold text-foreground">{startup.region}</p>
                              </div>
                            </div>

                            {/* Contacto */}
                            <div className="rounded-lg border border-border p-4">
                              <h4 className="mb-3 text-sm font-semibold text-foreground">Información de Contacto</h4>
                              <div className="space-y-2 text-sm">
                                <div className="flex items-center gap-2">
                                  <Mail className="h-4 w-4 text-muted-foreground" />
                                  <span className="text-foreground">{startup.email}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <Globe className="h-4 w-4 text-muted-foreground" />
                                  <a href={startup.website} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
                                    {startup.website}
                                  </a>
                                </div>
                                <div className="flex items-center gap-2">
                                  <DollarSign className="h-4 w-4 text-muted-foreground" />
                                  <span className="font-mono text-xs text-muted-foreground">{startup.solanaWallet}</span>
                                </div>
                              </div>
                            </div>

                            <Button className="w-full">
                              <Mail className="mr-2 h-4 w-4" />
                              Contactar startup
                            </Button>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {filteredStartups.length === 0 && (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <Globe className="mb-4 h-12 w-12 text-muted-foreground" />
                <h3 className="mb-2 text-lg font-medium text-foreground">
                  No se encontraron startups
                </h3>
                <p className="text-muted-foreground">
                  Intenta ajustar los filtros de búsqueda
                </p>
              </div>
            )}
          </TabsContent>

          <TabsContent value="requests" className="space-y-6">
            <h2 className="text-xl font-semibold text-foreground">
              Propuestas Recibidas ({contactRequests.length})
            </h2>

            {contactRequests.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <Mail className="mb-4 h-12 w-12 text-muted-foreground" />
                <h3 className="mb-2 text-lg font-medium text-foreground">
                  No hay propuestas
                </h3>
                <p className="text-muted-foreground">
                  Las startups interesadas te contactarán aquí
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {contactRequests.map((request) => (
                  <Card key={request.id}>
                    <CardContent className="flex flex-col gap-4 py-4 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex-1">
                        <div className="mb-1 flex items-center gap-2">
                          <h3 className="font-semibold text-foreground">{request.fromName}</h3>
                          {request.status === 'pending' && (
                            <Badge variant="secondary">Pendiente</Badge>
                          )}
                          {request.status === 'accepted' && (
                            <Badge className="bg-green-100 text-green-700">Aceptada</Badge>
                          )}
                          {request.status === 'rejected' && (
                            <Badge variant="destructive">Rechazada</Badge>
                          )}
                        </div>
                        <p className="mb-2 text-sm text-muted-foreground">{request.message}</p>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <Clock className="h-3 w-3" />
                          {request.date}
                        </div>
                      </div>
                      {request.status === 'pending' && (
                        <div className="flex gap-2">
                          <Button 
                            size="sm" 
                            onClick={() => handleRequestAction(request.id, 'accepted')}
                          >
                            Aceptar
                          </Button>
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => handleRequestAction(request.id, 'rejected')}
                          >
                            Rechazar
                          </Button>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
