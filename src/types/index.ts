export type TransactionType = 'income' | 'expense'

export interface Transaction {
  id: string
  type: TransactionType
  // always positive, sign decided by type
  amount: number
  categoryId: string | null
  description: string
  // date format YYYY-MM-DD
  date: string
}

export interface Category {
  id: string
  name: string
  color: string
  // monthly limit, null = unlimited
  monthlyLimit: number | null
}

export interface Goal {
  id: string
  name: string
  // always positive, progress = saved / target
  target: number
  saved: number
  color: string
}