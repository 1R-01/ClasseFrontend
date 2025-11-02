"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowRight, Users, FileText, AlertCircle, Settings, BarChart3, Award, Trash2, Check } from "lucide-react"
import Link from "next/link"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"

const userRole = "Admin" // This would come from authentication context

const analyticsData = [
  { day: "Lun", utenti: 120, contenuti: 45, discussioni: 23, quiz: 34 },
  { day: "Mar", utenti: 150, contenuti: 52, discussioni: 28, quiz: 41 },
  { day: "Mer", utenti: 145, contenuti: 48, discussioni: 25, quiz: 38 },
  { day: "Gio", utenti: 165, contenuti: 58, discussioni: 32, quiz: 45 },
  { day: "Ven", utenti: 180, contenuti: 65, discussioni: 38, quiz: 52 },
  { day: "Sab", utenti: 95, contenuti: 30, discussioni: 15, quiz: 20 },
  { day: "Dom", utenti: 85, contenuti: 25, discussioni: 12, quiz: 18 },
]

const contentDistribution = [
  { name: "Appunti", value: 35 },
  { name: "Esercizi", value: 30 },
  { name: "Quiz", value: 20 },
  { name: "Discussioni", value: 15 },
]

const COLORS = ["#3b82f6", "#8b5cf6", "#ec4899", "#f59e0b"]

const usersData = [
  { id: 1, name: "Marco Leonardo", role: "Student", email: "marco@class.it", status: "Attivo", activity: "High" },
  {
    id: 2,
    name: "Prof. Anna Rossi",
    role: "Staff",
    email: "anna.rossi@school.it",
    status: "Attivo",
    activity: "Medium",
  },
  { id: 3, name: "Luca Bianchi", role: "Student", email: "luca@class.it", status: "Attivo", activity: "High" },
  { id: 4, name: "Sofia Verdi", role: "Student", email: "sofia@class.it", status: "Sospeso", activity: "Low" },
  { id: 5, name: "Admin Master", role: "Admin", email: "admin@school.it", status: "Attivo", activity: "Medium" },
]

const contentModeration = [
  {
    id: 1,
    type: "Commento",
    author: "Marco Leonardo",
    content: "Questo è inappropriato...",
    status: "Pending",
    reports: 3,
  },
  {
    id: 2,
    type: "Discussione",
    author: "Luca Bianchi",
    content: "Post con linguaggio offensivo",
    status: "Pending",
    reports: 5,
  },
  { id: 3, type: "File", author: "Sofia Verdi", content: "Allegato sospetto", status: "Pending", reports: 2 },
]

