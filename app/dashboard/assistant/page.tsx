"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import {
  Bot,
  Send,
  Sparkles,
  Lightbulb,
  TrendingUp,
  PiggyBank,
  ArrowRight,
} from "lucide-react"

interface Message {
  id: number
  role: "user" | "assistant"
  content: string
  timestamp: Date
}

const suggestedQuestions = [
  {
    icon: Lightbulb,
    question: "How can I reduce my monthly expenses?",
  },
  {
    icon: TrendingUp,
    question: "Analyze my spending trends this month",
  },
  {
    icon: PiggyBank,
    question: "Am I on track to reach my savings goals?",
  },
  {
    icon: Sparkles,
    question: "What budgets should I adjust?",
  },
]

const initialMessages: Message[] = [
  {
    id: 1,
    role: "assistant",
    content:
      "Hello! I'm your AI financial assistant. I can help you analyze your spending patterns, provide budgeting advice, track your goals, and answer any questions about your finances. What would you like to know today?",
    timestamp: new Date(),
  },
]

export default function AssistantPage() {
  const [messages, setMessages] = useState<Message[]>(initialMessages)
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSend = async (message: string) => {
    if (!message.trim()) return

    const userMessage: Message = {
      id: messages.length + 1,
      role: "user",
      content: message,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsLoading(true)

    // Simulate AI response
    await new Promise((resolve) => setTimeout(resolve, 1500))

    const responses: Record<string, string> = {
      "How can I reduce my monthly expenses?":
        "Based on your spending data, here are my top recommendations:\n\n1. **Food & Dining ($600/month)**: You're spending 15% more than last month. Consider meal planning and cooking at home more often. This could save you $100-150/month.\n\n2. **Entertainment ($300/month)**: You're at 90% of budget. Review your subscriptions - you have 4 active streaming services. Consolidating to 2 could save $30/month.\n\n3. **Transportation ($400/month)**: If possible, consider carpooling or using public transit 2-3 days a week to reduce gas expenses.\n\nImplementing these changes could save you approximately $200-280 per month!",
      "Analyze my spending trends this month":
        "Here's your spending analysis for April:\n\n**Total Spent**: $3,842.50 (down 4.3% from March)\n\n**Top Categories**:\n- Housing: $1,500 (39%)\n- Food & Dining: $480 (12.5%)\n- Transportation: $320 (8.3%)\n\n**Observations**:\n- Great job reducing food spending by $75 compared to last month!\n- Entertainment is trending high - you've used 90% of budget with 10 days left\n- Your savings rate improved to 38%, up from 32% last month\n\n**Recommendation**: Consider pausing discretionary spending for the rest of the month to stay within budget.",
      "Am I on track to reach my savings goals?":
        "Let me check your goals progress:\n\n**Vacation Fund**: 75% complete ($3,750 of $5,000)\n- At current pace, you'll reach this 2 weeks early!\n- Great progress!\n\n**Emergency Fund**: 62% complete ($6,200 of $10,000)\n- On track for December deadline\n- Consider increasing monthly contribution by $50 to add cushion\n\n**New Laptop**: 40% complete ($800 of $2,000)\n- Behind schedule for June deadline\n- Need $600 in 2 months - increase contribution to $300/month\n\n**Overall**: You're doing well! Focus on the laptop goal if you want to stay on track.",
      "What budgets should I adjust?":
        "Based on your recent spending patterns, here are my budget recommendations:\n\n**Increase**:\n- Transportation: Current $400, Suggested $450 (you've been over 3 months in a row due to gas prices)\n\n**Decrease**:\n- Shopping: Current $500, Suggested $350 (you've consistently spent under $200)\n- Entertainment: Current $300, Suggested $250 (helps control overspending)\n\n**Keep the Same**:\n- Food & Dining: $600 is appropriate\n- Utilities: $250 matches actual usage\n\nThese adjustments would make your budgets more realistic while freeing up $150/month for savings!",
    }

    const assistantMessage: Message = {
      id: messages.length + 2,
      role: "assistant",
      content:
        responses[message] ||
        "I've analyzed your financial data. Based on your current situation, I'd recommend focusing on building your emergency fund while maintaining your current budget discipline. Would you like me to elaborate on any specific aspect of your finances?",
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, assistantMessage])
    setIsLoading(false)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    handleSend(input)
  }

  return (
    <div className="flex h-[calc(100vh-8rem)] flex-col">
      {/* Page header */}
      <div className="mb-4">
        <h1 className="text-2xl font-bold text-foreground">AI Financial Assistant</h1>
        <p className="text-muted-foreground">
          Get personalized insights and recommendations for your finances.
        </p>
      </div>

      <div className="flex flex-1 gap-6 overflow-hidden">
        {/* Chat area */}
        <Card className="flex flex-1 flex-col overflow-hidden">
          <CardContent className="flex flex-1 flex-col p-0">
            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4">
              <div className="space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={cn(
                      "flex gap-3",
                      message.role === "user" && "flex-row-reverse"
                    )}
                  >
                    {message.role === "assistant" && (
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary">
                        <Bot className="h-4 w-4 text-primary-foreground" />
                      </div>
                    )}
                    <div
                      className={cn(
                        "max-w-[80%] rounded-xl px-4 py-3",
                        message.role === "user"
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted text-card-foreground"
                      )}
                    >
                      <div className="whitespace-pre-wrap text-sm">
                        {message.content}
                      </div>
                    </div>
                  </div>
                ))}
                {isLoading && (
                  <div className="flex gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary">
                      <Bot className="h-4 w-4 text-primary-foreground" />
                    </div>
                    <div className="flex items-center gap-1 rounded-xl bg-muted px-4 py-3">
                      <div className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground [animation-delay:-0.3s]" />
                      <div className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground [animation-delay:-0.15s]" />
                      <div className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground" />
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>
            </div>

            {/* Input area */}
            <div className="border-t border-border p-4">
              <form onSubmit={handleSubmit} className="flex gap-2">
                <Input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about your finances..."
                  className="flex-1"
                  disabled={isLoading}
                />
                <Button type="submit" disabled={isLoading || !input.trim()}>
                  <Send className="h-4 w-4" />
                </Button>
              </form>
            </div>
          </CardContent>
        </Card>

        {/* Sidebar with suggestions */}
        <div className="hidden w-80 space-y-4 lg:block">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base text-card-foreground">
                <Sparkles className="h-4 w-4 text-primary" />
                Suggested Questions
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {suggestedQuestions.map((item, index) => (
                <button
                  key={index}
                  className="flex w-full items-center gap-3 rounded-lg border border-border p-3 text-left text-sm transition-colors hover:bg-muted"
                  onClick={() => handleSend(item.question)}
                  disabled={isLoading}
                >
                  <item.icon className="h-4 w-4 shrink-0 text-primary" />
                  <span className="flex-1 text-card-foreground">{item.question}</span>
                  <ArrowRight className="h-4 w-4 text-muted-foreground" />
                </button>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base text-card-foreground">Quick Insights</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Monthly Savings Rate</span>
                <span className="font-medium text-success">38%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Budget Adherence</span>
                <span className="font-medium text-warning">85%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Goals on Track</span>
                <span className="font-medium text-card-foreground">3/4</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Active Alerts</span>
                <span className="font-medium text-destructive">2</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
