import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { FiMapPin, FiHeart, FiUsers, FiClock } from 'react-icons/fi';

export function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const features = [
    {
      icon: <FiMapPin className="text-3xl" />,
      title: 'Local Favorite',
      description: 'Born and raised in Butuan City, serving our community with love'
    },
    {
      icon: <FiHeart className="text-3xl" />,
      title: 'Affordable & Delicious',
      description: 'Quality food that won\'t break the bank, perfect for students and barkadas'
    },
    {
      icon: <FiUsers className="text-3xl" />,
      title: 'Perfect for Barkada',
      description: 'Gather with friends and enjoy our shareable treats and combo deals'
    },
    {
      icon: <FiClock className="text-3xl" />,
      title: 'Late Night Cravings',
      description: 'Open until midnight for all your late-night food needs'
    }
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-b from-white to-orange-50" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            About <span className="text-orange-500">Tas Ty Treats</span>
          </h2>
          <div className="w-24 h-1 bg-orange-500 mx-auto mb-6" />
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Welcome to Tas Ty Treats, your neighborhood comfort food spot in Balantiyong Maon, Butuan City! 
            We're passionate about serving fresh, affordable, and absolutely delicious treats that satisfy 
            every craving from sunset to midnight.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {features.map((feature, index) => (
            <motion.article
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-orange-100"
              whileHover={{ y: -10 }}
            >
              <div className="text-orange-500 mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="bg-gradient-to-r from-orange-500 to-red-500 rounded-3xl p-8 md:p-12 text-white shadow-2xl"
        >
          <div className="max-w-3xl mx-auto text-center">
            <h3 className="text-3xl md:text-4xl font-bold mb-4">
              Where Every Bite Tells a Story
            </h3>
            <p className="text-lg md:text-xl leading-relaxed opacity-90">
              Whether you're looking for a quick snack, a hearty meal, or something to share with friends, 
              Tas Ty Treats has got you covered. From our famous Buy 1 Take 1 Burgers to our creamy Nutella 
              Milktea, every item on our menu is crafted with care and served with a smile. We believe great 
              food brings people together, and we're here to make every meal memorable.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4 text-sm font-semibold">
              <span className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-full">
                Dine-in
              </span>
              <span className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-full">
                Takeout
              </span>
              <span className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-full">
                Delivery
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
