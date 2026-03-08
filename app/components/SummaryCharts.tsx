"use client"

import { useState, useMemo } from "react"
import { useData } from "../Context/DataContext"
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts"

export default function DataExplorer() {
  const { data } = useData()

  if (!data || data.length === 0) {
    return <p>No data available</p>
  }

  const columns = Object.keys(data[0])

  const numericColumns = columns.filter((key) =>
    data.some(
      (row) =>
        typeof row[key] === "number" && !isNaN(row[key])
    )
  )

  const categoricalColumns = columns.filter(
    (key) => !numericColumns.includes(key)
  )

  const [selectedColumn, setSelectedColumn] = useState(columns[0])
  const [chartType, setChartType] = useState("line")

  // Histogram binning
  const histogramData = useMemo(() => {
    if (!numericColumns.includes(selectedColumn)) return []

    const values = data
      .map((row) => row[selectedColumn])
      .filter((v) => typeof v === "number" && !isNaN(v))

    const min = Math.min(...values)
    const max = Math.max(...values)
    const binCount = 10
    const binSize = (max - min) / binCount

    const bins = Array.from({ length: binCount }, (_, i) => ({
      range: `${(min + i * binSize).toFixed(1)} - ${(min + (i + 1) * binSize).toFixed(1)}`,
      count: 0
    }))

    values.forEach((val) => {
      const index = Math.min(
        Math.floor((val - min) / binSize),
        binCount - 1
      )
      bins[index].count++
    })

    return bins
  }, [data, selectedColumn])

  // Pie / categorical frequency
  const frequencyData = useMemo(() => {
    const freq: any = {}

    data.forEach((row) => {
      const value = row[selectedColumn]
      if (value !== null && value !== undefined) {
        freq[value] = (freq[value] || 0) + 1
      }
    })

    return Object.keys(freq).map((key) => ({
      name: key,
      value: freq[key]
    }))
  }, [data, selectedColumn])

  return (
    <div className="mt-12 bg-gray-100 dark:bg-gray-900 p-6 rounded-2xl h-[600px]">

      <div className="flex gap-4 mb-6">

        {/* Column Selector */}
        <select
          value={selectedColumn}
          onChange={(e) => setSelectedColumn(e.target.value)}
          className="px-4 py-2 rounded bg-white dark:bg-gray-800 border"
        >
          {columns.map((col) => (
            <option key={col}>{col}</option>
          ))}
        </select>

        {/* Chart Type Selector */}
        <select
          value={chartType}
          onChange={(e) => setChartType(e.target.value)}
          className="px-4 py-2 rounded bg-white dark:bg-gray-800 border"
        >
          <option value="line">Line</option>
          <option value="bar">Bar</option>
          <option value="histogram">Histogram</option>
          <option value="pie">Pie</option>
        </select>
      </div>

      <ResponsiveContainer width="100%" height="85%">

        {/* LINE */}
        {chartType === "line" && numericColumns.includes(selectedColumn) && (
          <LineChart data={data.slice(0, 200)}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey={columns[0]} />
            <YAxis />
            <Tooltip />
            <Line dataKey={selectedColumn} stroke="#3b82f6" />
          </LineChart>
        )}

        {/* BAR */}
        {chartType === "bar" && numericColumns.includes(selectedColumn) && (
          <BarChart data={data.slice(0, 200)}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey={columns[0]} />
            <YAxis />
            <Tooltip />
            <Bar dataKey={selectedColumn} fill="#22c55e" />
          </BarChart>
        )}

        {/* HISTOGRAM */}
        {chartType === "histogram" &&
          numericColumns.includes(selectedColumn) && (
            <BarChart data={histogramData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="range" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#f97316" />
            </BarChart>
          )}

        {/* PIE */}
        {chartType === "pie" && (
          <PieChart>
            <Tooltip />
            <Pie
              data={frequencyData}
              dataKey="value"
              nameKey="name"
              outerRadius={150}
              fill="#8884d8"
              label
            />
          </PieChart>
        )}

      </ResponsiveContainer>

    </div>
  )
}