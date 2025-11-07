import React, { useState } from 'react';
import { CheckCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface FAQItem {
  question: string;
  answer: string;
}

const faqItems: FAQItem[] = [
  {
    question: 'Can pregnant or breastfeeding women use this ulcer cure powder?',
    answer: 'Yes, but it\'s best to share your condition with us first for proper guidance.',
  },
  {
    question: 'How long before it works?',
    answer: 'Some people heal in 3–5 days; others within 1–2 weeks depending on severity.',
  },
  {
    question: 'Any side effects?',
    answer: 'Only 1% report mild nausea; 99% experience full recovery and renewed strength.',
  },
  {
    question: 'How long is delivery?',
    answer: 'Between 1–24 hours depending on your location.',
  },
];

export default function Product() {
  const [expandedFAQ, setExpandedFAQ] = useState<number | null>(null);
  const [showContactForm, setShowContactForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    location: '',
    preferredOption: 'whatsapp',
    message: '',
  });

  const handleWhatsAppClick = () => {
    const phoneNumber = '08137446923';
    const message = encodeURIComponent('Hello, I am interested in the Ulcer Cure Powder. Please tell me more about it.');
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Send email notification
    const emailBody = `
Name: ${formData.name}
Phone: ${formData.phone}
Location: ${formData.location}
Preferred Option: ${formData.preferredOption}
Message: ${formData.message}
    `;

    window.location.href = `mailto:halalherbal93@gmail.com?subject=Ulcer Cure Powder Enquiry&body=${encodeURIComponent(emailBody)}`;
    setShowContactForm(false);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden py-20">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 text-6xl animate-pulse">🌿</div>
          <div className="absolute bottom-20 right-20 text-5xl animate-pulse delay-1000">🌿</div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-accent">
            🌿 The Ulcer Cure Powder
          </h1>
          <p className="text-lg md:text-xl mb-8 text-muted-foreground leading-relaxed">
            The fast-acting, root-healing herbal formula trusted by 80+ Nigerians.
          </p>
          <p className="text-lg md:text-xl mb-12 leading-relaxed">
            From chest burns to sleepless nights, it restores your peace by targeting ulcer wounds from within — not masking symptoms like conventional drugs.
          </p>
          <Button
            size="lg"
            className="bg-accent hover:bg-accent/90 text-white px-8 py-6 text-lg rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
            onClick={() => setShowContactForm(true)}
          >
            🛒 Order / Make Enquiry Now
          </Button>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center text-accent">
            How It Works
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8">
            {[
              {
                icon: '✅',
                title: 'Heals from the Root',
                description: 'Attacks ulcer-causing bacteria (H. pylori) directly.',
              },
              {
                icon: '✅',
                title: 'Protects Your Lining',
                description: 'Shields your stomach and intestines from acid burns.',
              },
              {
                icon: '✅',
                title: 'Restores Strength',
                description: 'Rebuilds your immunity and energy.',
              },
              {
                icon: '✅',
                title: '100% Herbal',
                description: 'No synthetic chemicals or harsh side effects.',
              },
              {
                icon: '⚡',
                title: 'Fast Relief',
                description: 'Most users notice results within 3–5 days.',
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 text-center"
              >
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="text-lg font-bold text-accent mb-3">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Real Stories Section */}
      <section className="py-20 bg-accent/5">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center text-accent">
            Real Stories, Real Healing
          </h2>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {[
              {
                quote: 'I can finally eat spicy food without fear. No pain for 4 months now.',
                author: 'Aisha, Kano',
              },
              {
                quote: 'Even my doctor was shocked. It\'s been a year, no ulcer attack.',
                author: 'David, Ogun',
              },
            ].map((story, index) => (
              <div
                key={index}
                className="bg-white rounded-lg p-8 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="text-4xl mb-4">💬</div>
                <p className="text-lg italic mb-4 text-muted-foreground">"{story.quote}"</p>
                <p className="font-bold text-accent">— {story.author}</p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Button
              variant="outline"
              size="lg"
              className="border-accent text-accent hover:bg-accent hover:text-white"
            >
              🔘 I Want to Experience This Too
            </Button>
          </div>
        </div>
      </section>

      {/* Price & Order Options Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center text-accent">
            Your Healing Journey Starts for Just ₦9,000
          </h2>
          <p className="text-center text-lg text-muted-foreground mb-16">
            Choose how you'd like to get yours:
          </p>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {[
              {
                icon: '💵',
                title: 'Option 1: Bank Transfer',
                details: 'Pay to: 8137446923 Sheriff Ademola Waheed (OPAY)',
                action: 'Confirm My Payment',
              },
              {
                icon: '💬',
                title: 'Option 2: Talk to Us First',
                details: 'Ask questions or confirm your condition.',
                action: 'Chat on WhatsApp',
              },
              {
                icon: '📦',
                title: 'Option 3: Pickup in Lagos',
                details: '6, Kumuyi Street, Post Office, Mushin, Lagos State',
                action: 'Get Directions',
              },
            ].map((option, index) => (
              <div
                key={index}
                className="bg-muted/30 rounded-lg p-8 border-2 border-accent/20 hover:border-accent transition-all duration-300"
              >
                <div className="text-5xl mb-4">{option.icon}</div>
                <h3 className="text-xl font-bold text-accent mb-4">{option.title}</h3>
                <p className="text-muted-foreground mb-6">{option.details}</p>
                <Button
                  variant="outline"
                  className="w-full border-accent text-accent hover:bg-accent hover:text-white"
                  onClick={
                    index === 1
                      ? handleWhatsAppClick
                      : () => setShowContactForm(true)
                  }
                >
                  {option.action}
                </Button>
              </div>
            ))}
          </div>

          <div className="bg-accent/10 rounded-lg p-8 text-center">
            <p className="text-lg text-muted-foreground">
              Deliveries available nationwide. Delivery fee depends on your location.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center text-accent">
            Frequently Asked Questions
          </h2>

          <div className="space-y-4">
            {faqItems.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-all duration-300"
              >
                <button
                  onClick={() =>
                    setExpandedFAQ(expandedFAQ === index ? null : index)
                  }
                  className="w-full px-6 py-4 flex items-center justify-between hover:bg-muted/50 transition-colors"
                >
                  <span className="text-lg font-semibold text-left text-foreground">
                    {item.question}
                  </span>
                  {expandedFAQ === index ? (
                    <ChevronUp className="text-accent flex-shrink-0" />
                  ) : (
                    <ChevronDown className="text-accent flex-shrink-0" />
                  )}
                </button>

                {expandedFAQ === index && (
                  <div className="px-6 py-4 bg-muted/20 border-t border-border">
                    <p className="text-muted-foreground leading-relaxed">
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 bg-accent text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8">
            🌿 Join the 80+ Nigerians Who Beat Ulcer Naturally
          </h2>
          <p className="text-xl md:text-2xl mb-8 leading-relaxed">
            Say goodbye to heartburn, sleepless nights, restricted diets, and endless pills.
          </p>
          <p className="text-xl md:text-2xl font-bold mb-12">
            With the Halal Herbal Ulcer Cure Powder, you can finally live free.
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
          <div className="bg-white rounded-lg max-w-md w-full p-8 shadow-2xl animate-fade-in max-h-[90vh] overflow-y-auto">
            <h3 className="text-2xl font-bold mb-6 text-accent">Make Your Enquiry</h3>

            <form onSubmit={handleFormSubmit} className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-semibold mb-2 text-foreground">
                  Name
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2 text-foreground">
                  Phone
                </label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                  placeholder="Your phone number"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2 text-foreground">
                  Location
                </label>
                <input
                  type="text"
                  required
                  value={formData.location}
                  onChange={(e) =>
                    setFormData({ ...formData, location: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                  placeholder="Your location"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2 text-foreground">
                  Preferred Option
                </label>
                <select
                  value={formData.preferredOption}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      preferredOption: e.target.value,
                    })
                  }
                  className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                >
                  <option value="whatsapp">Chat on WhatsApp</option>
                  <option value="bank">Bank Transfer</option>
                  <option value="pickup">Pickup in Lagos</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2 text-foreground">
                  Message
                </label>
                <textarea
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                  placeholder="Any additional questions or details"
                  rows={3}
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-accent hover:bg-accent/90 text-white py-3 rounded-lg transition-all duration-200"
              >
                📨 Submit My Enquiry
              </Button>
            </form>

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
