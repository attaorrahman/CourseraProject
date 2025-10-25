import { Link } from 'react-router-dom';
import { Leaf } from 'lucide-react';

const LandingPage = () => {
  return (
    <div className="min-h-screen relative overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('https://images.pexels.com/photos/1974508/pexels-photo-1974508.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop')",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/80 via-teal-900/70 to-green-900/80"></div>
      </div>

      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center justify-center mb-6 animate-float">
            <Leaf className="w-16 h-16 text-emerald-300" strokeWidth={1.5} />
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 tracking-tight">
            Green Haven
          </h1>

          <p className="text-xl sm:text-2xl text-emerald-50 mb-8 leading-relaxed max-w-2xl mx-auto font-light">
            Transform your living space into a lush sanctuary with our carefully curated collection of premium houseplants.
            From air-purifying varieties to stunning tropical specimens, we bring nature's beauty directly to your doorstep.
          </p>

          <p className="text-lg text-emerald-100 mb-12 max-w-xl mx-auto">
            Expert care guides included with every plant. Sustainably sourced. Delivered with love.
          </p>

          <Link
            to="/products"
            className="inline-block bg-white text-emerald-900 px-10 py-4 rounded-full text-lg font-semibold
                     hover:bg-emerald-50 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl
                     shadow-xl"
          >
            Get Started
          </Link>
        </div>

        <div className="absolute bottom-8 left-0 right-0 text-center">
          <p className="text-emerald-200 text-sm">Scroll down to explore our collection</p>
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default LandingPage;
