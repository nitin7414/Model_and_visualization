import Link from "next/link"

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-900 to-black text-white flex flex-col items-center justify-center">
      
      <h1 className="text-5xl font-bold mb-6">
        AutoML Prediction Platform
      </h1>

      <p className="text-xl text-gray-300 mb-10 text-center max-w-2xl">
        Upload your dataset, clean it automatically, choose a model,
        and generate predictions in seconds.
      </p>

      <Link href="/upload">
        <button className="bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-xl text-lg transition">
          Get Started
        </button>
      </Link>

    </main>
  )
}