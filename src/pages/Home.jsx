import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import api from "../utils/api"

export default function Home() {
  const [filmes, setFilmes] = useState([])
  const [loading,setLoading] = useState(true)
  const imageUrl = "https://image.tmdb.org/t/p/original"

  useEffect(() => {
    async function loadFilmes() {
      const response = await api.get("movie/now_playing", {
        params: {
          api_key: "0014a0f1243d445153550069edafabe1",
          language: "pt-BR",
          page: 1,
        },
      })
      console.log(response.data.results)
      setFilmes(response.data.results)
      setLoading(false)    
    }
    loadFilmes()
  }, [])
    if (loading) {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-black text-white">
        {/* Spinner */}
        <div className="w-12 h-12 border-4 border-red-600 border-t-transparent rounded-full animate-spin mb-4"></div>
        
        {/* Texto */}
        <p className="text-lg font-semibold tracking-wide">
            Carregando filmes...
        </p>
        </div>
    )
    }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-black to-gray-950 text-white">
      {/* Container */}
      <div className="max-w-7xl mx-auto px-4 py-10">
        {/* Título */}
        <h1 className="text-4xl font-extrabold text-center mb-10 text-red-600 drop-shadow-lg">
          🎬 Filmes que estão a ferver
        </h1>

        {/* Grid de filmes */}
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {filmes.map((filme) => (
            <div
              key={filme.id}
              className="bg-gray-800 rounded-lg shadow-lg overflow-hidden hover:scale-105 hover:shadow-red-600/40 transform transition duration-300"
            >
              {/* Poster */}
              <img
                src={`${imageUrl}${filme.poster_path}`}
                alt={filme.title}
                className="w-full h-80 object-cover"
              />

              {/* Infos */}
              <div className="p-4 flex flex-col items-center text-center">
                <strong className="text-lg font-semibold mb-2 text-white">
                  {filme.title}
                </strong>
                <Link
                  to={`/filme/${filme.id}`}
                  className="mt-2 inline-block bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition"
                >
                  Acessar
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
