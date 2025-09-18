import { useState } from "react";

const FAQSection = () => {

    const faqs = [
  {
    question: "What services do you provide?",
    answer:
      "We provide general consultations, emergency services, specialist checkups, and preventive healthcare solutions.",
  },
  {
    question: "How can I book an appointment?",
    answer:
      "You can book an appointment through our website's contact form or by calling our helpline number.",
  },
  {
    question: "Do you offer emergency services?",
    answer:
      "Yes, we provide 24/7 emergency medical assistance and ambulance services.",
  },
  {
    question: "What payment methods are accepted?",
    answer:
      "We accept all major credit/debit cards, UPI, and net banking for hassle-free transactions.",
  },
];

  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-16 px-6 bg-white">
      <div className="max-w-4xl mx-auto text-center mb-10">
        <h2 className="text-3xl font-bold text-gray-800">Frequently Asked Questions</h2>
        <p className="text-gray-600 mt-2">
          Find answers to some of the most common questions about our services.
        </p>
      </div>

      <div className="max-w-4xl mx-auto space-y-4 transition-all duration-500 cursor-pointer">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className="border rounded-lg shadow-sm "
          >
            <button
              onClick={() => toggleFAQ(index)}
              className="w-full flex justify-between items-center px-4 py-3 text-left font-medium text-gray-800 focus:outline-none"
            >
              {faq.question}
              <span className="text-[#28a745] text-xl">
                {openIndex === index ? "-" : "+"}
              </span>
            </button>
            {openIndex === index && (
              <div className="px-4 pb-4 text-gray-600">{faq.answer}</div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default FAQSection;
