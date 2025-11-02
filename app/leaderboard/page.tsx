"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Trophy, TrendingUp, Medal, Star, Calendar } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const weeklyLeaderboard = [
  { rank: 1, name: "Marco L.", xp: 450, icon: "🥇", streak: 7, achievements: 5 },
  { rank: 2, name: "Sofia R.", xp: 420, icon: "🥈", streak: 5, achievements: 4 },
  { rank: 3, name: "Andrea B.", xp: 385, icon: "🥉", streak: 4, achievements: 3 },
  { rank: 4, name: "Luca M.", xp: 350, icon: "4️⃣", streak: 3, achievements: 2 },
  { rank: 5, name: "Maria G.", xp: 320, icon: "5️⃣", streak: 6, achievements: 4 },
  { rank: 6, name: "Chiara L.", xp: 280, icon: "6️⃣", streak: 2, achievements: 1 },
  { rank: 7, name: "Giuseppe T.", xp: 250, icon: "7️⃣", streak: 1, achievements: 2 },
  { rank: 8, name: "Elena F.", xp: 210, icon: "8️⃣", streak: 4, achievements: 2 },
]

const monthlyLeaderboard = [
  { rank: 1, name: "Sofia R.", xp: 2840, contributions: 156, level: "Expert" },
  { rank: 2, name: "Marco L.", xp: 2710, contributions: 142, level: "Expert" },
  { rank: 3, name: "Andrea B.", xp: 2520, contributions: 128, level: "Advanced" },
  { rank: 4, name: "Luca M.", xp: 2340, contributions: 115, level: "Advanced" },
  { rank: 5, name: "Maria G.", xp: 2180, contributions: 104, level: "Intermediate" },
]

const subjectExperts = [
  { subject: "Matematica", expert: "Marco L.", xp: 1240 },
  { subject: "Fisica", expert: "Sofia R.", xp: 1180 },
  { subject: "Biologia", expert: "Andrea B.", xp: 1050 },
  { subject: "Inglese", expert: "Luca M.", xp: 950 },
  { subject: "Storia", expert: "Maria G.", xp: 890 },
]

export default function LeaderboardPage() {
  const [selectedUser] = useState<string | null>(null)

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2 flex items-center gap-3">
            <Trophy className="w-8 h-8 text-yellow-500" />
            Classifica e Ranking
          </h1>
          <p className="text-foreground/60">Scopri i migliori studenti e i loro progressi</p>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="weekly" className="w-full">
          <TabsList className="grid w-full md:w-auto md:grid-cols-3 mb-6">
            <TabsTrigger value="weekly" className="gap-2">
              <Calendar className="w-4 h-4" />
              Settimanale
            </TabsTrigger>
            <TabsTrigger value="monthly" className="gap-2">
              <TrendingUp className="w-4 h-4" />
              Mensile
            </TabsTrigger>
            <TabsTrigger value="experts" className="gap-2">
              <Star className="w-4 h-4" />
              Esperti per Materia
            </TabsTrigger>
          </TabsList>

          {/* Weekly Tab */}
          <TabsContent value="weekly" className="space-y-6">
            <Card className="p-8">
              <h2 className="text-2xl font-bold mb-6">Classifica Settimanale</h2>
              <div className="space-y-2">
                {weeklyLeaderboard.map((user, idx) => (
                  <div
                    key={idx}
                    className={`flex items-center gap-4 p-4 rounded-lg transition ${
                      selectedUser === user.name
                        ? "bg-primary/10 border border-primary"
                        : idx < 3
                          ? "bg-muted/50 hover:bg-muted"
                          : "hover:bg-muted"
                    }`}
                  >
                    {/* Rank Medal */}
                    <div className="text-3xl">{user.icon}</div>

                    {/* User Info */}
                    <div className="flex-1">
                      <p className="font-bold">{user.name}</p>
                      <div className="flex gap-2 text-xs text-foreground/60">
                        <span>🔥 Streak: {user.streak}</span>
                        <span>⭐ {user.achievements} achievement</span>
                      </div>
                    </div>

                    {/* Stats */}
                    <div className="text-right">
                      <div className="font-bold text-lg text-primary flex items-center gap-1">
                        {user.xp}
                        <span className="text-xs text-foreground/60">XP</span>
                      </div>
                    </div>

                    {/* Badges */}
                    {idx < 3 && <Medal className="w-5 h-5 text-foreground/40" />}
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          {/* Monthly Tab */}
          <TabsContent value="monthly" className="space-y-6">
            <Card className="p-8">
              <h2 className="text-2xl font-bold mb-6">Classifica Mensile</h2>
              <div className="space-y-2">
                {monthlyLeaderboard.map((user, idx) => (
                  <div key={idx} className="flex items-center gap-4 p-4 rounded-lg hover:bg-muted transition">
                    {/* Position */}
                    <div className="w-10 h-10 flex items-center justify-center font-bold text-lg">
                      {idx === 0 ? "🥇" : idx === 1 ? "🥈" : idx === 2 ? "🥉" : user.rank}
                    </div>

                    {/* User Info */}
                    <div className="flex-1">
                      <p className="font-bold">{user.name}</p>
                      <p className="text-xs text-foreground/60">Livello: {user.level}</p>
                    </div>

                    {/* Stats */}
                    <div className="text-right">
                      <div className="text-sm font-bold text-primary mb-1">{user.xp} XP</div>
                      <div className="text-xs text-foreground/60">{user.contributions} contributi</div>
                    </div>

                    <Button size="sm" variant="outline">
                      Visualizza
                    </Button>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          {/* Subject Experts Tab */}
          <TabsContent value="experts" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {subjectExperts.map((subject, idx) => (
                <Card key={idx} className="p-6 bg-gradient-to-br from-card to-card/50">
                  <div className="mb-4">
                    <p className="text-sm text-foreground/60 mb-1">Esperto di</p>
                    <h3 className="text-2xl font-bold text-primary">{subject.subject}</h3>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center text-white text-lg">
                      {subject.expert.charAt(0)}
                    </div>
                    <div className="flex-1">
                      <p className="font-bold">{subject.expert}</p>
                      <p className="text-sm text-primary font-semibold">{subject.xp} XP</p>
                    </div>
                    <Trophy className="w-5 h-5 text-yellow-500" />
                  </div>

                  <Button size="sm" className="w-full mt-4 bg-primary hover:bg-primary/90">
                    Vedi Dettagli
                  </Button>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
