'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function Terms() {
  const [openSection, setOpenSection] = useState<string | null>(null)

  const toggleSection = (section: string) => {
    setOpenSection(openSection === section ? null : section)
  }

  const termsSections = [
    {
      id: 'introduction',
      title: '1. Introduction',
      content: `Welcome to The Tipple Co™. These Terms and Conditions govern the use of our mobile bar services and website. By booking our services or using our website, you agree to be bound by these terms.

The Tipple Co™ is a trading name of [Company Name], registered in the Isle of Man. Our registered office is at [Address], Isle of Man, IM1 1AA.

We are fully licensed to provide mobile bar services across the Isle of Man and hold all necessary permits and insurance policies.`
    },
    {
      id: 'services',
      title: '2. Services Provided',
      content: `The Tipple Co™ provides mobile bar services for events including but not limited to:

• Wedding receptions and ceremonies
• Corporate events and functions
• Private parties and celebrations
• Festivals and public events
• Product launches and promotional events

Our services include the provision of mobile bar units (The Tipple Tap™, The Tipple Truck™, The Tipple Tin™), professional bar staff, equipment, glassware, and related services as specified in your booking confirmation.

All services are provided in accordance with Isle of Man licensing laws and regulations.`
    },
    {
      id: 'booking',
      title: '3. Booking Process',
      content: `To book our services:

1. Submit an enquiry through our website, by phone, or email
2. Receive a detailed quote based on your requirements
3. Accept the quote and pay the required deposit
4. Receive written confirmation of your booking
5. Attend a consultation (if required) to finalize details

A 25% non-refundable deposit is required to secure your booking. The remaining balance is due 14 days prior to your event date.

Bookings are only confirmed upon receipt of deposit and written confirmation from The Tipple Co™.`
    },
    {
      id: 'payment',
      title: '4. Payment Terms',
      content: `Payment Schedule:
• 25% deposit due at time of booking
• 75% final balance due 14 days before event date
• Any additional services requested after booking must be paid for in advance

Payment Methods:
• Bank transfer (preferred)
• Credit/debit card (subject to 2.5% processing fee)
• Cash (by prior arrangement only)

Late Payments:
If final balance is not received by the due date, we reserve the right to cancel the booking. In such cases, the deposit is non-refundable and we may seek recovery of additional costs incurred.

All prices are quoted in GBP and are inclusive of VAT where applicable.`
    },
    {
      id: 'cancellation',
      title: '5. Cancellation Policy',
      content: `Client Cancellation:
• More than 90 days notice: 50% refund of total cost
• 60-90 days notice: 25% refund of total cost
• 30-59 days notice: Deposit only (non-refundable)
• Less than 30 days notice: No refund
• Less than 7 days notice: Full payment required

The Tipple Co™ Cancellation:
In the unlikely event that we need to cancel your booking, we will:
• Provide as much notice as possible
• Offer a full refund of all payments made
• Where possible, arrange alternative mobile bar services
• Not be liable for any consequential losses or damages

Force Majeure:
We are not liable for cancellations due to circumstances beyond our control, including but not limited to extreme weather, natural disasters, government restrictions, or pandemic-related regulations.`
    },
    {
      id: 'client-responsibilities',
      title: '6. Client Responsibilities',
      content: `As the client, you are responsible for:

• Providing accurate event details including date, time, location, and guest numbers
• Ensuring the venue has suitable access for our mobile bar units
• Obtaining any necessary venue permissions for our services
• Providing a safe, level surface for bar setup
• Ensuring access to power supply if required
• Informing us of any venue-specific restrictions or requirements
• Providing adequate shelter for outdoor events if weather conditions require
• Being available for consultation and confirmation of details
• Ensuring guests behave responsibly and comply with licensing laws

You must indemnify The Tipple Co™ against any claims, damages, or losses arising from your failure to meet these responsibilities.`
    },
    {
      id: 'alcohol-service',
      title: '7. Alcohol Service',
      content: `Alcohol service will be provided in strict accordance with Isle of Man licensing laws:

• We will not serve alcohol to persons under 18 years of age
• We reserve the right to refuse service to anyone who appears intoxicated
• Challenge 25 policy will be operated - ID may be required
• Service times comply with licensing regulations
• Responsible alcohol service guidelines are always followed

The client is responsible for ensuring that all guests consuming alcohol are of legal drinking age. Our staff will monitor alcohol consumption and may refuse service where necessary to comply with licensing laws and duty of care obligations.

The Tipple Co™ accepts no responsibility for alcohol-related incidents following service completion.`
    },
    {
      id: 'insurance',
      title: '8. Insurance and Liability',
      content: `The Tipple Co™ maintains comprehensive insurance coverage including:

• Public Liability Insurance (£5,000,000)
• Employer's Liability Insurance
• Product Liability Insurance
• Professional Indemnity Insurance

Our liability is limited to the extent permitted by law. We are not liable for:

• Loss or damage to client property unless caused by our negligence
• Personal injury unless caused by our negligence
• Consequential or indirect losses
• Issues arising from client failure to provide accurate information
• Alcohol-related incidents following service completion

Clients are advised to arrange their own event insurance to cover unforeseen circumstances.`
    },
    {
      id: 'health-safety',
      title: '9. Health and Safety',
      content: `The Tipple Co™ is committed to maintaining high health and safety standards:

• All staff hold relevant food and safety certifications
• Regular risk assessments are conducted for all events
• Equipment is maintained and tested regularly
• COVID-19 safety protocols are implemented where required
• Allergen information is provided where applicable

Clients must:
• Inform us of any known health and safety risks at the venue
• Provide emergency contact information
• Ensure first aid facilities are available
• Comply with any health and safety requirements we identify

We reserve the right to refuse or cease service if health and safety conditions are deemed unsafe.`
    },
    {
      id: 'complaints',
      title: '10. Complaints Procedure',
      content: `If you have any complaints about our services:

1. Contact us immediately at the event so we can address issues promptly
2. Follow up in writing within 7 days of the event
3. Include details of the issue and desired resolution
4. We will acknowledge receipt within 48 hours
5. We will provide a detailed response within 14 days
6. If unresolved, we will offer mediation or alternative dispute resolution

We are committed to resolving complaints fairly and efficiently. In the unlikely event that a complaint cannot be resolved, you may refer the matter to the relevant Isle of Man regulatory authority.`
    },
    {
      id: 'intellectual-property',
      title: '11. Intellectual Property',
      content: `All intellectual property rights in The Tipple Co™ branding, logos, designs, and materials belong exclusively to The Tipple Co™.

This includes but is not limited to:
• The Tipple Co™ name and logo
• The Tipple Tap™, The Tipple Truck™, and The Tipple Tin™ names and designs
• Website content and imagery
• Marketing materials and designs
• Operational methods and processes

You may not use our intellectual property without prior written consent. Any unauthorized use will be considered infringement and may result in legal action.

All photography and videography taken by The Tipple Co™ at events may be used for marketing purposes unless specifically prohibited in writing.`
    },
    {
      id: 'data-protection',
      title: '12. Data Protection',
      content: `The Tipple Co™ is committed to protecting your privacy and personal data:

• We collect only necessary information for service provision
• Your data is stored securely and used only for specified purposes
• We do not share your data with third parties without consent
• You have the right to access, correct, or delete your data
• We comply with Isle of Man data protection regulations

Website Usage:
• We may use cookies for website functionality and analytics
• IP addresses and usage data may be collected for security purposes
• Contact forms are processed securely
• Payment information is handled by certified payment processors

For full details of our data protection practices, please request our Privacy Policy.`
    },
    {
      id: 'terms-variations',
      title: '13. Variations to Terms',
      content: `The Tipple Co™ reserves the right to update these Terms and Conditions periodically.

Changes will be:
• Communicated to existing clients where applicable
• Published on our website with effective date
• Applied to new bookings from the effective date
• Reasonable and not to your detriment

If you have an existing booking, significant changes will be communicated at least 30 days before they take effect.

These terms were last updated: [Date]

Previous versions are available upon request.`
    },
    {
      id: 'governing-law',
      title: '14. Governing Law and Jurisdiction',
      content: `These Terms and Conditions are governed by and construed in accordance with the laws of the Isle of Man.

Any disputes arising from these terms or our services shall be subject to the exclusive jurisdiction of the Isle of Man courts.

We aim to resolve all disputes amicably and professionally. Where possible, we will engage in mediation or alternative dispute resolution before pursuing legal action.

If any part of these terms is found to be unenforceable, the remaining parts will continue in full force and effect.`
    },
    {
      id: 'contact',
      title: '15. Contact Information',
      content: `For any questions regarding these Terms and Conditions, please contact:

The Tipple Co™
[Address]
Isle of Man
IM1 1AA

Email: hello@thetippleco.im
Phone: +44 1624 000000
Website: www.thetippleco.im

Our normal business hours are Monday to Friday, 9am to 6pm. For urgent matters relating to upcoming events, please call our emergency contact number provided in your booking confirmation.

Registered Company Number: [Number]
VAT Registration Number: [Number]
Licensing Authority: [Authority Name]`
    }
  ]

  return (
    <div className="min-h-screen bg-warm-white">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 bg-gradient-to-br from-soft-cream to-champagne">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="font-serif text-4xl md:text-6xl font-bold text-primary-brown mb-6">
              Terms & Conditions
            </h1>
            <p className="text-taupe leading-relaxed max-w-3xl mx-auto text-base md:text-[17px] lg:text-[18px]">
              Please read these terms carefully before booking our mobile bar services. 
              These terms govern your relationship with The Tipple Co™.
            </p>
          </div>
        </div>
        
        {/* Decorative Elements */}
        <div className="absolute top-10 right-10 w-20 h-20 bg-gold/10 rounded-full"></div>
        <div className="absolute bottom-10 left-10 w-32 h-32 bg-champagne/20 rounded-full"></div>
      </section>

      {/* Last Updated */}
      <section className="section-padding">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="elegant-card text-center">
              <p className="text-sm text-taupe">
                Last Updated: June 2024 | Effective from: June 2024
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Terms Sections */}
      <section className="section-padding">
        <div className="container">
          <div className="max-w-4xl mx-auto space-y-4">
            {termsSections.map((section) => (
              <div key={section.id} className="elegant-card overflow-hidden">
                <button
                  className="w-full text-left p-6 focus:outline-none focus:ring-2 focus:ring-gold focus:ring-opacity-50 rounded-2xl"
                  onClick={() => toggleSection(section.id)}
                >
                  <div className="flex justify-between items-center">
                    <h3 className="font-serif text-lg font-semibold text-primary-brown pr-4">
                      {section.title}
                    </h3>
                    <div className={`transform transition-transform duration-300 ${openSection === section.id ? 'rotate-180' : ''}`}>
                      <svg className="w-6 h-6 text-gold flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                </button>
                
                <div className={`transition-all duration-300 ease-in-out ${openSection === section.id ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'} overflow-hidden`}>
                  <div className="px-6 pb-6">
                    <div className="prose prose-taupe max-w-none">
                      {section.content.split('\n').map((paragraph, index) => (
                        <p key={index} className="text-taupe leading-relaxed mb-4">
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Download Section */}
      <section className="section-padding bg-soft-cream">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary-brown mb-6">
              Download Our Terms
            </h2>
            <p className="text-lg text-taupe mb-8 leading-relaxed">
              You can download a PDF copy of our Terms and Conditions for your records.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="btn-primary text-lg px-8 py-4">
                Download PDF
              </button>
              <Link href="/contact" className="btn-outline text-lg px-8 py-4">
                Ask a Question
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section-padding">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary-brown mb-6">
              Questions About Our Terms?
            </h2>
            <p className="text-lg text-taupe mb-8 leading-relaxed">
              If you have any questions about these Terms and Conditions or need clarification 
              on any aspect of our service agreement, please don't hesitate to get in touch.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="elegant-card text-center">
                <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-soft-cream" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                  </svg>
                </div>
                <h3 className="font-serif text-xl font-semibold text-primary-brown mb-2">
                  Email Us
                </h3>
                <p className="text-taupe mb-4">
                  hello@thetippleco.im
                </p>
                <p className="text-sm text-taupe">
                  We'll respond within 24 hours
                </p>
              </div>
              
              <div className="elegant-card text-center">
                <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-soft-cream" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                  </svg>
                </div>
                <h3 className="font-serif text-xl font-semibold text-primary-brown mb-2">
                  Call Us
                </h3>
                <p className="text-taupe mb-4">
                  +44 1624 000000
                </p>
                <p className="text-sm text-taupe">
                  Mon-Fri 9am-6pm
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      </div>
  )
}
