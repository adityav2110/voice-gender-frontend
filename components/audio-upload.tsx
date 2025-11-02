"use client"

import type React from "react"

import { useRef } from "react"
import { Upload } from "lucide-react"

interface AudioUploadProps {
  onSubmit: (audioBlob: Blob) => void
}

export default function AudioUpload({ onSubmit }: AudioUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      onSubmit(file)
      // Reset input
      if (inputRef.current) {
        inputRef.current.value = ""
      }
    }
  }

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.currentTarget.classList.add("bg-blue-50", "border-blue-300")
  }

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.currentTarget.classList.remove("bg-blue-50", "border-blue-300")
  }

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.currentTarget.classList.remove("bg-blue-50", "border-blue-300")
    const file = e.dataTransfer.files?.[0]
    if (file && (file.type.startsWith("audio/") || file.name.endsWith(".mp3") || file.name.endsWith(".wav"))) {
      onSubmit(file)
    }
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <p className="text-sm text-slate-600 font-medium">Upload Audio File</p>
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        className="w-full p-8 border-2 border-dashed border-slate-300 rounded-lg cursor-pointer transition-colors hover:bg-slate-50 hover:border-blue-400"
      >
        <div className="flex flex-col items-center gap-3">
          <Upload className="w-6 h-6 text-blue-500" />
          <div className="text-center">
            <p className="text-sm font-medium text-slate-700">Drop your audio file here</p>
            <p className="text-xs text-slate-500">or click to browse</p>
          </div>
          <p className="text-xs text-slate-400">.mp3 or .wav</p>
        </div>
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="audio/*"
        onChange={handleFileChange}
        className="hidden"
        aria-label="Upload audio file"
      />
    </div>
  )
}
