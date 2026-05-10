'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  Loader2,
  CheckCircle,
  Sparkles,
  TrendingUp,
  DollarSign,
  Target,
  ExternalLink,
  Shield,
  Zap,
  ArrowUpRight,
  Wallet,
  CircleDollarSign,
  Users,
  BarChart3
} from 'lucide-react'

interface Startup {
  id: string
  name: string
  sector: string
  amountRequested: string
  aiScore: number
  description: string
  traction: string
  team: string
  solanaWallet: string
}

const recommendedStartups: Startup[] = [
  {
    id: '1',
    name: 'EcoTech Solutions',
    sector: 'Energía Limpia',
    amountRequested: '$50,000 USD',
    aiScore: 92,
    description: 'Soluciones de energía solar para comunidades rurales con modelo de microfinanciamiento.',
    traction: '500 hogares conectados',
    team: 'Ex-Tesla, Ex-Enel',
    solanaWallet: '7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU',
  },
  {
    id: '2',
    name: 'FinBot AI',
    sector: 'Fintech',
    amountRequested: '$75,000 USD',
    aiScore: 88,
    description: 'Asistente financiero con IA para optimizar las finanzas de PYMES en LATAM.',
    traction: '2,000 usuarios activos',
    team: 'Ex-Nubank, PhD MIT',
    solanaWallet: '9aE2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU7xKX',
  },
  {
    id: '3',
    name: 'AgriSense',
    sector: 'Agtech',
    amountRequested: '$120,000 USD',
    aiScore: 85,
    description: 'IoT y machine learning para optimización de riego y predicción de cosechas.',
    traction: '100 hectáreas monitoreadas',
    team: 'Agrónomos + Data Scientists',
    solanaWallet: 'CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU7xKXtg2',
  },
  {
    id: '4',
    name: 'MediConnect',
    sector: 'Healthtech',
    amountRequested: '$90,000 USD',
    aiScore: 91,
    description: 'Telemedicina especializada para zonas rurales con diagnóstico asistido por IA.',
    traction: '5,000 consultas realizadas',
    team: 'Médicos + Ex-Amazon Health',
    solanaWallet: 'd97TXJSDpbD5jBkheTqA83TZRuJosgAsU7xKXtg2CW87',
  },
]

