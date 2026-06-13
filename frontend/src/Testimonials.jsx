import { useState, useEffect } from "react";
import { Star, Quote } from "lucide-react";

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = [
    {
      name: "Priya Sharma",
      role: "Business Traveler",
      rating: 5,
      text: "The most comfortable bus journey I've ever experienced. The luxury seating and WiFi made my work commute absolutely seamless.",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
    },
    {
      name: "Chetan Manker",
      role: "Student",
      rating: 5,
      text: "Affordable luxury! The booking process was smooth, and the journey was incredibly comfortable. Highly recommended for long-distance travel.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
    },
    {
      name: "Anjali Patel",
      role: "Tourist",
      rating: 5,
      text: "Exceeded all expectations! The staff was courteous, the bus was pristine, and the amenities were top-notch. Will definitely book again.",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
    },
    {
      name: "Vikram Singh",
      role: "Corporate Executive",
      rating: 5,
      text: "Professional service with a personal touch. The punctuality and comfort level are unmatched. This is how premium travel should be.",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
    },
     {
      name: "Priya Sharma",
      role: "Business Traveler",
      rating: 5,
      text: "The most comfortable bus journey I've ever experienced. The luxury seating and WiFi made my work commute absolutely seamless.",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
    },
    {
      name: "Rahul Verma",
      role: "Student",
      rating: 5,
      text: "Affordable luxury! The booking process was smooth, and the journey was incredibly comfortable. Highly recommended for long-distance travel.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
    },
    {
      name: "Anjali Patel",
      role: "Tourist",
      rating: 5,
      text: "Exceeded all expectations! The staff was courteous, the bus was pristine, and the amenities were top-notch. Will definitely book again.",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
    },
    {
      name: "Vikram Singh",
      role: "Corporate Executive",
      rating: 5,
      text: "Professional service with a personal touch. The punctuality and comfort level are unmatched. This is how premium travel should be.",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((current) => (current + 1) % testimonials.length);
    }, 2000);

    return () => clearInterval(interval);
  }, [testimonials.length]);

  const getCardPosition = (index) => {
    const diff = index - activeIndex;
    const position = (diff + testimonials.length) % testimonials.length;

    if (position === 0) return "active";
    if (position === 1 || position === testimonials.length - 1) return "side";
    return "hidden";
  };

  return (
    <section className="py-24 px-6 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center animate-fade-in-up">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
            What Our{" "}
            <span className="bg-primary bg-clip-text text-transparent">
              Travelers Say
            </span>
          </h2>
          <p className="text-base text-gray-600 max-w-2xl mx-auto">
            Join thousands of satisfied customers who've experienced premium travel
          </p>
        </div>

        <div className="relative h-[500px] flex items-center justify-center" style={{ perspective: '1000px' }}>
          {testimonials.map((testimonial, idx) => {
            const position = getCardPosition(idx);
            const isActive = position === "active";
            const isSide = position === "side";
            const isHidden = position === "hidden";

            return (
              <div
                key={idx}
                className={`absolute transition-all duration-700
                  ${isActive ? "z-30 scale-100 opacity-100" : ""}
                  ${isSide ? "z-20 scale-75 opacity-50" : ""}
                  ${isHidden ? "z-10 scale-50 opacity-0" : ""}`}
                style={{
                  transform: `
                    ${isActive ? "translateX(0) rotateY(0deg) scale(1)" : ""}
                    ${
                      isSide && idx > activeIndex
                        ? "translateX(350px) rotateY(-25deg) scale(0.75)"
                        : ""
                    }
                    ${
                      isSide && idx < activeIndex
                        ? "translateX(-350px) rotateY(25deg) scale(0.75)"
                        : ""
                    }
                    ${isHidden ? "translateX(0) scale(0.5)" : ""}
                  `,
                }}
              >
                <div className="bg-white rounded-3xl p-10 shadow-xl border border-gray-200 w-[500px] max-w-[90vw]">
                  <div className="mb-6">
                    <Quote className="w-12 h-12 text-primary opacity-50" />
                  </div>

                  <p className="text-lg text-gray-700 mb-8 leading-relaxed italic">
                    "{testimonial.text}"
                  </p>

                  <div className="flex gap-1 mb-6">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="w-5 h-5 fill-blue-500 text-blue-500"
                      />
                    ))}
                  </div>

                  <div className="flex items-center gap-4">
                    <img 
                      src={testimonial.image} 
                      alt={testimonial.name}
                      className="w-16 h-16 rounded-full object-cover shadow-lg ring-3 ring-yellow-400/50"
                    />
                    <div>
                      <div className="font-bold text-gray-900 text-lg">
                        {testimonial.name}
                      </div>
                      <div className="text-gray-600">{testimonial.role}</div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex justify-center gap-3">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIndex(idx)}
              className={`h-3 rounded-full transition-all duration-300 ${
                idx === activeIndex
                  ? "w-12 bg-gradient-to-r from-blue-600 to-blue-400 shadow-lg"
                  : "w-3 bg-gray-300 hover:bg-blue-300"
              }`}
              aria-label={`Go to testimonial ${idx + 1}`}
            />
          ))}
        </div>
      </div>

      <div className="absolute top-20 right-20 w-72 h-72 bg-blue-100 rounded-full blur-3xl opacity-30 animate-pulse" />
      <div
        className="absolute bottom-20 left-20 w-96 h-96 bg-blue-50 rounded-full blur-3xl opacity-40 animate-pulse"
        style={{ animationDelay: "1s" }}
      />
    </section>
  );
};

export default Testimonials;