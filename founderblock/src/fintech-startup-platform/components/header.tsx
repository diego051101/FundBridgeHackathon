'use client'

import { useState, useEffect } from 'react'
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui'

import { useAppStore, UserType } from '@/lib/store'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { ChevronDown, Rocket, User, Building2, Landmark, Building, Zap, Settings, Home } from 'lucide-react'

const userTypeLabels: Record<NonNullable<UserType>, { label: string; icon: React.ReactNode }> = {
  startup: { label: 'Startup', icon: <Rocket className="h-4 w-4" /> },
  angel: { label: 'Inversionista Ángel', icon: <User className="h-4 w-4" /> },
  'public-entity': { label: 'Entidad Financiera Pública', icon: <Landmark className="h-4 w-4" /> },
  'private-entity': { label: 'Entidad Financiera Privada', icon: <Building2 className="h-4 w-4" /> },
  'public-private-entity': { label: 'Entidad Pública-Privada', icon: <Building className="h-4 w-4" /> },
  accelerator: { label: 'Aceleradora', icon: <Zap className="h-4 w-4" /> },
}

export function Header() {
  const { userType, setUserType, currentStep, setCurrentStep, reset } = useAppStore()
  
  // 1. Estado para saber si el componente ya se montó en el navegador
  const [mounted, setMounted] = useState(false)

  // 2. Efecto para confirmar el montaje en el cliente
  useEffect(() => {
    setMounted(true)
  }, [])

  const handleUserTypeChange = (type: NonNullable<UserType>) => {
    reset()
    setUserType(type)
  }

  const handleGoHome = () => {
    reset()
  }

  const handleGoSettings = () => {
    setCurrentStep('settings')
  }

  const handleGoDashboard = () => {
    setCurrentStep('dashboard')
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <button 
          onClick={handleGoHome}
          className="flex items-center gap-2 hover:opacity-80 transition-opacity"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
            <Rocket className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="text-xl font-bold text-foreground">FundBridge</span>
        </button>

        <div className="flex items-center gap-3">
          
          {/* 3. Renderizado condicional del botón de Solana */}
          {mounted ? (
            <WalletMultiButton />
          ) : (
            <div className="h-10 w-36 rounded-md bg-secondary/50 animate-pulse"></div>
          )}

          {userType && currentStep !== 'landing' && (
            <>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="gap-2">
                    {userTypeLabels[userType].icon}
                    <span className="hidden sm:inline">{userTypeLabels[userType].label}</span>
                    <ChevronDown className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  {Object.entries(userTypeLabels).map(([type, { label, icon }]) => (
                    <DropdownMenuItem
                      key={type}
                      onClick={() => handleUserTypeChange(type as NonNullable<UserType>)}
                      className="gap-2"
                    >
                      {icon}
                      {label}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              {(currentStep === 'dashboard' || currentStep === 'settings') && (
                <>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={handleGoDashboard}
                    className={currentStep === 'dashboard' ? 'bg-secondary' : ''}
                  >
                    <Home className="h-5 w-5" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={handleGoSettings}
                    className={currentStep === 'settings' ? 'bg-secondary' : ''}
                  >
                    <Settings className="h-5 w-5" />
                  </Button>
                </>
              )}
            </>
          )}
        </div>
      </div>
    </header>
  )
}