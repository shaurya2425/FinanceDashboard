import { format } from 'date-fns'

export const exportToCSV = (transactions) => {
  if (!transactions || transactions.length === 0) return

  const fileName = `finance_report_${format(new Date(), 'yyyy_MM_dd')}.xls`
  
  // Calculate totals for a summary footer
  const totalIncome = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0)
  const totalExpense = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0)
  const netBalance = totalIncome - totalExpense

  // Minimalist "Apple-like" styles for Excel
  const styles = `
    <style>
      table { border-collapse: collapse; width: 100%; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; color: #1E293B; }
      th { background-color: #0F172A; color: #FFFFFF; font-weight: 600; border: 1pt solid #0F172A; text-align: left; padding: 12px; font-size: 11pt; }
      td { border-bottom: 1pt solid #F1F5F9; padding: 10px; vertical-align: middle; font-size: 10pt; }
      
      .row-alt { background-color: #F8FAFC; }
      
      /* Semantic colors restricted to the Amount column for minimal look */
      .amount-income { color: #059669; font-weight: 600; text-align: right; }
      .amount-expense { color: #DC2626; font-weight: 600; text-align: right; }
      
      .date-cell { color: #64748B; min-width: 110px; }
      .category-badge { color: #475569; font-size: 9pt; }
      
      .footer-row td { background-color: #F1F5F9; font-weight: bold; border-top: 2pt solid #0F172A; padding: 12px; }
      .balance-pos { color: #059669; }
      .balance-neg { color: #DC2626; }
    </style>
  `

  let tableHtml = `
    <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
    <head>
      <meta http-equiv="content-type" content="text/plain; charset=UTF-8">
      ${styles}
    </head>
    <body>
      <h2 style="font-family: sans-serif; color: #0F172A; margin-bottom: 20px;">Financial Activity Report</h2>
      <table>
        <thead>
          <tr>
            <th style="width: 120px;">DATE</th>
            <th style="width: 280px;">DESCRIPTION</th>
            <th style="width: 140px;">CATEGORY</th>
            <th style="width: 100px;">TYPE</th>
            <th style="width: 120px; text-align: right;">AMOUNT</th>
          </tr>
        </thead>
        <tbody>
  `

  transactions.forEach((tx, idx) => {
    const isAlt = idx % 2 === 1
    const amountClass = tx.type === 'income' ? 'amount-income' : 'amount-expense'
    const rowClass = isAlt ? 'row-alt' : ''
    
    tableHtml += `
      <tr class="${rowClass}">
        <td class="date-cell">${format(new Date(tx.date), 'MMM dd, yyyy')}</td>
        <td style="font-weight: 500;">${tx.description}</td>
        <td class="category-badge">${tx.category}</td>
        <td style="text-transform: capitalize; color: #94A3B8;">${tx.type}</td>
        <td class="${amountClass}">${tx.type === 'income' ? '+' : '-'}${tx.amount.toFixed(2)}</td>
      </tr>
    `
  })

  // Add Summary Footer
  tableHtml += `
        </tbody>
        <tfoot>
          <tr class="footer-row">
            <td colspan="3">SUMMARY</td>
            <td style="text-align: right; color: #64748B;">Net Balance:</td>
            <td style="text-align: right;" class="${netBalance >= 0 ? 'balance-pos' : 'balance-neg'}">
              ${netBalance >= 0 ? '+' : ''}${netBalance.toFixed(2)}
            </td>
          </tr>
        </tfoot>
      </table>
      <p style="font-size: 8pt; color: #94A3B8; margin-top: 20px;">Generated via FinanceDashboard AI • ${format(new Date(), 'PPpp')}</p>
    </body>
    </html>
  `

  const blob = new Blob([tableHtml], { type: 'application/vnd.ms-excel' })
  const url = URL.createObjectURL(blob)
  
  const link = document.createElement("a")
  link.href = url
  link.download = fileName
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}
