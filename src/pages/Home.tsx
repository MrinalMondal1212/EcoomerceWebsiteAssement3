import { useDispatch, useSelector } from "react-redux";
import  { productslist } from "../store/productthunk";
import { useEffect, useState } from "react"; 
import Navbar from "../components/Navbar";
import { addToCart } from "../store/cart/cartSlice";
import { Box, Rating, Skeleton, Slider, Typography, MenuItem, Select, FormControl, InputLabel } from "@mui/material";


const Home = () => {
  const dispatch = useDispatch();
  const { loading, error, products } = useSelector((state: any) => state.products);
  const [maxPrice, setMaxPrice] = useState(1000);
  const [minRating, setMinRating] = useState(0);

  useEffect(() => {
    dispatch(productslist());
  }, [dispatch]);


  const filteredProducts = products?.filter((product: any) => {
    return product.price <= maxPrice && product.rating.rate >= minRating;
  });

  return (
    <>
      <Navbar />
      <div className="bg-gray-50 min-h-screen pb-20">
        <h1 className="text-[56px] text-gray-900 font-bold text-center pt-10">All Products</h1>
        
        {/* 3. Filter UI Section */}
        <div className="max-w-[1300px] mx-auto px-5 mb-10 flex flex-wrap gap-8 justify-center items-center bg-white p-6 rounded-xl shadow-sm">
          <Box sx={{ width: 300 }}>
            <Typography gutterBottom>Max Price: ${maxPrice}</Typography>
            <Slider
              value={maxPrice}
              onChange={(_, newValue) => setMaxPrice(newValue as number)}
              min={0}
              max={1000}
              valueLabelDisplay="auto"
              sx={{ color: '#FFDE42' }}
            />
          </Box>

          <FormControl variant="outlined" sx={{ minWidth: 200 }}>
            <InputLabel>Minimum Rating</InputLabel>
            <Select
              value={minRating}
              onChange={(e) => setMinRating(Number(e.target.value))}
              label="Minimum Rating"
            >
              <MenuItem value={0}>All Ratings</MenuItem>
              <MenuItem value={2}>2+ Stars</MenuItem>
              <MenuItem value={3}>3+ Stars</MenuItem>
              <MenuItem value={4}>4+ Stars</MenuItem>
            </Select>
          </FormControl>
        </div>

        {loading && (
          <div className="flex justify-center">
            <Box sx={{ width: 1000 }}><Skeleton /><Skeleton animation="wave" /><Skeleton animation={false} /></Box>
          </div>
        )}
        {error && <p className="text-center text-red-500">{error}</p>}

        <div className="max-w-[1300px] mx-auto px-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts?.length > 0 ? (
            filteredProducts.map((product: any) => (
              <div key={product.id} className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col">
               
                <div className="bg-gray-100 h-[300px] p-8 flex justify-center items-center">
                  <img src={product.image} alt="" className="h-full object-contain" />
                </div>

                <div className="p-6 flex flex-col flex-grow">
                  <span className="text-xs font-bold text-indigo-500 uppercase tracking-widest mb-2">{product.category}</span>
                  <h2 className="text-xl font-bold text-gray-900 mb-2 line-clamp-1">{product.title}</h2>
                  <p className="text-gray-600 text-sm line-clamp-3 mb-6 flex-grow">{product.description}</p>
                  
                  <Box className="mb-6 flex-grow flex items-center">
                    <Rating name="read-only" value={product.rating.rate} precision={0.1} readOnly size="small" />
                    <span className="text-gray-600 text-sm ml-2">({product.rating.rate})</span>
                  </Box>

                  <div className="flex items-center justify-between border-t pt-5">
                    <span className="text-2xl font-black text-gray-900">${product.price}</span>
                    <div className="flex gap-2">
                       <button onClick={() => dispatch(addToCart({ id: product.id, title: product.title, price: product.price, image: product.image }))} className="bg-[#FFDE42] hover:bg-black hover:text-[#FFDE42] text-black px-4 py-2 rounded-lg font-bold text-sm transition-all">
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-20 text-gray-500">
              No products found matching these filters.
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Home;