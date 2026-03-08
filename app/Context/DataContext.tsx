"use client"
import { createContext, useContext, useState } from "react"

interface DataContextType {
  data: any[]
  setData: (data: any[]) => void
}

export const DataContext = createContext<DataContextType | null>(null)

export function DataProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<any[]>([])

  return (
    <DataContext.Provider value={{ data, setData }}>
      {children}
    </DataContext.Provider>
  )
}

export function useData() {
  const context = useContext(DataContext)

  if (!context) {
    throw new Error("useData must be used inside DataProvider")
  }

  return context
}