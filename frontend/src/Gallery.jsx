import React, { useState, useEffect, useRef } from 'react';
import { Wifi, Coffee, Tv, Star, X, Zap, Shield, MapPin, Sparkles } from 'lucide-react';

const GalleryCard = ({ image, title, amenity, description, index, onImageClick }) => {
  const icons = {
    wifi: <Wifi className="w-7 h-7" />,
    coffee: <Coffee className="w-7 h-7" />,
    tv: <Tv className="w-7 h-7" />,
    star: <Star className="w-7 h-7" />,
    zap: <Zap className="w-7 h-7" />,
    shield: <Shield className="w-7 h-7" />
  };

  const colors = {
    wifi: 'from-blue-500 to-cyan-500',
    coffee: 'from-orange-500 to-amber-500',
    tv: 'from-purple-500 to-pink-500',
    star: 'from-yellow-500 to-orange-500',
    zap: 'from-green-500 to-teal-500',
    shield: 'from-red-500 to-rose-500'
  };

  return (
    <div id="Gallery-section"
      className="group relative overflow-hidden rounded-3xl cursor-pointer transition-all duration-700 hover:shadow-2xl shadow-lg"
      onClick={() => onImageClick(image, title, description)}
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onImageClick(image, title, description)}
      role="button"
      aria-label={`View ${title} in fullscreen`}
      style={{
        animationDelay: `${index * 150}ms`
      }}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
        <img 
          src={image} 
          alt={title}
          className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-75"
        />
        
        {/* Icon - Always visible but transforms on hover */}
        <div className={`absolute top-6 right-6 p-4 rounded-2xl bg-gradient-to-br ${colors[amenity]} shadow-2xl transform transition-all duration-500 group-hover:scale-105 group-hover:-rotate-12`}>
          <div className="text-white">
            {icons[amenity]}
          </div>
        </div>

        {/* Content - Only visible on hover */}
        <div className="absolute inset-0 flex flex-col justify-end p-6 opacity-0 group-hover:opacity-100 transition-all duration-500">
          <div className="transform translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
            {/* <div className="flex items-center gap-3 mb-3">
              <Sparkles className="w-6 h-6 text-yellow-400 animate-pulse" />
              <div className="h-px flex-1 bg-gradient-to-r from-yellow-400 to-transparent" />
            </div> */}
            
            <h3 className="text-2xl font-bold text-white mb-3 drop-shadow-lg">
              {title}
            </h3>
            
            <p className="text-base text-gray-200 leading-relaxed drop-shadow-md">
              {description}
            </p>

            <div className="mt-4 inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full border border-white/30">
              <span className="text-white text-sm font-semibold">Click to view</span>
              <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse" />
            </div>
          </div>
        </div>

       </div>
    </div>
  );
};

const Modal = ({ isOpen, image, title, description, onClose }) => {
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.addEventListener('keydown', handleEsc);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <button
        onClick={onClose}
        className="absolute top-6 right-6 text-white hover:text-yellow-400 transition-all duration-300 p-3 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-lg border border-white/20 hover:scale-110 hover:rotate-90 z-10"
        aria-label="Close modal"
      >
        <X className="w-8 h-8" />
      </button>
      
      <div className="max-w-7xl max-h-[95vh] flex flex-col items-center animate-scale-in">
        <div className="relative">
          <img 
            src={image} 
            alt={title}
            className="max-w-full max-h-[75vh] object-contain rounded-2xl shadow-2xl border-4 border-white/20"
            onClick={(e) => e.stopPropagation()}
          />
          <div className="absolute -inset-1 bg-gradient-to-r from-yellow-500 via-purple-500 to-blue-500 rounded-2xl opacity-20 blur-xl -z-10" />
        </div>
        <div className="mt-8 text-center backdrop-blur-xl bg-white/10 rounded-2xl p-6 border border-white/20 max-w-2xl">
          <h3 className="text-white text-3xl font-bold mb-3">{title}</h3>
          <p className="text-gray-300 text-lg">{description}</p>
        </div>
      </div>
    </div>
  );
};

