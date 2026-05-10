'use client'

import { useAppStore, UserType } from '@/lib/store'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { 
  ArrowLeft,
  Rocket, 
  User, 
  Building2, 
  Landmark, 
  Building, 
  Zap,
  Mail,
  Phone,
  Globe,
  MapPin,
  DollarSign,
  Briefcase,
  Sparkles,
  Settings,
  Wallet,
  Copy,
  Check,
  Pencil
} from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useState } from 'react'

const userTypeInfo: Record<NonNullable<UserType>, { label: string; icon: React.ReactNode }> = {
  startup: { label: 'Startup', icon: <Rocket className="h-5 w-5" /> },
  angel: { label: 'Inversionista Ángel', icon: <User className="h-5 w-5" /> },
  'public-entity': { label: 'Entidad Financiera Pública', icon: <Landmark className="h-5 w-5" /> },
  'private-entity': { label: 'Entidad Financiera Privada', icon: <Building2 className="h-5 w-5" /> },
  'public-private-entity': { label: 'Entidad Pública-Privada', icon: <Building className="h-5 w-5" /> },
  accelerator: { label: 'Aceleradora de Negocios', icon: <Zap className="h-5 w-5" /> },
}

export function SettingsPage() {
  const { 
    userType, 
    startupProfile, 
    investorProfile, 
    entityProfile,
    setCurrentStep,
    setStartupProfile,
    setInvestorProfile,
    setEntityProfile
  } = useAppStore()

  const [isEditingWallet, setIsEditingWallet] = useState(false)
  const [newWallet, setNewWallet] = useState('')
  const [copied, setCopied] = useState(false)

  const getCurrentWallet = () => {
    if (userType === 'startup' && startupProfile) return startupProfile.solanaWallet
    if (userType === 'angel' && investorProfile) return investorProfile.solanaWallet
    if (entityProfile) return entityProfile.solanaWallet
    return ''
  }

  const handleCopyWallet = () => {
    navigator.clipboard.writeText(getCurrentWallet())
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleSaveWallet = () => {
    if (!newWallet.trim()) return
    
    if (userType === 'startup' && startupProfile) {
      setStartupProfile({ ...startupProfile, solanaWallet: newWallet })
    } else if (userType === 'angel' && investorProfile) {
      setInvestorProfile({ ...investorProfile, solanaWallet: newWallet })
    } else if (entityProfile) {
      setEntityProfile({ ...entityProfile, solanaWallet: newWallet })
    }
    
    setIsEditingWallet(false)
    setNewWallet('')
  }

  const startEditingWallet = () => {
    setNewWallet(getCurrentWallet())
    setIsEditingWallet(true)
  }

  if (!userType) return null

  const renderStartupSettings = () => {
    if (!startupProfile) return null
    
    return (
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10 text-accent">
                  <Rocket className="h-6 w-6" />
                </div>
                <div>
                  <CardTitle>{startupProfile.name}</CardTitle>
                  <CardDescription>{startupProfile.industry}</CardDescription>
                </div>
              </div>
              <Badge className="gap-1 bg-green-100 text-green-700 hover:bg-green-100">
                <Sparkles className="h-3 w-3" />
                Validado
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h4 className="mb-1 text-sm font-medium text-muted-foreground">Descripción</h4>
              <p className="text-foreground">{startupProfile.description}</p>
            </div>
            
            <Separator />
            
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex items-center gap-2">
                <DollarSign className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Inversión buscada</p>
                  <p className="font-medium text-foreground">
                    ${startupProfile.investmentMin.toLocaleString()} - ${startupProfile.investmentMax.toLocaleString()}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Región</p>
                  <p className="font-medium text-foreground">{startupProfile.region}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Briefcase className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Etapa</p>
                  <p className="font-medium text-foreground">{startupProfile.stage}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Email</p>
                  <p className="font-medium text-foreground">{startupProfile.email}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Problema y Solución</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h4 className="mb-1 text-sm font-medium text-muted-foreground">Problema</h4>
              <p className="text-foreground">{startupProfile.problem || 'No especificado'}</p>
            </div>
            <Separator />
            <div>
              <h4 className="mb-1 text-sm font-medium text-muted-foreground">Solución</h4>
              <p className="text-foreground">{startupProfile.solution || 'No especificado'}</p>
            </div>
          </CardContent>
        </Card>

        {(startupProfile.market || startupProfile.businessModel) && (
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Mercado y Modelo de Negocio</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {startupProfile.market && (
                <div>
                  <h4 className="mb-1 text-sm font-medium text-muted-foreground">Mercado objetivo</h4>
                  <p className="text-foreground">{startupProfile.market}</p>
                </div>
              )}
              {startupProfile.market && startupProfile.businessModel && <Separator />}
{startupProfile.businessModel && (
              <div>
                <h4 className="mb-1 text-sm font-medium text-muted-foreground">Modelo de negocio</h4>
                <p className="text-foreground">{startupProfile.businessModel}</p>
              </div>
            )}
            </CardContent>
          </Card>
        )}

        {/* Solana Wallet Card */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-[#9945FF] to-[#14F195] text-white">
                  <Wallet className="h-5 w-5" />
                </div>
                <div>
                  <CardTitle className="text-lg">Wallet de Solana</CardTitle>
                  <CardDescription>Para recibir inversiones</CardDescription>
                </div>
              </div>
              {!isEditingWallet && (
                <Button variant="outline" size="sm" onClick={startEditingWallet}>
                  <Pencil className="mr-1 h-3 w-3" />
                  Editar
                </Button>
              )}
            </div>
          </CardHeader>
          <CardContent>
            {isEditingWallet ? (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="editWallet">Nueva dirección de wallet</Label>
                  <Input
                    id="editWallet"
                    value={newWallet}
                    onChange={(e) => setNewWallet(e.target.value)}
                    placeholder="Ej: 7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU"
                  />
                </div>
                <div className="flex gap-2">
                  <Button onClick={handleSaveWallet} disabled={!newWallet.trim()}>
                    Guardar
                  </Button>
                  <Button variant="outline" onClick={() => setIsEditingWallet(false)}>
                    Cancelar
                  </Button>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <code className="flex-1 rounded-md bg-muted px-3 py-2 text-sm font-mono text-foreground break-all">
                  {startupProfile.solanaWallet || 'No configurada'}
                </code>
                {startupProfile.solanaWallet && (
                  <Button variant="outline" size="icon" onClick={handleCopyWallet}>
                    {copied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
                  </Button>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    )
  }

  const renderInvestorSettings = () => {
    if (!investorProfile) return null
    
    return (
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10 text-accent">
                <User className="h-6 w-6" />
              </div>
              <div>
                <CardTitle>{investorProfile.name}</CardTitle>
                <CardDescription>Inversionista Ángel</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Email</p>
                  <p className="font-medium text-foreground">{investorProfile.email}</p>
                </div>
              </div>
              {investorProfile.phone && (
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Teléfono</p>
                    <p className="font-medium text-foreground">{investorProfile.phone}</p>
                  </div>
                </div>
              )}
              {investorProfile.company && (
                <div className="flex items-center gap-2">
                  <Building2 className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Empresa</p>
                    <p className="font-medium text-foreground">{investorProfile.company}</p>
                  </div>
                </div>
              )}
              <div className="flex items-center gap-2">
                <DollarSign className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Inversión por startup</p>
                  <p className="font-medium text-foreground">
                    ${investorProfile.investmentMin.toLocaleString()} - ${investorProfile.investmentMax.toLocaleString()}
                  </p>
                </div>
              </div>
            </div>

            <Separator />

            <div>
              <h4 className="mb-2 text-sm font-medium text-muted-foreground">Industrias de interés</h4>
              <div className="flex flex-wrap gap-2">
                {investorProfile.industries.map((ind) => (
                  <Badge key={ind} variant="secondary">{ind}</Badge>
                ))}
              </div>
            </div>

            <div>
              <h4 className="mb-2 text-sm font-medium text-muted-foreground">Regiones de interés</h4>
              <div className="flex flex-wrap gap-2">
                {investorProfile.regions.map((reg) => (
                  <Badge key={reg} variant="outline">{reg}</Badge>
                ))}
              </div>
            </div>

            {investorProfile.preferredStages && investorProfile.preferredStages.length > 0 && (
              <div>
                <h4 className="mb-2 text-sm font-medium text-muted-foreground">Etapas preferidas</h4>
                <div className="flex flex-wrap gap-2">
                  {investorProfile.preferredStages.map((stage) => (
                    <Badge key={stage} variant="outline">{stage}</Badge>
                  ))}
                </div>
              </div>
            )}

            {investorProfile.description && (
              <>
                <Separator />
                <div>
                  <h4 className="mb-1 text-sm font-medium text-muted-foreground">Tesis de inversión</h4>
                  <p className="text-foreground">{investorProfile.description}</p>
                </div>
              </>
            )}
          </CardContent>
        </Card>

        {/* Solana Wallet Card */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-[#9945FF] to-[#14F195] text-white">
                  <Wallet className="h-5 w-5" />
                </div>
                <div>
                  <CardTitle className="text-lg">Wallet de Solana</CardTitle>
                  <CardDescription>Para realizar inversiones</CardDescription>
                </div>
              </div>
              {!isEditingWallet && (
                <Button variant="outline" size="sm" onClick={startEditingWallet}>
                  <Pencil className="mr-1 h-3 w-3" />
                  Editar
                </Button>
              )}
            </div>
          </CardHeader>
          <CardContent>
            {isEditingWallet ? (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="editWallet">Nueva dirección de wallet</Label>
                  <Input
                    id="editWallet"
                    value={newWallet}
                    onChange={(e) => setNewWallet(e.target.value)}
                    placeholder="Ej: 7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU"
                  />
                </div>
                <div className="flex gap-2">
                  <Button onClick={handleSaveWallet} disabled={!newWallet.trim()}>
                    Guardar
                  </Button>
                  <Button variant="outline" onClick={() => setIsEditingWallet(false)}>
                    Cancelar
                  </Button>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <code className="flex-1 rounded-md bg-muted px-3 py-2 text-sm font-mono text-foreground break-all">
                  {investorProfile.solanaWallet || 'No configurada'}
                </code>
                {investorProfile.solanaWallet && (
                  <Button variant="outline" size="icon" onClick={handleCopyWallet}>
                    {copied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
                  </Button>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    )
  }

  const renderEntitySettings = () => {
    if (!entityProfile) return null
    const info = userTypeInfo[userType]
    
    return (
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10 text-accent">
                {info.icon}
              </div>
              <div>
                <CardTitle>{entityProfile.name}</CardTitle>
                <CardDescription>{info.label}</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Email</p>
                  <p className="font-medium text-foreground">{entityProfile.email}</p>
                </div>
              </div>
              {entityProfile.phone && (
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Teléfono</p>
                    <p className="font-medium text-foreground">{entityProfile.phone}</p>
                  </div>
                </div>
              )}
              {entityProfile.website && (
                <div className="flex items-center gap-2">
                  <Globe className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Sitio web</p>
                    <p className="font-medium text-foreground">{entityProfile.website}</p>
                  </div>
                </div>
              )}
              <div className="flex items-center gap-2">
                <DollarSign className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Inversión por startup</p>
                  <p className="font-medium text-foreground">
                    ${entityProfile.investmentMin.toLocaleString()} - ${entityProfile.investmentMax.toLocaleString()}
                  </p>
                </div>
              </div>
            </div>

            <Separator />

            <div>
              <h4 className="mb-2 text-sm font-medium text-muted-foreground">Industrias de interés</h4>
              <div className="flex flex-wrap gap-2">
                {entityProfile.industries.map((ind) => (
                  <Badge key={ind} variant="secondary">{ind}</Badge>
                ))}
              </div>
            </div>

            <div>
              <h4 className="mb-2 text-sm font-medium text-muted-foreground">Regiones de interés</h4>
              <div className="flex flex-wrap gap-2">
                {entityProfile.regions.map((reg) => (
                  <Badge key={reg} variant="outline">{reg}</Badge>
                ))}
              </div>
            </div>

            {entityProfile.preferredStages && entityProfile.preferredStages.length > 0 && (
              <div>
                <h4 className="mb-2 text-sm font-medium text-muted-foreground">Etapas preferidas</h4>
                <div className="flex flex-wrap gap-2">
                  {entityProfile.preferredStages.map((stage) => (
                    <Badge key={stage} variant="outline">{stage}</Badge>
                  ))}
                </div>
              </div>
            )}

            {entityProfile.description && (
              <>
                <Separator />
                <div>
                  <h4 className="mb-1 text-sm font-medium text-muted-foreground">Descripción</h4>
                  <p className="text-foreground">{entityProfile.description}</p>
                </div>
              </>
            )}

            {entityProfile.requirements && (
              <div>
                <h4 className="mb-1 text-sm font-medium text-muted-foreground">Requisitos para postular</h4>
                <p className="text-foreground">{entityProfile.requirements}</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Solana Wallet Card */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-[#9945FF] to-[#14F195] text-white">
                  <Wallet className="h-5 w-5" />
                </div>
                <div>
                  <CardTitle className="text-lg">Wallet de Solana</CardTitle>
                  <CardDescription>Para realizar inversiones</CardDescription>
                </div>
              </div>
              {!isEditingWallet && (
                <Button variant="outline" size="sm" onClick={startEditingWallet}>
                  <Pencil className="mr-1 h-3 w-3" />
                  Editar
                </Button>
              )}
            </div>
          </CardHeader>
          <CardContent>
            {isEditingWallet ? (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="editWallet">Nueva dirección de wallet</Label>
                  <Input
                    id="editWallet"
                    value={newWallet}
                    onChange={(e) => setNewWallet(e.target.value)}
                    placeholder="Ej: 7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU"
                  />
                </div>
                <div className="flex gap-2">
                  <Button onClick={handleSaveWallet} disabled={!newWallet.trim()}>
                    Guardar
                  </Button>
                  <Button variant="outline" onClick={() => setIsEditingWallet(false)}>
                    Cancelar
                  </Button>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <code className="flex-1 rounded-md bg-muted px-3 py-2 text-sm font-mono text-foreground break-all">
                  {entityProfile.solanaWallet || 'No configurada'}
                </code>
                {entityProfile.solanaWallet && (
                  <Button variant="outline" size="icon" onClick={handleCopyWallet}>
                    {copied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
                  </Button>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen pb-12">
      {/* Header */}
      <div className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-4">
            <Button 
              variant="ghost" 
              size="icon"
              onClick={() => setCurrentStep('dashboard')}
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div className="flex items-center gap-3">
              <Settings className="h-5 w-5 text-muted-foreground" />
              <h1 className="text-xl font-bold text-foreground">Configuración</h1>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto max-w-3xl px-4 py-8">
        {userType === 'startup' && renderStartupSettings()}
        {userType === 'angel' && renderInvestorSettings()}
        {(userType === 'public-entity' || 
          userType === 'private-entity' || 
          userType === 'public-private-entity' || 
          userType === 'accelerator') && renderEntitySettings()}
      </div>
    </div>
  )
}
