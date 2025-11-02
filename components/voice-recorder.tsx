"use client"

import { useState, useRef } from "react"
import { Mic } from "lucide-react"

interface VoiceRecorderProps {
  onSubmit: (audioBlob: Blob) => void
}

export default function VoiceRecorder({ onSubmit }: VoiceRecorderProps) {
  const [isRecording, setIsRecording] = useState(false)
  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const chunksRef = useRef<BlobPart[]>([])

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const mediaRecorder = new MediaRecorder(stream)
      mediaRecorderRef.current = mediaRecorder
      chunksRef.current = []

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          chunksRef.current.push(e.data)
        }
      }

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(chunksRef.current, { type: "audio/wav" })
        stream.getTracks().forEach((track) => track.stop())
        onSubmit(audioBlob)
      }

      mediaRecorder.start()
      setIsRecording(true)
    } catch (error) {
      console.error("Error accessing microphone:", error)
    }
  }

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop()
      setIsRecording(false)
    }
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <p className="text-sm text-slate-600 font-medium">Record Voice in Real Time</p>
      <button
        onClick={isRecording ? stopRecording : startRecording}
        className={`relative w-20 h-20 rounded-full flex items-center justify-center transition-all ${
          isRecording
            ? "bg-red-500 shadow-lg shadow-red-500/50 hover:bg-red-600"
            : "bg-blue-500 hover:bg-blue-600 shadow-md hover:shadow-lg"
        }`}
      >
        <Mic className="w-8 h-8 text-white" />
        {isRecording && (
          <>
            <div className="absolute inset-0 rounded-full border-4 border-red-500 opacity-25 animate-pulse" />
            <div className="absolute inset-0 rounded-full border-2 border-red-500 opacity-10 animate-ping" />
          </>
        )}
      </button>
      <p className="text-xs text-slate-500">{isRecording ? "Click to stop recording" : "Click to start recording"}</p>
    </div>
  )
}
