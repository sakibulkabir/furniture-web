import { useContext, useState } from "react";
import { motion } from "framer-motion";
import { products } from "../../utils/products";

import btnIcon from "../../assets/button-icon.png";
import ProductCard from "./ProductCard";
import { ThemeContext } from "../../context/ThemeContext";

const Products = ({ headline }) => {
  const { isDarkMode } = useContext(ThemeContext);

  const categories = ["Chair", "Beds", "Sofa", "Lamp"];
  const [selectedCategory, setSelectedCategory] = useState("Chair");
  const [visibleProducts, setVisibleProducts] = useState(4);

  const filteredProducts = products.filter(
    (product) => product.category === selectedCategory
  );

  const loadMoreProducts = () => {
    setVisibleProducts((prev) => prev + 4);
  };

  return (
    <div className={`${isDarkMode ? "bg-gray-900 text-white" : "bg-secondary-bg"}`}>
      <div className="section-container">
        {/* Headline */}
        <motion.h2
          className="text-4xl font-bold text-center my-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          {headline}
        </motion.h2>

        {/* Category Tabs */}
        <div className="bg-[#EEEEEE] max-w-md mx-auto sm:rounded-full md:p-2.5 py-5 mb-16">
          <div className="flex flex-col sm:flex-row items-center md:justify-between justify-center gap-4">
            {categories.map((category) => (
              <motion.button
                key={category}
                onClick={() => {
                  setSelectedCategory(category);
                  setVisibleProducts(4); // Reset product view count
                }}
                whileHover={{ scale: 1.05 }}
                className={`py-1.5 sm:px-5 px-8 rounded-full transition-all duration-300 transform ${
                  selectedCategory === category
                    ? "bg-white text-primary"
                    : "text-secondary"
                } hover:bg-primary hover:text-white`}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {filteredProducts.slice(0, visibleProducts).map((product, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>

        {/* Load More Button */}
        {visibleProducts < filteredProducts.length && (
          <div className="flex justify-center items-center mt-8">
            <motion.button
              onClick={loadMoreProducts}
              whileHover={{ scale: 1.05 }}
              className="text-primary font-bold flex items-center px-4 py-2 rounded-full gap-1 transition-all duration-300 hover:text-white hover:bg-secondary"
            >
              View More
              <img src={btnIcon} alt="icon" />
            </motion.button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Products;
