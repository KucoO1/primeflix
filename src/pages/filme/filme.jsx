import { useState, useEffect } from "react"
import { useParams, useNavigate } from "react-router-dom"
import api from "../../utils/api"
import { toast } from "react-toastify"

export default function Filme() {
  const { id } = useParams()
  const [filme, setFilme] = useState({})
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()
  const imageUrl = "https://image.tmdb.org/t/p/original"

  useEffect(() => {
    async function loadFilme() {
      await api
        .get(`/movie/${id}`, {
          params: {
            api_key: "0014a0f1243d445153550069edafabe1",
            language: "pt-BR",
          },
        })
        .then((response) => {
          setFilme(response.data)
          setLoading(false)
        })
        .catch(() => {
          navigate("/")
        })
    }
    loadFilme()
  }, [id, navigate])

  function salvarFilme(){
    const minhaLista = localStorage.getItem("@primeflix")
    let filmesSalvos = JSON.parse(minhaLista) || []
    const hasFilme = filmesSalvos.some((filmeSalvo)=>filmeSalvo.id == filme.id)
    if(hasFilme){
       toast.warn('Você ja salvou este filme')
        return
    }
    filmesSalvos.push(filme)
    localStorage.setItem("@primeflix", JSON.stringify(filmesSalvos))
    toast.success("Filme salvo com sucesso")
  }
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-black text-white">
        {/* Spinner */}
        <div className="w-12 h-12 border-4 border-red-600 border-t-transparent rounded-full animate-spin mb-4"></div>

        {/* Texto */}
        <p className="text-lg font-semibold tracking-wide">
          Carregando filme...
        </p>
      </div>
    )
  }

  return (
    <div className="relative min-h-screen bg-black text-white">
      {/* Imagem de fundo */}
      <div className="absolute inset-0">
        <img
          src={`${imageUrl}${filme.backdrop_path}`}
          alt={filme.title}
          className="w-full h-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/70 to-black"></div>
      </div>

      {/* Conteúdo */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 py-16">
        {/* Título */}
        <h1 className="text-4xl md:text-5xl font-extrabold text-red-600 mb-6 drop-shadow-lg">
          {filme.title}
        </h1>

        {/* Sinopse */}
        <h3 className="text-2xl font-semibold mb-3">Sinopse</h3>
        <p className="text-gray-300 leading-relaxed mb-6">{filme.overview}</p>

        {/* Info */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="bg-red-600/20 border border-red-600 rounded-lg p-4">
            <strong className="block text-lg text-red-400">
              Avaliação:
            </strong>
            <span className="text-xl font-bold">
              {filme.vote_average}/10
            </span>
          </div>

          <div className="bg-red-600/20 border border-red-600 rounded-lg p-4">
            <strong className="block text-lg text-red-400">
              Número de votos:
            </strong>
            <span className="text-xl font-bold">{filme.vote_count}</span>
          </div>

          <div className="sm:col-span-2 bg-red-600/20 border border-red-600 rounded-lg p-6 flex flex-col sm:flex-row sm:justify-between gap-6">
             {/* Orçamento */}
            <div>
                <strong className="block text-lg text-red-400 mb-1">
                Orçamento:
                </strong>
                <span className="text-xl font-bold text-white">
                {filme.budget
                    ? `$${filme.budget.toLocaleString()}`
                    : "Não disponível"}
                </span>
            </div>
            {/* Bilheteria */}
            <div>
                <strong className="block text-lg text-red-400 mb-1">
                Bilheteria arrecadada:
                </strong>
                <span className="text-xl font-bold text-white">
                {filme.revenue
                    ? `$${filme.revenue.toLocaleString()}`
                    : "Não disponível"}
                </span>
            </div>

            </div>

          <div>
            <div className="flex space-x-4 mt-6">
                <button className="px-6 py-2 bg-red-600 text-white font-semibold rounded-lg shadow-md hover:bg-red-700 transition-colors duration-300" onClick={salvarFilme}>
                    Salvar
                </button>
                <a 
                    href={`https://www.youtube.com/results?search_query=${filme.title} trailer`} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="px-6 py-2 bg-transparent border border-red-600 text-red-600 font-semibold rounded-lg hover:bg-red-600 hover:text-white transition-colors duration-300"
                >
                    Ver Trailer
                </a>

                </div>
          </div>
        </div>
      </div>
    </div>
  )
}
