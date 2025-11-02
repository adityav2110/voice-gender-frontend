"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import VoiceRecorder from "@/components/voice-recorder"
import AudioUpload from "@/components/audio-upload"
import ResultDisplay from "@/components/result-display"
import Footer from "@/components/footer"

type PredictionResult = {
  gender: "Male" | "Female"
  confidence?: number
}

export default function Home() {
  const [result, setResult] = useState<PredictionResult | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleAudioSubmit = async (audioBlob: Blob) => {
    setIsLoading(true)
    setError(null)
    setResult(null)

    try {
  const formData = new FormData()
  formData.append("file", audioBlob, "audio.wav")

  const API_URL = process.env.NEXT_PUBLIC_API_URL
  
  const response = await fetch(`${API_URL}/predict`, {
    method: "POST",
    body: formData,
  })

  if (!response.ok) {
    throw new Error("Failed to predict gender")
  }

  const data = await response.json()
  setResult({
    gender: data.gender || data.prediction,
    confidence: data.confidence,
  })
} catch (err) {
  setError(err instanceof Error ? err.message : "An error occurred")
} finally {
  setIsLoading(false)
}
  }

  return (
    <>
      <div className="animated-bg">
        <div className="wave-container">
          <div className="wave" />
          <div className="wave" />
          <div className="wave" />
        </div>
      </div>

      <header className="fixed top-0 left-0 right-0 z-20 p-6 pb-0 content-wrapper">
        <h1 className="text-4xl font-bold text-foreground mb-1">Voice Gender Classifier</h1>
        <p className="text-muted-foreground max-w-2xl mb-2">
          Harness the power of advanced AI to instantly classify voice gender from audio samples. Simply record or
          upload your audio, and our intelligent model will analyze acoustic patterns to provide accurate gender
          predictions with confidence scores.
        </p>
      </header>

      <main className="min-h-screen bg-transparent flex flex-col items-center justify-center p-4 content-wrapper pt-0 pb-80">
        <div className="w-full">
          <Card className="w-full max-w-4xl shadow-2xl border-border/50 mx-auto">
            <div className="p-8">
              {!result && !isLoading && (
                <div className="flex flex-col md:flex-row gap-6 items-center justify-center">
                  {/* Record Voice Section */}
                  <div className="flex-1">
                    <h2 className="text-lg font-semibold text-foreground mb-4">Record Voice</h2>
                    <VoiceRecorder onSubmit={handleAudioSubmit} />
                  </div>

                  {/* Divider */}
                  <div className="hidden md:flex items-center gap-3 my-auto">
                    <div className="w-px h-24 bg-border" />
                    <span className="text-xs text-muted-foreground font-medium whitespace-nowrap">or</span>
                    <div className="w-px h-24 bg-border" />
                  </div>

                  {/* Upload Audio Section */}
                  <div className="flex-1">
                    <h2 className="text-lg font-semibold text-foreground mb-4">Upload Audio</h2>
                    <AudioUpload onSubmit={handleAudioSubmit} />
                  </div>
                </div>
              )}

              {/* Error Message */}
              {error && (
                <div className="p-4 bg-destructive/10 text-destructive text-sm rounded-lg border border-destructive/30 mt-6">
                  {error}
                </div>
              )}

              {/* Loading State */}
              {isLoading && (
                <div className="flex flex-col items-center justify-center py-12 gap-4">
                  <div className="relative w-12 h-12">
                    <div className="absolute inset-0 rounded-full border-4 border-muted" />
                    <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-primary animate-spin" />
                  </div>
                  <p className="text-muted-foreground text-sm font-medium">Analyzing voice…</p>
                </div>
              )}

              {/* Result Display */}
              {result && (
                <div className="space-y-6">
                  <ResultDisplay gender={result.gender} confidence={result.confidence} />
                  <Button
                    onClick={() => {
                      setResult(null)
                      setError(null)
                    }}
                    variant="outline"
                    className="w-full"
                  >
                    Analyze Another
                  </Button>
                </div>
              )}
            </div>
          </Card>
        </div>
      </main>

      <Footer />
    </>
  )
}
