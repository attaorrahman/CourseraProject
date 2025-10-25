import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../store/cartSlice';
import { plants, categories } from '../data/plants';
import { RootState } from '../store/store';
import { ShoppingBag } from 'lucide-react';

const ProductListingPage = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state: RootState) => state.cart.items);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const filteredPlants = selectedCategory === 'All'
    ? plants
    : plants.filter(plant => plant.category === selectedCategory);

  const isInCart = (plantId: string) => {
    return cartItems.some(item => item.id === plantId);
  };

  const handleAddToCart = (plant: typeof plants[0]) => {
    dispatch(addToCart(plant));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-green-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-emerald-900 mb-4">
            Our Plant Collection
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover the perfect green companion for your home. Each plant is carefully selected and guaranteed to thrive.
          </p>
        </div>

        <div className="flex justify-center mb-8 flex-wrap gap-3">
          <button
            onClick={() => setSelectedCategory('All')}
            className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
              selectedCategory === 'All'
                ? 'bg-emerald-600 text-white shadow-lg scale-105'
                : 'bg-white text-gray-700 hover:bg-emerald-50 shadow-md'
            }`}
          >
            All Plants
          </button>
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                selectedCategory === category
                  ? 'bg-emerald-600 text-white shadow-lg scale-105'
                  : 'bg-white text-gray-700 hover:bg-emerald-50 shadow-md'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPlants.map(plant => (
            <div
              key={plant.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-2xl"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={plant.thumbnail}
                  alt={plant.name}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                  <span className="text-sm font-semibold text-emerald-700">{plant.category}</span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{plant.name}</h3>
                <p className="text-2xl font-bold text-emerald-600 mb-4">
                  ${plant.price.toFixed(2)}
                </p>

                <button
                  onClick={() => handleAddToCart(plant)}
                  disabled={isInCart(plant.id)}
                  className={`w-full py-3 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center space-x-2 ${
                    isInCart(plant.id)
                      ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      : 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-md hover:shadow-lg transform hover:-translate-y-0.5'
                  }`}
                >
                  <ShoppingBag className="w-5 h-5" />
                  <span>{isInCart(plant.id) ? 'Added to Cart' : 'Add to Cart'}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductListingPage;
