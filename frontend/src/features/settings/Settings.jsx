import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { useSettingsStore } from '@/store/useSettingsStore'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Trash2, Plus } from 'lucide-react'
import EmojiPicker from 'emoji-picker-react'

export function Settings() {
  const { currency, setCurrency, categories, addCategory, deleteCategory } = useSettingsStore()
  
  const [newCatName, setNewCatName] = useState('')
  const [newCatEmoji, setNewCatEmoji] = useState('🛒')
  const [newCatType, setNewCatType] = useState('expense')
  const [showPicker, setShowPicker] = useState(false)

  const handleAddCategory = (e) => {
    e.preventDefault()
    if (!newCatName || !newCatEmoji) return
    addCategory({ name: newCatName, emoji: newCatEmoji, type: newCatType })
    setNewCatName('')
  }

  const currencies = [
    { value: 'USD', label: 'US Dollar ($)' },
    { value: 'EUR', label: 'Euro (€)' },
    { value: 'GBP', label: 'British Pound (£)' },
    { value: 'INR', label: 'Indian Rupee (₹)' }
  ]

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-text-primary">Settings</h2>
        <p className="text-text-secondary">Customize your dashboard preferences and category taxonomy.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Regional Preferences</CardTitle>
            <CardDescription>Select your primary display currency.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <label className="text-sm font-medium">Currency</label>
              <select 
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="w-full flex h-10 rounded-md border border-border bg-bg-surface px-3 py-2 text-sm text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {currencies.map(c => (
                  <option key={c.value} value={c.value}>{c.label}</option>
                ))}
              </select>
            </div>
          </CardContent>
        </Card>

        <Card className="row-span-2">
          <CardHeader>
            <CardTitle>Custom Categories</CardTitle>
            <CardDescription>Manage options for income and expenses.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <form onSubmit={handleAddCategory} className="flex flex-col gap-3 p-4 rounded-xl border border-border bg-bg-primary">
              <h4 className="text-sm font-semibold">Add New Category</h4>
              <div className="flex gap-2">
                <div className="relative">
                  <Input 
                    type="text" 
                    value={newCatEmoji} 
                    onChange={(e) => setNewCatEmoji(e.target.value)} 
                    onClick={() => setShowPicker(!showPicker)}
                    className="w-16 text-center cursor-pointer"
                    maxLength={2}
                    readOnly
                    required
                  />
                  {showPicker && (
                    <div className="absolute z-50 top-12 left-0 shadow-lg">
                      <EmojiPicker 
                        onEmojiClick={(emojiData) => {
                          setNewCatEmoji(emojiData.emoji)
                          setShowPicker(false)
                        }} 
                      />
                    </div>
                  )}
                </div>
                <Input 
                  type="text" 
                  placeholder="Category Name"
                  value={newCatName} 
                  onChange={(e) => setNewCatName(e.target.value)} 
                  className="flex-1"
                  required
                />
              </div>
              <div className="flex gap-2 items-center justify-between">
                 <select 
                  value={newCatType}
                  onChange={(e) => setNewCatType(e.target.value)}
                  className="flex h-9 rounded-md border border-border bg-bg-surface px-3 py-1 text-sm text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <option value="expense">Expense</option>
                  <option value="income">Income</option>
                </select>
                <Button type="submit" size="sm">
                  <Plus className="h-4 w-4 mr-1" /> Add
                </Button>
              </div>
            </form>

            <div className="space-y-2 max-h-[400px] overflow-y-auto pr-2">
              <h4 className="text-sm font-semibold mb-3">Existing Categories</h4>
              {categories.map(c => (
                <div key={c.id} className="flex items-center justify-between p-3 rounded-lg border border-border bg-bg-primary">
                  <div className="flex items-center gap-3">
                    <span className="text-xl">{c.emoji}</span>
                    <span className="font-medium text-sm text-text-primary">{c.name}</span>
                    <span className="text-xs text-text-muted capitalize">({c.type})</span>
                  </div>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="h-8 w-8 text-text-muted hover:text-semantic-negative hover:bg-red-100"
                    onClick={() => deleteCategory(c.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