export default function BusGallery() {
  const [isVisible, setIsVisible] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState({ image: '', title: '', description: '' });
  const sectionRef = useRef(null);

  const galleryItems = [
    {
      image: '/g1.png',
      title: 'Luxury Sleeper Coach',
      amenity: 'star',
      description: 'Experience premium comfort with our state-of-the-art sleeper coaches featuring adjustable beds'
    },
    {
      image: '/g2.png',
      title: 'WiFi Enabled Fleet',
      amenity: 'wifi',
      description: 'Stay connected throughout your journey with high-speed internet access at every seat'
    },
    {
      image: '/g3.png',
      title: 'Premium Seats',
      amenity: 'shield',
      description: 'Ergonomically designed seats with extra cushioning for maximum comfort and safety'
    },
    {
      image: '/g4.png',
      title: 'Entertainment Hub',
      amenity: 'tv',
      description: 'Enjoy HD movies, music, and games with our advanced personal entertainment system'
    },
    {
      image: '/g5.png',
      title: 'Refreshment Services',
      amenity: 'coffee',
      description: 'Complimentary premium snacks and hot beverages served throughout your journey'
    },
    {
      image: '/g6.png',
      title: 'Spacious Interiors',
      amenity: 'zap',
      description: 'Generous legroom and modern minimalist design for an unmatched travel experience'
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const handleImageClick = (image, title, description) => {
    setSelectedImage({ image, title, description });
    setModalOpen(true);
  };

  return (
    <section 
      ref={sectionRef}
      className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden bg-white"
    >
      {/* Background decorations */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-yellow-500 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500 rounded-full blur-3xl animate-float-delayed" />
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-purple-500 rounded-full blur-3xl animate-float-slow" />
      </div>

      <div className="relative max-w-7xl mx-auto">
        {/* Header Section */}
        <div 
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-12'
          }`}
        >
          <div className="inline-block mb-4">
            <div className="flex items-center gap-2 bg-gradient-to-r from-yellow-500/10 to-orange-500/10 backdrop-blur-sm px-6 py-3 rounded-full border-2 border-yellow-500/20 shadow-lg">
              <MapPin className="w-5 h-5 text-yellow-600" />
              <span className="text-yellow-700 text-sm md:text-base font-bold">Explore Our Premium Fleet</span>
              <Sparkles className="w-5 h-5 text-orange-500" />
            </div>
          </div>
          
         <h1 className="text-4xl lg:text-5xl font-bold text-gray-900">
            <span className="bg-primary bg-clip-text text-transparent">
             Premium Bus
            </span>{" "}
            Gallery
          </h1>
          
          <p className="text-sm md:text-base mt-3 text-gray-700 max-w-3xl mx-auto leading-relaxed font-light">
            Journey through luxury and comfort with our world-class fleet
          </p>
          
       
        </div>

        {/* Gallery Grid */}
        <div 
          className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 transition-all duration-1000 delay-300 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
        >
          {galleryItems.map((item, index) => (
            <div
              key={index}
              className={`gallery-item ${isVisible ? 'visible' : ''}`}
            >
              <GalleryCard 
                image={item.image}
                title={item.title}
                amenity={item.amenity}
                description={item.description}
                index={index}
                onImageClick={handleImageClick}
              />
            </div>
          ))}
        </div>

        
      </div>

      <Modal 
        isOpen={modalOpen}
        image={selectedImage.image}
        title={selectedImage.title}
        description={selectedImage.description}
        onClose={() => setModalOpen(false)}
      />

      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes scale-in {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }

        @keyframes float {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(20px, 20px); }
        }

        @keyframes float-delayed {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(-20px, -20px); }
        }

        @keyframes float-slow {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(15px, -15px); }
        }
        
        .animate-fade-in {
          animation: fade-in 0.4s ease-out;
        }
        
        .animate-scale-in {
          animation: scale-in 0.5s ease-out;
        }
        
        .animate-gradient {
          background-size: 200% auto;
          animation: gradient 3s ease infinite;
        }

        .animate-float {
          animation: float 8s ease-in-out infinite;
        }

        .animate-float-delayed {
          animation: float-delayed 10s ease-in-out infinite;
        }

        .animate-float-slow {
          animation: float-slow 12s ease-in-out infinite;
        }
        
        .gallery-item {
          opacity: 0;
          transform: translateY(30px);
          transition: all 0.6s ease-out;
        }
        
        .gallery-item.visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>
    </section>
  );
}