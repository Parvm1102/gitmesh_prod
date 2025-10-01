"use client";

import { useState, useEffect } from "react";
import Navigation from "@/components/sections/navigation";
import Footer from "@/components/sections/footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Check, X, Zap, Shield, Crown, Star, ArrowRight, Sparkles, Github, Code, Users, Mail, ChevronDown, HelpCircle, Globe } from "lucide-react";

export default function OurServicePage() {
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const [selectedCurrency, setSelectedCurrency] = useState<string>("INR");
  const [showCurrencyDropdown, setShowCurrencyDropdown] = useState(false);
  const [exchangeRates, setExchangeRates] = useState<Record<string, number>>({
    INR: 1,
    USD: 0.011,
    EUR: 0.0097,
    GBP: 0.0084,
    JPY: 1.68,
    AUD: 0.017
  });
  const [isLoadingRates, setIsLoadingRates] = useState(false);
  const [isApiFailed, setIsApiFailed] = useState(false);

  const currencySymbols = {
    INR: "₹",
    USD: "$",
    EUR: "€",
    GBP: "£",
    JPY: "¥",
    AUD: "A$"
  };

  type CurrencySymbols = {
    [key: string]: string;
  };

  const currencies = [
    { code: "INR", name: "Indian Rupee", flag: "🇮🇳" },
    { code: "USD", name: "US Dollar", flag: "🇺🇸" },
    { code: "EUR", name: "Euro", flag: "🇪🇺" },
    { code: "GBP", name: "British Pound", flag: "🇬🇧" },
    { code: "JPY", name: "Japanese Yen", flag: "🇯🇵" },
    { code: "AUD", name: "Australian Dollar", flag: "🇦🇺" }
  ];

  // Fetch live exchange rates
  const fetchExchangeRates = async () => {
    setIsLoadingRates(true);
    setIsApiFailed(false);
    try {
      const response = await fetch(`https://api.exchangerate-api.com/v4/latest/INR`);
      const data = await response.json();
      
      if (data && data.rates) {
        setExchangeRates({
          INR: 1,
          USD: data.rates.USD || 0.011,
          EUR: data.rates.EUR || 0.0097,
          GBP: data.rates.GBP || 0.0084,
          JPY: data.rates.JPY || 1.68,
          AUD: data.rates.AUD || 0.017
        });
      } else {
        setIsApiFailed(true);
      }
    } catch (error) {
      console.error('Failed to fetch exchange rates:', error);
      setIsApiFailed(true);
    } finally {
      setIsLoadingRates(false);
    }
  };

  const convertPrice = (inrPrice: number, targetCurrency: string) => {
    const convertedPrice = inrPrice * exchangeRates[targetCurrency];
    if (targetCurrency === 'JPY') {
      return Math.round(convertedPrice);
    }
    return Math.round(convertedPrice * 100) / 100;
  };

  const formatPrice = (price: number, currency: string) => {
    const symbol = (currencySymbols as any)[currency];
    const prefix = isApiFailed && currency !== 'INR' ? '~' : '';
    return `${prefix}${symbol}${price}`;
  };

  const CurrencyButton = ({ price }: { price: number }) => (
    <div className="relative currency-dropdown inline-flex items-center">
      <button
        type="button"
        onClick={() => setShowCurrencyDropdown(!showCurrencyDropdown)}
        className="inline-flex items-center gap-1 text-2xl font-bold hover:bg-black/5 px-1 py-0.5 rounded transition-colors focus:outline-none focus:ring-2 focus:ring-primary/30"
      >
        <span>{formatPrice(convertPrice(price, selectedCurrency), selectedCurrency)}</span>
        <ChevronDown className="w-3 h-3 text-gray-400" />
      </button>
      
      {showCurrencyDropdown && (
        <div className="absolute top-full mt-1 left-0 bg-white rounded-lg shadow-xl border border-gray-200 z-50 min-w-[180px]">
          {currencies.map((currency) => (
            <button
              key={currency.code}
              onClick={() => {
                setSelectedCurrency(currency.code);
                setShowCurrencyDropdown(false);
                if (currency.code !== 'INR') {
                  fetchExchangeRates();
                }
              }}
              className="w-full flex items-center gap-2 px-3 py-2 text-left hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-b-0 text-sm"
            >
              <span>{currency.flag}</span>
              <div>
                <div className="font-medium text-black">{currency.code}</div>
                <div className="text-xs text-gray-500">{currency.name}</div>
              </div>
            </button>
          ))}
          {isLoadingRates && (
            <div className="px-3 py-2 text-xs text-gray-500 border-t border-gray-100">
              Updating rates...
            </div>
          )}
          {isApiFailed && selectedCurrency !== 'INR' && (
            <div className="px-3 py-2 text-xs text-orange-600 border-t border-gray-100">
              Using approximate rates
            </div>
          )}
        </div>
      )}
    </div>
  );

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element;
      if (!target.closest('.currency-dropdown')) {
        setShowCurrencyDropdown(false);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

const faqs = [
  {
    question: "Can I upgrade or downgrade my plan anytime?",
    answer: "Absolutely! You’re free to upgrade or downgrade plans at the end of any billing cycle, and future upgrades can also be scheduled ahead of time."
  },
  {
    question: "What if I exceed my AI analysis or API limits?",
    answer: "You'll receive email alerts as you approach usage limits. Personal and Pro plans offer limited overages, while Enterprise can set fully custom quotas depending on your team’s needs."
  },
  {
    question: "Do you offer refunds?",
    answer: "Currently, we do not offer refunds for paid plans. You can explore the Open Source edition entirely free before upgrading."
  },
  {
    question: "Can I use my own API keys?",
    answer: "Yes! Self-hosted Open Source users control their own API keys and infrastructure. Managed Personal or Pro plans utilize GitMesh’s secure keys for best reliability."
  },
  {
    question: "Do I get a trial for Pro features?",
    answer: "Trials are coming soon after our beta launch. You can start with the free Open Source edition to explore all features."
  },
  {
    question: "What support options do I get?",
    answer: "Open Source users receive community-powered support. Personal plan members receive direct email support within 72 hours, while Pro users get priority replies within 48 hours. Enterprise teams are assigned a dedicated account manager."
  },
  {
    question: "Is my data secure?",
    answer: "Yes, your data is protected using enterprise-grade AES encryption at rest and in transit. Pro/Enterprise plans offer additional options like SSO, Vault integration, audit logs, and secure payment channels."
  },
  {
    question: "Can GitMesh handle very large repositories?",
    answer: "Yes! Pro and Enterprise plans are optimized for performance on large repositories and high token limits, so your AI analysis scales with your code."
  },
  // {
  //   question: "How do bounties and gamification work?",
  //   answer: "Starting with Personal plans, maintainers can set up bounty tasks. Contributors earn rewards for solving issues, participate in leaderboards and unlock badges as they contribute more."
  // },
  // {
  //   question: "What integrations are available?",
  //   answer: "GitMesh integrates with popular Git platforms such as GitHub and GitLab, with more integrations for project management, compliance, and cloud providers coming soon."
  // },
  // {
  //   question: "Can I migrate from the Open Source edition to a paid/hosted plan?",
  //   answer: "Yes! You can import your projects from the Open Source edition into Personal, Pro, or Enterprise plans with just a few clicks."
  // },
  // {
  //   question: "Is there a discount for student, non-profit, or open source organizations?",
  //   answer: "We love supporting education and open source. Verified student users and eligible organizations can request special discounts or free upgrades through our support team."
  // },
  // {
  //   question: "What happens to my data if I cancel my subscription?",
  //   answer: "Before cancellation, you can export all your data using our tools. For managed accounts, data is retained for 30 days after cancellation, then securely deleted."
  // },
  // {
  //   question: "Can I run GitMesh on-premise?",
  //   answer: "Enterprise customers can deploy GitMesh fully on-premise or in their cloud for maximum control and compliance."
  // }
];


  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      <main className="pt-24">
        {/* Hero Section */}
        <section className="relative bg-black py-24 overflow-hidden">
          {/* Animated Background */}
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-accent/20"></div>
            <div className="absolute top-0 left-0 w-full h-full">
              <div className="absolute top-20 left-20 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-pulse"></div>
              <div className="absolute bottom-20 right-20 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-white/5 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
            </div>
          </div>
          
          <div className="container mx-auto px-4 relative z-10">
            <div className="text-center max-w-4xl mx-auto">              
              <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
                <span className="block text-accent">
                  Pricing Plans
                </span>
              </h1>
              
              <p className="text-xl md:text-2xl text-white/80 max-w-3xl mx-auto mb-12 leading-relaxed">
                From open source to enterprise, we have the right solution for your collaboration needs.
              </p>
            </div>
          </div>
        </section>

        {/* Pricing Table */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="overflow-x-auto">
              <div className="bg-white rounded-xl shadow-xl border border-gray-200 overflow-hidden min-w-[1000px]">
                <table className="w-full">
                  <thead>
                    <tr className="bg-black">
                      <th className="text-left p-6 font-medium text-white">Features</th>
                      <th className="text-center p-6 font-medium text-white min-w-[200px]">
                        <div className="flex flex-col items-center space-y-2">
                          <Github className="w-6 h-6" />
                          <span>Open Source</span>
                          <Badge className="bg-green-500 text-white text-xs">Free Forever</Badge>
                        </div>
                      </th>
                      <th className="text-center p-6 font-medium text-white min-w-[200px]">
                        <div className="flex flex-col items-center space-y-2">
                          <Code className="w-6 h-6" />
                          <span>Personal</span>
                          <Badge className="bg-blue-500 text-white text-xs">Getting Started</Badge>
                        </div>
                      </th>
                      <th className="text-center p-6 font-medium text-white bg-primary min-w-[200px]">
                        <div className="flex flex-col items-center space-y-2">
                          <Zap className="w-6 h-6" />
                          <span>Pro</span>
                          <Badge className="bg-accent text-black text-xs">Most Popular</Badge>
                        </div>
                      </th>
                      <th className="text-center p-6 font-medium text-white min-w-[200px]">
                        <div className="flex flex-col items-center space-y-2">
                          <Crown className="w-6 h-6" />
                          <span>Enterprise</span>
                          <Badge className="bg-accent text-black text-xs">Contact Us</Badge>
                        </div>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {/* Pricing Row */}
                    <tr className="border-b-2 border-gray-200 bg-gray-50">
                      <td className="p-6 font-bold text-black text-lg">Pricing</td>
                      <td className="p-6 text-center">
                        <div className="text-2xl font-bold text-black">₹0</div>
                        <div className="text-sm text-gray-500">Forever</div>
                      </td>
                      <td className="p-6 text-center">
                        <div className="text-black">
                          <CurrencyButton price={900} />
                        </div>
                        <div className="text-sm text-gray-500">/month</div>
                      </td>
                      <td className="p-6 text-center bg-primary/5">
                        <div className="text-primary">
                          <CurrencyButton price={2900} />
                        </div>
                        <div className="text-sm text-gray-500">/month</div>
                      </td>
                      <td className="p-6 text-center">
                        <div className="text-2xl font-bold text-black">Custom</div>
                        <div className="text-sm text-gray-500">Contact us</div>
                      </td>
                    </tr>

                    {/* Get Started Row */}
                    <tr className="border-b-2 border-gray-200 bg-white">
                      <td className="p-6 font-bold text-black text-lg">Get Started</td>
                      <td className="p-6 text-center">
                        <Button className="w-full h-10 font-medium bg-green-500 text-white rounded-lg" asChild>
                          <a
                            href="https://github.com/LF-Decentralized-Trust-Mentorships/gitmesh"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            Run Locally
                            <ArrowRight className="w-4 h-4 ml-2" />
                          </a>
                        </Button>
                      </td>
                      <td className="p-6 text-center">
                        <Button className="w-full h-10 font-medium bg-blue-500 text-white rounded-lg" asChild>
                          <a 
                            href="https://github.com/LF-Decentralized-Trust-Mentorships/gitmesh"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            View on GitHub
                            <ArrowRight className="w-4 h-4 ml-2" />
                          </a>
                        </Button>
                      </td>
                      <td className="p-6 text-center bg-primary/5">
                        <Button className="w-full h-10 font-medium bg-primary text-white rounded-lg" asChild>
                          <a 
                            href="https://github.com/LF-Decentralized-Trust-Mentorships/gitmesh"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            View on GitHub
                            <ArrowRight className="w-4 h-4 ml-2" />
                          </a>
                        </Button>
                      </td>
                      <td className="p-6 text-center">
                        <Button className="w-full h-10 font-medium bg-gray-900 text-white rounded-lg" asChild>
                          <a
                            href="https://www.linkedin.com/company/gitmesh"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            Contact Sales
                            <ArrowRight className="w-4 h-4 ml-2" />
                          </a>
                        </Button>
                      </td>
                    </tr>

                    {/* Feature Rows */}
                    <tr className="border-b border-gray-100">
                      <td className="p-4 font-medium text-black">AI Analysis Requests/Month</td>
                      <td className="p-4 text-center"><X className="w-4 h-4 mx-auto text-red-400" /></td>
                      <td className="p-4 text-center text-sm">500</td>
                      <td className="p-4 text-center text-primary font-semibold bg-primary/5 text-sm">2,000</td>
                      <td className="p-4 text-center text-sm">Unlimited</td>
                    </tr>
                    <tr className="border-b border-gray-100">
                      <td className="p-4 font-medium text-black">Repository Size Limit (Tokens)</td>
                      <td className="p-4 text-center text-sm"></td>
                      <td className="p-4 text-center text-sm">Up to 1M</td>
                      <td className="p-4 text-center text-primary font-semibold bg-primary/5 text-sm">Up to 10M</td>
                      <td className="p-4 text-center text-sm">Unlimited</td>
                    </tr>
                    {/* <tr className="border-b border-gray-100">
                      <td className="p-4 font-medium text-black">Private Repositories</td>
                      <td className="p-4 text-center text-sm"></td>
                      <td className="p-4 text-center text-sm">5</td>
                      <td className="p-4 text-center text-primary font-semibold bg-primary/5 text-sm">25</td>
                      <td className="p-4 text-center text-sm">Unlimited</td>
                    </tr> */}
                    <tr className="border-b border-gray-100">
                      <td className="p-4 font-medium text-black">Advance Compliance Features</td>
                      <td className="p-4 text-center"><X className="w-4 h-4 mx-auto text-red-400" /></td>
                      <td className="p-4 text-center"><X className="w-4 h-4 mx-auto text-red-400" /></td>
                      <td className="p-4 text-center bg-primary/5">
                        <Check className="w-4 h-4 mx-auto text-blue-500" />
                      </td>
                      <td className="p-4 text-center">
                        <Check className="w-4 h-4 mx-auto text-blue-500" />
                      </td>
                    </tr>
                    <tr>
                      <td className="p-4 font-medium text-black">Support</td>
                      <td className="p-4 text-center text-sm">Community Support</td>
                      <td className="p-4 text-center text-sm">Email Support</td>
                      <td className="p-4 text-center text-primary font-semibold bg-primary/5 text-sm">Priority Email & Chat</td>
                      <td className="p-4 text-center text-sm">Dedicated Account Manager</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4 max-w-4xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-black mb-4">
                Frequently Asked Questions
              </h2>
              <p className="text-lg text-gray-600">
                Everything you need to know about our pricing and plans
              </p>
            </div>
            
            <div className="space-y-3">
              {faqs.map((faq, index) => (
                <div 
                  key={index} 
                  className="bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-all duration-200"
                >
                  <button
                    className="w-full p-6 text-left flex items-center justify-between hover:bg-gray-50 transition-colors duration-200"
                    onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                        <HelpCircle className="w-4 h-4 text-primary" />
                      </div>
                      <h3 className="text-lg font-semibold text-black">
                        {faq.question}
                      </h3>
                    </div>
                    <ChevronDown 
                      className={`w-5 h-5 text-gray-400 transition-transform duration-200 ${
                        expandedFaq === index ? 'rotate-180' : ''
                      }`} 
                    />
                  </button>
                  
                  {expandedFaq === index && (
                    <div className="px-6 pb-6">
                      <div className="pl-11">
                        <p className="text-gray-600 leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}