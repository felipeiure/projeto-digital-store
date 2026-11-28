import {Link, useNavigate} from "react-router-dom";

function Login (){
    const navigate = useNavigate();

    function handleSubmit(e){
        e.preventDefault();

        navigate("/")
    }
    
    return(
        <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
            <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-md">

                <h1 className="text-2xl font-bold text-center mb-6">
                    Entrar na sua conta
                </h1>

                <form onSubmit={handleSubmit} className="space-y-4">

                    <div>
                        <label className="block text-sm font-medium mb-1">
                            Email
                        </label>
                        <input type="email" placeholder="Digite seu email" className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-indigo-500 outline-none"
                        required/>
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">
                            Senha
                        </label>
                        <input type="password" placeholder="Digite sua senha" className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-in[ outline-none"
                        required/>
                    </div>

                    <button type="submit" className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition">
                        Entrar
                    </button>
                </form>

                <p className="text-center text-sm text-gray-500 mt-6">
                    Não tem conta?{" "}
                    <Link to="/register" className="text-indigo-600 font-medium hover:underline">
                    Criar conta
                    </Link>
                </p>
            </div>
        </div>
    );
}

export default Login;