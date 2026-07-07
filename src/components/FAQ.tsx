import { useState } from "react";
import { Plus } from "lucide-react";

type FAQItem = {
  question: string;
  answer: string;
};

const faqData: FAQItem[] = [
  {
    question: "How do I install these apps on my Android phone?",
    answer: "Click the 'Download APK' button for either the Tenant or Owner app. Once the file is downloaded to your device, tap it to begin installation. You may need to enable 'Allow installation from unknown sources' in your Android Settings.",
  },
  {
    question: "Is there an iOS version available?",
    answer: "We are currently building direct support for iOS. iOS versions will be available on the Apple App Store soon. Keep checking our website for updates.",
  },
  {
    question: "Is my payment data safe on MyPg Hub?",
    answer: "Absolutely. All payments are securely initiated directly through standardized UPI apps installed on your device. We do not store or process your bank credentials directly on our servers.",
  },
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    if (activeIndex === index) {
      setActiveIndex(null);
    } else {
      setActiveIndex(index);
    }
  };

  return (
    <section className="faq-section" id="faq">
      <div className="section-header">
        <span className="section-subtitle">FAQ</span>
        <h2 className="section-title">Common Questions</h2>
      </div>

      <div className="faq-container">
        {faqData.map((item, index) => {
          const isActive = activeIndex === index;
          return (
            <div key={index} className={`faq-item ${isActive ? "active" : ""}`}>
              <div className="faq-question" onClick={() => toggleFAQ(index)}>
                <span>{item.question}</span>
                <div className="faq-toggle-icon">
                  <Plus size={14} />
                </div>
              </div>
              <div className="faq-answer">
                <p>{item.answer}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
