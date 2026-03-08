"use client"

import { useState } from "react"

export default function ModelsPage() {
  const [selectedModel, setSelectedModel] = useState("")

  const models = [
    "Linear Regression",
    "Random Forest",
    "XGBoost",
    "ARIMA",
    "Logistic Regression"
  ]

  return (
    <div className="min-h-screen bg-gray-950 text-white p-10">

      <h1 className="text-4xl font-bold mb-8">
        Select Model
      </h1>

      <div className="grid grid-cols-3 gap-6">

        {models.map((model) => (
          <div
            key={model}
            onClick={() => setSelectedModel(model)}
            className={`p-6 rounded-xl cursor-pointer transition ${
              selectedModel === model
                ? "bg-blue-600"
                : "bg-gray-900 hover:bg-gray-800"
            }`}
          >
            <h3 className="text-xl">{model}</h3>
          </div>
        ))}

      </div>

      <button className="mt-8 bg-green-600 px-6 py-3 rounded-xl">
        Train Model
      </button>

    </div>
  )
}