'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function FAQs() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const faqs = [
    {
      question: 'Is there a minimum or maximum number of guests?',
      answer: 'We don\'t have strict minimum or maximum guest numbers. The Tipple Tap™ is ideal for up to 100 guests, while The Tipple Truck™ can accommodate up to 500 guests. For smaller intimate events, we can adjust our service accordingly. We\'ll recommend the best bar based on your guest count and event type.'
    },
    {
      question: 'Are you licensed?',
      answer: 'Yes, The Tipple Co™ is fully licensed to serve alcohol at events across the Isle of Man. We hold all necessary licenses and certifications, including personal alcohol licenses for our staff. We also have comprehensive public liability insurance for complete peace of mind.'
    },
    {
      question: 'Do you provide till systems and card machines?',
      answer: 'Yes, we provide modern card payment systems and contactless payment options. Our staff are trained in responsible alcohol service and can handle cash transactions if required. We can also set up tab systems for corporate events or pre-paid packages for weddings.'
    },
    {
      question: 'How flexible are your service times and packages?',
      answer: 'We\'re very flexible! Standard packages include 4-6 hours of service, but we can extend this to suit your event. We can arrive early for setup and stay later for cleanup. Packages can be customized with additional services, upgraded glassware, special themes, and specific drink selections.'
    },
    {
      question: 'Do you provide glassware and condiments?',
      answer: 'Yes, all our packages include appropriate glassware for the drinks being served. We provide everything needed - glasses, ice, garnishes, napkins, and straws. For premium events, we offer upgraded crystal glassware and bespoke garnish options.'
    },
    {
      question: 'Can you operate indoors?',
      answer: 'Absolutely! All our mobile bars can operate both indoors and outdoors. For indoor events, we ensure the bar fits through standard doorways and can be positioned in most venues. We always conduct a site visit to confirm access and positioning.'
    },
    {
      question: 'What happens if the weather is bad?',
      answer: 'For outdoor events, we have weather contingency plans. The Tipple Tap™ can be positioned under marquees or covered areas. The Tipple Truck™ includes its own covered serving area. We always recommend having a backup indoor location if possible, and we\'ll work with you to ensure your event goes ahead regardless of weather.'
    },
    {
      question: 'How do I book?',
      answer: 'Booking is simple! Contact us with your event details, and we\'ll provide a detailed quote. Once you\'re happy with the proposal, we require a 25% deposit to secure your date. The remaining balance is due 14 days before your event. We\'ll then schedule a consultation to finalize all details.'
    },
    {
      question: 'What areas do you cover?',
      answer: 'We cover the entire Isle of Man. From Douglas to Ramsey, Peel to Castletown, and everywhere in between. Travel and setup are included in our standard pricing for locations across the island.'
    },
    {
      question: 'Can you cater for special dietary requirements?',
      answer: 'Yes, we can accommodate various dietary requirements and preferences. We offer non-alcoholic cocktail options, gluten-free drinks, vegan-friendly choices, and can work with you to ensure all your guests have suitable drink options.'
    },
    {
      question: 'How early do you arrive for setup?',
      answer: 'We typically arrive 1-2 hours before your event start time for setup, depending on the bar and complexity of the setup. This ensures everything is perfect and ready to go when your first guests arrive.'
    },
    {
      question: 'Do you offer tasting sessions?',
      answer: 'Yes, for weddings and large corporate events, we offer tasting sessions where you can sample our cocktails and discuss your preferences. This helps us tailor the drink menu to your specific tastes and event theme.'
    }
  ]

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <div className="min-h-screen bg-warm-white">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 bg-gradient-to-br from-soft-cream to-champagne">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="font-serif text-4xl md:text-6xl font-bold text-primary-brown mb-6">
              Frequently Asked Questions
            </h1>
            <p className="text-taupe leading-relaxed max-w-3xl mx-auto text-base md:text-[17px] lg:text-[18px]">
              Everything you need to know about The Tipple Co™ and our mobile bar services. 
              Can\'t find what you\'re looking for? Get in touch with our team.
            </p>
          </div>
        </div>
        
        {/* Decorative Elements */}
        <div className="absolute top-10 right-10 w-20 h-20 bg-gold/10 rounded-full"></div>
        <div className="absolute bottom-10 left-10 w-32 h-32 bg-champagne/20 rounded-full"></div>
      </section>

      {/* FAQs Section */}
      <section className="section-padding">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div key={index} className="elegant-card overflow-hidden">
                  <button
                    className="w-full text-left p-6 focus:outline-none focus:ring-2 focus:ring-gold focus:ring-opacity-50 rounded-2xl"
                    onClick={() => toggleFAQ(index)}
                  >
                    <div className="flex justify-between items-center">
                      <h3 className="font-serif text-lg font-semibold text-primary-brown pr-4">
                        {faq.question}
                      </h3>
                      <div className={`transform transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`}>
                        <svg className="w-6 h-6 text-gold flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </div>
                  </button>
                  
                  <div className={`transition-all duration-300 ease-in-out ${openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'} overflow-hidden`}>
                    <div className="px-6 pb-6">
                      <p className="text-taupe leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="section-padding bg-soft-cream">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary-brown text-center mb-12">
              Browse by Category
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="elegant-card text-center">
                <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-soft-cream" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                </div>
                <h3 className="font-serif text-xl font-semibold text-primary-brown mb-3">
                  Booking & Pricing
                </h3>
                <p className="text-taupe mb-4">
                  Information about booking process, pricing, and payment options
                </p>
                <div className="space-y-2 text-left">
                  {faqs.filter((_, i) => [7, 9].includes(i)).map((faq, index) => (
                    <p key={index} className="text-sm text-taupe">• {faq.question}</p>
                  ))}
                </div>
              </div>
              
              <div className="elegant-card text-center">
                <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-soft-cream" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                </div>
                <h3 className="font-serif text-xl font-semibold text-primary-brown mb-3">
                  Service & Logistics
                </h3>
                <p className="text-taupe mb-4">
                  Details about our service, setup, and operational requirements
                </p>
                <div className="space-y-2 text-left">
                  {faqs.filter((_, i) => [0, 5, 6, 10].includes(i)).map((faq, index) => (
                    <p key={index} className="text-sm text-taupe">• {faq.question}</p>
                  ))}
                </div>
              </div>
              
              <div className="elegant-card text-center">
                <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-soft-cream" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M9 11H7v2h2v-2zm4 0h-2v2h2v-2zm4 0h-2v2h2v-2zm2-7h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V9h14v11z"/>
                  </svg>
                </div>
                <h3 className="font-serif text-xl font-semibold text-primary-brown mb-3">
                  Legal & Requirements
                </h3>
                <p className="text-taupe mb-4">
                  Licensing, insurance, and compliance information
                </p>
                <div className="space-y-2 text-left">
                  {faqs.filter((_, i) => [1, 2, 3, 4, 11].includes(i)).map((faq, index) => (
                    <p key={index} className="text-sm text-taupe">• {faq.question}</p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Still Have Questions Section */}
      <section className="section-padding">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary-brown mb-6">
              Still Have Questions?
            </h2>
            <p className="text-lg text-taupe mb-8 leading-relaxed">
              Our friendly team is here to help with any questions you might have about our 
              mobile bar services, packages, or how we can make your event unforgettable.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              <div className="text-center">
                <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-soft-cream" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                  </svg>
                </div>
                <h3 className="font-serif text-lg font-semibold text-primary-brown mb-2">
                  Email Us
                </h3>
                <p className="text-taupe mb-2">
                  hello@thetippleco.im
                </p>
                <p className="text-sm text-taupe">
                  We'll respond within 24 hours
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-soft-cream" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                  </svg>
                </div>
                <h3 className="font-serif text-lg font-semibold text-primary-brown mb-2">
                  Call Us
                </h3>
                <p className="text-taupe mb-2">
                  +44 1624 000000
                </p>
                <p className="text-sm text-taupe">
                  Mon-Fri 9am-6pm
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-soft-cream" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.56c-.21.87-.66 2.41-1.22 4.58-.37 1.52-.76 3.03-1.18 4.51-.15.58-.44.72-.73.74-.62.05-1.09-.41-1.69-.8-.94-.62-1.47-1-2.39-1.61-1.05-.69-.37-1.07.23-1.69.16-.17 2.91-2.66 2.96-2.88.01-.04.01-.18-.07-.26s-.19-.04-.27-.02c-.12.03-1.96 1.25-5.54 3.66-.52.36-.99.53-1.42.52-.47-.01-1.37-.26-2.04-.48-.82-.26-1.48-.4-1.42-.85.03-.23.35-.46.95-.71 3.71-1.62 6.19-2.69 7.43-3.21 3.54-1.48 4.27-1.74 4.75-1.75.1 0 .34.02.49.13.12.09.15.21.17.3-.01.06.01.22 0 .33z"/>
                  </svg>
                </div>
                <h3 className="font-serif text-lg font-semibold text-primary-brown mb-2">
                  WhatsApp
                </h3>
                <p className="text-taupe mb-2">
                  +44 1624 000000
                </p>
                <p className="text-sm text-taupe">
                  Quick responses available
                </p>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="btn-primary px-8 py-4">
                Send Enquiry
              </Link>
              <Link href="/packages" className="btn-outline px-8 py-4">
                View Packages
              </Link>
            </div>
          </div>
        </div>
      </section>

      </div>
  )
}
