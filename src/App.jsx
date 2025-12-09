import { useState, useEffect } from 'react'
import BookViewer from './components/BookViewer'

function App() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const dataUrl = import.meta.env.PROD
      ? 'https://media.githubusercontent.com/media/yunchi-098/presentation0/main/public/project.json'
      : '/project.json'

    fetch(dataUrl)
      .then(res => {
        if (!res.ok) throw new Error('Failed to load project data')
        return res.json()
      })
      .then(data => {
        console.log('Project Data:', data)
        setData(data)
        setLoading(false)
      })
      .catch(err => {
        console.error('Error loading data:', err)
        setError(err.message)
        setLoading(false)
      })
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center text-white">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p>Loading Presentation Data...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center text-red-500">
        <p>Error: {error}</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white p-4">
      <header className="mb-8 text-center">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
          Project Presentation
        </h1>
      </header>
      <main className="max-w-6xl mx-auto">
        {data && data.scene && data.scene.images ? (
          <BookViewer images={data.scene.images} />
        ) : (
          <div className="text-center text-gray-400">
            <p>No images found in project data.</p>
          </div>
        )}
      </main>
    </div>
  )
}

export default App
