

const PricingSection = () => {

    const pricingPlans = [
  {
    id: 1,
    title: "Basic",
    price: "₹499",
    features: ["General Consultation", "Basic Health Checkup", "Email Support"],
  },
  {
    id: 2,
    title: "Standard",
    price: "₹999",
    features: [
      "Doctor Consultation",
      "Full Health Checkup",
      "Priority Support",
    ],
  },
  {
    id: 3,
    title: "Premium",
    price: "₹1999",
    features: [
      "Specialist Consultation",
      "Advanced Health Tests",
      "24/7 Support",
    ],
  },
];

  return (
    <section className="py-16 px-6 bg-gray-50">
      <div className="max-w-6xl mx-auto text-center mb-12">
        <h2 className="text-3xl font-bold text-gray-800">Our Pricing</h2>
        <p className="text-gray-600 mt-2">
          Choose a plan that fits your healthcare needs
        </p>
      </div>

      <div className="max-w-6xl mx-auto grid gap-8 grid-cols-1 md:grid-cols-3">
        {pricingPlans.map((plan) => (
          <div
            key={plan.id}
            className={`rounded-xl shadow-lg p-8 flex flex-col items-center text-center transition bg-white text-gray-800
            `}
          >
            <h3 className="text-2xl font-semibold mb-4">{plan.title}</h3>
            <p
              className={`text-3xl font-bold mb-6 text-[#28a745]
              `}
            >
              {plan.price}
            </p>
            <ul className="space-y-3 mb-6">
              {plan.features.map((feature, index) => (
                <li key={index}>
                  {feature}
                </li>
              ))}
            </ul>
            <button
              className={`px-6 py-2 rounded-lg font-medium transition bg-[#28a745] text-white hover:bg-green-700 cursor-pointer`}
            >
              Choose Plan
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default PricingSection;
