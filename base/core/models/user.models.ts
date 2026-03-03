import { BudgetPlan } from "./budget.models"
import { UserReward } from "./reward/user-reward.models"

export type MembershipTier = "freemium" | "premium" | "vip"

export type UserStreak = {
  streakDate: string
}

type CurrencyAggregate = Record<string, number>

type BudgetSpendingSummary = {
  monthlySpent: CurrencyAggregate
  weeklySpent: CurrencyAggregate
}

export type User = {
  id: string
  email: string
  username: string
  tokens: number
  xp: number
  streaks: number
  membership_tier: MembershipTier
  created_at: string
  updated_at: string
  streakCount: number
  userStreaks: UserStreak[]
  userRewards?: UserReward[]
  budgetPlans?: BudgetPlan[]
  budgetSpendingSummary: BudgetSpendingSummary
  markedNoExpenseRecordToday: boolean
}
