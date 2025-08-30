"use client"

import Link from "next/link"
import { Button } from "./ui/button"
import { Trash2 } from "lucide-react"

export function Navbar() {
  return (
    <header className="w-full border-b bg-card">
      <div className="container mx-auto flex items-center justify-between p-4">
        <Link href="/" className="flex items-center gap-2 font-bold text-xl">
          <Trash2 className="h-6 w-6 text-primary" />
          <span>Clean-UG</span>
        </Link>
        <nav className="flex items-center gap-4">
          <Button variant="ghost" asChild>
            <Link href="/login">Login</Link>
          </Button>
          <Button asChild>
            <Link href="/signup">Sign Up</Link>
          </Button>
        </nav>
      </div>
    </header>
  )
}
