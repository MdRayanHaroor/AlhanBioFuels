"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"
import { X, MessageSquare, Phone, Mail, FileText } from "lucide-react"

export function FloatingActionButton() {
  const [isOpen, setIsOpen] = useState(false)

  const toggleMenu = () => setIsOpen(!isOpen)

  const actions = [
    {
      icon: FileText,
      label: "Send Enquiry",
      href: "/enquiry",
      color: "bg-green-600 hover:bg-green-700",
    },
    {
      icon: Phone,
      label: "Contact Page",
      href: "/contact",
      color: "bg-blue-600 hover:bg-blue-700",
    },
    {
      icon: MessageSquare,
      label: "WhatsApp",
      href: "https://wa.me/919445993338",
      color: "bg-green-500 hover:bg-green-600",
      external: true,
    },
    {
      icon: Mail,
      label: "Email",
      href: "mailto:alhanbiofuels.finance@gmail.com",
      color: "bg-purple-600 hover:bg-purple-700",
      external: true,
    },
  ]

  return (
    <div className="fixed bottom-6 right-6 z-40 hidden md:block">
      {/* Action Items - now using hidden instead of opacity */}
      {isOpen && (
        <div className="flex flex-col gap-3 mb-4">
          {actions.map((action, index) => {
            const Icon = action.icon
            const ActionComponent = action.external ? "a" : Link

            return (
              <Card key={index} className="shadow-lg hover:shadow-xl transition-shadow ml-auto">
                <CardContent className="p-0">
                  <ActionComponent
                    href={action.href}
                    {...(action.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg text-white ${action.color} transition-colors whitespace-nowrap`}
                    onClick={() => setIsOpen(false)}
                  >
                    <Icon className="h-5 w-5" />
                    <span className="font-medium">{action.label}</span>
                  </ActionComponent>
                </CardContent>
              </Card>
            )
          })}
        </div>
      )}

      {/* Main Toggle Button */}
      <Button
        onClick={toggleMenu}
        size="lg"
        className={`w-14 h-14 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 ml-auto flex items-center justify-center ${
          isOpen ? "bg-red-600 hover:bg-red-700 rotate-45" : "bg-blue-600 hover:bg-blue-700 rotate-0"
        }`}
      >
        {isOpen ? (
          <X className="h-6 w-6" />
        ) : (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-6 w-6"
          >
            <circle cx="12" cy="12" r="10" />
            <path d="M12 16v-4" />
            <circle cx="12" cy="8" r="1" />
          </svg>
        )}
      </Button>
    </div>
  )
}
