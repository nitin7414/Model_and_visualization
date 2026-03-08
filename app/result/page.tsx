export default function ResultsPage() {
  return (
    <div className="min-h-screen bg-gray-950 text-white p-10">

      <h1 className="text-4xl font-bold mb-8">
        Model Results
      </h1>

      <div className="bg-gray-900 p-6 rounded-xl mb-6">
        <h3 className="text-xl mb-2">Accuracy</h3>
        <p className="text-2xl font-bold text-green-400">92%</p>
      </div>

      <div className="bg-gray-900 p-6 rounded-xl">
        <h3 className="text-xl mb-2">RMSE</h3>
        <p className="text-2xl font-bold text-blue-400">4.32</p>
      </div>

    </div>
  )
}