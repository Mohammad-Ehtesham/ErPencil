import React, { useState } from "react";
import {
  Check,
  X,
  Star,
  Shield,
  Zap,
  Crown,
  Award,
  Users,
  BarChart,
  Globe,
} from "lucide-react";
import {
  PLANS_DATA,
  FEATURES_HIGHLIGHTS,
  FAQ_DATA,
  SAVINGS_COMPARISON,
} from "../static/constant";

const Services = () => {
  const [selectedPlan, setSelectedPlan] = useState("pro");

  const iconComponents = {
    shield: Shield,
    zap: Zap,
    award: Award,
    users: Users,
    "bar-chart": BarChart,
    globe: Globe,
    crown: Crown,
  };

  const getIconComponent = (iconName) => {
    const IconComponent = iconComponents[iconName];
    return IconComponent ? (
      <IconComponent className="h-6 w-6" />
    ) : (
      <Zap className="h-6 w-6" />
    );
  };

  return (
    <div className="min-h-screen bg-background dark:bg-bg-dark py-12 px-4 sm:px-6 lg:px-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-primary dark:text-text-light mb-4">
            Choose Your Learning Plan
          </h1>
          <p className="text-xl text-secondary max-w-2xl mx-auto">
            Yearly subscriptions with significant savings and uninterrupted
            academic experience
          </p>

          {/* Savings Badge */}
          <div className="inline-flex items-center gap-2 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 px-4 py-2 rounded-full mt-4">
            <Star className="h-4 w-4 fill-current" />
            <span className="font-semibold">
              Save {SAVINGS_COMPARISON}% with yearly billing
            </span>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {PLANS_DATA.map((plan) => {
            const monthlyEquivalent =
              plan.price > 0 ? Math.round(plan.price / 12) : 0;

            return (
              <div
                key={plan.id}
                className={`relative rounded-2xl p-8 transition-all duration-300 cursor-pointer border-2 ${
                  plan.popular
                    ? "bg-primary dark:bg-bg-dark text-white border-cta transform scale-105 shadow-2xl dark:shadow-cta/20"
                    : "bg-bg-accent dark:bg-bg-dark border-border-light dark:border-border-dark hover:border-cta dark:hover:border-cta shadow-lg dark:shadow-gray-800"
                } ${
                  selectedPlan === plan.id
                    ? "ring-4 ring-cta/30 dark:ring-cta/50"
                    : ""
                }`}
                onClick={() => setSelectedPlan(plan.id)}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-cta text-white px-4 py-2 rounded-full text-sm font-bold flex items-center gap-2 shadow-lg">
                      <Star className="h-4 w-4 fill-current" />
                      MOST POPULAR
                    </span>
                  </div>
                )}

                {/* Plan Header */}
                <div className="text-center mb-6">
                  <div
                    className={`inline-block p-3 rounded-lg mb-4 ${
                      plan.popular
                        ? "bg-cta/30"
                        : "bg-accent/20 dark:bg-accent/30"
                    }`}
                  >
                    {plan.icon === "shield" && <Shield className="h-8 w-8" />}
                    {plan.icon === "zap" && <Zap className="h-8 w-8" />}
                    {plan.icon === "crown" && <Crown className="h-8 w-8" />}
                  </div>
                  <h3
                    className={`text-2xl font-bold mb-2 ${
                      plan.popular
                        ? "text-white"
                        : "text-primary dark:text-text-light"
                    }`}
                  >
                    {plan.name}
                  </h3>
                  <p
                    className={
                      plan.popular
                        ? "text-gray-200"
                        : "text-secondary dark:text-secondary"
                    }
                  >
                    {plan.description}
                  </p>
                </div>

                {/* Pricing */}
                <div className="text-center mb-6">
                  {plan.price > 0 ? (
                    <>
                      <div className="flex items-center justify-center gap-2 mb-2">
                        <span className="text-4xl font-bold">
                          ${plan.price}
                        </span>
                        <span className="text-lg font-semibold">/year</span>
                      </div>
                      <div className="text-sm text-secondary dark:text-secondary">
                        Equivalent to ${monthlyEquivalent}/month
                      </div>
                    </>
                  ) : (
                    <div className="text-4xl font-bold text-green-600 dark:text-green-400">
                      Free Forever
                    </div>
                  )}
                </div>

                {/* CTA Button */}
                <button
                  className={`w-full py-3 rounded-lg font-semibold transition-all mb-6 ${
                    plan.popular
                      ? "bg-cta text-white hover:bg-cta/90 shadow-lg"
                      : plan.price > 0
                      ? "bg-primary dark:bg-cta text-white hover:bg-primary/90 dark:hover:bg-cta/90"
                      : "bg-green-600 text-white hover:bg-green-700"
                  }`}
                >
                  {plan.cta}
                </button>

                {/* Features */}
                <div className="space-y-4">
                  <div
                    className={`font-semibold text-lg ${
                      plan.popular
                        ? "text-white"
                        : "text-primary dark:text-light"
                    }`}
                  >
                    What's included:
                  </div>
                  {plan.features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <Check
                        className={`h-5 w-5 flex-shrink-0 ${
                          plan.popular
                            ? "text-green-300"
                            : "text-green-500 dark:text-green-400"
                        }`}
                      />
                      <span
                        className={
                          plan.popular
                            ? "text-gray-200"
                            : "text-secondary dark:text-secondary"
                        }
                      >
                        {feature}
                      </span>
                    </div>
                  ))}

                  {plan.limitations.length > 0 && (
                    <>
                      <div
                        className={`font-semibold text-lg mt-4 ${
                          plan.popular
                            ? "text-white"
                            : "text-primary dark:text-text-light"
                        }`}
                      >
                        Not included:
                      </div>
                      {plan.limitations.map((limitation, index) => (
                        <div
                          key={index}
                          className="flex items-center gap-3 opacity-60"
                        >
                          <X
                            className={`h-5 w-5 flex-shrink-0 ${
                              plan.popular
                                ? "text-red-300"
                                : "text-red-500 dark:text-red-400"
                            }`}
                          />
                          <span
                            className={
                              plan.popular
                                ? "text-gray-200"
                                : "text-secondary dark:text-secondary"
                            }
                          >
                            {limitation}
                          </span>
                        </div>
                      ))}
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Feature Highlights */}
        <div className="bg-bg-accent dark:bg-bg-dark rounded-2xl p-8 mb-16 border border-border-light dark:border-border-dark">
          <h2 className="text-3xl font-bold text-primary dark:text-text-light text-center mb-8">
            Why Choose Orbitly?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {FEATURES_HIGHLIGHTS.map((feature, index) => (
              <div
                key={index}
                className="text-center group hover:transform hover:scale-105 transition-all duration-300"
              >
                <div className="inline-block p-3 text-secondary dark:text-secondary rounded-lg mb-4 group-hover:bg-cta/20 transition-colors">
                  {getIconComponent(feature.icon)}
                </div>
                <h3 className="text-xl font-semibold text-primary dark:text-text-light mb-2">
                  {feature.title}
                </h3>
                <p className="text-secondary dark:text-secondary">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ Section */}
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-primary dark:text-text-light text-center mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-secondary dark:text-secondary text-center mb-12 max-w-2xl mx-auto">
            Everything you need to know about Orbitly. Can't find the answer?{" "}
            <a
              href="/contact"
              className="text-cta hover:text-cta/80 font-semibold underline"
            >
              Contact our team
            </a>
          </p>

          <div className="space-y-4">
            {FAQ_DATA.map((faq, index) => (
              <div key={index} className="group">
                <div
                  className="bg-light dark:bg-light rounded-xl p-6 shadow-lg dark:shadow-gray-800 border border-border-light dark:border-border-dark hover:border-cta/50 dark:hover:border-cta/50 transition-all duration-300 hover:shadow-xl dark:hover:shadow-cta/10 cursor-pointer"
                  onClick={() => {
                    const element = document.getElementById(
                      `faq-answer-${index}`
                    );
                    element.classList.toggle("hidden");
                    const icon = document.getElementById(`faq-icon-${index}`);
                    icon.classList.toggle("rotate-180");
                  }}
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-bold text-primary dark:text-text-light pr-8">
                      {faq.question}
                    </h3>
                    <div className="flex-shrink-0">
                      <svg
                        id={`faq-icon-${index}`}
                        className="h-6 w-6 text-cta transition-transform duration-300"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </div>
                  </div>

                  <div id={`faq-answer-${index}`} className="hidden mt-4">
                    <div className="h-px bg-gradient-to-r from-transparent via-cta/30 to-transparent mb-4"></div>
                    <p className="text-secondary dark:text-secondary leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Additional CTA */}
          <div className="text-center mt-12 p-8 bg-gradient-to-r from-cta/5 to-accent/5 dark:from-cta/10 dark:to-accent/10 rounded-2xl border-dark dark:border-dark">
            <h3 className="text-2xl font-bold text-primary dark:text-text-light mb-3">
              Still have questions?
            </h3>
            <p className="text-secondary dark:text-secondary mb-6 max-w-md mx-auto">
              Our support team is here to help you get the most out of Orbitly.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-cta text-white px-6 py-3 rounded-lg font-semibold hover:bg-cta/90 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105">
                Contact Support
              </button>
              <button className="border-2 border-cta text-cta dark:text-cta px-6 py-3 rounded-lg font-semibold hover:bg-cta hover:text-white transition-all duration-300">
                Schedule a Demo
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;
