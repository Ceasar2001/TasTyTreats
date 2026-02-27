import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { FiMapPin, FiClock, FiFacebook, FiMessageCircle, FiPhone } from 'react-icons/fi';

export function Location() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const businessHours = [
    { days: 'Monday - Saturday', hours: '5:00 PM - 12:00 Midnight' },
    { days: 'Sunday', hours: 'Closed' }
  ];

  return (
    <section id="contact" className="py-20 bg-white" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Visit <span className="text-orange-500">Us</span>
          </h2>
          <div className="w-24 h-1 bg-orange-500 mx-auto mb-6" />
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Find us in Balantiyong Maon, Butuan City - We're ready to serve you!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            {/* Address */}
            <article className="bg-gradient-to-br from-orange-50 to-red-50 rounded-2xl p-6 shadow-lg">
              <div className="flex items-start gap-4">
                <div className="bg-orange-500 text-white p-4 rounded-full">
                  <FiMapPin className="text-2xl" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Location</h3>
                  <address className="text-gray-700 not-italic">
                    Balantiyong Maon<br />
                    Butuan City, Agusan del Norte<br />
                    Philippines
                  </address>
                </div>
              </div>
            </article>

            {/* Business Hours */}
            <article className="bg-gradient-to-br from-orange-50 to-red-50 rounded-2xl p-6 shadow-lg">
              <div className="flex items-start gap-4">
                <div className="bg-orange-500 text-white p-4 rounded-full">
                  <FiClock className="text-2xl" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Business Hours</h3>
                  {businessHours.map((schedule, index) => (
                    <div key={index} className="flex justify-between items-center mb-2 text-gray-700">
                      <span className="font-semibold">{schedule.days}</span>
                      <span>{schedule.hours}</span>
                    </div>
                  ))}
                  <div className="mt-4 text-sm text-orange-600 font-semibold">
                    🚚 Delivery available until 12 Midnight
                  </div>
                </div>
              </div>
            </article>

            {/* Contact Options */}
            <article className="bg-gradient-to-br from-orange-50 to-red-50 rounded-2xl p-6 shadow-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Get in Touch</h3>
              <div className="space-y-3">
                <a
                  href="https://web.facebook.com/carmen.peanuts.5"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-gray-700 hover:text-orange-500 transition-colors"
                >
                  <FiFacebook className="text-xl" />
                  <span>Visit our Facebook Page</span>
                </a>
                <a
                  href="https://m.me/carmen.peanuts.5"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-gray-700 hover:text-orange-500 transition-colors"
                >
                  <FiMessageCircle className="text-xl" />
                  <span>Message us on Messenger</span>
                </a>
                <div className="flex items-center gap-3 text-gray-700">
                  <FiPhone className="text-xl" />
                  <span>+63 XXX XXX XXXX</span>
                </div>
              </div>
            </article>

            {/* Call to Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <motion.a
                href="https://web.facebook.com/carmen.peanuts.5"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 bg-blue-600 text-white px-6 py-4 rounded-full text-center font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <FiFacebook />
                Facebook
              </motion.a>
              <motion.a
                href="https://m.me/carmen.peanuts.5"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 bg-orange-500 text-white px-6 py-4 rounded-full text-center font-semibold hover:bg-orange-600 transition-colors flex items-center justify-center gap-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <FiMessageCircle />
                Order Now
              </motion.a>
            </div>
          </motion.div>

          {/* Google Map */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="rounded-2xl overflow-hidden shadow-2xl h-[600px]"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63294.52364!2d125.5406!3d8.9475!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x33015147e374f1b3%3A0x3f3e4ea9fe68d5db!2sButuan%20City%2C%20Agusan%20del%20Norte!5e0!3m2!1sen!2sph!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Tas Ty Treats Location - Balantiyong Maon, Butuan City"
            />
          </motion.div>
        </div>

        {/* Service Options Banner */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-12 bg-gradient-to-r from-orange-500 to-red-500 rounded-3xl p-8 text-center text-white"
        >
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            Multiple Ways to Enjoy Our Food
          </h3>
          <div className="flex flex-wrap justify-center gap-8 mt-6">
            <div>
              <div className="text-4xl mb-2">🍽️</div>
              <div className="font-semibold">Dine-in</div>
            </div>
            <div>
              <div className="text-4xl mb-2">🥡</div>
              <div className="font-semibold">Takeout</div>
            </div>
            <div>
              <div className="text-4xl mb-2">🚚</div>
              <div className="font-semibold">Delivery</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
