'use client'

import { useState, useEffect } from 'react'
import { useAppStore, StartupProfile } from '@/lib/store'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { ArrowRight, Rocket, Loader2 } from 'lucide-react'

// --- IMPORTACIONES DE SOLANA ---
import { useConnection, useWallet } from '@solana/wallet-adapter-react'
import { Transaction, TransactionInstruction, PublicKey } from '@solana/web3.js'

const industries = [
  'Fintech', 'Healthtech', 'Edtech', 'Agtech', 'Proptech', 
  'Logistics', 'E-commerce', 'SaaS', 'Cleantech', 'Foodtech', 
  'Biotech', 'AI/ML', 'IoT', 'Otro'
]

const regions = [
  'Chile', 'Argentina', 'Perú', 'Colombia', 'México', 
  'Brasil', 'Latinoamérica', 'Global'
]

const stages = [
  'Idea', 'Pre-seed', 'Seed', 'Serie A', 'Serie B+'
]

const investmentRanges = [
  { label: '$5,000 - $20,000', min: 5000, max: 20000 },
  { label: '$20,000 - $50,000', min: 20000, max: 50000 },
  { label: '$50,000 - $100,000', min: 50000, max: 100000 },
  { label: '$100,000 - $250,000', min: 100000, max: 250000 },
  { label: '$250,000 - $500,000', min: 250000, max: 500000 },
  { label: '$500,000 - $1,000,000', min: 500000, max: 1000000 },
  { label: '$1,000,000 - $5,000,000', min: 1000000, max: 5000000 },
  { label: 'Más de $5,000,000', min: 5000000, max: 10000000 },
]

