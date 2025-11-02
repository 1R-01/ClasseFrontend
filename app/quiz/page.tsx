"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Play, CheckCircle, XCircle, TrendingUp, Search } from "lucide-react"

const quizzes = [
  {
    id: 1,
    title: "Quiz Matematica Settimanale",
    description: "Testa le tue conoscenze su algebra e geometria",
    difficulty: "Intermedio",
    questions: 10,
    timeLimit: 15,
    bestScore: 85,
    attempts: 3,
    subject: "Matematica",
  },
  {
    id: 2,
    title: "Quiz Fisica - Cinematica",
    description: "Verifica velocità, accelerazione e moto",
    difficulty: "Avanzato",
    questions: 8,
    timeLimit: 12,
    bestScore: 75,
    attempts: 2,
    subject: "Fisica",
  },
  {
    id: 3,
    title: "Quiz Biologia - Cellula",
    description: "Struttura e funzioni della cellula",
    difficulty: "Facile",
    questions: 12,
    timeLimit: 10,
    bestScore: 95,
    attempts: 1,
    subject: "Biologia",
  },
  {
    id: 4,
    title: "Quiz Matematica - Frazioni",
    description: "Operazioni con frazioni e numeri decimali",
    difficulty: "Facile",
    questions: 10,
    timeLimit: 8,
    bestScore: 92,
    attempts: 2,
    subject: "Matematica",
  },
  {
    id: 5,
    title: "Quiz Fisica - Termodinamica",
    description: "Calore, temperatura ed entropia",
    difficulty: "Avanzato",
    questions: 10,
    timeLimit: 15,
    bestScore: 70,
    attempts: 1,
    subject: "Fisica",
  },
  {
    id: 6,
    title: "Quiz Biologia - Evoluzione",
    description: "Teoria dell'evoluzione e selezione naturale",
    difficulty: "Intermedio",
    questions: 8,
    timeLimit: 10,
    bestScore: 88,
    attempts: 2,
    subject: "Biologia",
  },
]

const QuizQuestion = {
  id: 1,
  question: "Quale è la soluzione di: 2x + 3 = 11?",
  options: ["x = 2", "x = 4", "x = 6", "x = 8"],
  correct: 1,
}

