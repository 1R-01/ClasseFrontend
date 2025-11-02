"use client"

import { Navbar } from "@/components/navbar"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Sparkles, Send } from "lucide-react"
import { useState } from "react"

export default function AssistentePage() {
  const [messages, setMessages] = useState([
    {
      type: "assistant",
      text: "Ciao! Sono il tuo Assistente IA. Posso aiutarti con:\n- Spiegazioni di argomenti\n- Suggerimenti per gli esercizi\n- Consigli su progetti\n- Risposte a domande generali",
    },
  ])
  const [inputValue, setInputValue] = useState("")

  const handleSendMessage = () => {
    if (inputValue.trim()) {
      setMessages([...messages, { type: "user", text: inputValue }])

      // Simulate AI response
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          {
            type: "assistant",
            text: "Grazie per la domanda! Sto elaborando la tua richiesta. In una versione futura integrerò veri modelli AI per rispondere alle tue domande in dettaglio.",
          },
        ])
      }, 500)

      setInputValue("")
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-4xl mx-auto px-4 py-8 h-[calc(100vh-80px)] flex flex-col">
        {/* Header */}
        <div className="mb-6 flex items-center gap-3">
          <div className="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center">
            <Sparkles className="w-6 h-6 text-secondary" />
          </div>
          <h1 className="text-2xl font-bold">Assistente IA</h1>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto mb-6 space-y-4">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.type === "user" ? "justify-end" : "justify-start"}`}>
              <Card
                className={`max-w-lg p-4 ${
                  msg.type === "user"
                    ? "bg-primary text-primary-foreground"
                    : "bg-card text-foreground border border-border"
                }`}
              >
                <p className="whitespace-pre-wrap">{msg.text}</p>
              </Card>
            </div>
          ))}
        </div>

        {/* Input */}
        <div className="flex gap-3">
          <input
            type="text"
            placeholder="Scrivi una domanda..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
            className="flex-1 px-4 py-3 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <Button onClick={handleSendMessage} className="bg-primary hover:bg-primary/90 gap-2">
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
