import { siteData } from "@/data/data"

export default function Footer() {
  const { madeWith, copyright } = siteData.footer

  return (
    <footer className="relative bg-gradient-to-t from-yellow-100 to-transparent py-12">
      <div className="container mx-auto px-4 text-center">
        <p className="text-gray-600 text-sm">{madeWith}</p>
        <p className="text-gray-500 text-xs mt-2">
          © {new Date().getFullYear()} - {copyright}
        </p>
      </div>
    </footer>
  )
}
