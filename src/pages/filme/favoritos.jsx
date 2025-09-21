import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import { toast } from "react-toastify"

export default function Favoritos() {
  const [filmes, setFilmes] = useState([])

  useEffect(() => {
    const minhaLista = localStorage.getItem("@primeflix")
    setFilmes(JSON.parse(minhaLista) || [])
  }, [])
  function excluirFilme(id){
    let filtroFilmes = filmes.filter((filme)=> filme.id != id)
    setFilmes(filtroFilmes)
     localStorage.setItem("@primeflix", JSON.stringify(filtroFilmes))
     toast.success('Filme removido com sucesso')
  }
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black text-white p-6">
      <h1 className="text-3xl font-bold mb-8 text-center text-red-500">
        🎬 Meus filmes favoritos
      </h1>

      {filmes.length === 0 ? (
        <p className="text-center text-gray-400">Você ainda não tem filmes salvos.</p>
      ) : (
        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filmes.map((filme) => (
            <li
              key={filme.id}
              className="bg-gray-800 border border-gray-700 rounded-xl shadow-lg p-5 flex flex-col justify-between hover:scale-105 hover:shadow-red-600/30 transition-transform duration-300"
            >
              <span className="text-lg font-semibold mb-4 line-clamp-2">
                {filme.title}
              </span>

              <div className="flex justify-between items-center mt-auto space-x-3">
                <Link
                  to={`/filme/${filme.id}`}
                  className="px-4 py-2 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-colors duration-200"
                >
                  Ver detalhes
                </Link>
                <button className="px-4 py-2 border border-red-600 text-red-600 rounded-lg font-medium hover:bg-red-600 hover:text-white transition-colors duration-200" onClick={()=>{excluirFilme(filme.id)}}>
                  Excluir
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
