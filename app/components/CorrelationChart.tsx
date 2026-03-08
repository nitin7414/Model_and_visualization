"use client"

import { useMemo } from "react"
import { useData } from "../Context/DataContext"

export default function CorrelationHeatmap() {
  const { data } = useData()

  const correlationMatrix = useMemo(() => {
    if (!data || data.length === 0) return null

    const numericKeys = Object.keys(data[0]).filter(
      (key) => typeof data[0][key] === "number"
    )

    const matrix: any = {}
numericKeys.forEach((key1) => {
  matrix[key1] = {}

  numericKeys.forEach((key2) => {

    // Filter valid numeric pairs only
    const validPairs = data
      .map((row) => [row[key1], row[key2]])
      .filter(
        ([v1, v2]) =>
          typeof v1 === "number" &&
          typeof v2 === "number" &&
          !isNaN(v1) &&
          !isNaN(v2)
      )

    if (validPairs.length === 0) {
      matrix[key1][key2] = 0
      return
    }

    const values1 = validPairs.map(([v1]) => v1)
    const values2 = validPairs.map(([_, v2]) => v2)

    const mean1 =
      values1.reduce((a, b) => a + b, 0) / values1.length
    const mean2 =
      values2.reduce((a, b) => a + b, 0) / values2.length

    const numerator = values1.reduce(
      (sum, val, i) =>
        sum + (val - mean1) * (values2[i] - mean2),
      0
    )

    const denominator =
      Math.sqrt(
        values1.reduce(
          (sum, val) => sum + (val - mean1) ** 2,
          0
        )
      ) *
      Math.sqrt(
        values2.reduce(
          (sum, val) => sum + (val - mean2) ** 2,
          0
        )
      )

    matrix[key1][key2] =
      denominator === 0 ? 0 : numerator / denominator
  })
})

    return { numericKeys, matrix }
  }, [data])

  if (!correlationMatrix) return null

  const { numericKeys, matrix } = correlationMatrix

  return (
    <div className="mt-12 bg-gray-100 dark:bg-gray-900 p-6 rounded-2xl">
      <h3 className="text-xl font-semibold mb-6">
        Correlation Heatmap
      </h3>

      <div className="grid"
        style={{
          gridTemplateColumns: `repeat(${numericKeys.length + 1}, 1fr)`
        }}
      >
        <div></div>
        {numericKeys.map((col) => (
          <div key={col} className="text-center font-semibold">
            {col}
          </div>
        ))}

        {numericKeys.map((rowKey) => (
          <>
            <div key={rowKey} className="font-semibold">
              {rowKey}
            </div>

            {numericKeys.map((colKey) => {
              const value = matrix[rowKey][colKey]
              const intensity = Math.abs(value) * 255

              return (
                <div
                  key={colKey}
                  className="text-center text-xs p-2"
                  style={{
                    backgroundColor: `rgba(59,130,246,${
                      Math.abs(value)
                    })`
                  }}
                >
                  {value.toFixed(2)}
                </div>
              )
            })}
          </>
        ))}
      </div>
    </div>
  )
}