// This script generates a realistic initial dataset for testing the dashboard's 
// filtering and visualization logic. It's meant to simulate a few months 
// of financial activity for demonstration.

export const generateInitialData = () => {
  const transactions = []

  // Sample data points to mix and match
  const transactionTypes = [
    { label: "Starbucks Coffee", cat: "Food & Dining", kind: "expense", min: 4, max: 10 },
    { label: "Trader Joe's", cat: "Food & Dining", kind: "expense", min: 40, max: 120 },
    { label: "Gas / Fuel", cat: "Transport", kind: "expense", min: 30, max: 60 },
    { label: "Rent Payment", cat: "Bills & Utilities", kind: "expense", min: 1500, max: 2000 },
    { label: "Electricity Bill", cat: "Bills & Utilities", kind: "expense", min: 45, max: 95 },
    { label: "Prime Video", cat: "Entertainment", kind: "expense", min: 10, max: 15 },
    { label: "Tech Salary", cat: "Income", kind: "income", min: 4000, max: 6000 },
    { label: "Side Project", cat: "Income", kind: "income", min: 200, max: 800 },
    { label: "CVS Pharmacy", cat: "Healthcare", kind: "expense", min: 10, max: 40 },
    { label: "Nike Store", cat: "Shopping", kind: "expense", min: 50, max: 250 },
  ]

  const today = new Date()

  // Generate around 50 initial logs
  for (let i = 0; i < 50; i++) {
    // 1 in 10 chance for a big income spike
    const isPayday = i % 10 === 0
    const sample = isPayday ? transactionTypes[6] : transactionTypes[Math.floor(Math.random() * transactionTypes.length)]
    
    // Spread data out over the last 90 days to show trend lines
    const offset = Math.floor(Math.random() * 90)
    const txDate = new Date(today.getTime() - offset * 24 * 60 * 60 * 1000)
    
    const val = Number((sample.min + Math.random() * (sample.max - sample.min)).toFixed(2))

    transactions.push({
      id: `dev-tx-${i}-${offset}`,
      date: txDate.toISOString(),
      description: sample.label,
      category: sample.cat,
      type: sample.kind,
      amount: val
    })
  }

  // Sort chronologically for the store
  return transactions.sort((x, y) => new Date(y.date) - new Date(x.date))
}

export const mockTransactions = generateInitialData()
