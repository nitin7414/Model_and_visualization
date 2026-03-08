"use client"

import { useState } from "react"
import DragDropUpload from "../components/DragDropupload"
import LoadingSpinner from "../components/LoadingSpinner"
import { useRouter } from "next/navigation"
import Papa from "papaparse"
import { useData } from "../Context/DataContext"

export default function UploadPage() {
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const { setData } = useData()

  const handleUpload = (file: File) => {
    setLoading(true)

    Papa.parse(file, {
      header: true,
      dynamicTyping: true,
      complete: (results) => {
        setData(results.data as any[])
        setLoading(false)
        router.push("/analyze")
      }
    })
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col items-center justify-center p-10">
      <div className="bg-gray-900 p-10 rounded-2xl shadow-lg w-[600px]">

        <h2 className="text-3xl font-semibold mb-6 text-center">
          Upload Dataset
        </h2>

        <DragDropUpload onFileUpload={handleUpload} />

        {loading && <LoadingSpinner />}

      </div>
    </div>
  )
}
