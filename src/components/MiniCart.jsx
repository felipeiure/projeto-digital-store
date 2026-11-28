import { useCart } from "../context/CartContext";

function MiniCart({ open, onClose }) {
  const { cartItems, removeFromCart } = useCart();

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50">
      {/* OVERLAY */}
      <div
        className="absolute inset-0 bg-black/40"
        onClick={onClose}
      />

      {/* SIDEBAR */}
      <div className="absolute right-0 top-0 h-full w-80 bg-white p-6 shadow-lg">
        <h2 className="text-lg font-semibold mb-4">Carrinho</h2>

        {cartItems.length === 0 && (
          <p className="text-gray-500">Seu carrinho está vazio</p>
        )}

        <div className="space-y-4">
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="flex justify-between items-center"
            >
              <div>
                <p className="font-medium">{item.name}</p>
                <p className="text-sm text-gray-500">
                  {item.quantity}x R$ {item.price}
                </p>
              </div>

              <button
                onClick={() => removeFromCart(item.id)}
                className="text-red-500 text-sm"
              >
                Remover
              </button>
            </div>
          ))}
        </div>

        {cartItems.length > 0 && (
          <button className="mt-6 w-full bg-pink-600 text-white py-2 rounded">
            Finalizar compra
          </button>
        )}
      </div>
    </div>
  );
}

export default MiniCart;
