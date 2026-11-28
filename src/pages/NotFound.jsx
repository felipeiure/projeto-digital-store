import { useNavigate } from "react-router-dom";

function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="bg-white rounded-2xl shadow-lg p-8 max-w-md w-full text-center space-y-6">
        
        
        <h1 className="text-6xl font-extrabold text-pink-600">
          404
        </h1>

        
        <p className="text-gray-700 text-lg font-semibold">
          Página não encontrada
        </p>

        
        <p className="text-gray-500 text-sm">
          A página que você está procurando não existe ou foi movida.
        </p>

        <button
          onClick={() => navigate("/")}
          className="mt-4 w-full bg-indigo-600 text-white py-3 rounded-xl hover:bg-indigo-700 transition font-medium"
        >
          Voltar para Home
        </button>

      </div>
    </div>
  );
}

export default NotFound;
