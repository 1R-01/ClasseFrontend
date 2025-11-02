"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FileText, Download, Eye, User, Plus, Search, Grid3x3, List } from "lucide-react"

const notes = [
  {
    id: 1,
    title: "Riassunto - Fotosintesi e Respirazione",
    subject: "Biologia",
    author: "Luca M.",
    date: "2025-01-15",
    downloads: 45,
    views: 312,
    tags: ["Biologia", "Cellula", "Fotosintesi"],
    type: "PDF",
    size: "2.4 MB",
    version: 3,
    preview:
      "Spiegazione completa della fotosintesi con schemi e diagrammi. Incluso il ciclo di Calvin e la fase luminosa...",
  },
  {
    id: 2,
    title: "Appunti - Calcolo Integrale",
    subject: "Matematica",
    author: "Marco L.",
    date: "2025-01-14",
    downloads: 28,
    views: 189,
    tags: ["Matematica", "Integrali", "Calcolo"],
    type: "PDF",
    size: "1.8 MB",
    version: 2,
    preview:
      "Introduzione agli integrali definiti e indefiniti. Metodi di integrazione per parti e per sostituzione...",
  },
  {
    id: 3,
    title: "Linee Guida - Laboratorio di Chimica",
    subject: "Chimica",
    author: "Prof. Gialli",
    date: "2025-01-13",
    downloads: 67,
    views: 524,
    tags: ["Chimica", "Laboratorio", "Sicurezza"],
    type: "PDF",
    size: "3.2 MB",
    version: 1,
    preview:
      "Protocolli di sicurezza, istruzioni per esperimenti e analisi dei risultati. Essenziale per il laboratorio...",
  },
  {
    id: 4,
    title: "Presentazione - La Rivoluzione Francese",
    subject: "Storia",
    author: "Sofia R.",
    date: "2025-01-12",
    downloads: 34,
    views: 278,
    tags: ["Storia", "Europa", "Rivoluzione"],
    type: "PPTX",
    size: "5.1 MB",
    version: 1,
    preview:
      "Presentazione con timeline, immagini storiche e analisi degli eventi principali della Rivoluzione Francese...",
  },
  {
    id: 5,
    title: "Schema - Analisi Grammaticale Inglese",
    subject: "Inglese",
    author: "Andrea B.",
    date: "2025-01-11",
    downloads: 52,
    views: 401,
    tags: ["Inglese", "Grammatica", "Tenses"],
    type: "PDF",
    size: "0.9 MB",
    version: 4,
    preview: "Schemi completi di grammatica inglese con tabelle dei tempi verbali e esempi pratici...",
  },
]