const subjectsData = [
  { id: 1, name: "Matematica", category: "STEM", active: true, students: 156 },
  { id: 2, name: "Fisica", category: "STEM", active: true, students: 143 },
  { id: 3, name: "Storia", category: "Humanities", active: true, students: 128 },
  { id: 4, name: "Informatica", category: "STEM", active: true, students: 167 },
  { id: 5, name: "Letteratura", category: "Humanities", active: true, students: 135 },
]

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState("overview")
  const [users, setUsers] = useState(usersData)

  const hasAccess = userRole === "Admin" || userRole === "Staff"

  if (!hasAccess) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 py-20 text-center">
          <Card className="p-12 bg-red-500/10 border-red-500/20">
            <div className="text-6xl mb-4">🔒</div>
            <h1 className="text-3xl font-bold text-red-600 mb-4">Accesso Negato</h1>
            <p className="text-foreground/70 mb-6 text-lg">
              Non hai i permessi per accedere a questa pagina. Solo amministratori e staff possono accedere al
              dashboard.
            </p>
            <Link href="/">
              <Button className="bg-primary hover:bg-primary/90 gap-2">
                Torna alla Home <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </Card>
        </div>
      </div>
    )
  }

  const isAdmin = userRole === "Admin"

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">{isAdmin ? "🧑‍💼 Dashboard Admin" : "🧑‍🏫 Dashboard Staff"}</h1>
          <p className="text-foreground/70">
            {isAdmin
              ? "Pannello amministrativo supremo - Controllo totale del sistema"
              : "Gestione classe e monitoraggio studenti"}
          </p>
        </div>

        {/* Key Stats */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <Card className="p-6 bg-gradient-to-br from-blue-500/10 to-blue-500/5">
            <div className="text-sm text-foreground/60 mb-2">Utenti Attivi</div>
            <div className="text-3xl font-bold text-blue-600">156</div>
            <p className="text-xs text-foreground/50 mt-2">+12 questa settimana</p>
          </Card>
          <Card className="p-6 bg-gradient-to-br from-purple-500/10 to-purple-500/5">
            <div className="text-sm text-foreground/60 mb-2">Contenuti Totali</div>
            <div className="text-3xl font-bold text-purple-600">892</div>
            <p className="text-xs text-foreground/50 mt-2">+45 questa settimana</p>
          </Card>
          <Card className="p-6 bg-gradient-to-br from-pink-500/10 to-pink-500/5">
            <div className="text-sm text-foreground/60 mb-2">Discussioni</div>
            <div className="text-3xl font-bold text-pink-600">234</div>
            <p className="text-xs text-foreground/50 mt-2">+23 questa settimana</p>
          </Card>
          <Card className="p-6 bg-gradient-to-br from-amber-500/10 to-amber-500/5">
            <div className="text-sm text-foreground/60 mb-2">Visualizzazioni</div>
            <div className="text-3xl font-bold text-amber-600">12,450</div>
            <p className="text-xs text-foreground/50 mt-2">+1,250 questa settimana</p>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-6 mb-6">
            <TabsTrigger value="overview">Panoramica</TabsTrigger>
            {isAdmin && <TabsTrigger value="users">Utenti</TabsTrigger>}
            {isAdmin && <TabsTrigger value="content">Contenuti</TabsTrigger>}
            {isAdmin && <TabsTrigger value="moderation">Moderazione</TabsTrigger>}
            {isAdmin && <TabsTrigger value="subjects">Materie</TabsTrigger>}
            {isAdmin && <TabsTrigger value="settings">Impostazioni</TabsTrigger>}
            {!isAdmin && <TabsTrigger value="students">Studenti</TabsTrigger>}
            {!isAdmin && <TabsTrigger value="content">Contenuti</TabsTrigger>}
            {!isAdmin && <TabsTrigger value="gamification">Gamification</TabsTrigger>}
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <Card className="p-6">
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <BarChart3 className="w-5 h-5" />
                Attività Settimanale
              </h2>
              <div className="w-full h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={analyticsData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                    <XAxis dataKey="day" stroke="var(--color-foreground)" />
                    <YAxis stroke="var(--color-foreground)" />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="utenti" stroke="#3b82f6" name="Utenti" strokeWidth={2} />
                    <Line type="monotone" dataKey="contenuti" stroke="#8b5cf6" name="Contenuti" strokeWidth={2} />
                    <Line type="monotone" dataKey="discussioni" stroke="#ec4899" name="Discussioni" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </Card>

            <div className="grid md:grid-cols-2 gap-6">
              <Card className="p-6">
                <h2 className="text-xl font-bold mb-4">Distribuzione Contenuti</h2>
                <div className="w-full h-[250px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={contentDistribution}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={{ fill: "var(--color-foreground)" }}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {contentDistribution.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </Card>

              <Card className="p-6">
                <h2 className="text-xl font-bold mb-4">Top Contributori</h2>
                <div className="space-y-4">
                  {[
                    { name: "Marco Leonardo", xp: 1250, badge: "🏆" },
                    { name: "Luca Bianchi", xp: 1100, badge: "⭐" },
                    { name: "Sofia Verdi", xp: 950, badge: "🎯" },
                    { name: "Emma Rossi", xp: 890, badge: "📚" },
                    { name: "Matteo Verdi", xp: 780, badge: "💡" },
                  ].map((user, idx) => (
                    <div
                      key={idx}
                      className="flex justify-between items-center p-3 bg-card rounded-lg border border-border"
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">{user.badge}</span>
                        <div>
                          <p className="font-semibold text-sm">{user.name}</p>
                          <p className="text-xs text-foreground/60">Posizione: #{idx + 1}</p>
                        </div>
                      </div>
                      <p className="font-bold text-primary">{user.xp} XP</p>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </TabsContent>

          {/* Users Tab (Admin Only) */}
          {isAdmin && (
            <TabsContent value="users" className="space-y-6">
              <Card className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-bold flex items-center gap-2">
                    <Users className="w-5 h-5" />
                    Gestione Utenti
                  </h2>
                  <Button className="bg-primary hover:bg-primary/90">+ Nuovo Utente</Button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="border-b border-border">
                      <tr className="text-foreground/60 text-sm">
                        <th className="text-left py-3 px-4">Nome</th>
                        <th className="text-left py-3 px-4">Email</th>
                        <th className="text-left py-3 px-4">Ruolo</th>
                        <th className="text-left py-3 px-4">Stato</th>
                        <th className="text-left py-3 px-4">Attività</th>
                        <th className="text-left py-3 px-4">Azioni</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.map((user) => (
                        <tr key={user.id} className="border-b border-border/50 hover:bg-card/50 transition">
                          <td className="py-4 px-4 font-medium">{user.name}</td>
                          <td className="py-4 px-4 text-foreground/70 text-sm">{user.email}</td>
                          <td className="py-4 px-4">
                            <span
                              className={`px-2 py-1 rounded text-xs font-semibold ${
                                user.role === "Admin"
                                  ? "bg-red-500/20 text-red-600"
                                  : user.role === "Staff"
                                    ? "bg-blue-500/20 text-blue-600"
                                    : "bg-gray-500/20 text-gray-600"
                              }`}
                            >
                              {user.role}
                            </span>
                          </td>
                          <td className="py-4 px-4">
                            <span
                              className={`px-2 py-1 rounded text-xs ${
                                user.status === "Attivo"
                                  ? "bg-green-500/20 text-green-600"
                                  : "bg-red-500/20 text-red-600"
                              }`}
                            >
                              {user.status}
                            </span>
                          </td>
                          <td className="py-4 px-4 text-sm">{user.activity}</td>
                          <td className="py-4 px-4 flex gap-2">
                            <Button size="sm" variant="outline" className="bg-transparent">
                              Modifica
                            </Button>
                            <Button size="sm" variant="outline" className="bg-transparent text-destructive">
                              Sospendi
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            </TabsContent>
          )}

          {/* Content Tab */}
          <TabsContent value="content" className="space-y-6">
            <Card className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold flex items-center gap-2">
                  <FileText className="w-5 h-5" />
                  Gestione Contenuti
                </h2>
                <Button className="bg-primary hover:bg-primary/90">+ Nuovo Contenuto</Button>
              </div>

              <div className="space-y-3">
                {[
                  {
                    type: "Esercizio",
                    title: "Equazioni Parametriche - Soluzione",
                    author: "Prof. Rossi",
                    date: "2 giorni fa",
                    status: "Approvato",
                  },
                  {
                    type: "Appunto",
                    title: "Riassunto Calcolo Integrale",
                    author: "Marco Leonardo",
                    date: "5 giorni fa",
                    status: "In Revisione",
                  },
                  {
                    type: "Quiz",
                    title: "Quiz Matematica - Capitolo 3",
                    author: "Sistema",
                    date: "1 settimana fa",
                    status: "Approvato",
                  },
                  {
                    type: "Discussione",
                    title: "Come preparare l'esame?",
                    author: "Luca Bianchi",
                    date: "2 ore fa",
                    status: "Attiva",
                  },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="flex justify-between items-start p-4 border border-border rounded-lg hover:bg-card/50 transition"
                  >
                    <div>
                      <p className="text-xs font-semibold text-primary mb-1">{item.type}</p>
                      <p className="font-semibold">{item.title}</p>
                      <p className="text-sm text-foreground/60 mt-2">
                        {item.author} • {item.date}
                      </p>
                    </div>
                    <div className="flex gap-2 items-center">
                      <span
                        className={`px-2 py-1 rounded text-xs font-semibold ${
                          item.status === "Approvato"
                            ? "bg-green-500/20 text-green-600"
                            : item.status === "In Revisione"
                              ? "bg-yellow-500/20 text-yellow-600"
                              : "bg-blue-500/20 text-blue-600"
                        }`}
                      >
                        {item.status}
                      </span>
                      <Button size="sm" variant="outline" className="bg-transparent">
                        Gestisci
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          {/* Moderation Tab (Admin Only) */}
          {isAdmin && (
            <TabsContent value="moderation" className="space-y-6">
              <Card className="p-6">
                <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                  <AlertCircle className="w-5 h-5" />
                  Segnalazioni e Moderazione ({contentModeration.length})
                </h2>

                <div className="space-y-3">
                  {contentModeration.map((item) => (
                    <div key={item.id} className="p-4 border border-orange-500/30 bg-orange-500/5 rounded-lg">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <div className="flex gap-2 items-center mb-2">
                            <span className="px-2 py-1 bg-orange-500/20 text-orange-600 rounded text-xs font-semibold">
                              {item.type}
                            </span>
                            <span className="text-sm font-semibold">{item.author}</span>
                            <span className="text-xs text-foreground/50">🚩 {item.reports} segnalazioni</span>
                          </div>
                          <p className="text-foreground/70">{item.content}</p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" className="bg-green-500 hover:bg-green-600 gap-1">
                          <Check className="w-4 h-4" /> Approva
                        </Button>
                        <Button size="sm" variant="outline" className="bg-transparent text-red-600 gap-1">
                          <Trash2 className="w-4 h-4" /> Rimuovi
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </TabsContent>
          )}

          {/* Subjects Tab (Admin Only) */}
          {isAdmin && (
            <TabsContent value="subjects" className="space-y-6">
              <Card className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-bold">Gestione Materie</h2>
                  <Button className="bg-primary hover:bg-primary/90">+ Nuova Materia</Button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="border-b border-border">
                      <tr className="text-foreground/60 text-sm">
                        <th className="text-left py-3 px-4">Materia</th>
                        <th className="text-left py-3 px-4">Categoria</th>
                        <th className="text-left py-3 px-4">Studenti</th>
                        <th className="text-left py-3 px-4">Stato</th>
                        <th className="text-left py-3 px-4">Azioni</th>
                      </tr>
                    </thead>
                    <tbody>
                      {subjectsData.map((subject) => (
                        <tr key={subject.id} className="border-b border-border/50 hover:bg-card/50 transition">
                          <td className="py-4 px-4 font-medium">{subject.name}</td>
                          <td className="py-4 px-4 text-sm text-foreground/70">{subject.category}</td>
                          <td className="py-4 px-4 font-semibold">{subject.students}</td>
                          <td className="py-4 px-4">
                            <span className="px-2 py-1 bg-green-500/20 text-green-600 rounded text-xs font-semibold">
                              Attiva
                            </span>
                          </td>
                          <td className="py-4 px-4 flex gap-2">
                            <Button size="sm" variant="outline" className="bg-transparent">
                              Modifica
                            </Button>
                            <Button size="sm" variant="outline" className="bg-transparent text-destructive">
                              Rimuovi
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            </TabsContent>
          )}

          {/* Settings Tab (Admin Only) */}
          {isAdmin && (
            <TabsContent value="settings" className="space-y-6">
              <Card className="p-6">
                <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                  <Settings className="w-5 h-5" />
                  Impostazioni Tecniche
                </h2>

                <div className="space-y-6">
                  <div className="border-b border-border pb-6">
                    <h3 className="font-semibold mb-3">Gestione Backup</h3>
                    <Button variant="outline" className="bg-transparent">
                      📦 Crea Backup
                    </Button>
                    <p className="text-sm text-foreground/60 mt-2">Ultimo backup: 2 giorni fa</p>
                  </div>

                  <div className="border-b border-border pb-6">
                    <h3 className="font-semibold mb-3">Configurazione Sito</h3>
                    <div className="space-y-3">
                      <input
                        type="text"
                        placeholder="Logo URL"
                        className="w-full p-2 border border-border rounded bg-card"
                      />
                      <input
                        type="text"
                        placeholder="Colore Primario"
                        className="w-full p-2 border border-border rounded bg-card"
                      />
                      <input
                        type="text"
                        placeholder="Colore Secondario"
                        className="w-full p-2 border border-border rounded bg-card"
                      />
                      <Button className="bg-primary hover:bg-primary/90">Salva Impostazioni</Button>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-3">Integrazioni API</h3>
                    <div className="space-y-2">
                      <div className="p-3 bg-card border border-border rounded">
                        <p className="font-semibold text-sm">Google Drive</p>
                        <p className="text-xs text-foreground/60">Connesso</p>
                      </div>
                      <div className="p-3 bg-card border border-border rounded">
                        <p className="font-semibold text-sm">GitHub</p>
                        <p className="text-xs text-foreground/60">Non connesso</p>
                        <Button size="sm" variant="outline" className="mt-2 bg-transparent">
                          Connetti
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </TabsContent>
          )}

          {/* Students Tab (Staff Only) */}
          {!isAdmin && (
            <TabsContent value="students" className="space-y-6">
              <Card className="p-6">
                <h2 className="text-xl font-bold mb-6">Monitoraggio Studenti</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  {[
                    { name: "Marco Leonardo", quizzes: 12, points: 1250, activity: "Molto Attivo", avg: "9.2/10" },
                    { name: "Luca Bianchi", quizzes: 10, points: 1100, activity: "Attivo", avg: "8.5/10" },
                    { name: "Sofia Verdi", quizzes: 8, points: 950, activity: "Moderato", avg: "7.8/10" },
                    { name: "Emma Rossi", quizzes: 11, points: 1180, activity: "Molto Attivo", avg: "9.0/10" },
                  ].map((student, idx) => (
                    <Card key={idx} className="p-4 border-2 border-primary/20">
                      <p className="font-semibold mb-2">{student.name}</p>
                      <div className="space-y-1 text-sm text-foreground/70">
                        <p>📝 Quiz Completati: {student.quizzes}</p>
                        <p>⭐ Punti: {student.points} XP</p>
                        <p>📊 Media: {student.avg}</p>
                        <p className="text-primary font-semibold mt-2">{student.activity}</p>
                      </div>
                    </Card>
                  ))}
                </div>
              </Card>
            </TabsContent>
          )}

          {/* Gamification Tab (Staff Only) */}
          {!isAdmin && (
            <TabsContent value="gamification" className="space-y-6">
              <Card className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-bold flex items-center gap-2">
                    <Award className="w-5 h-5" />
                    Gamification e Premi
                  </h2>
                  <Button className="bg-primary hover:bg-primary/90">+ Assegna Badge</Button>
                </div>

                <div className="space-y-4">
                  <div className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg">
                    <h3 className="font-semibold mb-2">Crea Missione Settimanale</h3>
                    <div className="space-y-2">
                      <input
                        type="text"
                        placeholder="Titolo Missione"
                        className="w-full p-2 border border-border rounded bg-card text-sm"
                      />
                      <textarea
                        placeholder="Descrizione..."
                        className="w-full p-2 border border-border rounded bg-card text-sm h-20"
                      ></textarea>
                      <div className="flex gap-2">
                        <input
                          type="number"
                          placeholder="XP Ricompensa"
                          className="flex-1 p-2 border border-border rounded bg-card text-sm"
                        />
                        <input type="date" className="flex-1 p-2 border border-border rounded bg-card text-sm" />
                      </div>
                      <Button className="bg-primary hover:bg-primary/90 w-full">Crea Missione</Button>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-3">Badge Disponibili</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      {[
                        "🏆 Esperto",
                        "⭐ Top",
                        "🎯 Preciso",
                        "📚 Studioso",
                        "💡 Genio",
                        "🚀 Veloce",
                        "🎖️ Mentor",
                        "👑 Leader",
                      ].map((badge) => (
                        <div
                          key={badge}
                          className="p-3 bg-card border border-border rounded text-center cursor-pointer hover:border-primary/50 transition"
                        >
                          <p className="text-2xl">{badge.split(" ")[0]}</p>
                          <p className="text-xs font-semibold mt-1">{badge.split(" ")[1]}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            </TabsContent>
          )}
        </Tabs>
      </div>
    </div>
  )
}
