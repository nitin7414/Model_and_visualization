"use client"

import { useCallback, useState } from "react"
import { useDropzone } from "react-dropzone"

interface Props {
  onFileUpload: (file: File) => void
}

export default function DragDropUpload({ onFileUpload }: Props) {
  const [fileName, setFileName] = useState("")

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0]
    if (file) {
      setFileName(file.name)
      onFileUpload(file)
    }
  }, [onFileUpload])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "text/csv": [".csv"] }
  })

  return (
    <div
      {...getRootProps()}
      className={`border-2 border-dashed p-10 rounded-2xl text-center cursor-pointer transition
        ${isDragActive ? "border-blue-500 bg-gray-800" : "border-gray-600"}
      `}
    >
      <input {...getInputProps()} />
      {isDragActive ? (
        <p className="text-blue-400">Drop the file here...</p>
      ) : (
        <p className="text-gray-300">
          Drag & drop CSV file here, or click to select
        </p>
      )}

      {fileName && (
        <p className="mt-4 text-green-400">Selected: {fileName}</p>
      )}
    </div>
  )
}