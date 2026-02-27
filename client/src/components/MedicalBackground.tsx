import { motion } from "framer-motion";

const MedicalBackground = () => {
  return (
   <div className="absolute inset-0 opacity-[0.06] mix-blend-lighten">
      
      {/* Deep Medical Dark Base */}
      <div className="absolute inset-0 bg-[#0B1120]" />

      {/* Overlay Images */}
      <div className="absolute inset-0 opacity-[0.06] mix-blend-lighten">

        {/* MRI Scan */}
        <motion.img
          src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=800&q=60"
          className="absolute top-16 left-16 w-72 blur-md rounded-2xl"
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          alt=""
        />

        {/* Brain Medical Scan */}
        <motion.img
          src="https://images.unsplash.com/photo-1581595219315-a187dd40c322?auto=format&fit=crop&w=800&q=60"
          className="absolute bottom-20 right-20 w-80 blur-md rounded-2xl"
          animate={{ y: [0, 15, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          alt=""
        />

        {/* Neural Network Concept */}
        <motion.img
          src="https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&w=800&q=60"
          className="absolute top-1/2 left-1/3 w-96 blur-lg rounded-2xl"
          animate={{ y: [0, -25, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
          alt=""
        />

      </div>
    </div>
  );
};

export default MedicalBackground;