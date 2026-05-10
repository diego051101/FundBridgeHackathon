'use client'

import { useState, useEffect } from 'react'
import { useAppStore, InvestorProfile } from '@/lib/store'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Checkbox } from '@/components/ui/checkbox'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { ArrowRight, User, Loader2 } from 'lucide-react'

// --- IMPORTACIONES DE SOLANA ---
import { useConnection, useWallet } from '@solana/wallet-adapter-react'
import { Transaction, TransactionInstruction, PublicKey } from '@solana/web3.js'

const industries = [
  'Fintech', 'Healthtech', 'Edtech', 'Agtech', 'Proptech', 
  'Logistics', 'E-commerce', 'SaaS', 'Cleantech', 'Foodtech', 
  'Biotech', 'AI/ML', 'IoT', 'Todas'
]

const regions = [
  'Chile', 'Argentina', 'Perú', 'Colombia', 'México', 
  'Brasil', 'Latinoamérica', 'Global'
]

const stages = [
  'Idea', 'Pre-seed', 'Seed', 'Serie A', 'Serie B+', 'Todas'
]

const investmentRanges = [
  { label: '$5,000 - $25,000', min: 5000, max: 25000 },
  { label: '$25,000 - $50,000', min: 25000, max: 50000 },
  { label: '$50,000 - $100,000', min: 50000, max: 100000 },
  { label: '$100,000 - $250,000', min: 100000, max: 250000 },
  { label: '$250,000 - $500,000', min: 250000, max: 500000 },
  { label: '$500,000 - $1,000,000', min: 500000, max: 1000000 },
  { label: 'Más de $1,000,000', min: 1000000, max: 10000000 },
]

