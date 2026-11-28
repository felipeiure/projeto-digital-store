import { Link } from "react-router-dom";

function ProductCard({ id, name, image, price, oldPrice }) {
  return (
    <Link to={`/products/${id}`} className="block">
      <div className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition duration-300 overflow-hidden group">

        {/* IMAGEM */}
        <div className="bg-gray-100 h-56 flex items-center justify-center overflow-hidden">
          <img
            src={image}
            alt={name}
            className="h-full object-contain group-hover:scale-105 transition duration-300"
          />
        </div>

        {/* CONTEÚDO */}
        <div className="p-4">

          {/* CATEGORIA */}
          <p className="text-xs text-gray-400 uppercase tracking-wide">
            Tênis Masculino
          </p>

          {/* NOME */}
          <h3 className="text-base font-semibold text-gray-900 mt-1 line-clamp-2">
            {name}
          </h3>

          {/* PREÇO */}
          <div className="mt-3 flex items-center gap-2">
            {oldPrice && (
              <span className="text-sm text-gray-400 line-through">
                R$ {oldPrice}
              </span>
            )}

            <span className="text-lg font-bold text-indigo-600">
              R$ {price}
            </span>
          </div>

        </div>
      </div>
    </Link>
  );
}

export default ProductCard;
