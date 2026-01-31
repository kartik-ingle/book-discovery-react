import React from 'react'
const api_key = import.meta.env.VITE_API_KEY
import { useState, useEffect, useRef } from 'react';


function App() {
  const [query, setQuery] = useState("")
  const [books, setBooks] = useState([]);
  const [error, setError] = useState("");
  const [isDark, setIsDark] = useState(true);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [selectBook, setSelectBook] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const booksRef = useRef(null);

  useEffect(() => {
    if (selectBook) {
      // Prevent scrolling when modal is open
      document.body.style.overflow = 'hidden';
    } else {
      // Restore scrolling when modal is closed
      document.body.style.overflow = 'unset';
    }
    
    // Cleanup on component unmount
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectBook]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleSearch = () => {
    if (query.trim()) {
      searchBook();
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const searchBook = async () => {

    if(!query.trim()) return;
    setError("");
    setBooks([]);

    setIsLoading(true);

    try{
      const res = await fetch(
          `https://www.googleapis.com/books/v1/volumes?q=${query}&maxResults=10&key=${api_key}`
      )

      if(!res.ok) {
        throw new Error("API Error")
      }

      const data = await res.json();
      console.log(data);

      await new Promise(resolve => setTimeout(resolve, 600))

      setBooks(data.items || []);
      setIsLoading(false);
      setShowResults(true);

      setTimeout(() => {
        booksRef.current?.scrollIntoView({behavior: 'smooth', block: 'start'});
      }, 60)
    } catch(error) {
      console.log(error.message);
      setError("Something went wrong");
      setIsLoading(false);
    }

  }


  const genres = [
    { 
      name: 'Fiction', 
      icon: '📚', 
      gradient: isDark ? 'from-violet-600 via-purple-600 to-fuchsia-600' : 'from-violet-400 via-purple-400 to-fuchsia-500',
      shadow: isDark ? 'shadow-violet-500/50' : 'shadow-violet-400/50'
    },
    { 
      name: 'Mystery', 
      icon: '🔍', 
      gradient: isDark ? 'from-amber-600 via-yellow-600 to-orange-600' : 'from-amber-400 via-yellow-400 to-orange-500',
      shadow: isDark ? 'shadow-amber-500/50' : 'shadow-amber-400/50'
    },
    { 
      name: 'Romance', 
      icon: '💝', 
      gradient: isDark ? 'from-rose-600 via-pink-600 to-fuchsia-600' : 'from-rose-400 via-pink-400 to-fuchsia-500',
      shadow: isDark ? 'shadow-rose-500/50' : 'shadow-rose-400/50'
    },
    { 
      name: 'Sci-Fi', 
      icon: '🚀', 
      gradient: isDark ? 'from-cyan-600 via-blue-600 to-indigo-600' : 'from-cyan-400 via-blue-400 to-indigo-500',
      shadow: isDark ? 'shadow-cyan-500/50' : 'shadow-cyan-400/50'
    },
    { 
      name: 'Fantasy', 
      icon: '🐉', 
      gradient: isDark ? 'from-emerald-600 via-green-600 to-teal-600' : 'from-emerald-400 via-green-400 to-teal-500',
      shadow: isDark ? 'shadow-emerald-500/50' : 'shadow-emerald-400/50'
    },
    { 
      name: 'Thriller', 
      icon: '⚡', 
      gradient: isDark ? 'from-red-600 via-orange-600 to-amber-600' : 'from-red-400 via-orange-400 to-amber-500',
      shadow: isDark ? 'shadow-red-500/50' : 'shadow-red-400/50'
    },
    { 
      name: 'Biography', 
      icon: '👤', 
      gradient: isDark ? 'from-slate-600 via-gray-600 to-zinc-600' : 'from-slate-400 via-gray-400 to-zinc-500',
      shadow: isDark ? 'shadow-slate-500/50' : 'shadow-slate-400/50'
    },
    { 
      name: 'History', 
      icon: '🏛️', 
      gradient: isDark ? 'from-yellow-700 via-amber-700 to-orange-700' : 'from-yellow-500 via-amber-500 to-orange-600',
      shadow: isDark ? 'shadow-yellow-600/50' : 'shadow-yellow-500/50'
    },
  ];


  return (
    <div 
      className={`min-h-screen relative overflow-hidden transition-all duration-700 ${
        isDark 
          ? 'bg-zinc-950' 
          : 'bg-amber-50'
      }`}
    >
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {isDark ? (
          <>
            <div 
              className="absolute w-[600px] h-[600px] rounded-full bg-gradient-to-br from-violet-600/20 to-fuchsia-600/20 blur-3xl"
              style={{
                top: '10%',
                left: `${20 + mousePosition.x * 0.02}%`,
                transform: 'translate(-50%, -50%)',
                transition: 'all 0.3s ease-out'
              }}
            />
            <div 
              className="absolute w-[500px] h-[500px] rounded-full bg-gradient-to-br from-cyan-600/15 to-blue-600/15 blur-3xl"
              style={{
                bottom: '20%',
                right: `${10 + mousePosition.y * 0.02}%`,
                transform: 'translate(50%, 50%)',
                transition: 'all 0.3s ease-out'
              }}
            />
          </>
        ) : (
          <>
            <div 
              className="absolute w-[700px] h-[700px] rounded-full bg-gradient-to-br from-orange-200/40 to-pink-200/40 blur-3xl"
              style={{
                top: '5%',
                right: `${15 + mousePosition.x * 0.015}%`,
                transition: 'all 0.3s ease-out'
              }}
            />
            <div 
              className="absolute w-[600px] h-[600px] rounded-full bg-gradient-to-br from-violet-200/30 to-blue-200/30 blur-3xl"
              style={{
                bottom: '10%',
                left: `${10 + mousePosition.y * 0.015}%`,
                transition: 'all 0.3s ease-out'
              }}
            />
          </>
        )}
      </div>

      {/* Noise Texture Overlay */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-30 mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.05'/%3E%3C/svg%3E")`,
        }}
      />


      {/* Loading Animation */}
      {isLoading && (
        <div className="relative z-10 container mx-auto px-4 py-16 max-w-7xl min-h-screen flex items-center justify-center">
          <div className="flex flex-col items-center justify-center space-y-6">
            {/* Spinner */}
            <div className="relative">
              <div 
                className={`w-20 h-20 rounded-full border-4 border-t-transparent animate-spin ${
                  isDark 
                    ? 'border-violet-500' 
                    : 'border-orange-500'
                }`}
                style={{ animation: 'spin 1s linear infinite' }}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-3xl">🔍</span>
              </div>
            </div>
            
            {/* Loading Text */}
            <div className="text-center">
              <h3 
                className={`text-2xl sm:text-3xl font-black mb-2 ${
                  isDark ? 'text-white' : 'text-zinc-900'
                }`}
                style={{ fontFamily: '"Space Grotesk", sans-serif' }}
              >
                Searching books...
              </h3>
              <p 
                className={`text-base sm:text-lg ${
                  isDark ? 'text-zinc-400' : 'text-zinc-600'
                }`}
                style={{ fontFamily: '"DM Sans", sans-serif' }}
              >
                Finding the best matches for you
              </p>
            </div>

            {/* Animated Dots */}
            <div className="flex gap-2">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className={`w-3 h-3 rounded-full ${
                    isDark 
                      ? 'bg-violet-500' 
                      : 'bg-orange-500'
                  }`}
                  style={{
                    animation: 'pulse 1.5s ease-in-out infinite',
                    animationDelay: `${i * 0.2}s`
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      )}


      {
        !showResults && !isLoading && (
            <div className="relative z-10 container mx-auto px-4 py-5 sm:py-8 lg:py-10 max-w-6xl">
          {/* Header */}
          <header className="mb-8 sm:mb-9 lg:mb-10">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 sm:gap-4">
              <div className="space-y-2 sm:space-y-3">
                <div className="flex items-center gap-3 sm:gap-4">
                  <div 
                    className={`w-12 h-12 sm:w-16 sm:h-16 lg:w-20 lg:h-20 rounded-2xl sm:rounded-3xl flex items-center justify-center transform hover:rotate-12 transition-all duration-500 ${
                      isDark 
                        ? 'bg-gradient-to-br from-violet-600 to-fuchsia-600 shadow-2xl shadow-fuchsia-500/30 hover:shadow-fuchsia-500/50' 
                        : 'bg-gradient-to-br from-orange-400 to-pink-500 shadow-2xl shadow-pink-400/40 hover:shadow-pink-400/60'
                    }`}
                  >
                    <span className="text-3xl sm:text-4xl lg:text-5xl">📖</span>
                  </div>
                  <div>
                    <h1 
                      className={`text-2xl sm:text-3xl lg:text-5xl font-black tracking-tight ${
                        isDark ? 'text-white' : 'text-zinc-900'
                      }`}
                      style={{ fontFamily: '"Space Grotesk", "Outfit", sans-serif' }}
                    >
                      Book Discovery
                    </h1>
                    <p 
                      className={`text-base sm:text-lg lg:text-xl mt-2 ${
                        isDark ? 'text-zinc-400' : 'text-zinc-600'
                      }`}
                      style={{ fontFamily: '"DM Sans", sans-serif', letterSpacing: '0.05em' }}
                    >
                      Find your next literary adventure
                    </p>
                  </div>
                </div>
              </div>

              {/* Theme Toggle */}
              <button
                onClick={() => setIsDark(!isDark)}
                className={`cursor-pointer group relative p-4 sm:p-5 rounded-2xl sm:rounded-3xl transition-all duration-500 overflow-hidden cursor-pointer ${
                  isDark  
                    ? 'bg-zinc-800/50 hover:bg-zinc-700/50 border-2 border-zinc-700 hover:border-zinc-600' 
                    : 'bg-white/60 hover:bg-white/80 border-2 border-zinc-200 hover:border-zinc-300 shadow-xl hover:shadow-2xl'
                }`}
              >
                <div className="relative z-10 flex items-center justify-center">
                  {isDark ? (
                    <svg className="w-7 h-7 sm:w-8 sm:h-8 text-amber-400 transition-transform duration-500 group-hover:rotate-180 group-hover:scale-110" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
                    </svg>
                  ) : (
                    <svg className="w-7 h-7 sm:w-8 sm:h-8 text-violet-600 transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-110" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                    </svg>
                  )}
                </div>
                <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${
                  isDark 
                    ? 'bg-gradient-to-br from-amber-500/10 to-orange-500/10' 
                    : 'bg-gradient-to-br from-violet-400/10 to-purple-400/10'
                }`} />
              </button>
            </div>
          </header>

          {/* Search Section */}
          <div className="max-w-5xl mx-auto">
            <div 
              className={`relative rounded-[2rem] sm:rounded-[2.5rem] p-4 sm:p-7 lg:p-10 transition-all duration-500 ${
                isDark 
                  ? 'bg-zinc-900/40 border-2 border-zinc-800 shadow-2xl' 
                  : 'bg-white/70 border-2 border-white shadow-2xl'
              }`}
              style={{ backdropFilter: 'blur(30px)' }}
            >
              {/* Glow effect on focus */}
              {isSearchFocused && (
                <div className={`absolute -inset-1 rounded-[2rem] sm:rounded-[2.5rem] opacity-75 blur-2xl transition-opacity animate-pulse ${
                  isDark 
                    ? 'bg-gradient-to-r from-violet-600 to-fuchsia-600' 
                    : 'bg-gradient-to-r from-orange-400 to-pink-500'
                }`} />
              )}
              
              <div className="relative z-10">
                <div className="mb-8 sm:mb-10 text-center">
                  <h2 
                    className={`text-3xl sm:text-4xl lg:text-5xl font-black mb-3 ${
                      isDark ? 'text-white' : 'text-zinc-900'
                    }`}
                    style={{ fontFamily: '"Space Grotesk", sans-serif' }}
                  >
                    Search Books
                  </h2>
                  <p className={`text-base sm:text-lg lg:text-xl ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
                    Discover millions of titles across all genres
                  </p>
                </div>

                {/* Search Input Group */}
                <div className="relative group mb-5">
                  <div className={`absolute -inset-1 rounded-3xl opacity-0 group-hover:opacity-100 transition-all duration-500 blur-lg ${
                    isDark 
                      ? 'bg-gradient-to-r from-violet-600/50 to-fuchsia-600/50' 
                      : 'bg-gradient-to-r from-orange-400/30 to-pink-500/30'
                  }`} />
                  
                  <div className="relative flex flex-col sm:flex-row gap-4">
                    <div className="relative flex-1">
                      <input
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        onKeyPress={handleKeyPress}
                        onFocus={() => setIsSearchFocused(true)}
                        onBlur={() => setIsSearchFocused(false)}
                        placeholder="Search a book"
                        className={`w-full pl-7 pr-7 py-3 sm:py-5 rounded-3xl text-lg sm:text-xl font-medium transition-all duration-300 ${
                          isDark 
                            ? 'bg-zinc-800 border-2 border-zinc-700 text-white placeholder-zinc-500 focus:border-violet-500 focus:bg-zinc-800/80 focus:shadow-xl focus:shadow-violet-500/20' 
                            : 'bg-zinc-50 border-2 border-zinc-200 text-zinc-900 placeholder-zinc-400 focus:border-orange-400 focus:bg-white focus:shadow-xl focus:shadow-orange-400/20'
                        }`}
                        style={{ fontFamily: '"DM Sans", sans-serif' }}
                      />
                      <div className={`absolute right-7 top-1/2 -translate-y-1/2 transition-all duration-300 ${query ? 'opacity-100 scale-100' : 'opacity-0 scale-75'}`}>
                        <button 
                          onClick={() => setQuery('')}
                          className={`cursor-pointer p-2 rounded-full transition-all duration-300 ${
                            isDark 
                              ? 'hover:bg-zinc-700 text-zinc-400 hover:text-zinc-200' 
                              : 'hover:bg-zinc-200 text-zinc-500 hover:text-zinc-700'
                          }`}
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>
                      </div>
                    </div>

                    <button
                      onClick={searchBook}
                      className={`relative group/btn px-10 py-3 sm:py-5 rounded-3xl font-black text-lg sm:text-xl cursor-pointer transition-all duration-500 overflow-hidden transform hover:scale-105 ${
                        isDark 
                          ? 'bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 hover:from-violet-500 hover:via-purple-500 hover:to-fuchsia-500 text-white shadow-xl shadow-fuchsia-500/40 hover:shadow-2xl hover:shadow-fuchsia-500/60' 
                          : 'bg-gradient-to-r from-orange-400 via-pink-400 to-pink-500 hover:from-orange-500 hover:via-pink-500 hover:to-pink-600 text-white shadow-xl shadow-pink-400/50 hover:shadow-2xl shadow-pink-400/70'
                      }`}
                      style={{ fontFamily: '"Space Grotesk", sans-serif' }}
                    >
                      <span className="relative z-10 flex items-center gap-3 whitespace-nowrap">
                        Search
                        <svg className="w-6 h-6 transition-transform group-hover/btn:translate-x-1 group-hover/btn:scale-110" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                      </span>
                      <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/25 to-white/0 translate-x-[-100%] group-hover/btn:translate-x-[100%] transition-transform duration-600" />
                    </button>
                  </div>
                </div>

                {/* Genre Suggestions */}
                <div>
                  <p className={`text-sm sm:text-base font-semibold mb-5 text-center ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
                    Popular Genres
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
                    {genres.map((genre, idx) => (
                      <button
                        key={genre.name}
                        onClick={() => setQuery(genre.name)}
                        className={`cursor-pointer group/genre relative overflow-hidden rounded-2xl p-5 sm:p-6 text-center transition-all duration-500 transform hover:scale-110 hover:-translate-y-2 ${
                          isDark ? 'bg-zinc-800/50 hover:bg-transparent' : 'bg-zinc-50 hover:bg-transparent'
                        }`}
                        style={{
                          animation: `fadeInUp 0.6s ease-out ${idx * 0.1}s backwards`,
                        }}
                      >
                        {/* Gradient Background - Shows on Hover */}
                        <div className={`absolute inset-0 bg-gradient-to-br ${genre.gradient} opacity-0 group-hover/genre:opacity-100 transition-all duration-500`} />
                        
                        {/* Animated Border */}
                        <div className={`absolute inset-0 rounded-2xl opacity-0 group-hover/genre:opacity-100 transition-opacity duration-500 ${genre.shadow}`}>
                          <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${genre.gradient} blur-md`} />
                        </div>

                        {/* Content */}
                        <div className="relative z-10">
                          <div className="text-4xl sm:text-5xl mb-3 transition-all duration-500 group-hover/genre:scale-125 group-hover/genre:rotate-12">
                            {genre.icon}
                          </div>
                          <div className={`text-sm sm:text-base font-bold transition-all duration-500 ${
                            isDark 
                              ? 'text-zinc-300 group-hover/genre:text-white group-hover/genre:scale-110' 
                              : 'text-zinc-700 group-hover/genre:text-white group-hover/genre:scale-110'
                          }`}>
                            {genre.name}
                          </div>
                        </div>

                        {/* Sparkle Effect */}
                        <div className="absolute inset-0 opacity-0 group-hover/genre:opacity-100 transition-opacity duration-700 pointer-events-none">
                          <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-white rounded-full animate-ping" style={{ animationDelay: '0ms' }} />
                          <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-white rounded-full animate-ping" style={{ animationDelay: '200ms' }} />
                          <div className="absolute bottom-1/3 left-1/3 w-1 h-1 bg-white rounded-full animate-ping" style={{ animationDelay: '400ms' }} />
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        )
      }

      <style jsx="true">{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes pulse {
          0%, 100% {
            opacity: 1;
          }
            50% {
              opacity: 0.5;
            }
        }
      `}</style>



      {/* displaying Books section */}
      {books.length > 0 && !isLoading && showResults && (
        <div ref={booksRef} className="relative z-10 container mx-auto px-4 py-8 sm:py-12 max-w-7xl">

          {/* Back to Search Button */}
          <div className="mb-8 flex items-center justify-between">
            <button
              onClick={() => {
                setShowResults(false);
                setBooks([]);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-bold transition-all duration-300 ${
                isDark 
                  ? 'bg-zinc-800/50 hover:bg-zinc-700/50 border-2 border-zinc-700 text-white' 
                  : 'bg-white/60 hover:bg-white/80 border-2 border-zinc-200 text-zinc-900 shadow-lg'
              }`}
              style={{ fontFamily: '"Space Grotesk", sans-serif' }}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Back to Search
            </button>
            
            <p className={`text-lg font-semibold ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
              Found {books.length} results
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
            {books.map((b, idx) => {
              const info = b.volumeInfo;
              return (
                <div
                  key={b.id}
                  onClick={() => setSelectBook(info)}
                  className={`group relative overflow-hidden rounded-2xl transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 ${
                    isDark 
                      ? 'bg-zinc-900/60 border-2 border-zinc-800 hover:border-zinc-700 shadow-xl hover:shadow-2xl' 
                      : 'bg-white/80 border-2 border-white hover:border-zinc-200 shadow-xl hover:shadow-2xl'
                  }`}
                  style={{ 
                    backdropFilter: 'blur(20px)',
                    animation: `fadeInUp 0.6s ease-out ${idx * 0.1}s backwards`
                  }}
                >
                  {/* Gradient Glow on Hover */}
                  <div className={`absolute -inset-0.5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-lg ${
                    isDark 
                      ? 'bg-gradient-to-br from-violet-600/50 to-fuchsia-600/50' 
                      : 'bg-gradient-to-br from-orange-400/30 to-pink-500/30'
                  }`} />

                  <div className="relative z-10">
                    {/* Book Cover Image */}
                    <div className="relative overflow-hidden rounded-t-xl bg-gradient-to-br from-zinc-800 to-zinc-900 h-56 sm:h-64">
                      {info.imageLinks?.thumbnail || info.imageLinks?.smallThumbnail ? (
                        <img 
                          src={info.imageLinks?.thumbnail || info.imageLinks?.smallThumbnail} 
                          alt={info.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <span className="text-6xl opacity-30">📚</span>
                        </div>
                      )}
                      
                      {/* Overlay on Hover */}
                      <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${
                        isDark 
                          ? 'bg-gradient-to-t from-violet-900/80 via-transparent to-transparent' 
                          : 'bg-gradient-to-t from-orange-900/60 via-transparent to-transparent'
                      }`} />
                    </div>

                    {/* Book Info */}
                    <div className="p-4">
                      <h3 
                        className={`text-base sm:text-lg font-bold mb-1.5 line-clamp-2 transition-colors ${
                          isDark 
                            ? 'text-white group-hover:text-violet-300' 
                            : 'text-zinc-900 group-hover:text-orange-600'
                        }`}
                        style={{ fontFamily: '"Space Grotesk", sans-serif' }}
                      >
                        {info.title}
                      </h3>
                      <p 
                        className={`text-xs sm:text-sm font-light line-clamp-1 ${
                          isDark ? 'text-zinc-400' : 'text-zinc-600'
                        }`}
                        style={{ fontFamily: '"DM Sans", sans-serif' }}
                      >
                        {info.authors?.join(', ') || "Unknown Author"}
                      </p>
                      
                      {/* Bottom Info - Year and Rating in one line */}
                      <div className="flex items-center justify-between mt-2.5">
                        {info.publishedDate && (
                          <p className={`text-xs ${isDark ? 'text-zinc-500' : 'text-zinc-500'}`}>
                            {new Date(info.publishedDate).getFullYear()}
                          </p>
                        )}

                        {info.averageRating && (
                          <div className="flex items-center gap-1">
                            <svg className="w-3.5 h-3.5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                            <span className={`text-xs font-semibold ${isDark ? 'text-zinc-300' : 'text-zinc-700'}`}>
                              {info.averageRating}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Expanded Book details */}
      {selectBook && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8"
          style={{ backdropFilter: 'blur(12px)' }}
        >
          {/* Backdrop/Overlay */}
          <div 
            className={`absolute inset-0 transition-opacity duration-300 ${
              isDark 
                ? 'bg-zinc-950/80' 
                : 'bg-zinc-900/40'
            }`}
            onClick={() => setSelectBook(null)}
          />

          {/* Modal Content */}
          <div 
            className={`relative w-full max-w-4xl max-h-[85vh] overflow-y-auto rounded-3xl transition-all duration-500 transform ${
              isDark 
                ? 'bg-zinc-900/95 border-2 border-zinc-800 shadow-2xl' 
                : 'bg-white/95 border-2 border-white shadow-2xl'
            }`}
            style={{ backdropFilter: 'blur(30px)' }}
          >
            {/* Gradient Glow */}
            <div className={`absolute -inset-1 rounded-3xl opacity-60 blur-2xl pointer-events-none ${
              isDark 
                ? 'bg-gradient-to-br from-violet-600/40 to-fuchsia-600/40' 
                : 'bg-gradient-to-br from-orange-400/30 to-pink-500/30'
            }`} />

            {/* Close Button */}
            <button
              onClick={() => setSelectBook(null)}
              className={`cursor-pointer absolute top-4 right-4 z-50 p-3 rounded-2xl transition-all duration-300 group ${
                isDark 
                  ? 'bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-zinc-400 hover:text-white' 
                  : 'bg-white hover:bg-zinc-100 border border-zinc-200 text-zinc-600 hover:text-zinc-900 shadow-lg'
              }`}
            >
              <svg 
                className="w-6 h-6 transition-transform duration-300 group-hover:rotate-90" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <div className="relative z-10 p-6 sm:p-8 lg:p-10">
              <div className="grid lg:grid-cols-3 gap-8">
                {/* Book Cover */}
                <div className="lg:col-span-1">
                  <div className={`relative overflow-hidden rounded-2xl aspect-[2/3] ${
                    isDark 
                      ? 'bg-gradient-to-br from-zinc-800 to-zinc-900' 
                      : 'bg-gradient-to-br from-zinc-100 to-zinc-200'
                  }`}>
                    {selectBook.imageLinks?.thumbnail || selectBook.imageLinks?.smallThumbnail ? (
                      <img 
                        src={selectBook.imageLinks?.thumbnail || selectBook.imageLinks?.smallThumbnail} 
                        alt={selectBook.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <span className="text-8xl opacity-30">📚</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Book Information */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Title & Author */}
                  <div>
                    <h2 
                      className={`text-3xl sm:text-4xl lg:text-5xl font-black mb-3 ${
                        isDark ? 'text-white' : 'text-zinc-900'
                      }`}
                      style={{ fontFamily: '"Space Grotesk", sans-serif' }}
                    >
                      {selectBook.title}
                    </h2>
                    <p 
                      className={`text-lg sm:text-xl ${
                        isDark ? 'text-violet-400' : 'text-orange-600'
                      }`}
                      style={{ fontFamily: '"DM Sans", sans-serif' }}
                    >
                      {selectBook.authors?.join(", ") || "Unknown Author"}
                    </p>
                  </div>

                  {/* Description */}
                  {selectBook.description && (
                    <div>
                      <h3 
                        className={`text-xl font-bold mb-3 ${
                          isDark ? 'text-zinc-300' : 'text-zinc-800'
                        }`}
                        style={{ fontFamily: '"Space Grotesk", sans-serif' }}
                      >
                        Description
                      </h3>
                      <p 
                        className={`text-sm sm:text-base leading-relaxed ${
                          isDark ? 'text-zinc-400' : 'text-zinc-700'
                        }`}
                        style={{ fontFamily: '"DM Sans", sans-serif' }}
                      >
                        {selectBook.description}
                      </p>
                    </div>
                  )}

                  {/* Book Details Grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {/* Published Date */}
                    {selectBook.publishedDate && (
                      <div 
                        className={`p-4 rounded-xl ${
                          isDark 
                            ? 'bg-zinc-800/50 border border-zinc-700' 
                            : 'bg-zinc-50 border border-zinc-200'
                        }`}
                      >
                        <p className={`text-xs font-semibold mb-1 ${isDark ? 'text-zinc-500' : 'text-zinc-500'}`}>
                          Published
                        </p>
                        <p className={`text-sm font-bold ${isDark ? 'text-white' : 'text-zinc-900'}`}>
                          {new Date(selectBook.publishedDate).getFullYear()}
                        </p>
                      </div>
                    )}

                    {/* Page Count */}
                    {selectBook.pageCount && (
                      <div 
                        className={`p-4 rounded-xl ${
                          isDark 
                            ? 'bg-zinc-800/50 border border-zinc-700' 
                            : 'bg-zinc-50 border border-zinc-200'
                        }`}
                      >
                        <p className={`text-xs font-semibold mb-1 ${isDark ? 'text-zinc-500' : 'text-zinc-500'}`}>
                          Pages
                        </p>
                        <p className={`text-sm font-bold ${isDark ? 'text-white' : 'text-zinc-900'}`}>
                          {selectBook.pageCount}
                        </p>
                      </div>
                    )}

                    {/* Average Rating */}
                    {selectBook.averageRating && (
                      <div 
                        className={`p-4 rounded-xl ${
                          isDark 
                            ? 'bg-zinc-800/50 border border-zinc-700' 
                            : 'bg-zinc-50 border border-zinc-200'
                        }`}
                      >
                        <p className={`text-xs font-semibold mb-1 ${isDark ? 'text-zinc-500' : 'text-zinc-500'}`}>
                          Rating
                        </p>
                        <div className="flex items-center gap-1">
                          <svg className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                          <span className={`text-sm font-bold ${isDark ? 'text-white' : 'text-zinc-900'}`}>
                            {selectBook.averageRating}
                          </span>
                        </div>
                      </div>
                    )}

                    {/* Publisher */}
                    {selectBook.publisher && (
                      <div 
                        className={`p-4 rounded-xl ${
                          isDark 
                            ? 'bg-zinc-800/50 border border-zinc-700' 
                            : 'bg-zinc-50 border border-zinc-200'
                        }`}
                      >
                        <p className={`text-xs font-semibold mb-1 ${isDark ? 'text-zinc-500' : 'text-zinc-500'}`}>
                          Publisher
                        </p>
                        <p className={`text-sm font-bold line-clamp-1 ${isDark ? 'text-white' : 'text-zinc-900'}`}>
                          {selectBook.publisher}
                        </p>
                      </div>
                    )}

                    {/* Language */}
                    {selectBook.language && (
                      <div 
                        className={`p-4 rounded-xl ${
                          isDark 
                            ? 'bg-zinc-800/50 border border-zinc-700' 
                            : 'bg-zinc-50 border border-zinc-200'
                        }`}
                      >
                        <p className={`text-xs font-semibold mb-1 ${isDark ? 'text-zinc-500' : 'text-zinc-500'}`}>
                          Language
                        </p>
                        <p className={`text-sm font-bold uppercase ${isDark ? 'text-white' : 'text-zinc-900'}`}>
                          {selectBook.language}
                        </p>
                      </div>
                    )}

                    {/* Categories */}
                    {selectBook.categories && selectBook.categories.length > 0 && (
                      <div 
                        className={`p-4 rounded-xl col-span-2 sm:col-span-3 ${
                          isDark 
                            ? 'bg-zinc-800/50 border border-zinc-700' 
                            : 'bg-zinc-50 border border-zinc-200'
                        }`}
                      >
                        <p className={`text-xs font-semibold mb-2 ${isDark ? 'text-zinc-500' : 'text-zinc-500'}`}>
                          Categories
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {selectBook.categories.map((category, idx) => (
                            <span 
                              key={idx}
                              className={`px-3 py-1 rounded-full text-xs font-medium ${
                                isDark 
                                  ? 'bg-violet-600/20 text-violet-300 border border-violet-600/30' 
                                  : 'bg-orange-100 text-orange-700 border border-orange-200'
                              }`}
                            >
                              {category}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Preview Link */}
                  {selectBook.previewLink && (
                    <a
                      href={selectBook.previewLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all duration-300 ${
                        isDark 
                          ? 'bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white shadow-lg shadow-fuchsia-500/30' 
                          : 'bg-gradient-to-r from-orange-400 to-pink-500 hover:from-orange-500 hover:to-pink-600 text-white shadow-lg shadow-pink-400/40'
                      }`}
                      style={{ fontFamily: '"Space Grotesk", sans-serif' }}
                    >
                      Preview Book
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="relative z-10 container mx-auto px-4 max-w-2xl mt-8">
          <div 
            className={`rounded-2xl p-6 text-center ${
              isDark 
                ? 'bg-red-900/20 border-2 border-red-800 text-red-300' 
                : 'bg-red-50 border-2 border-red-200 text-red-700'
            }`}
            style={{ backdropFilter: 'blur(20px)' }}
          >
            <svg className="w-12 h-12 mx-auto mb-3 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-lg font-semibold">{error}</p>
          </div>
        </div>
      )}
      
    </div>
  );
}

export default App
