import { useSelector, useDispatch } from "react-redux";
import { removeFromCart, updateQuantity } from "../store/cart/cartSlice";
import Navbar from "../components/Navbar";

const Cart = () => {
  const dispatch = useDispatch();
  const { items } = useSelector((state: any) => state.cart);

  const totalPrice = items.reduce((acc: number, item: any) => acc + item.price * item.quantity, 0);

  return (
    <>
      <Navbar />
      <div className="max-w-[1200px] mx-auto p-6 lg:p-12">
        <h1 className="text-4xl font-bold mb-10">Shopping Cart</h1>

        {items.length === 0 ? (
          <div className="text-center py-20 bg-gray-50 rounded-3xl border-2 border-dashed">
            <p className="text-gray-500 text-lg">Your cart is currently empty.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Table Area */}
            <div className="lg:col-span-2">
              <table className="w-full">
                <thead>
                  <tr className="text-left text-gray-400 text-sm uppercase tracking-wider border-b">
                    <th className="pb-4">Product</th>
                    <th className="pb-4">Quantity</th>
                    <th className="pb-4 text-right">Price</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {items.map((item: any) => (
                    <tr key={item.id}>
                      <td className="py-6 flex items-center gap-4">
                        <img src={item.image} className="w-16 h-16 object-contain bg-gray-50 p-2 rounded-lg" alt="" />
                        <div>
                          <p className="font-bold text-gray-900 line-clamp-1">{item.title}</p>
                          <button 
                            onClick={() => dispatch(removeFromCart(item.id))}
                            className="text-red-500 text-xs font-semibold hover:underline mt-1"
                          >
                            Remove
                          </button>
                        </div>
                      </td>
                      <td className="py-6">
                        <input 
                          type="number" 
                          min="1"
                          value={item.quantity}
                          onChange={(e) => dispatch(updateQuantity({ id: item.id, quantity: Number(e.target.value) }))}
                          className="w-16 border rounded-lg p-1 text-center font-bold"
                        />
                      </td>
                      <td className="py-6 text-right font-bold text-gray-900">
                        ${(item.price * item.quantity).toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Summary Area */}
            <div className="bg-gray-950 text-white p-8 rounded-3xl h-fit">
              <h2 className="text-xl font-bold mb-6">Order Summary</h2>
              <div className="flex justify-between mb-4 text-gray-400">
                <span>Items</span>
                <span>{items.length}</span>
              </div>
              <div className="flex justify-between mb-8 border-t border-gray-800 pt-4 text-2xl font-bold">
                <span>Total</span>
                <span className="text-[#FFDE42]">${totalPrice.toFixed(2)}</span>
              </div>
              <button className="w-full bg-[#FFDE42] text-black py-4 rounded-xl font-bold hover:scale-[1.02] transition-transform">
                Checkout Now
              </button>
            </div>

          </div>
        )}
      </div>
    </>
  );
};

export default Cart;