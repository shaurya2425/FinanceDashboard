import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { generateInitialData } from '@/data/mockData'

export const useTransactionStore = create(
  persist(
    (set, get) => ({
      transactions: [],
      initialized: false,
      
      initTransactions: () => {
        const { transactions, initialized } = get()
        if (!initialized || transactions.length === 0) {
          set({ transactions: generateInitialData(), initialized: true })
        }
      },

      addTransaction: (transaction) => {
        set((state) => ({
          transactions: [
            { ...transaction, id: `tx-new-${Date.now()}` },
            ...state.transactions
          ]
        }))
      },

      editTransaction: (id, updatedTx) => {
        set((state) => ({
          transactions: state.transactions.map((tx) =>
            tx.id === id ? { ...tx, ...updatedTx } : tx
          )
        }))
      },

      deleteTransaction: (id) => {
        set((state) => ({
          transactions: state.transactions.filter((tx) => tx.id !== id)
        }))
      }
    }),
    {
      name: 'finance-transactions-storage-v3',
    }
  )
)
