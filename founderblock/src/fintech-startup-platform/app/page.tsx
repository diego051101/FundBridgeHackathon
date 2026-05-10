'use client'

import { useAppStore } from '@/lib/store'
import { Header } from '@/components/header'
import { Landing } from '@/components/landing'
import { SettingsPage } from '@/components/settings-page'
import { FunderDashboard } from '@/components/web3/funder-dashboard'

// Importaciones de tus formularios originales
import { StartupForm } from '@/components/forms/startup-form'
import { InvestorForm } from '@/components/forms/investor-form'
import { EntityForm } from '@/components/forms/entity-form'

// Importaciones de tus dashboards y pantallas
import { StartupDashboard } from '@/components/dashboards/startup-dashboard'
import { ValidationScreen } from '@/components/validation-screen'

export default function Home() {
  const { userType, currentStep, setCurrentStep } = useAppStore()

  const renderContent = () => {
    if (currentStep === 'landing' || !userType) {
      return <Landing />
    }

    if (currentStep === 'settings') {
      return <SettingsPage />
    }
    
    // AQUÍ ESTÁ LA MAGIA: El tráfico ahora se dirige al formulario correcto
    if (currentStep === 'form') {
      if (userType === 'startup') {
        return <StartupForm />
      }
      if (userType === 'angel') {
        return <InvestorForm />
      }
      // Le pasamos el tipo de usuario al formulario de entidad para que sepa cuál mostrar
      return <EntityForm entityType={userType as any} />
    }

    if (currentStep === 'dashboard') {
      if (userType === 'startup') {
        return <StartupDashboard />
      } else {
        return <FunderDashboard />
      }
    }

    if (currentStep === 'validating' || currentStep === 'validated') {
      if (currentStep === 'validated') {
        setTimeout(() => setCurrentStep('dashboard'), 0)
      }
      return <ValidationScreen />
    }

    return <Landing />
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>{renderContent()}</main>
    </div>
  )
}