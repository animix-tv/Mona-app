import items from '@/assets/currency'
import { Button } from "@/components/ui/button"
import {
  type ChartConfig, ChartContainer /* ... */, ChartTooltip,
  ChartTooltipContent
} from "@/components/ui/chart"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { Field, FieldGroup } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { BarChart3, Plus, WalletCards } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts"
import './App.css'
import { Avatar, AvatarFallback } from './components/ui/avatar'
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle
} from "./components/ui/card"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./components/ui/select"
function App() {
  const [currency, setCurrency] = useState(localStorage.getItem('currency') || 'USD')
  const [budget, setBudget] = useState(localStorage.getItem('budget') || '0.00')
  const expenseRef = useRef<HTMLInputElement>(null)
  const earnRef = useRef<HTMLInputElement>(null)
  const saveRef = useRef<HTMLButtonElement>(null)
  const closeDialogRef = useRef<HTMLButtonElement>(null)
  const [today, setT] = useState((localStorage.getItem('today') && JSON.parse(localStorage.getItem('today')) || {}))

  const c = () => items.filter((_) => {
    if (_.value === currency) return true
  })[0]

  const changeInput = (e) => {
    e.target.value = e.target.value.replace(/[^0-9.]/g, '').replace(/(\..*?)\..*/g, '')
  }
  useEffect(()=>{
    if (!localStorage.getItem('td')) {
      localStorage.setItem('td', String(new Date().getDate() ))
    }
    else if (Number(localStorage.getItem('td')) !== new Date().getDate()) {
      localStorage.setItem('today', '{}')
      localStorage.setItem('td', String(new Date().getDate()))
    }
  })


  /*
  
    const chartData = [
      { month: "January", expenses: 186, earnings: 80 },
      { month: "February", expenses: 305, earnings: 200 },
      { month: "March", expenses: 237, earnings: 120 },
      { month: "April", expenses: 73, earnings: 190 },
      { month: "May", expenses: 209, earnings: 130 },
      { month: "June", expenses: 214, earnings: 140 },
    ]*/
  const chartData = Object.keys(today).map((_) => {
    return {
      time: _,
      expenses: today[_].expenses || 0,
      earnings: today[_].earnings || 0
    }
  })

  const chartConfig = {
    expenses: {
      label: "Expenses",
      color: "#2563eb",
    },
    earnings: {
      label: "Earnings",
      color: "#60a5fa",
    },
  } satisfies ChartConfig



  useEffect(() => {
    const budget = Number(localStorage.getItem('budget'))
    if (!budget) {
      localStorage.setItem('budget', '0.00')
    }
  })
  return (
    <>
      <main className="app-shell mx-auto min-h-screen w-full max-w-345 px-4 pb-10 sm:px-6 lg:px-8">
        <header className="site-header">
          <a className="brand" href="#overview" aria-label="Mona home">
            <span className="brand-mark"><WalletCards size={21} strokeWidth={2.2} /></span>
            <span className="brand-name">Mona<span className="brand-period">.</span></span>
          </a>
          {/* 
        <nav className="primary-nav" aria-label="Main navigation">
          <a className="nav-link is-active" href="#overview" aria-current="page">
            <LayoutDashboard size={17} />
            <span>Overview</span>
          </a>
          <a className="nav-link" href="#transactions">
            <ArrowDownUp size={17} />
            <span>Transactions</span>
          </a>
          <a className="nav-link" href="#budgets">Budgets</a>
          <a className="nav-link" href="#goals">Goals</a>
        </nav> */}

          <div className="header-actions">
            {/* <button className="icon-button notification-button" type="button" aria-label="Notifications">
            <Bell size={19} />
            <span className="notification-dot" />
          </button> */}
            <Avatar>
              <AvatarFallback>CN</AvatarFallback>
            </Avatar>
          </div>
        </header>
        <section className="mt-9 sm:mt-12" aria-labelledby="overview-title">
          <div className="mb-6">
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Personal finance</p>
              <h1 id="overview-title" className="font-heading text-3xl font-semibold text-foreground">Daily overview</h1>
              <p className="mt-2 text-sm text-muted-foreground">{new Intl.DateTimeFormat(undefined, {
                weekday: 'long', month: 'long', day: 'numeric', year: 'numeric'
              }).format(new Date())}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-4 lg:grid-cols-[minmax(0,1.1fr)_minmax(320px,0.9fr)]">
            <Card className="min-h-52 min-w-0 justify-center border-primary/20">
              <CardHeader className="flex items-start justify-between gap-4">
                <CardTitle className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Available balance</CardTitle>
                <CardAction>
                  <Select onValueChange={async (value) => {
                    const conversion_rates = await fetch(`https://v6.exchangerate-api.com/v6/9282e685d5f9131be407d404/latest/${value}`)
                    const data = await conversion_rates.json()
                    if (!data) return
                    const newBudget = Number(budget) / data.conversion_rates[currency]
                    setCurrency(value)
                    localStorage.setItem('currency', value)
                    setBudget(String(newBudget))
                    localStorage.setItem('budget', String(newBudget))
                  }} defaultValue={currency} items={items}>
                    <SelectTrigger className="w-36">
                      <SelectValue placeholder="Currency" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        {items.map((item) => (
                          <SelectItem key={item.value} value={item.value}>
                            {item.label}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </CardAction>
              </CardHeader>
              <CardContent>
                <p className="text-4xl font-bold tabular-nums text-primary sm:text-5xl">{new Intl.NumberFormat(c().locale, {
                  currency,
                  style: 'currency',
                }).format(Number(budget))}</p>
                <p className="mt-2 text-sm text-muted-foreground">Your current balance</p>
              </CardContent>
            </Card>

            <Card className="min-w-0 justify-between gap-6 p-6 sm:p-7">
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Keep your numbers current</p>
                <h2 className="font-heading text-xl font-semibold text-foreground">Add a transaction</h2>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">Record money in or out and see it reflected in your balance.</p>
              </div>
              <Dialog>
                <form>
                  <DialogTrigger render={<Button size='lg' className='w-full sm:w-auto'>
                    <Plus />
                    Add expense or earning
                  </Button>} />
                  <DialogContent className="sm:max-w-sm">
                <DialogHeader>
                  <DialogTitle>Edit Expenses/Earining</DialogTitle>
                  <DialogDescription>
                    Make changes to your earnings/expenses here. Click save when you&apos;re
                    done.
                    <br></br>
                    Note: You can only save one field, you can't input in both
                  </DialogDescription>
                </DialogHeader>
                <FieldGroup>
                  <Field>
                    <Label htmlFor="expense-1">Expense</Label>
                    <Input
                      ref={expenseRef}
                      onChange={(e) => {
                        if ((Number(e.target.value))) {
                          earnRef.current.disabled = true
                        }
                        else earnRef.current.disabled = false
                        changeInput(e)
                        if (Number(e.target.value) > Number(budget)) {
                          saveRef.current.disabled = true
                        }
                        else saveRef.current.disabled = false


                      }}
                      inputMode="numeric"
                      id="expense-1"
                      name="expense"
                      defaultValue="0.00" />
                  </Field>
                  <Field>
                    <Label htmlFor="earning-1">Earning</Label>
                    <Input ref={earnRef} onChange={(e) => {
                      if ((Number(e.target.value))) {
                        expenseRef.current.disabled = true
                      }
                      else expenseRef.current.disabled = false
                      changeInput(e)
                    }} inputMode="numeric" id="earning-1" name="earning" defaultValue="0.00" />
                  </Field>
                </FieldGroup>
                <DialogFooter>
                  <DialogClose render={<Button ref={closeDialogRef} variant="outline">Cancel</Button>} />
                  <Button
                    ref={saveRef}
                    onClick={() => {
                      const date = new Date();
                      date.setMinutes(0, 0, 0);
                      const time = `${date.getHours()}:00`; // "3:00"
                      if (Number(earnRef.current.value)) {
                        const earned = Number(earnRef.current.value)
                        const sum = earned + Number(budget)
                        setBudget(String(sum))
                        localStorage.setItem('budget', String(sum))
                        earnRef.current.value = '0.00'
                        closeDialogRef.current.click()
                        const oldEarnings = today[time]?.earnings || 0
                        const newToday = { ...today }
                        if (!newToday[time]) newToday[time] = { earnings: 0 }
                        newToday[time].earnings = oldEarnings + earned
                        setT(newToday)
                        localStorage.setItem('today', JSON.stringify(newToday))
                      }
                      else if (Number(expenseRef.current.value)) {
                        const spent = Number(expenseRef.current.value)
                        const newBudget = Number(budget) - spent
                        setBudget(String(newBudget))
                        localStorage.setItem('budget', String(newBudget))
                        expenseRef.current.value = '0.00'
                        closeDialogRef.current.click()

                        const oldExpenses = today[time]?.expenses || 0
                        const newToday = { ...today }
                        if (!newToday[time]) newToday[time] = { expenses: 0 }
                        newToday[time].expenses = oldExpenses + spent
                        setT(newToday)
                        localStorage.setItem('today', JSON.stringify(newToday))
                      }
                    }} type="submit">Save changes</Button>
                </DialogFooter>
                  </DialogContent>
                </form>
              </Dialog>
            </Card>
          </div>
          <section className="mt-12 border-t border-border pt-7" aria-labelledby="activity-title">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Transactions by hour</p>
                <h2 id="activity-title" className="font-heading text-xl font-semibold text-foreground">Today's activity</h2>
              </div>
              <span className="pb-0.5 text-sm text-muted-foreground">{chartData.length} {chartData.length === 1 ? 'time period' : 'time periods'}</span>
            </div>
        {chartData.length !== 0 ? <ChartContainer config={chartConfig} className="mt-5 h-[min(42vh,360px)] min-h-60 w-full">
          <BarChart accessibilityLayer data={chartData}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="time"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
            />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Bar dataKey="expenses" fill="var(--color-expenses)" radius={4} />
            <Bar dataKey="earnings" fill="var(--color-earnings)" radius={4} />
          </BarChart>
        </ChartContainer> :
          <Empty className="mt-5 min-h-60 w-full">
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <BarChart3 />
              </EmptyMedia>
              <EmptyTitle>No data</EmptyTitle>
              <EmptyDescription>
                There is no data to display for this chart yet.
              </EmptyDescription>
            </EmptyHeader>
          </Empty>
        }
          </section>
        </section>

      </main>

    </>
  )
}

export default App
