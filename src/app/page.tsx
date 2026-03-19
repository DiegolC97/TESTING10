import Link from 'next/link'

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="z-10 max-w-5xl w-full items-center justify-center font-mono text-sm">
        <div className="text-center">
          <h1 className="text-6xl font-bold mb-8 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            TESTEST
          </h1>
          <p className="text-xl mb-8 text-gray-600 dark:text-gray-300">
            Welcome to your Next.js application
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-12 max-w-2xl mx-auto">
            <div className="p-6 border border-gray-200 dark:border-gray-800 rounded-lg hover:border-blue-500 transition-colors">
              <h2 className="text-2xl font-semibold mb-2">
                Documentation →
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Learn about Next.js features and API
              </p>
            </div>
            
            <div className="p-6 border border-gray-200 dark:border-gray-800 rounded-lg hover:border-blue-500 transition-colors">
              <h2 className="text-2xl font-semibold mb-2">
                Learn →
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Master Next.js through interactive courses
              </p>
            </div>
            
            <div className="p-6 border border-gray-200 dark:border-gray-800 rounded-lg hover:border-blue-500 transition-colors">
              <h2 className="text-2xl font-semibold mb-2">
                Templates →
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Explore starter templates for Next.js
              </p>
            </div>
            
            <div className="p-6 border border-gray-200 dark:border-gray-800 rounded-lg hover:border-blue-500 transition-colors">
              <h2 className="text-2xl font-semibold mb-2">
                Deploy →
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Deploy your app instantly with Vercel
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
