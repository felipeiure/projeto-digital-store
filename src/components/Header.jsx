import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import Logo from "./Logo";
import MiniCart from "./MiniCart";
import Login from "./Login";

function Header() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [isMenuOpen, setIsMenuOpen] = useState(false); // Estado para o menu mobile

  function handleSearch(e) {
    e.preventDefault();
    if (search.trim()) navigate(`/products?filter=${search}`);
  }

  const [cartOpen, setCartOpen] = useState(false);


  return (
    <header className="w-full bg-white pt-4 md:pt-6">
      
      
      <div className="max-w-[1240px] mx-auto flex items-center justify-between px-4">
        
        
        <button 
          className="md:hidden text-2xl text-[#474747]"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? "✕" : "☰"}
        </button>

        
        <div className="flex-shrink-0 scale-90 md:scale-100">
          <Logo />
        </div>

        
        <form
          onSubmit={handleSearch}
          className="hidden md:flex flex-1 max-w-[600px] mx-8 relative"
        >
          <input
            type="text"
            placeholder="Pesquisar produto..."
            className="w-full h-[50px] bg-[#F5F5F5] rounded-lg px-5 text-[#474747] opacity-60 outline-none focus:opacity-100 transition-all"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button type="submit" className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">🔍</button>
        </form>

        
        <div className="flex items-center gap-4 md:gap-8">
          <NavLink
            to="/register"
            className="hidden sm:block text-base text-[#474747] underline underline-offset-4"
          >
            Cadastre-se
          </NavLink>

          <NavLink
            to="/login"
            className="bg-[#C92071] text-white text-sm font-bold px-4 py-2 md:px-8 md:py-3 rounded-lg hover:bg-[#b01b63] transition"
          >
            Entrar
          </NavLink>

          <button className="relative" onClick={() => setCartOpen(true)}>
            <span className="text-2xl text-[#C92071]">🛒</span>
            <span className="absolute -top-1 -right-2 bg-[#EE4299] text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">2</span>
          </button>
          <MiniCart open={cartOpen} onClose={() => setCartOpen(false)} />
        </div>
      </div>

      
      <div className="px-4 mt-4 md:hidden">
        <form onSubmit={handleSearch} className="relative">
          <input
            type="text"
            placeholder="Pesquisar produto..."
            className="w-full h-[44px] bg-[#F5F5F5] rounded-lg px-4 text-sm"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2">🔍</button>
        </form>
      </div>

      
      <nav className={`${isMenuOpen ? "block" : "hidden"} md:block w-full mt-4 md:mt-0`}>
        <div className="max-w-[1240px] mx-auto flex flex-col md:flex-row gap-4 md:gap-8 px-4 pb-4 md:pb-0">
          {[
            { to: "/", label: "Home" },
            { to: "/products", label: "Produtos" },
            { to: "/categories", label: "Categorias" },
            { to: "/orders", label: "Meus Pedidos" },
          ].map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `py-2 md:py-4 text-base transition-all ${
                  isActive
                    ? "text-[#C92071] font-bold md:border-b-2 md:border-[#C92071]"
                    : "text-[#474747] font-medium border-b-2 border-transparent"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>
      </nav>
    </header>
  );
}

export default Header;