
import { motion } from 'framer-motion';
import bannerImg from '../../assets/banner.png';
import Products from './Products';

const ShopPage = () => {
  return (
    <div className="min-h-screen">
      {/* Banner */}
      <div
        className="w-full h-[400px] bg-cover bg-center relative flex items-center justify-center text-white"
        style={{ backgroundImage: `url(${bannerImg})` }}
      >
        {/* Optional dark overlay for better text contrast */}
        <div className="absolute inset-0 bg-black/40"></div>

        <motion.h1
          className="text-5xl font-bold z-10 text-center px-4"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Shop Our Products
        </motion.h1>
      </div>

      {/* Products Section */}
      <Products headline="What's Your Choice" />
    </div>
  );
};

export default ShopPage;
