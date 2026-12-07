import { type ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Plus, WalletCards } from 'lucide-react'
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts"
import './App.css'
import { Avatar, AvatarFallback } from './components/ui/avatar'
import { Button } from "./components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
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
  const items = [
    { label: "NGN - Nigerian Naira (₦)", value: "NGN" },
    { label: "USD - US Dollar ($)", value: "USD" },
    { label: "EUR - Euro (€)", value: "EUR" },
    { label: "GBP - British Pound (£)", value: "GBP" },
    { label: "GHS - Ghanaian Cedi (₵)", value: "GHS" },
    { label: "KES - Kenyan Shilling", value: "KES" },
    { label: "ZAR - South African Rand", value: "ZAR" },
  ]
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
              <Select items={items}>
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
            <p>$1000</p>
          </CardContent>
        </Card>
        <div className='mt-[30px]'>
          <Button size='lg' className='w-[100%]'>
            <Plus />
            Add Expense/Earning
          </Button>
        </div>
        <div className="mt-[25px] flex justify-end w-[100%]">
          <Tabs defaultValue="today" className="">
            <TabsList>
              <TabsTrigger value="today">Today</TabsTrigger>
              <TabsTrigger value="week">Week</TabsTrigger>
              <TabsTrigger value="month">Month</TabsTrigger>
            </TabsList>
            <TabsContent value="account">Make changes to your account here.</TabsContent>
            <TabsContent value="password">Change your password here.</TabsContent>
          </Tabs>

        </div>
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
