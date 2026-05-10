'use client'

import { useEffect, useState } from 'react'
import { useAppStore } from '@/lib/store'
import { Card, CardContent } from '@/components/ui/card'
import { Bot, CheckCircle, Sparkles } from 'lucide-react'

const validationSteps = [
  'Analizando problemática definida...',
  'Evaluando potencial de mercado...',
  'Verificando modelo de negocio...',
  'Analizando equipo fundador...',
  'Evaluando tracción y métricas...',
  'Generando reporte final...',
]

export function ValidationScreen() {
  const { setCurrentStep } = useAppStore()
  const [progress, setProgress] = useState(0)
  const [currentStepIndex, setCurrentStepIndex] = useState(0)
  const [isComplete, setIsComplete] = useState(false)

  useEffect(() => {
    const totalDuration = 20000 // 20 seconds
    const stepDuration = totalDuration / validationSteps.length
    const progressInterval = 100

    const progressTimer = setInterval(() => {
      setProgress((prev) => {
        const newProgress = prev + (100 / (totalDuration / progressInterval))
        return Math.min(newProgress, 100)
      })
    }, progressInterval)

    const stepTimer = setInterval(() => {
      setCurrentStepIndex((prev) => {
        if (prev < validationSteps.length - 1) {
          return prev + 1
        }
        return prev
      })
    }, stepDuration)

    const completeTimer = setTimeout(() => {
      setIsComplete(true)
      clearInterval(progressTimer)
      clearInterval(stepTimer)
    }, totalDuration)

    return () => {
      clearInterval(progressTimer)
      clearInterval(stepTimer)
      clearTimeout(completeTimer)
    }
  }, [])

  const handleContinue = () => {
    setCurrentStep('validated')
  }

  if (isComplete) {
    return (
      <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center px-4">
        <Card className="w-full max-w-lg">
          <CardContent className="flex flex-col items-center py-12 text-center">
            <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
              <CheckCircle className="h-10 w-10 text-green-600" />
            </div>
            <h2 className="mb-2 text-2xl font-bold text-foreground">
              ¡Felicitaciones!
            </h2>
            <p className="mb-2 text-lg font-medium text-accent">
              Tu negocio ha sido validado correctamente
            </p>
            <p className="mb-8 text-muted-foreground">
              Tu startup cumple con los criterios básicos para recibir inversión. 
              Ahora puedes acceder a nuestra red de inversionistas y fondos.
            </p>
            <div className="mb-8 flex items-center gap-2 rounded-full bg-green-50 px-4 py-2 text-sm font-medium text-green-700">
              <Sparkles className="h-4 w-4" />
              Sello de Calidad FundBridge
            </div>
            <button
              onClick={handleContinue}
              className="w-full rounded-lg bg-primary px-6 py-3 font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Ver inversionistas disponibles
            </button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center px-4">
      <Card className="w-full max-w-lg">
        <CardContent className="flex flex-col items-center py-12 text-center">
          <div className="relative mb-8">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-accent/10">
              <Bot className="h-10 w-10 text-accent" />
            </div>
            <div className="absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full bg-primary">
              <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
            </div>
          </div>
          
          <h2 className="mb-2 text-2xl font-bold text-foreground">
            Revisando tu negocio
          </h2>
          <p className="mb-8 text-muted-foreground">
            Nuestro agente de IA está analizando tu startup
          </p>

          {/* Progress Bar */}
          <div className="mb-6 w-full">
            <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
              <div
                className="h-full rounded-full bg-accent transition-all duration-100"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="mt-2 text-sm text-muted-foreground">
              {Math.round(progress)}% completado
            </p>
          </div>

          {/* Current Step */}
          <div className="flex items-center gap-2 rounded-lg bg-secondary px-4 py-3 text-sm">
            <div className="h-2 w-2 animate-pulse rounded-full bg-accent" />
            <span className="text-foreground">{validationSteps[currentStepIndex]}</span>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
