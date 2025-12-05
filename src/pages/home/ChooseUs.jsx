import Button from '../../components/Button'
import { motion } from 'framer-motion'

const ChooseUs = () => {

  const container = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  }

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  }

  return (
    <section className="section-container">
      <motion.div
        className="my-24 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 items-center md:gap-12 gap-8 text-left"
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {/* Title animation (slide from left) */}
        <motion.div
          className="text-4xl font-bold"
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          Why <br /> Choosing Us
        </motion.div>

        {/* Card 1 */}
        <motion.div variants={fadeUp} className="">
          <h3 className="text-2xl font-semibold mb-3">Luxury facilities</h3>
          <p className="text-base mb-2">
            The advantage of hiring a workspace with us is that givees you comfortable service and all-around facilities.
          </p>
          <motion.div whileHover={{ scale: 1.07 }} transition={{ type: "spring", stiffness: 200 }}>
            <Button text="More Info" />
          </motion.div>
        </motion.div>

        {/* Card 2 */}
        <motion.div variants={fadeUp}>
          <h3 className="text-2xl font-semibold mb-3">Luxury facilities</h3>
          <p className="text-base mb-2">
            The advantage of hiring a workspace with us is that givees you comfortable service and all-around facilities.
          </p>
          <motion.div whileHover={{ scale: 1.07 }} transition={{ type: "spring", stiffness: 200 }}>
            <Button text="More Info" />
          </motion.div>
        </motion.div>

        {/* Card 3 */}
        <motion.div variants={fadeUp}>
          <h3 className="text-2xl font-semibold mb-3">Luxury facilities</h3>
          <p className="text-base mb-2">
            The advantage of hiring a workspace with us is that givees you comfortable service and all-around facilities.
          </p>
          <motion.div whileHover={{ scale: 1.07 }} transition={{ type: "spring", stiffness: 200 }}>
            <Button text="More Info" />
          </motion.div>
        </motion.div>

      </motion.div>
    </section>
  )
}

export default ChooseUs
