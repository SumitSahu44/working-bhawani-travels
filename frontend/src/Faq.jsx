import React, { useState, useEffect, useRef } from 'react';
import { ChevronDown } from 'lucide-react';

export default function BusBookingFAQ() {
  const [openIndex, setOpenIndex] = useState(null);
  const itemRefs = useRef([]);
  const containerRef = useRef(null);

  const faqs = [
    {
      question: "How do I book a bus ticket?",
      answer: "You can book a bus ticket by selecting your source and destination cities, choosing your travel date, browsing available buses, and completing the payment process. It's quick and easy!"
    },
    {
      question: "Can I cancel or modify my booking?",
      answer: "Yes, you can cancel or modify your booking from the 'My Bookings' section. Cancellation charges may apply depending on the bus operator's policy and how close to departure you cancel."
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept all major credit/debit cards, net banking, UPI, and digital wallets like Paytm, PhonePe, and Google Pay for a seamless booking experience."
    },
    {
      question: "How will I receive my ticket?",
      answer: "Your ticket will be sent to your registered email and phone number via SMS immediately after successful payment. You can also download it from the 'My Bookings' section."
    },
    {
      question: "Is it safe to book with you?",
      answer: "Absolutely! We use industry-standard encryption and secure payment gateways to protect your personal and financial information. Your safety is our priority."
    },
    {
      question: "What if my bus gets cancelled?",
      answer: "In the rare event of a bus cancellation, you'll receive a full refund within 5-7 business days. We'll also notify you immediately and help you find alternative buses."
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className=" bg-white py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900">
            <span className="bg-primary bg-clip-text text-transparent">
              Frequently Asked
            </span>{" "}
            Questions
          </h1>
          <p className="text-base text-gray-600 mt-4">
            Find answers to common questions about our bus booking service
          </p>
        </div>

        <div ref={containerRef} className="space-y-6">
          {faqs.map((faq, index) => (
            <div
              key={index}
              ref={(el) => (itemRefs.current[index] = el)}
              className={`relative rounded-2xl overflow-hidden transition-all duration-300 ${
                openIndex === index 
                  ? 'shadow-2xl bg-gradient-to-br from-blue-50 to-white border-2 border-blue-200' 
                  : 'shadow-lg bg-white hover:shadow-xl border-2 border-gray-100'
              }`}
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex items-start justify-between p-4 md:p-8 text-left group"
              >
                <span className={`text-base md:text-2xl font-bold pr-6 leading-tight transition-colors ${
                  openIndex === index ? 'text-blue-700' : 'text-gray-900 group-hover:text-blue-600'
                }`}>
                  {faq.question}
                </span>
                <div 
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleFAQ(index);
                  }}
                  className={`flex-shrink-0 w-5 h-5 lg:w-10 lg:h-10 rounded-full flex items-center justify-center transition-all duration-300 cursor-pointer ${
                    openIndex === index 
                      ? 'bg-blue-600 rotate-180' 
                      : 'bg-yellow-500 group-hover:bg-yellow-600'
                  }`}
                >
                  <ChevronDown className="text-white" size={24} />
                </div>
              </button>
              
              <div
                className={`overflow-hidden transition-all duration-500 ease-in-out ${
                  openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="px-6 md:px-8 pb-8 pt-0">
                  <div className="border-t-2 border-blue-200 pt-6">
                    <p className="lg:text-lg text-sm text-gray-600 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
              
              {/* Decorative corner accent */}
              <div className={`absolute top-0 right-0 w-5 h-5 opacity-5 transition-opacity ${
                openIndex === index ? 'opacity-10' : ''
              }`}>
                <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-br from-blue-600 to-transparent rounded-bl-full"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}