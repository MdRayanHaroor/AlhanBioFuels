"use client"

import { useState, useRef, useEffect } from "react"
import Link from "next/link"
import { Info, X, MessageSquare, Phone, Mail, FileText } from "lucide-react"

export function FloatingActionButton() {
  const [isOpen, setIsOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  const toggleMenu = () => setIsOpen(!isOpen)

  const actions = [
    {
      icon: FileText,
      label: "Send Enquiry",
      href: "/enquiry",
      bg: "bg-green-600 hover:bg-green-700",
    },
    {
      icon: Phone,
      label: "Contact Page",
      href: "/contact",
      bg: "bg-blue-600 hover:bg-blue-700",
    },
    {
      icon: MessageSquare,
      label: "WhatsApp",
      href: "https://wa.me/919445993338",
      bg: "bg-green-500 hover:bg-green-600",
      external: true,
    },
    {
      icon: Mail,
      label: "Email",
      href: "mailto:alhanbiofuels.finance@gmail.com",
      bg: "bg-purple-600 hover:bg-purple-700",
      external: true,
    },
  ]

  // 👇 Close menu on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false)
      }
    }

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside)
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [isOpen])

  return (
    <div
      ref={containerRef}
      className="fixed bottom-6 right-6 z-50 hidden md:flex flex-col items-end space-y-3"
    >
      {/* Action Buttons */}
      {isOpen && (
        <div className="flex flex-col items-end space-y-3 mb-2">
          {actions.map(({ icon: Icon, label, href, bg, external }, i) => {
            const Wrapper = external ? "a" : Link
            const props = external
              ? { href, target: "_blank", rel: "noopener noreferrer" }
              : { href }

            return (
              <Wrapper key={i} {...props}>
                <div
                  className={`flex items-center gap-3 px-4 py-2 rounded-lg shadow-md text-white ${bg} transition`}
                >
                  <Icon className="h-5 w-5" />
                  <span className="font-medium">{label}</span>
                </div>
              </Wrapper>
            )
          })}
        </div>
      )}

      {/* FAB Toggle Button */}
      <button
        onClick={toggleMenu}
        className={`w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition duration-300 ${
          isOpen
            ? "bg-red-600 hover:bg-red-700 rotate-45"
            : "bg-blue-600 hover:bg-blue-700 rotate-0"
        }`}
      >
        {isOpen ? (
          <X className="h-6 w-6 text-white" />
        ) : (
          <Info className="h-6 w-6 text-white" />
        )}
      </button>
    </div>
  )
}
