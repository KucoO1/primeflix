export default function Erro() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-black text-white px-4">
      {/* Código 404 grande */}
      <h1 className="text-9xl font-extrabold text-red-600 drop-shadow-lg">404</h1>

      {/* Mensagem */}
      <p className="mt-4 text-2xl font-semibold">Ops... Página não encontrada!</p>
      <p className="mt-2 text-gray-400 text-center max-w-md">
        O filme ou página que você está procurando não existe ou foi removido.
      </p>

      {/* Botão voltar */}
      <a
        href="/"
        className="mt-6 bg-red-600 text-white px-6 py-3 rounded-md text-lg font-medium hover:bg-red-700 transition"
      >
        Voltar para Home
      </a>
    </div>
  )
}
