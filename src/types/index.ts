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
  icon: string
  color: string
  // monthly limit, null = unlimited
  monthlyLimit: number | null
}