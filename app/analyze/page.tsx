"use client"

import { useMemo } from "react"
import { useData } from "../Context/DataContext"
import SummaryChart from "../components/SummaryCharts"
import CorrelationHeatmap from "../components/CorrelationChart"

export default function AnalyzePage() {
  const { data } = useData()

  const stats = useMemo(() => {
    if (!data || data.length === 0) {
      return {
        rows: 0,
        columns: 0,
        missing: 0
      }
    }

    const rows = data.length
    const columns = Object.keys(data[0]).length

    let missing = 0

    data.forEach((row) => {
      Object.values(row).forEach((value) => {
        if (
          value === null ||
          value === undefined ||
          value === "" ||
          (typeof value === "number" && isNaN(value))
        ) {
          missing++
        }
      })
    })

    return { rows, columns, missing }
  }, [data])

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 
                    text-black dark:text-white p-10">

      <h1 className="text-4xl font-bold mb-8">
        Dataset Overview
      </h1>

      <div className="grid grid-cols-3 gap-6 mb-10">

        <div className="bg-gray-100 dark:bg-gray-900 
                        p-6 rounded-xl">
          <h3 className="text-lg">Rows</h3>
          <p className="text-2xl font-bold">
            {stats.rows}
          </p>
        </div>

        <div className="bg-gray-100 dark:bg-gray-900 
                        p-6 rounded-xl">
          <h3 className="text-lg">Columns</h3>
          <p className="text-2xl font-bold">
            {stats.columns}
          </p>
        </div>

        <div className="bg-gray-100 dark:bg-gray-900 
                        p-6 rounded-xl">
          <h3 className="text-lg">Missing Values</h3>
          <p className="text-2xl font-bold">
            {stats.missing}
          </p>
        </div>

      </div>

      <SummaryChart />
      <CorrelationHeatmap />

    </div>
  )
}