import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
  BarChart3,
  Wallet,
  Target,
  Bot,
  ArrowRight,
  CheckCircle,
  Shield,
  TrendingUp,
} from "lucide-react"

const features = [
  {
    icon: Wallet,
    title: "Budget Management",
    description: "Create and track budgets for every category. Get alerts when you're close to limits.",
  },
  {
    icon: Target,
    title: "Goal Tracking",
    description: "Set savings goals with deadlines and watch your progress with visual trackers.",
  },
  {
    icon: BarChart3,
    title: "Insightful Reports",
    description: "Understand your spending patterns with detailed charts and monthly comparisons.",
  },
  {
    icon: Bot,
    title: "AI Assistant",
    description: "Get personalized financial advice and recommendations from our smart assistant.",
  },
]

const benefits = [
  "Track income, expenses, and debts in one place",
  "Visualize your financial health with charts",
  "Set and achieve your savings goals",
  "Get AI-powered insights and recommendations",
  "Export reports for tax or record keeping",
  "Bank-level security for your data",
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <header className="fixed top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
              <span className="text-lg font-bold text-primary-foreground">H</span>
            </div>
            <span className="text-xl font-semibold text-foreground">Hamira</span>
          </Link>
          <div className="flex items-center gap-4">
            <Button variant="ghost" asChild>
              <Link href="/login">Sign In</Link>
            </Button>
            <Button asChild>
              <Link href="/register">Get Started</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Take Control of Your{" "}
              <span className="text-primary">Financial Future</span>
            </h1>
            <p className="mt-6 text-pretty text-lg leading-relaxed text-muted-foreground sm:text-xl">
              Hamira helps you manage income, expenses, budgets, and savings goals with 
              AI-powered insights. Personal and microbusiness finance made simple.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button size="lg" asChild>
                <Link href="/register">
                  Start Free Today
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/login">Sign In to Dashboard</Link>
              </Button>
            </div>
          </div>
        </div>
        
        {/* Background decoration */}
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute left-1/2 top-0 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-primary/5 blur-3xl" />
        </div>
      </section>

      {/* Features Section */}
      <section className="border-y border-border bg-muted/30 py-20 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Everything You Need to Manage Money
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Powerful tools designed to help you understand and improve your financial health.
            </p>
          </div>
          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="rounded-xl border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-card-foreground">
                  {feature.title}
                </h3>
                <p className="mt-2 text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Why Choose Hamira?
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Built with simplicity and power in mind. Hamira gives you the tools to understand 
                your finances without the complexity of traditional accounting software.
              </p>
              <ul className="mt-8 space-y-4">
                {benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3">
                    <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <span className="text-card-foreground">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex items-center justify-center">
              <div className="relative">
                <div className="rounded-2xl border border-border bg-card p-8 shadow-xl">
                  <div className="flex items-center gap-4">
                    <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-primary">
                      <TrendingUp className="h-8 w-8 text-primary-foreground" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Total Savings</p>
                      <p className="text-3xl font-bold text-card-foreground">$24,562</p>
                    </div>
                  </div>
                  <div className="mt-6 space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Emergency Fund</span>
                      <span className="font-medium text-card-foreground">62%</span>
                    </div>
                    <div className="h-2 rounded-full bg-muted">
                      <div className="h-2 w-[62%] rounded-full bg-primary" />
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Vacation Fund</span>
                      <span className="font-medium text-card-foreground">75%</span>
                    </div>
                    <div className="h-2 rounded-full bg-muted">
                      <div className="h-2 w-[75%] rounded-full bg-chart-2" />
                    </div>
                  </div>
                </div>
                <div className="absolute -bottom-4 -right-4 rounded-xl border border-border bg-card p-4 shadow-lg">
                  <div className="flex items-center gap-2">
                    <Shield className="h-5 w-5 text-success" />
                    <span className="text-sm font-medium text-card-foreground">Bank-level Security</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t border-border bg-muted/30 py-20 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Ready to Transform Your Finances?
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Join thousands of users who have taken control of their financial future with Hamira.
            </p>
            <div className="mt-8">
              <Button size="lg" asChild>
                <Link href="/register">
                  Get Started for Free
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <span className="text-sm font-bold text-primary-foreground">H</span>
              </div>
              <span className="font-semibold text-foreground">Hamira</span>
            </div>
            <p className="text-sm text-muted-foreground">
              &copy; {new Date().getFullYear()} Hamira. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
