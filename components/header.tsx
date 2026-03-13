import Image from "next/image"
import Link from "next/link"

export function Header() {
  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-border bg-background/80 backdrop-blur-sm">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-3 transition-opacity hover:opacity-80">
          <Image
            src="/Logo.png"
            alt="Clube Comercial de Taquara"
            width={50}
            height={50}
            className="h-12 w-12 object-contain"
          />
          <div className="flex flex-col">
            <span className="text-sm font-semibold leading-tight">
              Clube Comercial
            </span>
            <span className="text-xs text-muted-foreground">de Taquara</span>
          </div>
        </Link>

        <nav className="flex items-center gap-6">
          <Link
            href="/"
            className="text-sm font-medium transition-colors hover:text-primary"
          >
            Início
          </Link>
          <Link
            href="/oportunidade"
            className="text-sm font-medium transition-colors hover:text-primary"
          >
            Oportunidade
          </Link>
        </nav>
      </div>
    </header>
  )
}

