import { Routes, Route } from "react-router-dom"
import { Analytics } from "@vercel/analytics/react"
import HomePage from "@/pages/HomePage"
import LoginPage from "@/pages/LoginPage"
import RegisterPage from "@/pages/RegisterPage"
import ForgotPasswordPage from "@/pages/ForgotPasswordPage"
import { DashboardLayout } from "@/layouts/DashboardLayout"
import DashboardHomePage from "@/pages/dashboard/DashboardHomePage"
import BudgetsPage from "@/pages/dashboard/BudgetsPage"
import TransactionsPage from "@/pages/dashboard/TransactionsPage"
import GoalsPage from "@/pages/dashboard/GoalsPage"
import ReportsPage from "@/pages/dashboard/ReportsPage"
import AssistantPage from "@/pages/dashboard/AssistantPage"
import SettingsPage from "@/pages/dashboard/SettingsPage"

export default function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<DashboardHomePage />} />
          <Route path="transactions" element={<TransactionsPage />} />
          <Route path="budgets" element={<BudgetsPage />} />
          <Route path="goals" element={<GoalsPage />} />
          <Route path="reports" element={<ReportsPage />} />
          <Route path="assistant" element={<AssistantPage />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>
      </Routes>
      {import.meta.env.PROD && <Analytics />}
    </>
  )
}
