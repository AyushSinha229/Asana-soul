import Link from "next/link"
import { Instagram, Facebook, Twitter } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-foreground text-primary-foreground">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          {/* Logo */}
          <Link href="/" className="font-serif text-xl tracking-widest font-medium">
            ASANA SOUL
          </Link>

          {/* Links */}
          <div className="flex items-center gap-8">
            <Link href="/about" className="text-sm tracking-wide text-primary-foreground/80 hover:text-primary-foreground transition-colors">
              About
            </Link>
            <Link href="/contact" className="text-sm tracking-wide text-primary-foreground/80 hover:text-primary-foreground transition-colors">
              Contact
            </Link>
            <Link href="/privacy" className="text-sm tracking-wide text-primary-foreground/80 hover:text-primary-foreground transition-colors">
              Privacy
            </Link>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-4">
            <a 
              href="https://instagram.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-2 text-primary-foreground/80 hover:text-primary-foreground transition-colors"
              aria-label="Instagram"
            >
              <Instagram className="h-5 w-5" />
            </a>
            <a 
              href="https://facebook.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-2 text-primary-foreground/80 hover:text-primary-foreground transition-colors"
              aria-label="Facebook"
            >
              <Facebook className="h-5 w-5" />
            </a>
            <a 
              href="https://twitter.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-2 text-primary-foreground/80 hover:text-primary-foreground transition-colors"
              aria-label="Twitter"
            >
              <Twitter className="h-5 w-5" />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-primary-foreground/20 text-center">
          <p className="text-sm text-primary-foreground/60">
            &copy; {new Date().getFullYear()} Asana Soul. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