export function StartupForm() {
  const { setStartupProfile, setCurrentStep } = useAppStore()
  
  // --- HOOKS DE SOLANA ---
  const { connection } = useConnection()
  const { publicKey, sendTransaction } = useWallet()
  const [isSigning, setIsSigning] = useState(false)

  const [formData, setFormData] = useState<Partial<StartupProfile>>({
    name: '',
    description: '',
    problem: '',
    solution: '',
    market: '',
    businessModel: '',
    team: '',
    traction: '',
    investmentMin: 0,
    investmentMax: 0,
    region: '',
    industry: '',
    stage: '',
    website: '',
    email: '',
    phone: '',
    solanaWallet: '',
  })

  // Auto-rellenar la wallet si Phantom está conectado
  useEffect(() => {
    if (publicKey) {
      setFormData((prev) => ({ ...prev, solanaWallet: publicKey.toBase58() }))
    }
  }, [publicKey])

  const handleChange = (field: keyof StartupProfile, value: string | number) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleInvestmentChange = (rangeIndex: string) => {
    const range = investmentRanges[parseInt(rangeIndex)]
    setFormData((prev) => ({
      ...prev,
      investmentMin: range.min,
      investmentMax: range.max,
    }))
  }

  const isFormValid = () => {
    return (
      formData.name &&
      formData.description &&
      formData.problem &&
      formData.solution &&
      formData.investmentMin &&
      formData.investmentMax &&
      formData.region &&
      formData.industry &&
      formData.stage &&
      formData.email &&
      formData.solanaWallet
    )
  }

  // --- LA MAGIA BLOCKCHAIN + NAVEGACIÓN ---
  // --- LA MAGIA BLOCKCHAIN + NAVEGACIÓN ---
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!publicKey) {
      alert("Por favor, conecta tu wallet de Phantom en el menú superior antes de registrarte.")
      return
    }

    if (isFormValid()) {
      try {
        setIsSigning(true)

        // 1. Preparamos el registro inmutable
        const memoText = `FundBridge Registry | Startup: ${formData.name} | Sector: ${formData.industry}`
        const memoProgramId = new PublicKey("MemoSq4gqABAXKb96qnH8TysNcWxMyWCqXgDLGmfcHr")
        
        const encodedMemo = new TextEncoder().encode(memoText)

        const instruction = new TransactionInstruction({
          keys: [{ pubkey: publicKey, isSigner: true, isWritable: true }],
          programId: memoProgramId,
          data: encodedMemo as any, // <-- ¡Este es el parche mágico!
        })

        const transaction = new Transaction().add(instruction)

        // 2. Pedimos firma a Phantom y enviamos a la red
        const signature = await sendTransaction(transaction, connection)
        
        // 3. LA VERIFICACIÓN ROBUSTA: Obtenemos el último bloque y esperamos la confirmación
        const latestBlockhash = await connection.getLatestBlockhash()
        
        const confirmation = await connection.confirmTransaction({
          signature: signature,
          blockhash: latestBlockhash.blockhash,
          lastValidBlockHeight: latestBlockhash.lastValidBlockHeight
        }, 'confirmed')

        // Si la red devuelve un error en el bloque, abortamos
        if (confirmation.value.err) {
          throw new Error("La transacción fue rechazada por la blockchain.")
        }

        console.log("¡Registro verificado en la red! Hash:", signature)

        // 4. FLUJO ORIGINAL: Guardamos en estado y avanzamos a validación
        // Solo llegamos aquí si la blockchain dijo "Sí, es válido"
        setStartupProfile(formData as StartupProfile)
        setCurrentStep('validating')

      } catch (error) {
        console.error("Error firmando o verificando:", error)
        alert("Transacción cancelada o fallida. Intenta nuevamente.")
      } finally {
        setIsSigning(false)
      }
    }
  }

  return (
    <div className="container mx-auto max-w-3xl px-4 py-12">
      <Card>
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-accent/10">
            <Rocket className="h-7 w-7 text-accent" />
          </div>
          <CardTitle className="text-2xl">Registro de Startup</CardTitle>
          <CardDescription>
            Completa el formulario para validar tu negocio con nuestra IA de forma inmutable
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Basic Info */}
            <div className="space-y-4">
              <h3 className="font-semibold text-foreground">Información Básica</h3>
              
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">Nombre de la Startup *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    placeholder="Ej: MiStartup"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="industry">Industria *</Label>
                  <Select onValueChange={(v) => handleChange('industry', v)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecciona una industria" />
                    </SelectTrigger>
                    <SelectContent>
                      {industries.map((ind) => (
                        <SelectItem key={ind} value={ind}>{ind}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Descripción breve de la startup *</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => handleChange('description', e.target.value)}
                  placeholder="Describe tu startup en 2-3 oraciones"
                  rows={3}
                  required
                />
              </div>
            </div>

            {/* Problem & Solution */}
            <div className="space-y-4">
              <h3 className="font-semibold text-foreground">Problema y Solución</h3>
              
              <div className="space-y-2">
                <Label htmlFor="problem">Problema que resuelves *</Label>
                <Textarea
                  id="problem"
                  value={formData.problem}
                  onChange={(e) => handleChange('problem', e.target.value)}
                  placeholder="¿Qué problema específico estás resolviendo?"
                  rows={3}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="solution">Tu solución *</Label>
                <Textarea
                  id="solution"
                  value={formData.solution}
                  onChange={(e) => handleChange('solution', e.target.value)}
                  placeholder="¿Cómo tu producto/servicio resuelve este problema?"
                  rows={3}
                  required
                />
              </div>
            </div>

            {/* Market & Business */}
            <div className="space-y-4">
              <h3 className="font-semibold text-foreground">Mercado y Modelo de Negocio</h3>
              
              <div className="space-y-2">
                <Label htmlFor="market">Mercado objetivo</Label>
                <Textarea
                  id="market"
                  value={formData.market}
                  onChange={(e) => handleChange('market', e.target.value)}
                  placeholder="¿Quiénes son tus clientes? ¿Cuál es el tamaño del mercado?"
                  rows={2}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="businessModel">Modelo de negocio</Label>
                <Textarea
                  id="businessModel"
                  value={formData.businessModel}
                  onChange={(e) => handleChange('businessModel', e.target.value)}
                  placeholder="¿Cómo genera ingresos tu startup?"
                  rows={2}
                />
              </div>
            </div>

            {/* Team & Traction */}
            <div className="space-y-4">
              <h3 className="font-semibold text-foreground">Equipo y Tracción</h3>
              
              <div className="space-y-2">
                <Label htmlFor="team">Equipo fundador</Label>
                <Textarea
                  id="team"
                  value={formData.team}
                  onChange={(e) => handleChange('team', e.target.value)}
                  placeholder="Describe brevemente a los fundadores y sus roles"
                  rows={2}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="traction">Tracción actual</Label>
                <Textarea
                  id="traction"
                  value={formData.traction}
                  onChange={(e) => handleChange('traction', e.target.value)}
                  placeholder="Usuarios, ventas, métricas relevantes..."
                  rows={2}
                />
              </div>
            </div>

            {/* Investment & Stage */}
            <div className="space-y-4">
              <h3 className="font-semibold text-foreground">Inversión Buscada</h3>
              
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label>Monto aproximado de inversión buscado *</Label>
                  <Select onValueChange={handleInvestmentChange}>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecciona un rango" />
                    </SelectTrigger>
                    <SelectContent>
                      {investmentRanges.map((range, idx) => (
                        <SelectItem key={idx} value={idx.toString()}>{range.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Etapa de la startup *</Label>
                  <Select onValueChange={(v) => handleChange('stage', v)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecciona una etapa" />
                    </SelectTrigger>
                    <SelectContent>
                      {stages.map((stage) => (
                        <SelectItem key={stage} value={stage}>{stage}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Región *</Label>
                <Select onValueChange={(v) => handleChange('region', v)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecciona una región" />
                  </SelectTrigger>
                  <SelectContent>
                    {regions.map((region) => (
                      <SelectItem key={region} value={region}>{region}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Contact Info */}
            <div className="space-y-4">
              <h3 className="font-semibold text-foreground">Información de Contacto</h3>
              
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="email">Email *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder="contacto@mistartup.com"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Teléfono</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    placeholder="+56 9 1234 5678"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="website">Sitio web</Label>
                <Input
                  id="website"
                  type="url"
                  value={formData.website}
                  onChange={(e) => handleChange('website', e.target.value)}
                  placeholder="https://www.mistartup.com"
                />
              </div>
            </div>

            {/* Solana Wallet */}
            <div className="space-y-4">
              <h3 className="font-semibold text-foreground">Wallet de Solana</h3>
              <div className="space-y-2">
                <Label htmlFor="solanaWallet">Dirección de Wallet Solana *</Label>
                <Input
                  id="solanaWallet"
                  value={formData.solanaWallet}
                  onChange={(e) => handleChange('solanaWallet', e.target.value)}
                  placeholder={publicKey ? "Wallet conectada" : "Conecta tu wallet arriba para autocompletar"}
                  required
                  readOnly={!!publicKey} // Si está conectado, no dejamos que lo edite a mano
                  className={publicKey ? "bg-accent/10 border-accent text-accent-foreground" : ""}
                />
                <p className="text-xs text-muted-foreground">
                  {publicKey 
                    ? "✓ Billetera verificada para el registro inmutable." 
                    : "Conecta tu billetera Phantom para firmar la validación."}
                </p>
              </div>
            </div>

            <Button
              type="submit"
              className="w-full"
              size="lg"
              disabled={!isFormValid() || isSigning}
            >
              {isSigning ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Firmando en Blockchain...
                </>
              ) : (
                <>
                  Validar mi negocio con IA y Blockchain
                  <ArrowRight className="ml-2 h-4 w-4" />
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}