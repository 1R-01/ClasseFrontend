"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Award, Edit, LogOut, Settings, Trophy, TrendingUp, Star, BookOpen } from "lucide-react"

export default function UtenteProfilePage() {
  const [isEditingProfile, setIsEditingProfile] = useState(false)

  // Mock user data
  const userData = {
    name: "Marco Rossi",
    role: "Studente",
    className: "1R",
    joinDate: "Settembre 2024",
    bio: "Appassionato di tecnologia e matematica",
    avatar: "🎓",
    email: "marco.rossi@school.it",
    xp: 1240,
    level: 8,
    streak: 12,
    contributions: 42,
  }

  const badges = [
    { name: "Contributore Attivo", icon: "⭐", date: "Nov 2024" },
    { name: "Esperto di Matematica", icon: "🧮", date: "Ott 2024" },
    { name: "Mentore", icon: "👨‍🏫", date: "Set 2024" },
    { name: "Prima Discussione", icon: "💬", date: "Set 2024" },
  ]

  const recentActivity = [
    { type: "exercise", title: "Quiz completato: Equazioni di secondo grado", date: "2 ore fa", xp: 50 },
    { type: "note", title: "Appunto caricato: Fotosintesi", date: "5 ore fa", xp: 30 },
    { type: "discussion", title: "Risposta in forum: Laboratorio", date: "1 giorno fa", xp: 20 },
    { type: "project", title: "Milestone raggiunto: Robotica", date: "2 giorni fa", xp: 100 },
  ]

  const achievements = [
    { title: "Primo Passo", description: "Completa il primo esercizio", progress: 100 },
    { title: "Studente Diligente", description: "Raggiungi 500 XP", progress: 75 },
    { title: "Esperto Globale", description: "Raggiungi livello 10", progress: 40 },
    { title: "Socievole", description: "Rispondi a 50 discussioni", progress: 85 },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Profile Header */}
        <div className="mb-8">
          <Card className="p-8 bg-gradient-to-br from-primary/10 to-secondary/10 border-primary/20">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              <div className="flex items-start gap-6">
                <div className="text-8xl">{userData.avatar}</div>
                <div>
                  <h1 className="text-4xl font-bold mb-2">{userData.name}</h1>
                  <p className="text-foreground/70 mb-4">{userData.bio}</p>
                  <div className="flex flex-wrap gap-4 text-sm">
                    <div>
                      <span className="text-foreground/60">Classe: </span>
                      <span className="font-semibold">{userData.className}</span>
                    </div>
                    <div>
                      <span className="text-foreground/60">Membro da: </span>
                      <span className="font-semibold">{userData.joinDate}</span>
                    </div>
                    <div>
                      <span className="text-foreground/60">Email: </span>
                      <span className="font-semibold">{userData.email}</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <Button className="gap-2 bg-primary hover:bg-primary/90">
                  <Edit className="w-4 h-4" />
                  Modifica Profilo
                </Button>
                <Button variant="outline" className="gap-2 bg-transparent">
                  <Settings className="w-4 h-4" />
                  Impostazioni
                </Button>
                <Button variant="destructive" className="gap-2">
                  <LogOut className="w-4 h-4" />
                  Logout
                </Button>
              </div>
            </div>
          </Card>
        </div>

        {/* Stats Overview */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <Card className="p-6">
            <div className="flex items-center gap-3 mb-3">
              <TrendingUp className="w-5 h-5 text-primary" />
              <h3 className="font-semibold">XP Totali</h3>
            </div>
            <p className="text-3xl font-bold text-primary">{userData.xp}</p>
            <p className="text-sm text-foreground/60 mt-2">Livello {userData.level}</p>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-3 mb-3">
              <Trophy className="w-5 h-5 text-secondary" />
              <h3 className="font-semibold">Streak</h3>
            </div>
            <p className="text-3xl font-bold text-secondary">{userData.streak}</p>
            <p className="text-sm text-foreground/60 mt-2">giorni consecutivi</p>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-3 mb-3">
              <BookOpen className="w-5 h-5 text-orange-500" />
              <h3 className="font-semibold">Contributi</h3>
            </div>
            <p className="text-3xl font-bold text-orange-500">{userData.contributions}</p>
            <p className="text-sm text-foreground/60 mt-2">al portale</p>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-3 mb-3">
              <Award className="w-5 h-5 text-amber-500" />
              <h3 className="font-semibold">Badge</h3>
            </div>
            <p className="text-3xl font-bold text-amber-500">{badges.length}</p>
            <p className="text-sm text-foreground/60 mt-2">sbloccati</p>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="badges" className="w-full">
          <TabsList className="grid w-full md:w-auto md:grid-cols-4 mb-6">
            <TabsTrigger value="badges">Badge</TabsTrigger>
            <TabsTrigger value="achievements">Traguardi</TabsTrigger>
            <TabsTrigger value="activity">Attività</TabsTrigger>
            <TabsTrigger value="settings">Impostazioni</TabsTrigger>
          </TabsList>

          {/* Badges Tab */}
          <TabsContent value="badges">
            <Card className="p-8">
              <h2 className="text-2xl font-bold mb-6">I tuoi Badge</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {badges.map((badge, idx) => (
                  <div key={idx} className="flex items-center gap-4 p-4 border border-border rounded-lg">
                    <div className="text-5xl">{badge.icon}</div>
                    <div className="flex-1">
                      <h3 className="font-semibold">{badge.name}</h3>
                      <p className="text-sm text-foreground/60">Sbloccato: {badge.date}</p>
                    </div>
                    <Star className="w-5 h-5 text-amber-500" />
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          {/* Achievements Tab */}
          <TabsContent value="achievements">
            <Card className="p-8">
              <h2 className="text-2xl font-bold mb-6">Traguardi</h2>
              <div className="space-y-4">
                {achievements.map((achievement, idx) => (
                  <div key={idx} className="p-4 border border-border rounded-lg">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="font-semibold">{achievement.title}</h3>
                        <p className="text-sm text-foreground/60">{achievement.description}</p>
                      </div>
                      <span className="text-sm font-semibold text-primary">{achievement.progress}%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full transition-all"
                        style={{ width: `${achievement.progress}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          {/* Activity Tab */}
          <TabsContent value="activity">
            <Card className="p-8">
              <h2 className="text-2xl font-bold mb-6">Attività Recente</h2>
              <div className="space-y-4">
                {recentActivity.map((activity, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition"
                  >
                    <div>
                      <p className="font-semibold">{activity.title}</p>
                      <p className="text-sm text-foreground/60">{activity.date}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-primary font-bold">+{activity.xp}</span>
                      <span className="text-sm text-foreground/60">XP</span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings">
            <Card className="p-8">
              <h2 className="text-2xl font-bold mb-6">Impostazioni Profilo</h2>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold mb-2">Notifiche Email</label>
                  <div className="flex items-center gap-2">
                    <input type="checkbox" defaultChecked className="w-4 h-4 rounded" />
                    <span className="text-sm text-foreground/70">Ricevi notifiche di nuovi contenuti</span>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Visibilità Profilo</label>
                  <select className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground">
                    <option>Pubblico</option>
                    <option>Solo Compagni di Classe</option>
                    <option>Privato</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Tema</label>
                  <select className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground">
                    <option>Scuro</option>
                    <option>Chiaro</option>
                    <option>Auto</option>
                  </select>
                </div>
                <Button className="gap-2 bg-primary hover:bg-primary/90">Salva Impostazioni</Button>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
