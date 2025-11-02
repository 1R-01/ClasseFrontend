"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Bell, Trash2, Check } from "lucide-react"

const notifications = [
  {
    id: 1,
    type: "risposta",
    title: "Nuova risposta al tuo post",
    message: "Sofia ha risposto alla tua domanda su 'Come preparare la relazione?'",
    author: "Sofia R.",
    timestamp: "2 minuti fa",
    read: false,
  },
  {
    id: 2,
    type: "progetto",
    title: "Milestone raggiunta",
    message: "Il team ha completato la milestone 1 del progetto Robotica",
    author: "Team Robotica",
    timestamp: "1 ora fa",
    read: false,
  },
  {
    id: 3,
    type: "appunto",
    title: "Nuovo materiale disponibile",
    message: "Prof. Rossi ha caricato nuovi appunti su 'Fotosintesi'",
    author: "Prof. Rossi",
    timestamp: "3 ore fa",
    read: true,
  },
  {
    id: 4,
    type: "quiz",
    title: "Nuovo quiz disponibile",
    message: "Un nuovo quiz di matematica è disponibile per il completamento",
    author: "Portale",
    timestamp: "1 giorno fa",
    read: true,
  },
  {
    id: 5,
    type: "badge",
    title: "Badge sbloccato",
    message: "Hai sbloccato il badge 'Contributore Attivo' con 50 contributi!",
    author: "Sistema",
    timestamp: "2 giorni fa",
    read: true,
  },
]

export default function NotifichePage() {
  const [notificationList, setNotificationList] = useState(notifications)

  const markAsRead = (id: number) => {
    setNotificationList(notificationList.map((n) => (n.id === id ? { ...n, read: true } : n)))
  }

  const deleteNotification = (id: number) => {
    setNotificationList(notificationList.filter((n) => n.id !== id))
  }

  const markAllAsRead = () => {
    setNotificationList(notificationList.map((n) => ({ ...n, read: true })))
  }

  const unreadCount = notificationList.filter((n) => !n.read).length

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-3">
            <Bell className="w-8 h-8 text-primary" />
            <div>
              <h1 className="text-3xl font-bold">Notifiche</h1>
              <p className="text-foreground/60">{unreadCount} non lette</p>
            </div>
          </div>
          {unreadCount > 0 && (
            <Button onClick={markAllAsRead} variant="outline" size="sm">
              <Check className="w-4 h-4 mr-2" />
              Segna tutto come letto
            </Button>
          )}
        </div>

        <div className="space-y-4">
          {notificationList.length > 0 ? (
            notificationList.map((notification) => (
              <Card
                key={notification.id}
                className={`p-6 hover:shadow-md transition-all cursor-pointer border-l-4 ${
                  !notification.read ? "border-l-primary bg-primary/5 border border-primary/20" : "border-l-border"
                }`}
              >
                <div className="flex justify-between items-start gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="font-semibold text-lg">{notification.title}</h3>
                      {!notification.read && <span className="inline-block w-2 h-2 bg-primary rounded-full"></span>}
                    </div>
                    <p className="text-foreground/70 mb-3">{notification.message}</p>
                    <div className="flex gap-4 text-sm text-foreground/60">
                      <span>{notification.author}</span>
                      <span>{notification.timestamp}</span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    {!notification.read && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => markAsRead(notification.id)}
                        title="Segna come letto"
                      >
                        <Check className="w-4 h-4" />
                      </Button>
                    )}
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => deleteNotification(notification.id)}
                      title="Elimina"
                      className="text-destructive hover:text-destructive"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))
          ) : (
            <Card className="p-12 text-center">
              <Bell className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-foreground/60 text-lg">Nessuna notifica</p>
              <p className="text-foreground/40">Tutte le tue notifiche sono state eliminate</p>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
