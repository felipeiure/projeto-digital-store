import FilterGroup from "../components/FilterGroup";
import ProductCard from "../components/ProductCard";
import Layout from "./Layout";
import { useState } from "react";

function ProductListingPage() {
  const products = Array(8).fill({
    id: 1,
    name: "K-Swiss V8 - Masculino",
    image: "/home-slide-7.jpeg",
    price: 100,
    oldPrice: 200,
  });

  const [isFilterOpen, setIsFilterOpen] = useState(false);


  return (
    <Layout>
      <section className="max-w-7xl mx-auto px-4 py-14">
        
        {/* HEADER */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 gap-4">
          <h1 className="text-3xl font-bold text-gray-900">Resultados para “Tênis”</h1>

          <select className="border border-gray-300 rounded px-3 py-2 w-full md:w-auto">
            <option>Ordenar por</option>
            <option>Menor preço</option>
            <option>Maior preço</option>
          </select>
        </div>

        <button
          className="md:hidden w-full border bg-pink-600 text-white border-gray-300 rounded-lg py-2 flex items-center justify-center gap-2 font-bold"
          onClick={() => setIsFilterOpen(true)}
          >
            Filtrar
        </button>


        {/* CONTEÚDO */}
        <div className="grid grid-cols-1 md:grid-cols-[260px_1fr] gap-8">
          {isFilterOpen && (
        <div
            className="fixed inset-0 bg-black/50 z-40 md:hidden"
            onClick={() => setIsFilterOpen(false)}
            />
            )}

          {/* SIDEBAR */}
          <aside
          className={`
          fixed top-0 left-0 h-full w-72 bg-white z-50 p-6 shadow-lg
          transform transition-transform duration-300
          ${isFilterOpen ? "translate-x-0" : "-translate-x-full"}
          md:static md:translate-x-0 md:w-auto md:h-auto md:p-0 md:shadow-none
          `}
>
  {/* Botão fechar (mobile) */}
  <button
    className="md:hidden mb-6 text-gray-600"
    onClick={() => setIsFilterOpen(false)}
  >
    ✕ Fechar
  </button>

  <div className="space-y-6">
    <FilterGroup title="Categoria" />
    <FilterGroup title="Marca" />
    <FilterGroup title="Gênero" />
    <FilterGroup title="Estado" />
  </div>
</aside>


          {/* GRID DE PRODUTOS */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((product, index) => (
              <ProductCard
                key={index}
                id={index}
                name={product.name}
                image={product.image}
                price={product.price}
                oldPrice={product.oldPrice}
              />
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}

export default ProductListingPage;
