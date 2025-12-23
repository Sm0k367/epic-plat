import React from 'react'
import { useUser } from '../context/UserContext'
import { FiArrowRight } from 'react-icons/fi'
import { Link } from 'react-router-dom'

const Dashboard = () => {
  const { isAuthenticated, user } = useUser()

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Access Denied</h1>
          <p className="text-neutral-600 dark:text-neutral-400 mb-8">
            Please log in to access the dashboard
          </p>
          <Link
            to="/login"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-epic text-white rounded-epic font-semibold hover:shadow-epic transition-shadow"
          >
            Go to Login
            <FiArrowRight />
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white dark:bg-neutral-950 py-12">
      <div className="container-epic">
        <h1 className="text-4xl font-bold mb-8">Welcome, {user?.name}!</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Image Generation Card */}
          <div className="card-epic">
            <h2 className="text-2xl font-bold mb-4">🎨 Image Generation</h2>
            <p className="text-neutral-600 dark:text-neutral-400 mb-4">
              Create stunning images from text prompts
            </p>
            <button className="btn-epic-primary w-full">
              Generate Image
            </button>
          </div>

          {/* Audio Generation Card */}
          <div className="card-epic">
            <h2 className="text-2xl font-bold mb-4">🎵 Audio Generation</h2>
            <p className="text-neutral-600 dark:text-neutral-400 mb-4">
              Synthesize high-quality audio with visualization
            </p>
            <button className="btn-epic-primary w-full">
              Generate Audio
            </button>
          </div>

          {/* Chat Card */}
          <div className="card-epic">
            <h2 className="text-2xl font-bold mb-4">💬 AI Chat</h2>
            <p className="text-neutral-600 dark:text-neutral-400 mb-4">
              Chat with our intelligent AI assistant
            </p>
            <button className="btn-epic-primary w-full">
              Open Chat
            </button>
          </div>
        </div>

        {/* Coming Soon Section */}
        <div className="mt-12 p-8 bg-gradient-light dark:bg-gradient-dark rounded-epic-lg border border-neutral-200 dark:border-neutral-800">
          <h2 className="text-2xl font-bold mb-4">🚀 Coming Soon</h2>
          <p className="text-neutral-600 dark:text-neutral-400">
            Video generation, advanced analytics, and collaborative features are coming soon!
          </p>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
