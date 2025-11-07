import React, { useState } from 'react';
import { Leaf, CheckCircle, Heart, Package } from 'lucide-react';
import { Carousel } from '@/components/Carousel';
import { Button } from '@/components/ui/button';

export default function Home() {
  const [showContactForm, setShowContactForm] = useState(false);

  const testimonialImages = [
    { id: '1', image: '/testimonials/IMG-20251027-WA0181.jpg', alt: 'Testimonial 1' },
    { id: '2', image: '/testimonials/IMG-20251027-WA0182.jpg', alt: 'Testimonial 2' },
    { id: '3', image: '/testimonials/IMG-20251027-WA0183.jpg', alt: 'Testimonial 3' },
    { id: '4', image: '/testimonials/IMG-20251027-WA0184.jpg', alt: 'Testimonial 4' },
    { id: '5', image: '/testimonials/IMG-20251027-WA0185.jpg', alt: 'Testimonial 5' },
    { id: '6', image: '/testimonials/IMG-20251027-WA0186.jpg', alt: 'Testimonial 6' },
    { id: '7', image: '/testimonials/IMG-20251027-WA0187.jpg', alt: 'Testimonial 7' },
    { id: '8', image: '/testimonials/IMG-20251027-WA0188.jpg', alt: 'Testimonial 8' },
    { id: '9', image: '/testimonials/IMG-20251027-WA0189.jpg', alt: 'Testimonial 9' },
    { id: '10', image: '/testimonials/IMG-20251027-WA0190.jpg', alt: 'Testimonial 10' },
    { id: '11', image: '/testimonials/IMG-20251027-WA0191.jpg', alt: 'Testimonial 11' },
    { id: '12', image: '/testimonials/IMG-20251027-WA0192.jpg', alt: 'Testimonial 12' },
    { id: '13', image: '/testimonials/IMG-20251027-WA0193.jpg', alt: 'Testimonial 13' },
    { id: '14', image: '/testimonials/IMG-20251027-WA0194.jpg', alt: 'Testimonial 14' },
    { id: '15', image: '/testimonials/IMG-20251027-WA0195.jpg', alt: 'Testimonial 15' },
    { id: '16', image: '/testimonials/IMG-20251027-WA0196.jpg', alt: 'Testimonial 16' },
  ];

  const handleWhatsAppClick = () => {
    const phoneNumber = '08137446923';
    const message = encodeURIComponent('Hello, I am interested in the Ulcer Cure Powder. Please tell me more about it.');
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-10 left-10 text-6xl animate-pulse">🌿</div>
          <div className="absolute bottom-20 right-20 text-5xl animate-pulse delay-1000">🌿</div>
          <div className="absolute top-1/3 right-10 text-4xl animate-pulse delay-500">🌿</div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-accent">
            🌿 Have You Been Completely Freed from Ulcer?
          </h1>
          <p className="text-lg md:text-2xl mb-8 text-muted-foreground leading-relaxed">
            Studies now reveal why these overlooked threats might be what's keeping you from that final freedom — and the little-known natural remedy over 80 people have used to reverse it from the root.
          </p>
          <p className="text-xl md:text-2xl font-semibold mb-12 text-accent">
            Your relief story can begin today.
          </p>
          <Button
            size="lg"
            className="bg-accent hover:bg-accent/90 text-white px-8 py-6 text-lg rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
            onClick={() => setShowContactForm(true)}
          >
            🛒 Show Me the Ulcer Cure Powder →
          </Button>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-8 text-accent">
                About Halal Herbal
              </h2>
              <p className="text-lg mb-6 leading-relaxed">
                Halal Herbal & PMH is a trusted herbal wellness brand in Lagos, Nigeria — dedicated to producing science-backed natural remedies that heal from the root, not just the surface.
              </p>
              <p className="text-lg mb-8 leading-relaxed">
                We believe healing should restore your entire well-being — not leave you chained to pills and side effects.
              </p>
              <p className="text-lg mb-8 leading-relaxed">
                Our flagship formula, the Ulcer Cure Powder, is crafted from rare herbs and natural extracts that target ulcer pain, acid reflux, and inflammation directly — helping your body rebuild its strength and immunity naturally.
              </p>

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <CheckCircle className="text-accent flex-shrink-0" size={24} />
                  <span className="text-lg font-semibold">100% Herbal</span>
                </div>
                <div className="flex items-center gap-3">
                  <Leaf className="text-accent flex-shrink-0" size={24} />
                  <span className="text-lg font-semibold">Root-Level Healing</span>
                </div>
                <div className="flex items-center gap-3">
                  <Package className="text-accent flex-shrink-0" size={24} />
                  <span className="text-lg font-semibold">Made in Nigeria</span>
                </div>
              </div>

              <Button
                variant="outline"
                size="lg"
                className="mt-8 border-accent text-accent hover:bg-accent hover:text-white"
              >
                🔘 Discover the Science Behind It
              </Button>
            </div>
            <div className="flex justify-center">
              <div className="text-center">
                <div className="text-8xl mb-4">🌿</div>
                <div className="text-6xl">💊</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Problem Section */}
      <section className="py-20 bg-accent/10">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center text-accent">
            The Problem: Why Ulcer Lingers So Long
          </h2>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="text-center text-6xl">
              💓
            </div>
            <div>
              <p className="text-lg mb-6 leading-relaxed">
                You've taken every recommendation — pharma drugs, unripe plantain, cabbage juice, aloe vera, ginger, fermented pawpaw — yet, the pain always returns.
              </p>
              <p className="text-lg mb-8 leading-relaxed font-semibold text-accent">
                Truth is, many of these are "contrary solutions." They only offer momentary relief while quietly slowing healing and leaving deeper scars inside.
              </p>
              <p className="text-lg mb-8 leading-relaxed">
                That's why your ulcer keeps reappearing…
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">💢</span>
                  <p className="text-lg">That sharp invisible pain in your chest.</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-2xl">💓</span>
                  <p className="text-lg">That fast heartbeat that mimics a panic attack.</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-2xl">🌙</span>
                  <p className="text-lg">Those sleepless nights where breathing feels like a struggle.</p>
                </div>
              </div>

              <p className="text-lg mb-8 leading-relaxed">
                What's worse? You start to lose your natural strength. Your muscles weaken. Your memory slips. And those "side effects" become a new battle on their own.
              </p>

              <p className="text-xl font-bold text-accent mb-8">
                It's not your fault. You've been trying to survive. But now, it's time to heal — completely.
              </p>

              <Button
                variant="outline"
                size="lg"
                className="border-accent text-accent hover:bg-accent hover:text-white"
              >
                🔘 See What Makes Our Formula Different →
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Message of Hope Section */}
      <section className="py-20 bg-gradient-to-r from-accent/5 to-accent/10">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center text-accent">
            A Message of Hope
          </h2>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="text-8xl text-center mb-8">😊</div>
            </div>
            <div>
              <p className="text-lg mb-6 leading-relaxed">
                Think back to when your ulcer first began — how the pain was smaller, limited to your stomach.
                Now, it spreads like wildfire: chest, throat, back, even your head.
              </p>
              <p className="text-lg mb-8 leading-relaxed font-semibold">
                It's as if your body is crying out, "Enough!"
              </p>
              <p className="text-lg mb-8 leading-relaxed">
                And it's right. You weren't created to live on medication forever.
              </p>

              <div className="bg-white rounded-lg p-6 mb-8 shadow-lg">
                <p className="text-lg leading-relaxed">
                  <span className="font-bold text-accent">This is where the Halal Herbal Ulcer Cure Powder changes the story.</span>
                </p>
                <p className="text-lg mt-4 leading-relaxed">
                  Unlike drugs that only silence symptoms, this blend penetrates deep, slicing through the real culprits (like H. pylori bacteria), healing the wound from the root, and protecting your stomach lining from further attack.
                </p>
              </div>

              <Button
                size="lg"
                className="bg-accent hover:bg-accent/90 text-white px-8 py-6 text-lg rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                onClick={() => setShowContactForm(true)}
              >
                🛒 Order Now
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center text-accent">
            Testimonial Highlights
          </h2>
          <p className="text-center text-lg text-muted-foreground mb-12">
            Real stories from real people who've experienced the transformation
          </p>

          <div className="h-96 md:h-[500px] mb-12">
            <Carousel items={testimonialImages} autoPlay={true} autoPlayInterval={4000} />
          </div>

          <div className="text-center">
            <Button
              size="lg"
              className="bg-accent hover:bg-accent/90 text-white px-8 py-6 text-lg rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              onClick={() => setShowContactForm(true)}
            >
              🔘 Join the 80+ Nigerians Who Are Now Ulcer-Free
            </Button>
          </div>
        </div>
      </section>

      {/* Closing CTA Section */}
      <section className="py-20 bg-accent text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8">
            You've suffered long enough
          </h2>
          <p className="text-xl md:text-2xl mb-6 leading-relaxed">
            Pain, anxiety, sleepless nights.
          </p>
          <p className="text-xl md:text-2xl mb-8 leading-relaxed">
            You can end it today.
          </p>

          <div className="bg-white/20 rounded-lg p-8 mb-12 backdrop-blur-sm">
            <p className="text-2xl md:text-3xl font-bold mb-4">
              ₦9,000
            </p>
            <p className="text-lg mb-4">
              The Ulcer Cure Powder costs just ₦9,000 — not ₦25,000 or ₦15,000 — yet it delivers root-level healing and restores your energy naturally.
            </p>
          </div>

          <p className="text-2xl font-bold mb-12">
            Stop managing the pain. Start curing it.
          </p>

          <Button
            size="lg"
            className="bg-white text-accent hover:bg-gray-100 px-8 py-6 text-lg rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
            onClick={() => setShowContactForm(true)}
          >
            🛒 Yes, I'm Ready to Be Completely Healed
          </Button>
        </div>
      </section>

      {/* Contact Form Modal */}
      {showContactForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
          <div className="bg-white rounded-lg max-w-md w-full p-8 shadow-2xl animate-fade-in">
            <h3 className="text-2xl font-bold mb-6 text-accent">Get Started Today</h3>

            <div className="space-y-4 mb-6">
              <Button
                onClick={handleWhatsAppClick}
                className="w-full bg-green-500 hover:bg-green-600 text-white py-3 rounded-lg flex items-center justify-center gap-2 transition-all duration-200"
              >
                💬 Chat on WhatsApp
              </Button>

              <Button
                onClick={() => {
                  window.location.href = 'mailto:halalherbal93@gmail.com?subject=Ulcer Cure Powder Inquiry';
                }}
                className="w-full bg-accent hover:bg-accent/90 text-white py-3 rounded-lg flex items-center justify-center gap-2 transition-all duration-200"
              >
                📧 Send Email
              </Button>

              <Button
                onClick={() => {
                  window.location.href = 'tel:08137446923';
                }}
                className="w-full bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-lg flex items-center justify-center gap-2 transition-all duration-200"
              >
                📞 Call Now
              </Button>
            </div>

            <button
              onClick={() => setShowContactForm(false)}
              className="w-full py-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
