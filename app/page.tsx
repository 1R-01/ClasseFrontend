"use client"
import { Navbar } from "@/components/navbar"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles, TrendingUp, MessageSquare, BookOpen, Award } from "lucide-react"
import Link from "next/link"
import { useRef } from "react"

const quickLinks = [
  { title: "Esercizi", href: "/esercizi", icon: BookOpen, color: "from-blue-500 to-cyan-500" },
  { title: "Appunti", href: "/appunti", icon: Sparkles, color: "from-purple-500 to-pink-500" },
  { title: "Forum", href: "/forum", icon: MessageSquare, color: "from-green-500 to-teal-500" },
  { title: "Progetti", href: "/progetti", icon: TrendingUp, color: "from-orange-500 to-red-500" },
]

const recentUpdates = [
  {
    id: 1,
    type: "esercizio",
    title: "Quiz di Matematica - Equazioni di secondo grado",
    author: "Prof. Rossi",
    date: "2 ore fa",
    likes: 24,
  },
  {
    id: 2,
    type: "discussione",
    title: "Come preparare la relazione di laboratorio?",
    author: "Maria G.",
    date: "4 ore fa",
    replies: 8,
  },
  {
    id: 3,
    type: "appunto",
    title: "Riassunto - Fotosintesi e Respirazione",
    author: "Luca M.",
    date: "1 giorno fa",
    downloads: 15,
  },
  {
    id: 4,
    type: "progetto",
    title: "Progetto Robotica - Milestone 1 completato",
    author: "Team Robotica",
    date: "1 giorno fa",
    members: 5,
  },
]

const topContributors = [
  { name: "Marco L.", avatar: "🎓", contributions: 42, badges: 3 },
  { name: "Sofia R.", avatar: "👩‍💻", contributions: 38, badges: 2 },
  { name: "Andrea B.", avatar: "🚀", contributions: 35, badges: 2 },
]

