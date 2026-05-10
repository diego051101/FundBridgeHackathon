'use client'

import { useState } from 'react'
import { useAppStore, mockInvestors } from '@/lib/store'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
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
import { Textarea } from '@/components/ui/textarea'
import { 
  Search, 
  Filter, 
  Mail, 
  Globe, 
  DollarSign, 
  MapPin, 
  Building2,
  CheckCircle,
  Sparkles,
  Send
} from 'lucide-react'

export function StartupDashboard() {
  const { startupProfile, setCurrentStep } = useAppStore()
  const [searchTerm, setSearchTerm] = useState('')
  const [filterType, setFilterType] = useState<string>('all')
  const [selectedInvestor, setSelectedInvestor] = useState<typeof mockInvestors[0] | null>(null)
  const [message, setMessage] = useState('')
  const [sentMessages, setSentMessages] = useState<string[]>([])

  const filteredInvestors = mockInvestors.filter((investor) => {
    const matchesSearch = investor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      investor.industries.some(ind => ind.toLowerCase().includes(searchTerm.toLowerCase()))
    const matchesType = filterType === 'all' || investor.type === filterType
    return matchesSearch && matchesType
  })

  const handleSendMessage = (investorId: string) => {
    if (message.trim()) {
      setSentMessages([...sentMessages, investorId])
      setMessage('')
      setSelectedInvestor(null)
    }
  }

  return (
    <div className="min-h-screen pb-12">
      {/* Welcome Banner */}
      <div className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="mb-2 flex items-center gap-2">
                <h1 className="text-2xl font-bold text-foreground">
                  Bienvenido, {startupProfile?.name}
                </h1>
                <Badge className="gap-1 bg-green-100 text-green-700 hover:bg-green-100">
                  <Sparkles className="h-3 w-3" />
                  Validado
                </Badge>
              </div>
              <p className="text-muted-foreground">
                Explora fondos e inversionistas que podrían estar interesados en tu startup
              </p>
            </div>
            <Button onClick={() => setCurrentStep('settings')} variant="outline">
              Ver mi perfil
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        {/* Filters */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Buscar por nombre o industria..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9"
            />
          </div>
          <Select value={filterType} onValueChange={setFilterType}>
            <SelectTrigger className="w-full sm:w-[200px]">
              <Filter className="mr-2 h-4 w-4" />
              <SelectValue placeholder="Filtrar por tipo" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos los tipos</SelectItem>
              <SelectItem value="VC">Venture Capital</SelectItem>
              <SelectItem value="Ángel">Inversionista Ángel</SelectItem>
              <SelectItem value="Público">Entidad Pública</SelectItem>
              <SelectItem value="Aceleradora">Aceleradora</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Stats */}
        <div className="mb-8 grid gap-4 sm:grid-cols-3">
          <Card>
            <CardContent className="flex items-center gap-4 py-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent">
                <Building2 className="h-5 w-5" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{mockInvestors.length}</p>
                <p className="text-sm text-muted-foreground">Inversionistas disponibles</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex items-center gap-4 py-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-100 text-green-600">
                <CheckCircle className="h-5 w-5" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {mockInvestors.filter(i => i.openCalls).length}
                </p>
                <p className="text-sm text-muted-foreground">Con convocatorias abiertas</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex items-center gap-4 py-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{sentMessages.length}</p>
                <p className="text-sm text-muted-foreground">Propuestas enviadas</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Investors Grid */}
        <h2 className="mb-4 text-xl font-semibold text-foreground">
          Inversionistas y Fondos ({filteredInvestors.length})
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredInvestors.map((investor) => (
            <Card key={investor.id} className="flex flex-col">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-lg">{investor.name}</CardTitle>
                    <CardDescription className="mt-1">
                      <Badge variant="secondary">{investor.type}</Badge>
                    </CardDescription>
                  </div>
                  {investor.openCalls && (
                    <Badge className="bg-green-100 text-green-700 hover:bg-green-100">
                      Abierto
                    </Badge>
                  )}
                </div>
              </CardHeader>
              <CardContent className="flex flex-1 flex-col">
                <p className="mb-4 flex-1 text-sm text-muted-foreground">
                  {investor.description}
                </p>
                
                <div className="mb-4 space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <DollarSign className="h-4 w-4" />
                    <span>{investor.investmentRange}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    <span>{investor.regions.join(', ')}</span>
                  </div>
                </div>

                <div className="mb-4 flex flex-wrap gap-1">
                  {investor.industries.slice(0, 3).map((ind) => (
                    <Badge key={ind} variant="outline" className="text-xs">
                      {ind}
                    </Badge>
                  ))}
                  {investor.industries.length > 3 && (
                    <Badge variant="outline" className="text-xs">
                      +{investor.industries.length - 3}
                    </Badge>
                  )}
                </div>

                <div className="flex gap-2">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="flex-1"
                        onClick={() => setSelectedInvestor(investor)}
                      >
                        Ver detalles
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-lg">
                      <DialogHeader>
                        <DialogTitle>{investor.name}</DialogTitle>
                        <DialogDescription>
                          <Badge variant="secondary" className="mt-1">{investor.type}</Badge>
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4 py-4">
                        <p className="text-foreground">{investor.description}</p>
                        
                        <div className="space-y-2">
                          <h4 className="font-medium text-foreground">Rango de inversión</h4>
                          <p className="text-muted-foreground">{investor.investmentRange}</p>
                        </div>

                        <div className="space-y-2">
                          <h4 className="font-medium text-foreground">Industrias de interés</h4>
                          <div className="flex flex-wrap gap-1">
                            {investor.industries.map((ind) => (
                              <Badge key={ind} variant="outline">{ind}</Badge>
                            ))}
                          </div>
                        </div>

                        <div className="space-y-2">
                          <h4 className="font-medium text-foreground">Regiones</h4>
                          <div className="flex flex-wrap gap-1">
                            {investor.regions.map((reg) => (
                              <Badge key={reg} variant="outline">{reg}</Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>

                  {sentMessages.includes(investor.id) ? (
                    <Button size="sm" disabled className="flex-1">
                      <CheckCircle className="mr-1 h-4 w-4" />
                      {investor.type === 'Público' ? 'Postulado' : 'Enviado'}
                    </Button>
                  ) : (
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button size="sm" className="flex-1">
                          <Mail className="mr-1 h-4 w-4" />
                          {investor.type === 'Público' ? 'Postular' : 'Contactar'}
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-lg">
                        <DialogHeader>
                          <DialogTitle>
                            {investor.type === 'Público' 
                              ? `Postular a ${investor.name}` 
                              : `Contactar a ${investor.name}`}
                          </DialogTitle>
                          <DialogDescription>
                            {investor.type === 'Público'
                              ? 'Envía tu postulación al programa de financiamiento'
                              : 'Envía una propuesta de inversión'}
                          </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4 py-4">
                          <div className="space-y-2">
                            <label className="text-sm font-medium text-foreground">
                              {investor.type === 'Público' ? 'Carta de presentación' : 'Mensaje'}
                            </label>
                            <Textarea
                              placeholder={investor.type === 'Público' 
                                ? "Describe por qué tu startup califica para este programa..." 
                                : "Escribe tu propuesta..."}
                              value={message}
                              onChange={(e) => setMessage(e.target.value)}
                              rows={5}
                            />
                          </div>
                          <Button 
                            className="w-full" 
                            onClick={() => handleSendMessage(investor.id)}
                            disabled={!message.trim()}
                          >
                            <Send className="mr-2 h-4 w-4" />
                            {investor.type === 'Público' ? 'Enviar postulación' : 'Enviar propuesta'}
                          </Button>
                        </div>
                      </DialogContent>
                    </Dialog>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredInvestors.length === 0 && (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <Globe className="mb-4 h-12 w-12 text-muted-foreground" />
            <h3 className="mb-2 text-lg font-medium text-foreground">
              No se encontraron resultados
            </h3>
            <p className="text-muted-foreground">
              Intenta ajustar los filtros de búsqueda
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
