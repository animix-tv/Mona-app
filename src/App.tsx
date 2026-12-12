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
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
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
      localStorage.setItem('td', String(12))
    }
    else if (Number(localStorage.getItem('td')) !== new Date().getDate()) {
      localStorage.setItem('today', '{}')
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
        </div>
        {/* <Tabs defaultValue="today" className="mt-[25px] items-end flex w-[100%]">
          <TabsList>
            <TabsTrigger value="today">Today</TabsTrigger>
            <TabsTrigger value="week">Week</TabsTrigger>
            <TabsTrigger value="month">Month</TabsTrigger>
          </TabsList>
        </Tabs> */}
        {chartData.length !== 0 ? <ChartContainer config={chartConfig} className="min-h-[200px] mt-[30px] w-full">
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
          <Empty className=" min-h-[200px] mt-[30px] w-full">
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

      </main>

    </>
  )
}

export default App