export default function HomePage() {
  const quickAccessRef = useRef<HTMLDivElement>(null)

  const scrollToQuickAccess = () => {
    quickAccessRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-secondary/5 to-background px-4 py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h1 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent">
                Benvenuti nel Portale della Classe 1R
              </h1>
              <p className="text-lg text-foreground/70 mb-6">
                Il tuo hub digitale completo per imparare insieme. Condividi esercizi, appunti, discussioni e progetti
                con i tuoi compagni.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  onClick={scrollToQuickAccess}
                  className="gap-2 bg-primary hover:bg-primary/90 w-full sm:w-auto"
                  size="lg"
                >
                  Esplora ora <ArrowRight className="w-4 h-4" />
                </Button>
                <Link href="/scopri-piu">
                  <Button variant="outline" size="lg" className="w-full sm:w-auto bg-transparent">
                    Scopri di più
                  </Button>
                </Link>
              </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-2 gap-4">
              <Card className="p-6 text-center bg-card/50 backdrop-blur">
                <div className="text-3xl font-bold text-primary mb-2">128</div>
                <p className="text-sm text-foreground/60">Esercizi</p>
              </Card>
              <Card className="p-6 text-center bg-card/50 backdrop-blur">
                <div className="text-3xl font-bold text-secondary mb-2">45</div>
                <p className="text-sm text-foreground/60">Discussioni</p>
              </Card>
              <Card className="p-6 text-center bg-card/50 backdrop-blur">
                <div className="text-3xl font-bold text-primary mb-2">92</div>
                <p className="text-sm text-foreground/60">Appunti</p>
              </Card>
              <Card className="p-6 text-center bg-card/50 backdrop-blur">
                <div className="text-3xl font-bold text-secondary mb-2">28</div>
                <p className="text-sm text-foreground/60">Studenti</p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section ref={quickAccessRef} className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold mb-6">Accesso Rapido</h2>
        <div className="grid md:grid-cols-4 gap-4">
          {quickLinks.map((link) => {
            const Icon = link.icon
            return (
              <Link key={link.href} href={link.href}>
                <Card className="p-6 hover:shadow-lg transition-all hover:-translate-y-1 cursor-pointer h-full">
                  <div
                    className={`w-12 h-12 bg-gradient-to-br ${link.color} rounded-lg flex items-center justify-center mb-4 text-white`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-semibold mb-2">{link.title}</h3>
                  <p className="text-sm text-foreground/60">Accedi subito →</p>
                </Card>
              </Link>
            )
          })}
        </div>
      </section>

      {/* Recent Updates */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold mb-6">Novità Recenti</h2>
            <div className="space-y-4">
              {recentUpdates.map((update) => (
                <Card
                  key={update.id}
                  className="p-4 hover:shadow-md transition-all cursor-pointer border-l-4 border-l-primary"
                >
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-semibold text-lg">{update.title}</h3>
                    <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">{update.type}</span>
                  </div>
                  <p className="text-sm text-foreground/60 mb-3">
                    {update.author} • {update.date}
                  </p>
                  <div className="flex gap-4 text-sm text-foreground/50">
                    {update.likes && <span>❤️ {update.likes}</span>}
                    {update.replies && <span>💬 {update.replies}</span>}
                    {update.downloads && <span>⬇️ {update.downloads}</span>}
                    {update.members && <span>👥 {update.members}</span>}
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-6">
            {/* Top Contributors */}
            <Card className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <Award className="w-5 h-5 text-primary" />
                <h3 className="font-bold">Top Contributori</h3>
              </div>
              <div className="space-y-3">
                {topContributors.map((contributor, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <div className="text-2xl">{contributor.avatar}</div>
                    <div className="flex-1">
                      <p className="font-semibold text-sm">{contributor.name}</p>
                      <p className="text-xs text-foreground/60">{contributor.contributions} contributi</p>
                    </div>
                    <div className="flex gap-1">
                      {Array(contributor.badges)
                        .fill(0)
                        .map((_, i) => (
                          <span key={i} className="text-xs">
                            ⭐
                          </span>
                        ))}
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Gamification */}
            <Card className="p-6 bg-gradient-to-br from-primary/5 to-secondary/5">
              <h3 className="font-bold mb-4">Il tuo Profilo</h3>
              <div className="space-y-2">
                <div>
                  <p className="text-sm text-foreground/60 mb-1">XP Settimanali</p>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full"
                      style={{ width: "68%" }}
                    ></div>
                  </div>
                  <p className="text-xs text-foreground/50 mt-1">340 / 500 XP</p>
                </div>
                <Link href="/profilo">
                  <Button className="w-full mt-4 bg-primary hover:bg-primary/90" size="sm">
                    Visualizza Profilo
                  </Button>
                </Link>
              </div>
            </Card>

            {/* AI Assistant */}
            <Card className="p-6 bg-gradient-to-br from-secondary/5 to-primary/5 border-secondary/20">
              <div className="flex items-center gap-2 mb-3">
                <Sparkles className="w-5 h-5 text-secondary" />
                <h3 className="font-bold">Assistente IA</h3>
              </div>
              <p className="text-sm text-foreground/70 mb-4">
                Ricevi suggerimenti personalizzati su esercizi e discussioni
              </p>
              <Link href="/assistente">
                <Button variant="outline" size="sm" className="w-full bg-transparent">
                  Apri Assistente
                </Button>
              </Link>
            </Card>
          </aside>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border mt-16 py-8 bg-card/50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-bold mb-4">Portale</h4>
              <ul className="space-y-2 text-sm text-foreground/60">
                <li>
                  <Link href="/" className="hover:text-foreground">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/esercizi" className="hover:text-foreground">
                    Esercizi
                  </Link>
                </li>
                <li>
                  <Link href="/forum" className="hover:text-foreground">
                    Forum
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Risorse</h4>
              <ul className="space-y-2 text-sm text-foreground/60">
                <li>
                  <Link href="/appunti" className="hover:text-foreground">
                    Appunti
                  </Link>
                </li>
                <li>
                  <Link href="/progetti" className="hover:text-foreground">
                    Progetti
                  </Link>
                </li>
                <li>
                  <Link href="/guida" className="hover:text-foreground">
                    Guida
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Account</h4>
              <ul className="space-y-2 text-sm text-foreground/60">
                <li>
                  <Link href="/profilo" className="hover:text-foreground">
                    Profilo
                  </Link>
                </li>
                <li>
                  <Link href="/profilo/impostazioni" className="hover:text-foreground">
                    Impostazioni
                  </Link>
                </li>
                <li>
                  <Link href="/dashboard" className="hover:text-foreground">
                    Dashboard
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Supporto</h4>
              <ul className="space-y-2 text-sm text-foreground/60">
                <li>
                  <Link href="/centro-aiuto" className="hover:text-foreground">
                    Centro Aiuto
                  </Link>
                </li>
                <li>
                  <Link href="/contatti" className="hover:text-foreground">
                    Contatti
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className="hover:text-foreground">
                    Privacy
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 text-center text-sm text-foreground/60">
            <p>© 2025 Classe Portal. Creato per studenti, dai docenti.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
