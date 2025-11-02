type ResultDisplayProps = {
  gender: "Male" | "Female"
  confidence?: number
}

export default function ResultDisplay({ gender, confidence }: ResultDisplayProps) {
  const isMale = gender === "Male"
  const bgColor = isMale ? "bg-blue-50" : "bg-pink-50"
  const textColor = isMale ? "text-blue-600" : "text-pink-600"
  const borderColor = isMale ? "border-blue-200" : "border-pink-200"
  const accentColor = isMale ? "text-blue-500" : "text-pink-500"

  return (
    <div className={`p-6 rounded-lg border-2 ${borderColor} ${bgColor}`}>
      <p className="text-sm text-slate-600 text-center mb-2">Prediction Result</p>
      <p className={`text-4xl font-bold text-center ${textColor}`}>{gender}</p>
      {confidence && (
        <div className="mt-4 pt-4 border-t border-slate-200">
          <p className="text-xs text-slate-600 text-center mb-2">Confidence</p>
          <div className="w-full bg-slate-200 rounded-full h-2">
            <div
              className={`h-2 rounded-full transition-all ${isMale ? "bg-blue-500" : "bg-pink-500"}`}
              style={{ width: `${Math.min(confidence * 100, 100)}%` }}
            />
          </div>
          <p className={`text-xs font-medium text-center mt-2 ${accentColor}`}>{(confidence * 100).toFixed(1)}%</p>
        </div>
      )}
    </div>
  )
}
