import React, { useContext } from 'react';
import { FiPlus } from "react-icons/fi";
import Rating from '../../components/Rating';
import { CartContext } from '../../context/CartContext';
import { getImgUrl } from '../../utils/getImgUrl';
import { motion } from 'framer-motion';

const ProductCard = ({ product }) => {
    const { addToCart } = useContext(CartContext);

    return (
        <motion.div 
          key={product.id} 
          className="rounded overflow-hidden shadow-sm bg-white dark:bg-black"
          initial={{ opacity: 0, y: 20 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          whileHover={{ scale: 1.03 }}
        >
            {/* Image Section with hover zoom */}
            <motion.div 
              className='bg-[#FAFAFA] overflow-hidden'
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.5 }}
            >
                <img
                    src={getImgUrl(`${product.imageUrl}`)}
                    alt={product.name}
                    className="w-full h-full object-cover px-8 py-2 rounded"
                />
            </motion.div>

            {/* Info Section */}
            <div className={`p-6`}>
                <h4 className='text-base mb-1'>{product.category}</h4>
                <h3 className="font-semibold text-xl mb-2">{product.name}</h3>
                <Rating rating={product.rating} />
                <div className='mt-5 flex justify-between items-center'>
                    <p className="text-secondary dark:text-white font-bold text-lg"><sup>$</sup> {product.price}</p>

                    <motion.button 
                        className='bg-secondary p-2 rounded-full text-white transition-colors duration-300 hover:bg-primary'
                        whileHover={{ scale: 1.2 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => addToCart(product)}
                    >
                        <FiPlus />
                    </motion.button>
                </div>
            </div>
        </motion.div>
    );
}

export default ProductCard;
