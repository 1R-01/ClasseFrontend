"use client"

import { useState, useEffect } from "react"
import { Navbar } from "@/components/navbar"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Heart, MessageCircle, Share2, Filter, Plus, Zap } from "lucide-react"
import Link from "next/link"

const exercises = [
  {
    id: 1,
    title: "Equazioni di secondo grado",
    subject: "Matematica",
    difficulty: "Intermedio",
    author: "Prof. Rossi",
    question: "Risolvere: 2x² - 5x + 3 = 0",
    answer: "x = 1 oppure x = 3/2",
    category: "Algebra",
    likes: 24,
    comments: 8,
    views: 156,
  },
  {
    id: 2,
    title: "Forza e accelerazione",
    subject: "Fisica",
    difficulty: "Facile",
    author: "Prof. Bianchi",
    question: "Un oggetto di 5kg viene spinto con una forza di 20N. Qual è l'accelerazione?",
    answer: "a = F/m = 20N / 5kg = 4 m/s²",
    category: "Dinamica",
    likes: 18,
    comments: 5,
    views: 92,
  },
  {
    id: 3,
    title: "La fotosintesi clorofilliana",
    subject: "Biologia",
    difficulty: "Facile",
    author: "Prof. Verdi",
    question: "Spiegare il processo della fotosintesi in 3 punti",
    answer: "1) Cattura della luce\n2) Scissione dell'acqua\n3) Sintesi del glucosio",
    category: "Biologia Vegetale",
    likes: 32,
    comments: 12,
    views: 248,
  },
  {
    id: 4,
    title: "Coordinate cartesiane e polari",
    subject: "Matematica",
    difficulty: "Avanzato",
    author: "Prof. Rossi",
    question: "Convertire il punto P(3, 4) da coordinate cartesiane a polari",
    answer: "r = √(9+16) = 5, θ = arctan(4/3) ≈ 53.13°",
    category: "Geometria",
    likes: 15,
    comments: 6,
    views: 78,
  },
]

const subjects = ["Tutti", "Matematica", "Fisica", "Biologia", "Inglese", "Storia"]
const difficulties = ["Tutti", "Facile", "Intermedio", "Avanzato", "Potenziamento"]

