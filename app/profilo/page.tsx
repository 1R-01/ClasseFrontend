"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Mail, MapPin, Edit2, Settings, LogOut } from "lucide-react"
import Link from "next/link"

const userProfile = {
  name: "Marco Leonardo",
  email: "marco.leonardo@class.it",
  role: "Admin",
  bio: "Appassionato di matematica e programmazione",
  avatar: "👨‍💻",
  location: "Milano, Italia",
  joinDate: "Settembre 2024",
  stats: {
    exercises: 42,
    contributions: 28,
    posts: 15,
    followers: 89,
  },
  badges: [
    { name: "Esperto di Matematica", icon: "🏆", rarity: "rare" },
    { name: "Contributore Attivo", icon: "⭐", rarity: "common" },
    { name: "Mentore", icon: "👨‍🏫", rarity: "epic" },
    { name: "Primo Posto", icon: "🥇", rarity: "legendary" },
  ],
  recentContributions: [
    { id: 1, type: "esercizio", title: "Soluzione - Equazioni Parametriche", date: "2 giorni fa", likes: 12 },
    { id: 2, type: "appunto", title: "Riassunto - Calcolo Integrale", date: "5 giorni fa", likes: 8 },
    { id: 3, type: "discussione", title: "Come preparare l'esame di fisica?", date: "1 settimana fa", replies: 6 },
  ],
  preferences: {
    subjects: ["Matematica", "Fisica", "Informatica"],
    notificationsEmail: true,
    publicProfile: true,
    newsletter: true,
  },
}

const achievementUnlocked = [
  { title: "100 XP Settimanali", progress: 85, target: 100 },
  { title: "Quiz Master", progress: 7, target: 10 },
  { title: "Social Butterfly", progress: 45, target: 50 },
]

