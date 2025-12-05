import { motion } from "framer-motion";
import material3 from "../../assets/material3.png";
import material1 from "../../assets/material1.png";
import material2 from "../../assets/material2.png";
import Button from '../../components/Button';

const Materials = () => {
  const fadeLeft = { hidden: { opacity: 0, x: -60 }, visible: { opacity: 1, x: 0, transition: { duration: 0.7 } } };
  const fadeRight = { hidden: { opacity: 0, x: 60 }, visible: { opacity: 1, x: 0, transition: { duration: 0.7 } } };

  return (
    <section className='my-24 section-container flex flex-col md:flex-row items-center justify-between md:gap-20 gap-8'>
      
      <motion.div className='md:w-1/2 mx-auto' variants={fadeLeft} initial="hidden" whileInView="visible" viewport={{ once: true }}>
        <h3 className='text-lg font-semibold text-primary mb-4'>Materials</h3>
        <h2 className='text-4xl font-bold mb-4 capitalize lg:w-1/2'>
          Very serious materials for making furniture
        </h2>
        <p className='text-secondary dark:text-white mb-5 lg:w-2/3'>
          Because panto was very serious about designing furniture for our environment, 
          using a very expensive and famous capital but at a relatively low price
        </p>
        <motion.div whileHover={{ scale: 1.05 }} transition={{ type: "spring", stiffness: 200 }}>
          <Button text="More Info"/>
        </motion.div>
      </motion.div>

      <motion.div className='md:w-1/2 grid grid-cols-2 md:grid-cols-3 md:items-end items-center gap-4' variants={fadeRight} initial="hidden" whileInView="visible" viewport={{ once: true }}>
        <div className='flex flex-col gap-4'>
          <img src={material1} alt="material1" />
          <img src={material2} alt="material2" />
        </div>
        <div className='md:col-span-2 col-span-1'>
          <img src={material3} alt="material3" className='w-full h-auto' />
        </div>
      </motion.div>

    </section>
  );
};

export default Materials;
