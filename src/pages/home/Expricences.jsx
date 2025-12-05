import expriencesImg from "../../assets/expricences.png"
import Button from '../../components/Button'
import { motion } from "framer-motion"

const Expricences = () => {

  const fadeLeft = {
    hidden: { opacity: 0, x: -60 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: "easeOut" } }
  };

  const fadeRight = {
    hidden: { opacity: 0, x: 60 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: "easeOut" } }
  };

  return (
    <section className="my-24 section-container flex flex-col md:flex-row items-center justify-between md:gap-20 gap-8">

      {/* IMAGE */}
      <motion.div 
        className="md:w-1/2 md:h-[547px]"
        variants={fadeLeft}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <img src={expriencesImg} alt="" className="h-full w-full" />
      </motion.div>

      {/* TEXT CONTENT */}
      <motion.div 
        className="md:w-1/2 mx-auto"
        variants={fadeRight}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <h3 className="text-lg font-semibold text-primary mb-4">Experiences</h3>
        <h2 className="text-4xl font-bold mb-4 capitalize lg:w-1/2">
          we provide you the best experience
        </h2>
        <p className="text-secondary dark:text-white mb-5 lg:w-2/3">
          You don’t have to worry about the result because all of these interiors are made by people who are professionals in their fields with an elegant and lucurious style and with premium quality materials
        </p>

        <motion.div whileHover={{ scale: 1.07 }} transition={{ type: "spring", stiffness: 230 }}>
          <Button text="More Info" />
        </motion.div>
      </motion.div>

    </section>
  );
}

export default Expricences;