export default function ProfiloPage() {
  const [isEditing, setIsEditing] = useState(false)

  const handleLogout = () => {
    if (confirm("Sei sicuro di voler effettuare il logout?")) {
      console.log("[v0] User logged out")
      alert("Logout effettuato con successo!")
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Profile Header */}
        <Card className="p-8 mb-8 bg-gradient-to-r from-primary/10 to-secondary/10">
          <div className="flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">
            <div className="flex gap-6 items-start flex-1">
              <div className="text-6xl">{userProfile.avatar}</div>
              <div className="flex-1">
                <div className="flex gap-3 items-center mb-2">
                  <h1 className="text-3xl font-bold">{userProfile.name}</h1>
                  <span className="px-3 py-1 bg-primary/20 text-primary rounded-full text-sm font-medium">
                    {userProfile.role}
                  </span>
                </div>
                <p className="text-foreground/70 mb-3">{userProfile.bio}</p>
                <div className="flex gap-4 text-sm text-foreground/60">
                  <div className="flex items-center gap-1">
                    <Mail className="w-4 h-4" />
                    {userProfile.email}
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {userProfile.location}
                  </div>
                </div>
              </div>
            </div>
            <div className="flex gap-3 flex-col sm:flex-row">
              <Link href="/profilo/modifica">
                <Button className="gap-2 bg-primary hover:bg-primary/90">
                  <Edit2 className="w-4 h-4" />
                  Modifica Profilo
                </Button>
              </Link>
              <Link href="/profilo/impostazioni">
                <Button variant="outline" className="gap-2 bg-transparent">
                  <Settings className="w-4 h-4" />
                  Impostazioni
                </Button>
              </Link>
              <Button
                variant="outline"
                className="gap-2 text-destructive hover:bg-destructive/10 bg-transparent"
                onClick={handleLogout}
              >
                <LogOut className="w-4 h-4" />
                Logout
              </Button>
            </div>
          </div>
        </Card>

        {/* Stats Row */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Esercizi Completati", value: userProfile.stats.exercises, icon: "✓" },
            { label: "Contributi", value: userProfile.stats.contributions, icon: "📝" },
            { label: "Discussioni", value: userProfile.stats.posts, icon: "💬" },
            { label: "Follower", value: userProfile.stats.followers, icon: "👥" },
          ].map((stat, idx) => (
            <Card key={idx} className="p-6 text-center">
              <div className="text-2xl mb-2">{stat.icon}</div>
              <div className="text-2xl font-bold text-primary mb-1">{stat.value}</div>
              <p className="text-sm text-foreground/60">{stat.label}</p>
            </Card>
          ))}
        </div>

        {/* Tabs */}
        <Tabs defaultValue="badges" className="w-full">
          <TabsList className="grid w-full md:w-auto md:grid-cols-4 mb-6">
            <TabsTrigger value="badges">Badge</TabsTrigger>
            <TabsTrigger value="contributions">Contributi</TabsTrigger>
            <TabsTrigger value="achievements">Traguardi</TabsTrigger>
            <TabsTrigger value="settings">Preferenze</TabsTrigger>
          </TabsList>

          {/* Badges Tab */}
          <TabsContent value="badges">
            <Card className="p-8">
              <h2 className="text-2xl font-bold mb-6">I tuoi Badge</h2>
              <div className="grid md:grid-cols-4 gap-4">
                {userProfile.badges.map((badge, idx) => (
                  <Card
                    key={idx}
                    className="p-6 text-center border-2 border-primary/20 hover:border-primary/50 transition"
                  >
                    <div className="text-4xl mb-3">{badge.icon}</div>
                    <h3 className="font-semibold mb-2">{badge.name}</h3>
                    <span
                      className={`text-xs px-2 py-1 rounded-full ${
                        badge.rarity === "legendary"
                          ? "bg-yellow-500/20 text-yellow-700"
                          : badge.rarity === "epic"
                            ? "bg-purple-500/20 text-purple-700"
                            : badge.rarity === "rare"
                              ? "bg-blue-500/20 text-blue-700"
                              : "bg-gray-500/20 text-gray-700"
                      }`}
                    >
                      {badge.rarity}
                    </span>
                  </Card>
                ))}
              </div>
            </Card>
          </TabsContent>

          {/* Contributions Tab */}
          <TabsContent value="contributions">
            <Card className="p-8">
              <h2 className="text-2xl font-bold mb-6">Contributi Recenti</h2>
              <div className="space-y-4">
                {userProfile.recentContributions.map((contrib) => (
                  <div
                    key={contrib.id}
                    className="flex justify-between items-start p-4 border border-border rounded-lg hover:bg-card/50 transition"
                  >
                    <div>
                      <h3 className="font-semibold">{contrib.title}</h3>
                      <div className="flex gap-4 mt-2 text-sm text-foreground/60">
                        <span className="bg-primary/10 px-2 py-1 rounded">{contrib.type}</span>
                        <span>{contrib.date}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold">❤️ {contrib.likes}</div>
                      {contrib.replies && <div className="text-sm text-foreground/60">💬 {contrib.replies}</div>}
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          {/* Achievements Tab */}
          <TabsContent value="achievements">
            <Card className="p-8">
              <h2 className="text-2xl font-bold mb-6">Traguardi in Corso</h2>
              <div className="space-y-6">
                {achievementUnlocked.map((achievement, idx) => (
                  <div key={idx}>
                    <div className="flex justify-between mb-2">
                      <h3 className="font-semibold">{achievement.title}</h3>
                      <span className="text-sm text-foreground/60">
                        {achievement.progress}/{achievement.target}
                      </span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-3">
                      <div
                        className="bg-gradient-to-r from-primary to-secondary h-3 rounded-full transition-all"
                        style={{ width: `${(achievement.progress / achievement.target) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings">
            <Card className="p-8">
              <h2 className="text-2xl font-bold mb-6">Preferenze</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold mb-3">Materie Preferite</h3>
                  <div className="flex flex-wrap gap-2">
                    {userProfile.preferences.subjects.map((subject) => (
                      <span key={subject} className="px-3 py-1 bg-primary/20 text-primary rounded-full text-sm">
                        {subject}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="border-t border-border pt-6">
                  <h3 className="font-semibold mb-4">Notifiche</h3>
                  <div className="space-y-3">
                    {[
                      { label: "Email per nuove risposte", value: userProfile.preferences.notificationsEmail },
                      { label: "Profilo pubblico", value: userProfile.preferences.publicProfile },
                      { label: "Newsletter settimanale", value: userProfile.preferences.newsletter },
                    ].map((pref, idx) => (
                      <label key={idx} className="flex items-center gap-3">
                        <input type="checkbox" defaultChecked={pref.value} className="rounded" />
                        <span>{pref.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <Button className="mt-6 bg-primary hover:bg-primary/90 w-full md:w-auto">Salva Impostazioni</Button>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
