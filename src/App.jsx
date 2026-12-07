
import { useEffect, useState } from 'react'
import axios from 'axios'
import './App.css'

function App() {
  const [userData, setUserData] = useState([])
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const limit = 10

  // Fetch data from API
  useEffect(() => {
    const controller = new AbortController()

    const getData = async () => {
      try {
        setLoading(true)
        setError('')
        setUserData([])

        const response = await axios.get(
          'https://picsum.photos/v2/list',
          {
            params: {
              page: page,
              limit: limit
            },
            signal: controller.signal
          }
        )

        setUserData(response.data)
      } catch (err) {
        if (!axios.isCancel(err)) {
          setError('Something went wrong! Please try again.')
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    getData()

    return () => {
      controller.abort()
    }
  }, [page])

  // Next page
  const handleNext = () => {
    if (userData.length === limit && !loading) {
      setPage(prevPage => prevPage + 1)
    }
  }

  // Previous page
  const handlePrevious = () => {
    if (page > 1 && !loading) {
      setPage(prevPage => prevPage - 1)
    }
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white px-4 py-8 sm:px-6 lg:px-10">

      {/* Header */}
      <header className="max-w-7xl mx-auto mb-8 text-center">
        <h1 className="text-3xl sm:text-4xl font-bold mb-3">
          Photo Gallery
        </h1>

        <p className="text-slate-400">
          Explore beautiful photos from Lorem Picsum
        </p>
      </header>

      <main className="max-w-7xl mx-auto">

        {/* Page Information */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-3 mb-6">
          <h2 className="text-xl font-semibold">
            All Photos
          </h2>

          <p className="text-slate-400 text-sm">
            Page <span className="text-white font-bold">{page}</span>
            {' '}•{' '}
            {userData.length} photos
          </p>
        </div>

        {/* Loading */}
        {loading && (
          <div className="text-center py-20">
            <div className="loader mx-auto mb-4"></div>
            <p className="text-slate-400">Loading photos...</p>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="text-center py-16">
            <p className="text-red-400 mb-4">{error}</p>

            <button
              onClick={() => setPage(current => current)}
              className="bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded-lg"
            >
              Retry
            </button>
          </div>
        )}

        {/* Empty Data */}
        {!loading && !error && userData.length === 0 && (
          <p className="text-center text-slate-400 py-16">
            No photos available on this page.
          </p>
        )}

        {/* Photo Grid */}
        {!loading && !error && userData.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">

            {userData.map((photo) => (
              <div
                key={photo.id}
                className="photo-card bg-slate-900 rounded-xl overflow-hidden border border-slate-800"
              >
                <a
                  href={photo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    src={photo.download_url}
                    alt={`Photo by ${photo.author}`}
                    loading="lazy"
                    className="w-full h-56 object-cover"
                  />

                  <div className="p-4">
                    <h3 className="font-semibold text-white truncate">
                      {photo.author}
                    </h3>

                    <p className="text-sm text-slate-400 mt-1">
                      Photo ID: {photo.id}
                    </p>
                  </div>
                </a>
              </div>
            ))}

          </div>
        )}

        {/* Pagination */}
        {!loading && !error && userData.length > 0 && (
          <div className="flex justify-center items-center gap-5 mt-10">

            <button
              onClick={handlePrevious}
              disabled={page === 1}
              className="pagination-btn"
            >
              ← Previous
            </button>

            <span className="text-white font-semibold">
              {page}
            </span>

            <button
              onClick={handleNext}
              disabled={userData.length < limit}
              className="pagination-btn"
            >
              Next →
            </button>

          </div>
        )}

      </main>
    </div>
  )
}

export default App
