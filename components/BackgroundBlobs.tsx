"use client"

export default function BackgroundBlobs() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      <div className="absolute top-20 left-10 w-96 h-96 bg-gradient-to-br from-yellow-300/40 to-amber-200/30 rounded-full blur-3xl animate-pulse-glow" />
      <div
        className="absolute top-1/3 right-20 w-80 h-80 bg-gradient-to-br from-amber-300/30 to-yellow-200/20 rounded-full blur-3xl animate-pulse-glow"
        style={{ animationDelay: "1s" }}
      />
      <div
        className="absolute bottom-20 left-1/4 w-72 h-72 bg-gradient-to-br from-yellow-200/50 to-amber-100/30 rounded-full blur-3xl animate-pulse-glow"
        style={{ animationDelay: "2s" }}
      />
      <div
        className="absolute bottom-1/3 right-1/3 w-64 h-64 bg-gradient-to-br from-green-200/20 to-yellow-100/20 rounded-full blur-3xl animate-pulse-glow"
        style={{ animationDelay: "0.5s" }}
      />
    </div>
  )
}
