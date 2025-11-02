"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function ImpostazioniPage() {
  const [settings, setSettings] = useState({
    notificationsEmail: true,
    notificationsPush: false,
    publicProfile: true,
    newsletter: true,
    privateMessages: true,
    showActivity: true,
  })

  const handleToggle = (key: string) => {
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  const handleSave = () => {
    console.log("Impostazioni salvate:", settings)
    alert("Impostazioni salvate con successo!")
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-2xl mx-auto px-4 py-8">
        <Link href="/profilo" className="flex items-center gap-2 text-primary hover:text-primary/80 mb-8">
          <ArrowLeft className="w-4 h-4" />
          Torna al profilo
        </Link>

        <Card className="p-8">
          <h1 className="text-3xl font-bold mb-8">Impostazioni</h1>

          <div className="mb-8 pb-8 border-b border-border">
            <h2 className="text-xl font-semibold mb-6">Notifiche</h2>
            <div className="space-y-4">
              {[
                {
                  key: "notificationsEmail",
                  label: "Email per nuove risposte",
                  description: "Ricevi email quando qualcuno risponde ai tuoi post",
                },
                {
                  key: "notificationsPush",
                  label: "Notifiche push",
                  description: "Ricevi notifiche push sul browser",
                },
                {
                  key: "newsletter",
                  label: "Newsletter settimanale",
                  description: "Ricevi un riepilogo settimanale dell'attività della classe",
                },
              ].map((notif) => (
                <label key={notif.key} className="flex items-start gap-4 p-3 rounded-lg hover:bg-muted cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings[notif.key as keyof typeof settings]}
                    onChange={() => handleToggle(notif.key)}
                    className="w-4 h-4 mt-1 rounded"
                  />
                  <div>
                    <p className="font-medium">{notif.label}</p>
                    <p className="text-sm text-foreground/60">{notif.description}</p>
                  </div>
                </label>
              ))}
            </div>
          </div>

          <div className="mb-8 pb-8 border-b border-border">
            <h2 className="text-xl font-semibold mb-6">Privacy</h2>
            <div className="space-y-4">
              {[
                {
                  key: "publicProfile",
                  label: "Profilo pubblico",
                  description: "Consenti agli altri di visualizzare il tuo profilo",
                },
                {
                  key: "privateMessages",
                  label: "Messaggi privati",
                  description: "Consenti ai compagni di mandarti messaggi privati",
                },
                {
                  key: "showActivity",
                  label: "Mostra attività",
                  description: "Mostra la tua attività recente agli altri",
                },
              ].map((privacy) => (
                <label
                  key={privacy.key}
                  className="flex items-start gap-4 p-3 rounded-lg hover:bg-muted cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={settings[privacy.key as keyof typeof settings]}
                    onChange={() => handleToggle(privacy.key)}
                    className="w-4 h-4 mt-1 rounded"
                  />
                  <div>
                    <p className="font-medium">{privacy.label}</p>
                    <p className="text-sm text-foreground/60">{privacy.description}</p>
                  </div>
                </label>
              ))}
            </div>
          </div>

          <div className="flex gap-4">
            <Button onClick={handleSave} className="bg-primary hover:bg-primary/90">
              Salva Impostazioni
            </Button>
            <Link href="/profilo">
              <Button variant="outline">Annulla</Button>
            </Link>
          </div>
        </Card>
      </div>
    </div>
  )
}
