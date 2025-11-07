import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';

interface ContactFormProps {
  onClose?: () => void;
}

export const ContactForm: React.FC<ContactFormProps> = ({ onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    location: '',
    preferredOption: 'whatsapp',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Send email notification to the business
      const emailResponse = await fetch('/api/send-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          to: 'halalherbal93@gmail.com',
          subject: `New Enquiry from ${formData.name}`,
          message: `
            New Customer Enquiry:
            
            Name: ${formData.name}
            Phone: ${formData.phone}
            Location: ${formData.location}
            Preferred Option: ${formData.preferredOption}
            Message: ${formData.message}
          `,
        }),
      });

      if (emailResponse.ok) {
        setSubmitStatus('success');
        setFormData({
          name: '',
          phone: '',
          location: '',
          preferredOption: 'whatsapp',
          message: '',
        });

        // Auto-close after 2 seconds
        setTimeout(() => {
          onClose?.();
        }, 2000);
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleWhatsAppDirect = () => {
    const phoneNumber = '08137446923';
    const message = encodeURIComponent(
      `Hello, I'm interested in the Ulcer Cure Powder.\n\nName: ${formData.name}\nPhone: ${formData.phone}\nLocation: ${formData.location}\n\nMessage: ${formData.message}`
    );
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
  };

  return (
    <div className="w-full">
      {submitStatus === 'success' ? (
        <div className="text-center py-8">
          <div className="text-5xl mb-4">✅</div>
          <h3 className="text-2xl font-bold text-accent mb-4">Thank You!</h3>
          <p className="text-lg text-muted-foreground mb-4">
            Your enquiry has been received. We'll contact you shortly at {formData.phone}.
          </p>
          <p className="text-lg text-accent font-semibold">
            Check your WhatsApp or email for updates!
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="name" className="block text-sm font-semibold text-accent mb-2">
              Your Name *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border-2 border-accent/30 rounded-lg focus:border-accent focus:outline-none transition-colors"
              placeholder="e.g., John Doe"
            />
          </div>

          <div>
            <label htmlFor="phone" className="block text-sm font-semibold text-accent mb-2">
              Phone Number *
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border-2 border-accent/30 rounded-lg focus:border-accent focus:outline-none transition-colors"
              placeholder="e.g., 08137446923"
            />
          </div>

          <div>
            <label htmlFor="location" className="block text-sm font-semibold text-accent mb-2">
              Location *
            </label>
            <input
              type="text"
              id="location"
              name="location"
              value={formData.location}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border-2 border-accent/30 rounded-lg focus:border-accent focus:outline-none transition-colors"
              placeholder="e.g., Lagos, Nigeria"
            />
          </div>

          <div>
            <label htmlFor="preferredOption" className="block text-sm font-semibold text-accent mb-2">
              Preferred Contact Method *
            </label>
            <select
              id="preferredOption"
              name="preferredOption"
              value={formData.preferredOption}
              onChange={handleChange}
              className="w-full px-4 py-3 border-2 border-accent/30 rounded-lg focus:border-accent focus:outline-none transition-colors"
            >
              <option value="whatsapp">WhatsApp</option>
              <option value="email">Email</option>
              <option value="phone">Phone Call</option>
              <option value="pickup">Pickup in Lagos</option>
            </select>
          </div>

          <div>
            <label htmlFor="message" className="block text-sm font-semibold text-accent mb-2">
              Message (Optional)
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows={4}
              className="w-full px-4 py-3 border-2 border-accent/30 rounded-lg focus:border-accent focus:outline-none transition-colors resize-none"
              placeholder="Tell us about your condition or any questions..."
            />
          </div>

          {submitStatus === 'error' && (
            <div className="bg-red-50 border-2 border-red-200 text-red-700 px-4 py-3 rounded-lg">
              <p className="font-semibold">Error submitting form</p>
              <p className="text-sm">Please try again or contact us directly via WhatsApp.</p>
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 bg-accent hover:bg-accent/90 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <Loader2 size={20} className="animate-spin" />
                  Submitting...
                </>
              ) : (
                '📨 Submit My Enquiry'
              )}
            </Button>

            <Button
              type="button"
              onClick={handleWhatsAppDirect}
              className="flex-1 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300"
            >
              💬 Chat on WhatsApp
            </Button>
          </div>

          <p className="text-xs text-muted-foreground text-center">
            * Required fields. We respect your privacy and will only use your information to contact you about your order.
          </p>
        </form>
      )}
    </div>
  );
};