export function InvestorForm() {
  const { setInvestorProfile, setCurrentStep } = useAppStore()
  
  // --- HOOKS DE SOLANA ---
  const { connection } = useConnection()
  const { publicKey, sendTransaction } = useWallet()
  const [isSigning, setIsSigning] = useState(false)

  const [formData, setFormData] = useState<Partial<InvestorProfile>>({
    name: '',
    email: '',
    phone: '',
    company: '',
    investmentMin: 0,
    investmentMax: 0,
    industries: [],
    regions: [],
    preferredStages: [],
    description: '',
    solanaWallet: '',
  })

  // Auto-rellenar la wallet si Phantom está conectado
  useEffect(() => {
    if (publicKey) {
      setFormData((prev) => ({ ...prev, solanaWallet: publicKey.toBase58() }))
    }
  }, [publicKey])

  const handleChange = (field: keyof InvestorProfile, value: string | number | string[]) => {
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

  const handleArrayToggle = (field: 'industries' | 'regions' | 'preferredStages', value: string) => {
    setFormData((prev) => {
      const currentArray = prev[field] || []
      const newArray = currentArray.includes(value)
        ? currentArray.filter((v) => v !== value)
        : [...currentArray, value]
      return { ...prev, [field]: newArray }
    })
  }

  const isFormValid = () => {
    return (
      formData.name &&
      formData.email &&
      formData.investmentMin &&
      formData.investmentMax &&
      (formData.industries?.length ?? 0) > 0 &&
      (formData.regions?.length ?? 0) > 0 &&
      formData.solanaWallet
    )
  }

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

        // 1. Preparamos el registro inmutable para el Inversionista
        const memoText = `FundBridge Registry | Angel Investor: ${formData.name} | Interest: ${formData.industries?.slice(0,2).join(', ')}`
        const memoProgramId = new PublicKey("MemoSq4gqABAXKb96qnH8TysNcWxMyWCqXgDLGmfcHr")
        
        const encodedMemo = new TextEncoder().encode(memoText)

        const instruction = new TransactionInstruction({
          keys: [{ pubkey: publicKey, isSigner: true, isWritable: true }],
          programId: memoProgramId,
          data: encodedMemo as any, // Parche para tipos de TypeScript
        })

        const transaction = new Transaction().add(instruction)

        // 2. Firma y envío
        const signature = await sendTransaction(transaction, connection)
        
        // 3. Verificación de bloque (Blockhash Check)
        const latestBlockhash = await connection.getLatestBlockhash()
        
        const confirmation = await connection.confirmTransaction({
          signature: signature,
          blockhash: latestBlockhash.blockhash,
          lastValidBlockHeight: latestBlockhash.lastValidBlockHeight
        }, 'confirmed')

        if (confirmation.value.err) {
          throw new Error("Transacción rechazada.")
        }

        console.log("Inversionista verificado. Hash:", signature)

        // 4. FLUJO ORIGINAL: Guardar y pasar al dashboard
        setInvestorProfile(formData as InvestorProfile)
        setCurrentStep('dashboard')

      } catch (error) {
        console.error("Error Web3:", error)
        alert("No se pudo completar el registro inmutable. Verifica tu saldo de Devnet.")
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
            <User className="h-7 w-7 text-accent" />
          </div>
          <CardTitle className="text-2xl">Registro de Inversionista Ángel</CardTitle>
          <CardDescription>
            Completa tu perfil e inscribe tu identidad en Solana para ver startups validadas
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Personal Info */}
            <div className="space-y-4">
              <h3 className="font-semibold text-foreground">Información Personal</h3>
              
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">Nombre completo *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    placeholder="Tu nombre"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="company">Empresa / Fondo (opcional)</Label>
                  <Input
                    id="company"
                    value={formData.company}
                    onChange={(e) => handleChange('company', e.target.value)}
                    placeholder="Nombre de tu empresa o fondo"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="email">Email *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder="tu@email.com"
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
            </div>

            {/* Investment Preferences */}
            <div className="space-y-4">
              <h3 className="font-semibold text-foreground">Preferencias de Inversión</h3>
              
              <div className="space-y-2">
                <Label>Cantidad disponible para invertir por startup *</Label>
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
                <Label>Industrias de interés *</Label>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {industries.map((industry) => (
                    <div key={industry} className="flex items-center space-x-2">
                      <Checkbox
                        id={`ind-${industry}`}
                        checked={formData.industries?.includes(industry)}
                        onCheckedChange={() => handleArrayToggle('industries', industry)}
                      />
                      <label
                        htmlFor={`ind-${industry}`}
                        className="text-sm font-medium leading-none"
                      >
                        {industry}
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label>Regiones de interés *</Label>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {regions.map((region) => (
                    <div key={region} className="flex items-center space-x-2">
                      <Checkbox
                        id={`reg-${region}`}
                        checked={formData.regions?.includes(region)}
                        onCheckedChange={() => handleArrayToggle('regions', region)}
                      />
                      <label
                        htmlFor={`reg-${region}`}
                        className="text-sm font-medium leading-none"
                      >
                        {region}
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label>Etapas preferidas</Label>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {stages.map((stage) => (
                    <div key={stage} className="flex items-center space-x-2">
                      <Checkbox
                        id={`stage-${stage}`}
                        checked={formData.preferredStages?.includes(stage)}
                        onCheckedChange={() => handleArrayToggle('preferredStages', stage)}
                      />
                      <label
                        htmlFor={`stage-${stage}`}
                        className="text-sm font-medium leading-none"
                      >
                        {stage}
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Additional Info */}
            <div className="space-y-4">
              <h3 className="font-semibold text-foreground">Información Adicional</h3>
              
              <div className="space-y-2">
                <Label htmlFor="description">Descripción / Tesis de inversión</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => handleChange('description', e.target.value)}
                  placeholder="¿Qué buscas en una startup?"
                  rows={4}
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
                  placeholder={publicKey ? "Cargada desde Phantom" : "Conecta tu wallet"}
                  required
                  readOnly={!!publicKey}
                  className={publicKey ? "bg-accent/10 border-accent" : ""}
                />
                <p className="text-xs text-muted-foreground">
                  {publicKey ? "✓ Wallet vinculada correctamente." : "Necesitas Phantom para firmar tu perfil."}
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
                  Registrando en Solana...
                </>
              ) : (
                <>
                  Ver startups disponibles ➔
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}