export function FunderDashboard() {
  const [processingAction, setProcessingAction] = useState<string>('')
  const [successMessage, setSuccessMessage] = useState<string>('')
  const [approvedStartups, setApprovedStartups] = useState<string[]>([])
  const [fundedStartups, setFundedStartups] = useState<string[]>([])

  const handleApprove = async (startupId: string, startupName: string) => {
    // TODO: Insertar Solana Memos aquí
    // 1. Conectar con Phantom wallet
    // 2. Crear transacción con memo de aprobación
    // 3. Firmar y enviar a la blockchain
    // 4. Registrar la aprobación on-chain
    
    setProcessingAction(`approve-${startupId}`)
    
    // Simulación de firma (3 segundos)
    await new Promise(resolve => setTimeout(resolve, 3000))
    
    setApprovedStartups([...approvedStartups, startupId])
    setProcessingAction('')
    setSuccessMessage(`¡${startupName} ha sido validada exitosamente en la blockchain!`)
    
    setTimeout(() => setSuccessMessage(''), 4000)
  }

  const handleInjectCapital = async (startupId: string, startupName: string) => {
    // TODO: Insertar Widget de LI.FI aquí
    // 1. Abrir el widget de LI.FI para cross-chain swap
    // 2. Permitir al usuario seleccionar el token de origen
    // 3. Configurar el destino (wallet Solana de la startup)
    // 4. Ejecutar la transferencia cross-chain
    // 5. Confirmar la transacción
    
    setProcessingAction(`inject-${startupId}`)
    
    // Simulación de apertura de pasarela (3 segundos)
    await new Promise(resolve => setTimeout(resolve, 3000))
    
    setFundedStartups([...fundedStartups, startupId])
    setProcessingAction('')
    setSuccessMessage(`¡Capital inyectado exitosamente a ${startupName}!`)
    
    setTimeout(() => setSuccessMessage(''), 4000)
  }

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-emerald-400'
    if (score >= 80) return 'text-blue-400'
    if (score >= 70) return 'text-amber-400'
    return 'text-slate-400'
  }

  const getScoreBg = (score: number) => {
    if (score >= 90) return 'bg-emerald-500/20 border-emerald-500/30'
    if (score >= 80) return 'bg-blue-500/20 border-blue-500/30'
    if (score >= 70) return 'bg-amber-500/20 border-amber-500/30'
    return 'bg-slate-500/20 border-slate-500/30'
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Success Alert */}
      {successMessage && (
        <div className="fixed left-1/2 top-4 z-50 -translate-x-1/2 transform">
          <div className="flex items-center gap-2 rounded-lg bg-emerald-500/90 px-6 py-3 text-white shadow-lg backdrop-blur-sm">
            <CheckCircle className="h-5 w-5" />
            <span className="font-medium">{successMessage}</span>
          </div>
        </div>
      )}

      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-[#9945FF] to-[#14F195]">
              <CircleDollarSign className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">FundBridge</h1>
              <p className="text-xs text-slate-400">Panel de Inversión Web3</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="hidden items-center gap-6 md:flex">
              <div className="text-center">
                <p className="text-2xl font-bold text-white">$2.5M</p>
                <p className="text-xs text-slate-400">Capital Disponible</p>
              </div>
              <div className="h-8 w-px bg-slate-700" />
              <div className="text-center">
                <p className="text-2xl font-bold text-emerald-400">12</p>
                <p className="text-xs text-slate-400">Startups Financiadas</p>
              </div>
            </div>
            <Button 
              variant="outline" 
              className="border-slate-700 bg-slate-800 text-white hover:bg-slate-700"
            >
              <Wallet className="mr-2 h-4 w-4" />
              Conectado
            </Button>
          </div>
        </div>
      </header>

      {/* Stats Bar */}
      <div className="border-b border-slate-800 bg-slate-900/30">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 py-4 md:grid-cols-4 md:px-8">
          <div className="flex items-center gap-3 rounded-lg bg-slate-800/50 p-3">
            <div className="rounded-lg bg-emerald-500/20 p-2">
              <TrendingUp className="h-5 w-5 text-emerald-400" />
            </div>
            <div>
              <p className="text-sm text-slate-400">ROI Promedio</p>
              <p className="text-lg font-bold text-white">+247%</p>
            </div>
          </div>
          <div className="flex items-center gap-3 rounded-lg bg-slate-800/50 p-3">
            <div className="rounded-lg bg-blue-500/20 p-2">
              <Users className="h-5 w-5 text-blue-400" />
            </div>
            <div>
              <p className="text-sm text-slate-400">Startups Validadas</p>
              <p className="text-lg font-bold text-white">156</p>
            </div>
          </div>
          <div className="flex items-center gap-3 rounded-lg bg-slate-800/50 p-3">
            <div className="rounded-lg bg-purple-500/20 p-2">
              <Sparkles className="h-5 w-5 text-purple-400" />
            </div>
            <div>
              <p className="text-sm text-slate-400">Score IA Promedio</p>
              <p className="text-lg font-bold text-white">84/100</p>
            </div>
          </div>
          <div className="flex items-center gap-3 rounded-lg bg-slate-800/50 p-3">
            <div className="rounded-lg bg-amber-500/20 p-2">
              <BarChart3 className="h-5 w-5 text-amber-400" />
            </div>
            <div>
              <p className="text-sm text-slate-400">Tasa de Éxito</p>
              <p className="text-lg font-bold text-white">78%</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-8 md:px-8">
        {/* Section Header */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="flex items-center gap-2 text-2xl font-bold text-white">
              <Sparkles className="h-6 w-6 text-purple-400" />
              Startups Recomendadas por IA
            </h2>
            <p className="mt-1 text-slate-400">
              Seleccionadas según tu tesis de inversión y validadas por nuestro agente de IA
            </p>
          </div>
          <Badge className="bg-purple-500/20 text-purple-300 border-purple-500/30">
            <Sparkles className="mr-1 h-3 w-3" />
            Powered by AI
          </Badge>
        </div>

        {/* Startup Cards Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {recommendedStartups.map((startup) => {
            const isApproved = approvedStartups.includes(startup.id)
            const isFunded = fundedStartups.includes(startup.id)
            const isApprovingThis = processingAction === `approve-${startup.id}`
            const isInjectingThis = processingAction === `inject-${startup.id}`
            
            return (
              <Card 
                key={startup.id} 
                className={`border-slate-700 bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-sm transition-all hover:border-slate-600 ${
                  isFunded ? 'ring-2 ring-emerald-500/50' : ''
                }`}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2 text-xl text-white">
                        {startup.name}
                        {isFunded && (
                          <Badge className="bg-emerald-500/20 text-emerald-300 border-emerald-500/30">
                            <CheckCircle className="mr-1 h-3 w-3" />
                            Financiada
                          </Badge>
                        )}
                      </CardTitle>
                      <CardDescription className="mt-1">
                        <Badge variant="secondary" className="bg-slate-700 text-slate-300">
                          {startup.sector}
                        </Badge>
                      </CardDescription>
                    </div>
                    
                    {/* AI Score */}
                    <div className={`rounded-xl border px-3 py-2 text-center ${getScoreBg(startup.aiScore)}`}>
                      <div className="flex items-center gap-1">
                        <Sparkles className={`h-4 w-4 ${getScoreColor(startup.aiScore)}`} />
                        <span className={`text-2xl font-bold ${getScoreColor(startup.aiScore)}`}>
                          {startup.aiScore}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400">Score IA</p>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <p className="text-sm text-slate-300">{startup.description}</p>
                  
                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-lg bg-slate-800/50 p-3">
                      <div className="flex items-center gap-2 text-slate-400">
                        <DollarSign className="h-4 w-4" />
                        <span className="text-xs">Monto Solicitado</span>
                      </div>
                      <p className="mt-1 font-semibold text-white">{startup.amountRequested}</p>
                    </div>
                    <div className="rounded-lg bg-slate-800/50 p-3">
                      <div className="flex items-center gap-2 text-slate-400">
                        <Target className="h-4 w-4" />
                        <span className="text-xs">Tracción</span>
                      </div>
                      <p className="mt-1 font-semibold text-white">{startup.traction}</p>
                    </div>
                  </div>

                  <div className="rounded-lg bg-slate-800/30 p-3">
                    <div className="flex items-center gap-2 text-slate-400">
                      <Users className="h-4 w-4" />
                      <span className="text-xs">Equipo</span>
                    </div>
                    <p className="mt-1 text-sm text-slate-300">{startup.team}</p>
                  </div>

                  {/* Wallet Address */}
                  <div className="flex items-center gap-2 rounded-lg bg-slate-900/50 px-3 py-2">
                    <Wallet className="h-4 w-4 text-slate-500" />
                    <code className="flex-1 truncate text-xs text-slate-400">
                      {startup.solanaWallet}
                    </code>
                    <a 
                      href={`https://solscan.io/account/${startup.solanaWallet}?cluster=devnet`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-500 hover:text-slate-300"
                    >
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3 pt-2">
                    <Button
                      variant="outline"
                      className={`flex-1 border-slate-600 transition-all ${
                        isApproved 
                          ? 'border-emerald-500/50 bg-emerald-500/10 text-emerald-400' 
                          : 'bg-slate-800 text-white hover:bg-slate-700'
                      }`}
                      onClick={() => handleApprove(startup.id, startup.name)}
                      disabled={isApproved || isApprovingThis || !!processingAction}
                    >
                      {isApprovingThis ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Firmando...
                        </>
                      ) : isApproved ? (
                        <>
                          <CheckCircle className="mr-2 h-4 w-4" />
                          Validada
                        </>
                      ) : (
                        <>
                          <Shield className="mr-2 h-4 w-4" />
                          Aprobar (Web3)
                        </>
                      )}
                    </Button>
                    
                    <Button
                      className={`flex-1 transition-all ${
                        isFunded
                          ? 'bg-emerald-600 text-white'
                          : 'bg-gradient-to-r from-[#9945FF] to-[#14F195] text-white hover:opacity-90'
                      }`}
                      onClick={() => handleInjectCapital(startup.id, startup.name)}
                      disabled={isFunded || isInjectingThis || !!processingAction}
                    >
                      {isInjectingThis ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Abriendo pasarela...
                        </>
                      ) : isFunded ? (
                        <>
                          <CheckCircle className="mr-2 h-4 w-4" />
                          Financiada
                        </>
                      ) : (
                        <>
                          <Zap className="mr-2 h-4 w-4" />
                          Inyectar Capital
                          <ArrowUpRight className="ml-1 h-4 w-4" />
                        </>
                      )}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Footer Info */}
        <div className="mt-8 rounded-lg border border-slate-800 bg-slate-900/30 p-4">
          <div className="flex items-start gap-3">
            <div className="rounded-lg bg-blue-500/20 p-2">
              <Shield className="h-5 w-5 text-blue-400" />
            </div>
            <div>
              <h3 className="font-semibold text-white">Transacciones Seguras</h3>
              <p className="mt-1 text-sm text-slate-400">
                Todas las aprobaciones y transferencias de capital se registran en la blockchain de Solana. 
                Las inyecciones de capital utilizan LI.FI para transferencias cross-chain optimizadas.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
