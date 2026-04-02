import { useSettingsStore } from '@/store/useSettingsStore'

// Helper function to format currency globally based on Zustand state.
// Note: Since this is used in React components often, we can wrap it or just call it 
// directly if we pass the currency in, or subscribe to the store inside the hook.
// To avoid strict React Hook Rules violations in loops, we export a pure function 
// and handle the store subscription at the component level.

export function getCurrencyFormatter(currencyCode) {
  // Map currency codes to their specific formatting rules
  const lookup = {
    'USD': { style: 'currency', currency: 'USD', locale: 'en-US' },
    'EUR': { style: 'currency', currency: 'EUR', locale: 'de-DE' },
    'INR': { style: 'currency', currency: 'INR', locale: 'en-IN' },
    'GBP': { style: 'currency', currency: 'GBP', locale: 'en-GB' },
  }

  const rule = lookup[currencyCode] || lookup['USD']
  
  return new Intl.NumberFormat(rule.locale, {
    style: rule.style,
    currency: rule.currency,
  })
}

// Deprecated global plain function (kept for backward compatibility, but shouldn't be used going forward if state changes dynamically)
export function formatCurrency(value, currencyCode = 'USD') {
  return getCurrencyFormatter(currencyCode).format(value)
}
