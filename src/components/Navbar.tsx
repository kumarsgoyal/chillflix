"use client"

interface Props {
  activeTab: string
  setActiveTab: (tab: string) => void
}

export default function Navbar({
  activeTab,
  setActiveTab,
}: Props) {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-black/30">
      <div className="max-w-7xl mx-auto flex items-center justify-between p-4">
        <div className="flex items-center gap-3 group cursor-pointer">
          <div className="relative">
            <img
              src="/chillflix.png"
              alt="ChillFlix logo"
              className="h-12 w-auto group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-red-500 opacity-0 group-hover:opacity-20 rounded-full blur-xl transition-opacity duration-300"></div>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <button
            onClick={() => setActiveTab('home')}
            className={`px-4 py-2 font-medium transition-all duration-300 ${
              activeTab === 'home'
                ? 'text-red-500'
                : 'text-white hover:text-red-400'
            }`}
          >
            Home
          </button>

          <button
            onClick={() => setActiveTab('search')}
            className={`px-4 py-2 font-medium transition-all duration-300 ${
              activeTab === 'search'
                ? 'text-red-500'
                : 'text-white hover:text-red-400'
            }`}
          >
            Search
          </button>
        </div>
      </div>
    </nav>
  )
}