export default function QuizPage() {
  const [activeQuiz, setActiveQuiz] = useState<number | null>(null)
  const [quizStarted, setQuizStarted] = useState(false)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [score, setScore] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [answered, setAnswered] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null)
  const [quizFinished, setQuizFinished] = useState(false)

  const subjects = ["Matematica", "Fisica", "Biologia"]

  const filteredQuizzes = quizzes.filter((quiz) => {
    const matchesSearch =
      quiz.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      quiz.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesSubject = !selectedSubject || quiz.subject === selectedSubject
    return matchesSearch && matchesSubject
  })

  const startQuiz = (quizId: number) => {
    setActiveQuiz(quizId)
    setQuizStarted(true)
    setCurrentQuestion(0)
    setScore(0)
    setSelectedAnswer(null)
    setAnswered(false)
    setQuizFinished(false)
  }

  const handleAnswer = (optionIndex: number) => {
    if (!answered) {
      setSelectedAnswer(optionIndex)
      setAnswered(true)
      if (optionIndex === QuizQuestion.correct) {
        setScore(score + 1)
      }
    }
  }

  const nextQuestion = () => {
    setCurrentQuestion(currentQuestion + 1)
    setSelectedAnswer(null)
    setAnswered(false)
  }

  const finishQuiz = () => {
    setQuizFinished(true)
  }

  const resetQuiz = () => {
    setActiveQuiz(null)
    setQuizStarted(false)
    setQuizFinished(false)
  }

  if (quizStarted && activeQuiz && quizFinished) {
    const maxQuestions = 10
    const percentage = Math.round((score / maxQuestions) * 100)
    const isExcellent = percentage >= 90
    const isGood = percentage >= 70
    const isAverage = percentage >= 50

    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="max-w-2xl mx-auto px-4 py-12 flex items-center justify-center min-h-[80vh]">
          <div className="w-full">
            <Card className="p-8 text-center bg-gradient-to-br from-primary/10 to-secondary/10 animate-in fade-in zoom-in duration-500">
              {/* Score Circle Animation */}
              <div className="mb-8 flex justify-center">
                <div className="relative w-40 h-40">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 160 160">
                    {/* Background circle */}
                    <circle
                      cx="80"
                      cy="80"
                      r="70"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="4"
                      className="text-muted"
                    />
                    {/* Animated score circle */}
                    <circle
                      cx="80"
                      cy="80"
                      r="70"
                      fill="none"
                      strokeWidth="4"
                      strokeDasharray={`${(percentage / 100) * 440} 440`}
                      className={`transition-all duration-1000 ${
                        isExcellent
                          ? "stroke-green-500"
                          : isGood
                            ? "stroke-blue-500"
                            : isAverage
                              ? "stroke-yellow-500"
                              : "stroke-red-500"
                      }`}
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span
                      className={`text-5xl font-bold ${isExcellent ? "text-green-600" : isGood ? "text-blue-600" : isAverage ? "text-yellow-600" : "text-red-600"}`}
                    >
                      {percentage}%
                    </span>
                    <span className="text-sm text-foreground/60">
                      {score}/{maxQuestions}
                    </span>
                  </div>
                </div>
              </div>

              {/* Message */}
              <h2 className="text-3xl font-bold mb-2">
                {isExcellent
                  ? "🎉 Eccellente!"
                  : isGood
                    ? "👏 Bravissimo!"
                    : isAverage
                      ? "📚 Continua così!"
                      : "💪 Ritenta!"}
              </h2>
              <p className="text-lg text-foreground/70 mb-8">
                {isExcellent
                  ? "Hai ottenuto un risultato straordinario! Continua così!"
                  : isGood
                    ? "Hai risposto correttamente a molte domande. Ottimo lavoro!"
                    : isAverage
                      ? "Hai fatto un buon tentativo. Prova di nuovo per migliorare!"
                      : "Non è andata male. Studia un po' di più e ritenta!"}
              </p>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 mb-8 p-4 bg-muted/50 rounded-lg">
                <div>
                  <p className="text-xs text-foreground/60 mb-1">Risposte Esatte</p>
                  <p className="text-2xl font-bold text-green-600">{score}</p>
                </div>
                <div>
                  <p className="text-xs text-foreground/60 mb-1">Risposte Sbagliate</p>
                  <p className="text-2xl font-bold text-red-600">{maxQuestions - score}</p>
                </div>
                <div>
                  <p className="text-xs text-foreground/60 mb-1">Percentuale</p>
                  <p className="text-2xl font-bold text-primary">{percentage}%</p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-4">
                <Button onClick={() => startQuiz(activeQuiz)} variant="outline" className="flex-1">
                  Ritenta
                </Button>
                <Button onClick={resetQuiz} className="flex-1 bg-primary hover:bg-primary/90">
                  Torna ai Quiz
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </div>
    )
  }

  if (quizStarted && activeQuiz) {
    const isLastQuestion = currentQuestion === 9
    const maxQuestions = 10

    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="max-w-2xl mx-auto px-4 py-8">
          {/* Progress */}
          <Card className="p-6 mb-6 bg-gradient-to-r from-primary/10 to-secondary/10">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold">Quiz Matematica</h2>
              <span className="text-sm text-foreground/60">
                Domanda {currentQuestion + 1}/{maxQuestions}
              </span>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <div
                className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full transition-all"
                style={{ width: `${((currentQuestion + 1) / maxQuestions) * 100}%` }}
              ></div>
            </div>
          </Card>

          {/* Question */}
          <Card className="p-8">
            <h3 className="text-2xl font-bold mb-6">{QuizQuestion.question}</h3>

            {/* Options */}
            <div className="space-y-3 mb-8">
              {QuizQuestion.options.map((option, idx) => (
                <button
                  key={idx}
                  onClick={() => handleAnswer(idx)}
                  disabled={answered}
                  className={`w-full p-4 text-left rounded-lg border-2 transition ${
                    selectedAnswer === idx
                      ? idx === QuizQuestion.correct
                        ? "border-green-500 bg-green-500/10"
                        : "border-red-500 bg-red-500/10"
                      : answered && idx === QuizQuestion.correct
                        ? "border-green-500 bg-green-500/10"
                        : "border-border hover:border-primary/50"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-medium">{option}</span>
                    {answered && idx === QuizQuestion.correct && <CheckCircle className="w-5 h-5 text-green-500" />}
                    {answered && selectedAnswer === idx && idx !== QuizQuestion.correct && (
                      <XCircle className="w-5 h-5 text-red-500" />
                    )}
                  </div>
                </button>
              ))}
            </div>

            {/* Navigation */}
            {answered && (
              <div className="flex gap-4">
                {isLastQuestion ? (
                  <Button onClick={finishQuiz} className="w-full bg-primary hover:bg-primary/90">
                    Vedi Risultati
                  </Button>
                ) : (
                  <Button onClick={nextQuestion} className="w-full bg-primary hover:bg-primary/90">
                    Domanda Successiva
                  </Button>
                )}
              </div>
            )}
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Quiz Automatici</h1>
          <p className="text-foreground/60">Testa le tue conoscenze con quiz generati automaticamente</p>
        </div>

        <div className="mb-8 space-y-4">
          {/* Search Bar */}
          <div className="flex items-center gap-2 bg-muted rounded-lg px-4 py-2">
            <Search className="w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Cerca quiz..."
              className="bg-transparent outline-none text-sm w-full placeholder-muted-foreground"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Subject Filter */}
          <div className="flex gap-2 flex-wrap">
            <button
              onClick={() => setSelectedSubject(null)}
              className={`px-4 py-2 rounded-lg transition ${
                !selectedSubject ? "bg-primary text-primary-foreground" : "bg-muted text-foreground hover:bg-muted/80"
              }`}
            >
              Tutte le Materie
            </button>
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

        {/* Quizzes Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {filteredQuizzes.length > 0 ? (
            filteredQuizzes.map((quiz) => (
              <Card key={quiz.id} className="p-6 hover:shadow-lg transition-all flex flex-col">
                <div className="mb-4 flex-1">
                  <h2 className="text-xl font-bold mb-2">{quiz.title}</h2>
                  <p className="text-foreground/60 text-sm mb-4">{quiz.description}</p>

                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-foreground/60">Materia</span>
                      <span className="font-medium text-primary">{quiz.subject}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-foreground/60">Difficoltà</span>
                      <span
                        className={`font-medium ${
                          quiz.difficulty === "Facile"
                            ? "text-green-600"
                            : quiz.difficulty === "Intermedio"
                              ? "text-yellow-600"
                              : "text-red-600"
                        }`}
                      >
                        {quiz.difficulty}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-foreground/60">Domande</span>
                      <span className="font-medium">{quiz.questions}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-foreground/60">Tempo</span>
                      <span className="font-medium">{quiz.timeLimit} min</span>
                    </div>
                  </div>
                </div>

                {/* Stats */}
                <div className="p-3 bg-primary/10 rounded-lg mb-4">
                  <div className="flex items-center gap-2 mb-2">
                    <TrendingUp className="w-4 h-4 text-primary" />
                    <span className="text-sm font-semibold text-primary">Migliore: {quiz.bestScore}%</span>
                  </div>
                  <p className="text-xs text-foreground/60">{quiz.attempts} tentativi</p>
                </div>

                <Button onClick={() => startQuiz(quiz.id)} className="w-full gap-2 bg-primary hover:bg-primary/90">
                  <Play className="w-4 h-4" />
                  Inizia Quiz
                </Button>
              </Card>
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <p className="text-foreground/60">Nessun quiz trovato</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
