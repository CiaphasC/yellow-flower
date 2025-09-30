"use client"

import dynamic from "next/dynamic"

const FlowerField3D = dynamic(() => import("@/components/FlowerField3D"), {
  ssr: false,
  loading: () => <div className="absolute inset-0 bg-gradient-to-b from-yellow-100 to-amber-50" />,
})

export default function FlowerField3DClient() {
  return <FlowerField3D />
}