export default function AppuntiPage() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  const [selectedSubject, setSelectedSubject] = useState("Tutti")
  const [searchQuery, setSearchQuery] = useState("")

  const allTags = Array.from(new Set(notes.flatMap((n) => n.tags)))
  const subjects = ["Tutti", "Matematica", "Biologia", "Chimica", "Storia", "Inglese"]

  const filteredNotes = notes.filter((note) => {
    const matchSearch =
      note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.author.toLowerCase().includes(searchQuery.toLowerCase())
    const matchSubject = selectedSubject === "Tutti" || note.subject === selectedSubject
    const matchTags = selectedTags.length === 0 || selectedTags.some((tag) => note.tags.includes(tag))
    return matchSearch && matchSubject && matchTags
  })

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]))
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Appunti e Materiali</h1>
            <p className="text-foreground/60">Condividi e accedi a risorse didattiche della classe</p>
          </div>
          <Button className="gap-2 bg-primary hover:bg-primary/90">
            <Plus className="w-4 h-4" />
            Carica Appunto
          </Button>
        </div>

        {/* Search and View Toggle */}
        <div className="flex gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-3 w-5 h-5 text-foreground/40" />
            <input
              type="text"
              placeholder="Cerca appunti..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <div className="flex gap-2 bg-muted p-1 rounded-lg">
            <button
              onClick={() => setViewMode("grid")}
              className={`p-2 rounded transition ${
                viewMode === "grid" ? "bg-primary text-primary-foreground" : "hover:bg-muted-foreground/20"
              }`}
            >
              <Grid3x3 className="w-5 h-5" />
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`p-2 rounded transition ${
                viewMode === "list" ? "bg-primary text-primary-foreground" : "hover:bg-muted-foreground/20"
              }`}
            >
              <List className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-4 gap-6">
          {/* Sidebar Filters */}
          <div className="lg:col-span-1">
            <Card className="p-6 sticky top-20">
              <h3 className="font-bold mb-4">Filtri</h3>

              {/* Subject Filter */}
              <div className="mb-6">
                <p className="text-sm font-semibold mb-3 text-foreground/70">Materia</p>
                <div className="space-y-2">
                  {subjects.map((subject) => (
                    <button
                      key={subject}
                      onClick={() => setSelectedSubject(subject)}
                      className={`w-full text-left px-3 py-2 rounded transition ${
                        selectedSubject === subject
                          ? "bg-primary text-primary-foreground font-medium"
                          : "text-foreground/60 hover:bg-muted"
                      }`}
                    >
                      {subject}
                    </button>
                  ))}
                </div>
              </div>

              {/* Tags Filter */}
              <div>
                <p className="text-sm font-semibold mb-3 text-foreground/70">Tag</p>
                <div className="space-y-2">
                  {allTags.map((tag) => (
                    <label key={tag} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedTags.includes(tag)}
                        onChange={() => toggleTag(tag)}
                        className="rounded"
                      />
                      <span className="text-sm">{tag}</span>
                    </label>
                  ))}
                </div>
              </div>
            </Card>
          </div>

          {/* Notes Grid/List */}
          <div className="lg:col-span-3">
            {viewMode === "grid" ? (
              <div className="grid md:grid-cols-2 gap-4">
                {filteredNotes.map((note) => (
                  <Card
                    key={note.id}
                    className="p-6 hover:shadow-lg transition-all cursor-pointer border-l-4 border-l-primary"
                  >
                    <div className="flex items-start gap-3 mb-4">
                      <div className="text-3xl">📄</div>
                      <div className="flex-1">
                        <h3 className="font-bold mb-1">{note.title}</h3>
                        <p className="text-xs text-foreground/60">
                          {note.type} • {note.size}
                        </p>
                      </div>
                      <span className="text-xs px-2 py-1 bg-primary/10 text-primary rounded">v{note.version}</span>
                    </div>

                    <p className="text-sm text-foreground/70 mb-4 line-clamp-2">{note.preview}</p>

                    <div className="space-y-2 mb-4">
                      <div className="flex gap-2 flex-wrap">
                        {note.tags.map((tag) => (
                          <span key={tag} className="text-xs px-2 py-1 bg-secondary/10 text-secondary rounded">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-xs text-foreground/60 mb-4 py-3 border-t border-border">
                      <div className="flex gap-4">
                        <span className="flex items-center gap-1">
                          <Eye className="w-3 h-3" /> {note.views}
                        </span>
                        <span className="flex items-center gap-1">
                          <Download className="w-3 h-3" /> {note.downloads}
                        </span>
                      </div>
                      <span className="flex items-center gap-1">
                        <User className="w-3 h-3" /> {note.author}
                      </span>
                    </div>

                    <Button className="w-full gap-2 bg-primary hover:bg-primary/90" size="sm">
                      <Download className="w-4 h-4" />
                      Scarica
                    </Button>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="space-y-3">
                {filteredNotes.map((note) => (
                  <Card
                    key={note.id}
                    className="p-4 hover:shadow-md transition-all cursor-pointer border-l-4 border-l-primary"
                  >
                    <div className="flex items-center gap-4 justify-between">
                      <div className="flex items-center gap-4 flex-1">
                        <div className="text-2xl">📄</div>
                        <div className="flex-1">
                          <h3 className="font-semibold">{note.title}</h3>
                          <p className="text-sm text-foreground/60">
                            {note.subject} • {note.type} • {note.size} • di {note.author}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-6 text-sm text-foreground/60">
                        <span className="flex items-center gap-1">
                          <Eye className="w-4 h-4" /> {note.views}
                        </span>
                        <span className="flex items-center gap-1">
                          <Download className="w-4 h-4" /> {note.downloads}
                        </span>
                        <Button className="gap-2 bg-primary hover:bg-primary/90" size="sm">
                          <Download className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}

            {filteredNotes.length === 0 && (
              <Card className="p-12 text-center">
                <FileText className="w-12 h-12 mx-auto mb-4 text-foreground/30" />
                <p className="text-foreground/60">Nessun appunto trovato</p>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
