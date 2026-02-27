import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef, useState } from 'react';
import { FiX } from 'react-icons/fi';
import Masonry from 'react-responsive-masonry';
import { galleryImages } from '../data/menuData';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Gallery() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedAlt, setSelectedAlt] = useState<string>('');

  const openLightbox = (url: string, alt: string) => {
    setSelectedImage(url);
    setSelectedAlt(alt);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setSelectedImage(null);
    setSelectedAlt('');
    document.body.style.overflow = 'auto';
  };

  return (
    <section id="gallery" className="py-20 bg-gradient-to-b from-orange-50 to-white" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Food <span className="text-orange-500">Gallery</span>
          </h2>
          <div className="w-24 h-1 bg-orange-500 mx-auto mb-6" />
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            A visual feast of our delicious offerings and happy customers
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <Masonry columnsCount={1} gutter="16px" className="md:hidden">
            {galleryImages.map((image, index) => (
              <motion.div
                key={image.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="cursor-pointer overflow-hidden rounded-2xl shadow-lg"
                onClick={() => openLightbox(image.url, image.alt)}
              >
                <ImageWithFallback
                  src={image.url}
                  alt={image.alt}
                  className="w-full h-auto transition-transform duration-300 hover:scale-110"
                  loading="lazy"
                />
              </motion.div>
            ))}
          </Masonry>
          <Masonry columnsCount={2} gutter="16px" className="hidden md:block lg:hidden">
            {galleryImages.map((image, index) => (
              <motion.div
                key={image.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="cursor-pointer overflow-hidden rounded-2xl shadow-lg"
                onClick={() => openLightbox(image.url, image.alt)}
              >
                <ImageWithFallback
                  src={image.url}
                  alt={image.alt}
                  className="w-full h-auto transition-transform duration-300 hover:scale-110"
                  loading="lazy"
                />
              </motion.div>
            ))}
          </Masonry>
          <Masonry columnsCount={3} gutter="16px" className="hidden lg:block">
            {galleryImages.map((image, index) => (
              <motion.div
                key={image.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="cursor-pointer overflow-hidden rounded-2xl shadow-lg"
                onClick={() => openLightbox(image.url, image.alt)}
              >
                <ImageWithFallback
                  src={image.url}
                  alt={image.alt}
                  className="w-full h-auto transition-transform duration-300 hover:scale-110"
                  loading="lazy"
                />
              </motion.div>
            ))}
          </Masonry>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 text-white text-4xl hover:text-orange-500 transition-colors z-50"
            aria-label="Close lightbox"
          >
            <FiX />
          </button>
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            className="relative max-w-6xl max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedImage}
              alt={selectedAlt}
              className="w-full h-full object-contain rounded-lg"
            />
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}