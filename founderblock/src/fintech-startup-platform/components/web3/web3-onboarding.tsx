'use client'

import { useConnection, useWallet } from '@solana/wallet-adapter-react'
import { Transaction, TransactionInstruction, PublicKey } from '@solana/web3.js'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { 
  Rocket, 
  User, 
  Building2, 
  Landmark, 
  Building, 
  Zap,
  Loader2,
  CheckCircle,
  ExternalLink,
  Wallet
} from 'lucide-react'

type UserRole = 
  | 'startup' 
  | 'angel' 
  | 'public' 
  | 'private' 
  | 'public-private' 
  | 'accelerator'
  | null

const roles = [
  { 
    id: 'startup' as const, 
    label: 'Startup', 
    icon: Rocket, 
    description: 'Busco financiamiento',
    color: 'from-emerald-500 to-teal-500'
  },
  { 
    id: 'angel' as const, 
    label: 'Inversionista Ángel', 
    icon: User, 
    description: 'Invierto capital propio',
    color: 'from-blue-500 to-indigo-500'
  },
  { 
    id: 'public' as const, 
    label: 'Entidad Pública', 
    icon: Landmark, 
    description: 'CORFO, SERCOTEC, etc.',
    color: 'from-amber-500 to-orange-500'
  },
  { 
    id: 'private' as const, 
    label: 'Entidad Privada', 
    icon: Building2, 
    description: 'VC, Fondo de inversión',
    color: 'from-purple-500 to-pink-500'
  },
  { 
    id: 'public-private' as const, 
    label: 'Entidad Pública-Privada', 
    icon: Building, 
    description: 'Fondos mixtos',
    color: 'from-cyan-500 to-blue-500'
  },
  { 
    id: 'accelerator' as const, 
    label: 'Aceleradora', 
    icon: Zap, 
    description: 'Programa de aceleración',
    color: 'from-rose-500 to-red-500'
  },
]

