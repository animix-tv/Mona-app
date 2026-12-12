import items from '@/assets/currency'
import { Button } from "@/components/ui/button"
import {
  type ChartConfig,
  ChartContainer,
  ChartTooltip,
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
import { Field, FieldGroup } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Plus, WalletCards } from 'lucide-react'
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

  const c = () => items.filter((_) => {
    if (_.value === currency) return true
  })[0]

  const changeInput = (e) => {
    e.target.value = e.target.value.replace(/[^0-9.]/g, '').replace(/(\..*?)\..*/g, '')
  }



  const chartData = [
    { month: "January", desktop: 186, mobile: 80 },
    { month: "February", desktop: 305, mobile: 200 },
    { month: "March", desktop: 237, mobile: 120 },
    { month: "April", desktop: 73, mobile: 190 },
    { month: "May", desktop: 209, mobile: 130 },
    { month: "June", desktop: 214, mobile: 140 },
  ]

  const chartConfig = {
    desktop: {
      label: "Desktop",
      color: "#2563eb",
    },
    mobile: {
      label: "Mobile",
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
      <main className="app-shell">
        <header className="site-header">
          <a className="brand" href="#overview" aria-label="Mona home">
            <span ><WalletCards size={21} strokeWidth={2.2} /></span>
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
        <Card className='mt-[30px]'>
          <CardHeader>
            <CardTitle>BUDGET</CardTitle>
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
              }} defaultValue={currency}
                items={items}>
                <SelectTrigger className="w-[180px]">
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
          <CardContent className='text-xl'>
            {<p>{new Intl.NumberFormat(c().locale, {
              currency,
              style: 'currency',

            }).format(Number(budget))}</p>}
          </CardContent>
        </Card>
        <div className='mt-[30px]'>

          <Dialog>
            <form>
              <DialogTrigger render={<Button size='lg' className='w-[100%]'>
                <Plus />
                Add Expense/Earning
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
                      if (Number(earnRef.current.value)) {
                        const earned = Number(earnRef.current.value)
                        const sum = earned + Number(budget)
                        setBudget(String(sum))
                        localStorage.setItem('budget', String(sum))
                        earnRef.current.value = '0.00'
                        closeDialogRef.current.click()
                      }
                      else if (Number(expenseRef.current.value)) {
                        const spent = Number(expenseRef.current.value)
                        const newBudget = Number(budget) - spent
                        setBudget(String(newBudget))
                        localStorage.setItem('budget', String(newBudget))
                        expenseRef.current.value = '0.00'
                        closeDialogRef.current.click()
                      }
                    }} type="submit">Save changes</Button>
                </DialogFooter>
              </DialogContent>
            </form>
          </Dialog>
        </div>
        <Tabs defaultValue="today" className="mt-[25px] items-end flex w-[100%]">
          <TabsList>
            <TabsTrigger value="today">Today</TabsTrigger>
            <TabsTrigger value="week">Week</TabsTrigger>
            <TabsTrigger value="month">Month</TabsTrigger>
          </TabsList>
        </Tabs>

        <ChartContainer config={chartConfig} className="min-h-[200px] mt-[30px] w-full">
          <BarChart accessibilityLayer data={chartData}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="month"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(value) => value.slice(0, 3)}
            />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Bar dataKey="desktop" fill="var(--color-desktop)" radius={4} />
            <Bar dataKey="mobile" fill="var(--color-mobile)" radius={4} />
          </BarChart>
        </ChartContainer>
      </main>

    </>
  )
}

export default App