export default function Esercizi() {
  const [expandedId, setExpandedId] = useState<number | null>(null)
  const [selectedSubject, setSelectedSubject] = useState("Tutti")
  const [selectedDifficulty, setSelectedDifficulty] = useState("Tutti")
  const [liked, setLiked] = useState<number[]>([])
  const [comments, setComments] = useState<{
    [key: number]: Array<{ id: number; author: string; text: string; date: string; avatar: string }>
  }>({})
  const [commentText, setCommentText] = useState<{ [key: number]: string }>({})
  const [expandedComments, setExpandedComments] = useState<number | null>(null)

  const filteredExercises = exercises.filter((ex) => {
    const subjectMatch = selectedSubject === "Tutti" || ex.subject === selectedSubject
    const difficultyMatch = selectedDifficulty === "Tutti" || ex.difficulty === selectedDifficulty
    return subjectMatch && difficultyMatch
  })

  const toggleLike = (id: number) => {
    setLiked((prev) => (prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]))
  }

  const addComment = (exerciseId: number) => {
    if (!commentText[exerciseId]?.trim()) return
    const newComment = {
      id: Date.now(),
      author: "Tu",
      text: commentText[exerciseId],
      date: "ora",
      avatar: "👤",
    }
    setComments((prev) => ({
      ...prev,
      [exerciseId]: [...(prev[exerciseId] || []), newComment],
    }))
    setCommentText((prev) => ({ ...prev, [exerciseId]: "" }))
  }

  useEffect(() => {
    const initialComments: { [key: number]: Array<any> } = {}
    exercises.forEach((ex) => {
      initialComments[ex.id] = [
        { id: 1, author: "Marco L.", text: "Grazie per l'esercizio, molto chiaro!", date: "2 ore fa", avatar: "👨‍💻" },
        {
          id: 2,
          author: "Sofia R.",
          text: "Potevi spiegare meglio il secondo passaggio?",
          date: "1 ora fa",
          avatar: "👩‍💼",
        },
      ]
    })
    setComments(initialComments)
  }, [])

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Esercizi</h1>
            <p className="text-foreground/60">Trova esercizi per ogni materia e difficoltà</p>
          </div>
          <Button className="gap-2 bg-primary hover:bg-primary/90">
            <Plus className="w-4 h-4" />
            Nuovo Esercizio
          </Button>
        </div>

        {/* Quiz section with button on the right */}
        <Card className="p-6 mb-8 bg-gradient-to-r from-secondary/10 to-primary/10 border-l-4 border-l-secondary flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold mb-2 flex items-center gap-2">
              <Zap className="w-5 h-5 text-secondary" />
              Quiz Automatici
            </h2>
            <p className="text-foreground/60">Metti alla prova le tue conoscenze con quiz generati automaticamente</p>
          </div>
          <Link href="/quiz">
            <Button className="gap-2 bg-secondary hover:bg-secondary/90 whitespace-nowrap ml-4">
              Vai ai Quiz
              <Zap className="w-4 h-4" />
            </Button>
          </Link>
        </Card>

        {/* Filters */}
        <Card className="p-6 mb-8 bg-card/50">
          <div className="flex items-center gap-4 mb-4">
            <Filter className="w-5 h-5 text-primary" />
            <span className="font-semibold">Filtri</span>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium mb-3">Materia</label>
              <div className="flex flex-wrap gap-2">
                {subjects.map((subject) => (
                  <button
                    key={subject}
                    onClick={() => setSelectedSubject(subject)}
                    className={`px-4 py-2 rounded-lg transition ${
                      selectedSubject === subject
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-foreground hover:bg-muted/80"
                    }`}
                  >
                    {subject}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-3">Difficoltà</label>
              <div className="flex flex-wrap gap-2">
                {difficulties.map((difficulty) => (
                  <button
                    key={difficulty}
                    onClick={() => setSelectedDifficulty(difficulty)}
                    className={`px-4 py-2 rounded-lg transition ${
                      selectedDifficulty === difficulty
                        ? "bg-secondary text-secondary-foreground"
                        : "bg-muted text-foreground hover:bg-muted/80"
                    }`}
                  >
                    {difficulty}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </Card>

        {/* Exercises List */}
        <div className="space-y-4">
          {filteredExercises.map((exercise) => (
            <Card
              key={exercise.id}
              className="p-6 hover:shadow-lg transition-all cursor-pointer border-l-4 border-l-secondary"
            >
              {/* Exercise Header */}
              <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h2 className="text-xl font-bold">{exercise.title}</h2>
                    <span
                      className={`text-xs px-2 py-1 rounded-full font-medium ${
                        exercise.difficulty === "Facile"
                          ? "bg-green-500/20 text-green-700"
                          : exercise.difficulty === "Intermedio"
                            ? "bg-yellow-500/20 text-yellow-700"
                            : "bg-red-500/20 text-red-700"
                      }`}
                    >
                      {exercise.difficulty}
                    </span>
                  </div>
                  <div className="flex gap-3 text-sm text-foreground/60">
                    <span className="bg-primary/10 px-2 py-1 rounded">{exercise.subject}</span>
                    <span>{exercise.category}</span>
                    <span>👤 {exercise.author}</span>
                  </div>
                </div>
                <div className="text-right text-sm text-foreground/60">
                  <div>{exercise.views} visualizzazioni</div>
                </div>
              </div>

              {/* Question */}
              <div className="bg-muted/50 p-4 rounded-lg mb-4">
                <p className="font-semibold text-foreground mb-1">Domanda:</p>
                <p className="text-foreground/80">{exercise.question}</p>
              </div>

              {/* Answer Toggle */}
              <button
                onClick={() => setExpandedId(expandedId === exercise.id ? null : exercise.id)}
                className="w-full p-4 bg-primary/10 text-primary font-semibold rounded-lg hover:bg-primary/20 transition mb-4"
              >
                {expandedId === exercise.id ? "Nascondi Risposta" : "Mostra Risposta"}
              </button>

              {/* Answer */}
              {expandedId === exercise.id && (
                <div className="bg-secondary/10 p-4 rounded-lg mb-4 border border-secondary/20">
                  <p className="font-semibold text-foreground mb-1">Risposta:</p>
                  <p className="text-foreground/80 whitespace-pre-line">{exercise.answer}</p>
                </div>
              )}

              {/* Actions */}
              <div className="flex gap-4 items-center text-foreground/60">
                <button
                  onClick={() => toggleLike(exercise.id)}
                  className="flex items-center gap-2 hover:text-primary transition"
                >
                  <Heart className="w-5 h-5" fill={liked.includes(exercise.id) ? "currentColor" : "none"} />
                  <span>{exercise.likes + (liked.includes(exercise.id) ? 1 : 0)}</span>
                </button>
                <button
                  onClick={() => setExpandedComments(expandedComments === exercise.id ? null : exercise.id)}
                  className="flex items-center gap-2 hover:text-secondary transition"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>{(comments[exercise.id] || []).length}</span>
                </button>
                <button className="flex items-center gap-2 hover:text-secondary transition ml-auto">
                  <Share2 className="w-5 h-5" />
                </button>
              </div>

              {/* Comments Section */}
              {expandedComments === exercise.id && (
                <div className="mt-6 pt-6 border-t border-border space-y-4">
                  <h4 className="font-bold text-foreground">Commenti ({(comments[exercise.id] || []).length})</h4>

                  {/* Comments List */}
                  <div className="space-y-3 max-h-64 overflow-y-auto">
                    {(comments[exercise.id] || []).map((comment) => (
                      <div key={comment.id} className="bg-muted/30 p-3 rounded-lg">
                        <div className="flex gap-2 mb-2">
                          <span className="text-lg">{comment.avatar}</span>
                          <div>
                            <p className="font-semibold text-sm">{comment.author}</p>
                            <p className="text-xs text-foreground/60">{comment.date}</p>
                          </div>
                        </div>
                        <p className="text-sm text-foreground/80">{comment.text}</p>
                      </div>
                    ))}
                  </div>

                  {/* Add Comment Form */}
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Scrivi un commento..."
                      value={commentText[exercise.id] || ""}
                      onChange={(e) => setCommentText((prev) => ({ ...prev, [exercise.id]: e.target.value }))}
                      className="flex-1 px-3 py-2 bg-input border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    <Button
                      size="sm"
                      onClick={() => addComment(exercise.id)}
                      className="bg-primary hover:bg-primary/90"
                    >
                      Commenta
                    </Button>
                  </div>
                </div>
              )}
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