export function Web3Onboarding() {
  const { connection } = useConnection()
  const { publicKey, sendTransaction } = useWallet()
  const [selectedRole, setSelectedRole] = useState<UserRole>(null)
  
  // Startup form state
  const [startupData, setStartupData] = useState({
    projectName: '',
    sector: '',
    amountToRaise: '',
  })
  
  // Funder form state (for all non-startup roles)
  const [funderData, setFunderData] = useState({
    entityName: '',
    investmentThesis: '',
    availableBudget: '',
  })
  
  // Web3 states
  const [isSigning, setIsSigning] = useState(false)
  const [txHash, setTxHash] = useState<string>('')

  const handleSubmit = async () => {
    if (!publicKey) {
      alert("Por favor, conecta tu billetera Phantom primero en la parte superior.");
      return;
    }

    setIsSigning(true)
    
    try {
      // 1. Armamos los datos según el rol
      const dataToSave = isStartup ? startupData : funderData;
      const payload = JSON.stringify({
        role: selectedRole,
        ...dataToSave,
        timestamp: Date.now()
      });

      // 2. Usamos el contrato oficial de Memos de Solana
      const memoProgramId = new PublicKey('MemoSq4gqABAXKb96qnH8TysNcWxMyWCqXgDLGmfcHr');
      
      // 3. Creamos la instrucción. (Usamos TextEncoder para evitar errores de Buffer en Next.js)
      const memoInstruction = new TransactionInstruction({
        keys: [{ pubkey: publicKey, isSigner: true, isWritable: true }],
        programId: memoProgramId,
        data: new TextEncoder().encode(payload),
      });

      // 4. Armamos y enviamos la transacción
      const transaction = new Transaction().add(memoInstruction);
      const signature = await sendTransaction(transaction, connection);
      
      // 5. Esperamos que la red la confirme
      await connection.confirmTransaction(signature, 'processed');
      
      // ¡Éxito!
      setTxHash(signature);
    } catch (error) {
      console.error("Error en la transacción:", error);
      alert("La transacción fue cancelada o falló.");
    } finally {
      setIsSigning(false)
    }
  }

  const isStartup = selectedRole === 'startup'
  const isFunder = selectedRole && selectedRole !== 'startup'

  const isFormValid = () => {
    if (isStartup) {
      return startupData.projectName && startupData.sector && startupData.amountToRaise
    }
    if (isFunder) {
      return funderData.entityName && funderData.investmentThesis && funderData.availableBudget
    }
    return false
  }

  // Success state - show confirmation card
  if (txHash) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
        <Card className="w-full max-w-md border-green-500/50 bg-gradient-to-br from-green-900/40 to-emerald-900/40 backdrop-blur-sm">
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-500/20">
              <CheckCircle className="h-10 w-10 text-green-400" />
            </div>
            <CardTitle className="text-2xl text-green-400">
              ¡Perfil Creado!
            </CardTitle>
            <CardDescription className="text-green-200/70">
              Tu identidad ha sido registrada exitosamente en la blockchain de Solana
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-lg bg-slate-800/50 p-4">
              <p className="mb-2 text-xs font-medium uppercase tracking-wider text-slate-400">
                Transaction Hash
              </p>
              <p className="break-all font-mono text-sm text-green-300">
                {txHash}
              </p>
            </div>
            
            <a
              href={`https://solscan.io/tx/${txHash}?cluster=devnet`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#9945FF] to-[#14F195] px-4 py-3 font-semibold text-white transition-all hover:opacity-90"
            >
              <ExternalLink className="h-4 w-4" />
              Ver en Solscan
            </a>

            <Button 
              variant="outline" 
              className="w-full border-slate-600 text-slate-300 hover:bg-slate-800"
              onClick={() => {
                setTxHash('')
                setSelectedRole(null)
                setStartupData({ projectName: '', sector: '', amountToRaise: '' })
                setFunderData({ entityName: '', investmentThesis: '', availableBudget: '' })
              }}
            >
              Registrar otra identidad
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4 md:p-8">
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <div className="mb-8 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#9945FF]/20 to-[#14F195]/20 px-4 py-2 text-sm font-medium text-[#14F195]">
            <Wallet className="h-4 w-4" />
            Registro Web3
          </div>
          <h1 className="mb-2 text-3xl font-bold text-white md:text-4xl">
            Registra tu Identidad en Blockchain
          </h1>
          <p className="text-lg text-slate-400">
            Crea tu perfil verificado en Solana para acceder al ecosistema de inversión
          </p>
        </div>

        {/* Role Selector */}
        <div className="mb-8">
          <h2 className="mb-4 text-center text-lg font-semibold text-slate-300">
            Selecciona tu perfil
          </h2>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
            {roles.map((role) => {
              const Icon = role.icon
              const isSelected = selectedRole === role.id
              return (
                <button
                  key={role.id}
                  onClick={() => setSelectedRole(role.id)}
                  className={`group relative flex flex-col items-center gap-2 rounded-xl border-2 p-4 transition-all ${
                    isSelected
                      ? 'border-transparent bg-gradient-to-br ' + role.color + ' text-white shadow-lg shadow-slate-900/50'
                      : 'border-slate-700 bg-slate-800/50 text-slate-400 hover:border-slate-600 hover:bg-slate-800'
                  }`}
                >
                  <div className={`rounded-lg p-2 ${isSelected ? 'bg-white/20' : 'bg-slate-700'}`}>
                    <Icon className={`h-6 w-6 ${isSelected ? 'text-white' : 'text-slate-400 group-hover:text-slate-300'}`} />
                  </div>
                  <span className={`text-xs font-medium text-center ${isSelected ? 'text-white' : 'text-slate-400'}`}>
                    {role.label}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Conditional Forms */}
        {selectedRole && (
          <Card className="border-slate-700 bg-slate-800/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-white">
                {isStartup ? 'Información de tu Startup' : 'Información de tu Entidad'}
              </CardTitle>
              <CardDescription className="text-slate-400">
                {isStartup 
                  ? 'Completa los datos de tu proyecto para registrarlo en la blockchain'
                  : 'Define tu tesis de inversión para conectar con startups validadas'
                }
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {isStartup ? (
                // Startup Form
                <>
                  <div className="space-y-2">
                    <Label htmlFor="projectName" className="text-slate-300">
                      Nombre del Proyecto *
                    </Label>
                    <Input
                      id="projectName"
                      value={startupData.projectName}
                      onChange={(e) => setStartupData({ ...startupData, projectName: e.target.value })}
                      placeholder="Ej: EcoTech Solutions"
                      className="border-slate-600 bg-slate-900/50 text-white placeholder:text-slate-500"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="sector" className="text-slate-300">
                      Sector *
                    </Label>
                    <Input
                      id="sector"
                      value={startupData.sector}
                      onChange={(e) => setStartupData({ ...startupData, sector: e.target.value })}
                      placeholder="Ej: Fintech, Healthtech, Cleantech..."
                      className="border-slate-600 bg-slate-900/50 text-white placeholder:text-slate-500"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="amountToRaise" className="text-slate-300">
                      Monto a Levantar (USD) *
                    </Label>
                    <Input
                      id="amountToRaise"
                      type="number"
                      value={startupData.amountToRaise}
                      onChange={(e) => setStartupData({ ...startupData, amountToRaise: e.target.value })}
                      placeholder="Ej: 100000"
                      className="border-slate-600 bg-slate-900/50 text-white placeholder:text-slate-500"
                    />
                  </div>
                </>
              ) : (
                // Funder Form (for all non-startup roles)
                <>
                  <div className="space-y-2">
                    <Label htmlFor="entityName" className="text-slate-300">
                      Nombre de la Entidad *
                    </Label>
                    <Input
                      id="entityName"
                      value={funderData.entityName}
                      onChange={(e) => setFunderData({ ...funderData, entityName: e.target.value })}
                      placeholder="Ej: Fondo de Innovación XYZ"
                      className="border-slate-600 bg-slate-900/50 text-white placeholder:text-slate-500"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="investmentThesis" className="text-slate-300">
                      Tesis de Inversión *
                    </Label>
                    <Textarea
                      id="investmentThesis"
                      value={funderData.investmentThesis}
                      onChange={(e) => setFunderData({ ...funderData, investmentThesis: e.target.value })}
                      placeholder="Ej: Buscamos proyectos de IA aplicada a sustentabilidad con potencial de escalar en LATAM..."
                      rows={4}
                      className="border-slate-600 bg-slate-900/50 text-white placeholder:text-slate-500"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="availableBudget" className="text-slate-300">
                      Presupuesto Disponible (USD) *
                    </Label>
                    <Input
                      id="availableBudget"
                      type="number"
                      value={funderData.availableBudget}
                      onChange={(e) => setFunderData({ ...funderData, availableBudget: e.target.value })}
                      placeholder="Ej: 500000"
                      className="border-slate-600 bg-slate-900/50 text-white placeholder:text-slate-500"
                    />
                  </div>
                </>
              )}

              {/* Submit Button */}
              <Button
                onClick={handleSubmit}
                disabled={!isFormValid() || isSigning}
                className="w-full bg-gradient-to-r from-[#9945FF] to-[#14F195] py-6 text-lg font-semibold text-white transition-all hover:opacity-90 disabled:opacity-50"
              >
                {isSigning ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Firmando con Phantom...
                  </>
                ) : (
                  <>
                    <Wallet className="mr-2 h-5 w-5" />
                    Registrar Identidad en Blockchain
                  </>
                )}
              </Button>

              <p className="text-center text-xs text-slate-500">
                Al registrarte, tu información será almacenada de forma segura en la red de Solana
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
