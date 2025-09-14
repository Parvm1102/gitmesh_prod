"use client";

import { useState } from "react";
import Navigation from "@/components/sections/navigation";
import Footer from "@/components/sections/footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Check, X, Zap, Shield, Crown, Star, ArrowRight, Sparkles, Github, Code, Users, Mail, ChevronDown, HelpCircle } from "lucide-react";

export default function OurServicePage() {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("monthly");
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  const faqs = [
    // {
    //   question: "Can I upgrade or downgrade my plan anytime?",
    //   answer: "Yes, you can change your plan at any time. Upgrades take effect immediately, while downgrades take effect at the end of your current billing cycle. You'll only pay the prorated difference."
    // },
    {
      question: "What's the difference between monthly and yearly billing?",
      answer: "Yearly billing offers significant savings (10% off) and includes enhanced features like increased API limits, better SLA, and additional team members. You can switch between billing cycles at any time."
    },
    {
      question: "What happens if I exceed my API limits?",
      answer: "For Free and Open Source tiers, requests will be throttled after reaching the limit. Pro users get temporary overages with notifications, and Enterprise users have unlimited access with no restrictions."
    },
    // {
    //   question: "Do you offer refunds?",
    //   answer: "Yes, we offer a 30-day money-back guarantee for all paid plans. No questions asked. You can cancel anytime and receive a full refund within the first 30 days."
    // },
    {
      question: "Can I use my own API keys?",
      answer: "Yes, all tiers except Open Source allow you to bring your own API keys for third-party services. This gives you more control and potentially lower costs for external integrations."
    },
    {
      question: "How does the Pro trial work?",
      answer: "The Pro trial gives you full access to all Pro features for 14 days, no credit card required. You can upgrade to continue using Pro features or downgrade to Free at any time."
    },
    {
      question: "What kind of support do I get?",
      answer: "Open Source users get community support, Free users get email support within 48 hours, Pro users get priority email support within 4 hours, and Enterprise users get 24/7 dedicated support with phone access."
    },
    {
      question: "Is my data secure?",
      answer: "Absolutely. We use enterprise-grade security with encryption at rest and in transit. Pro and Enterprise plans include additional security features like SSO, audit logs, and compliance certifications."
    }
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
              
              {/* Billing Toggle */}
              <div className="flex items-center justify-center gap-6 mb-10">
                {/* Monthly Label */}
                <span
                  className={`text-base font-semibold transition-colors ${
                    billingCycle === 'monthly' ? 'text-accent' : 'text-white/60'
                  }`}
                >
                  Monthly
                </span>

                {/* Toggle Button */}
                <button
                  type="button"
                  aria-label="Toggle billing cycle"
                  onClick={() =>
                    setBillingCycle(billingCycle === 'monthly' ? 'yearly' : 'monthly')
                  }
                  className="relative flex items-center w-16 h-8 rounded-full border border-accent bg-white/10 transition-colors focus:outline-none focus:ring-2 focus:ring-accent"
                >
                  {/* Slider */}
                  <span
                    className={`absolute left-1 top-1 h-6 w-6 rounded-full bg-accent shadow transition-transform duration-200 ${
                      billingCycle === 'yearly' ? 'translate-x-8' : 'translate-x-0'
                    }`}
                  />

                  {/* Labels inside toggle */}
                  <span
                    className={`absolute left-2 text-xs font-semibold transition-colors ${
                      billingCycle === 'monthly' ? 'text-accent' : 'text-white/50'
                    }`}
                  >
                    M
                  </span>
                  <span
                    className={`absolute right-2 text-xs font-semibold transition-colors ${
                      billingCycle === 'yearly' ? 'text-accent' : 'text-white/50'
                    }`}
                  >
                    Y
                  </span>
                </button>

                {/* Yearly Label */}
                <span
                  className={`text-base font-semibold transition-colors ${
                    billingCycle === 'yearly' ? 'text-accent' : 'text-white/60'
                  }`}
                >
                  Yearly
                </span>

                {/* Save Badge */}
                {billingCycle === 'yearly' && (
                  <Badge className="bg-accent text-black font-semibold px-3 py-1 shadow">
                    Save 10%
                  </Badge>
                )}
              </div>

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
                          <span>Free</span>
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
                        <div className="text-2xl font-bold text-black">$0</div>
                        <div className="text-sm text-gray-500">Forever</div>
                      </td>
                      <td className="p-6 text-center">
                        <div className="text-2xl font-bold text-black">$0</div>
                        <div className="text-sm text-gray-500">Forever</div>
                      </td>
                      <td className="p-6 text-center bg-primary/5">
                        <div className="text-2xl font-bold text-primary">
                          ${billingCycle === 'monthly' ? '12' : '130'}
                        </div>
                        <div className="text-sm text-gray-500">
                          /{billingCycle === 'monthly' ? 'month' : 'year'}
                        </div>
                        {billingCycle === 'yearly' && (
                          <div className="text-xs text-green-600 font-medium">Save 10%</div>
                        )}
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
                        <Button
                          className={`w-full h-10 font-medium transition-all duration-300 hover:scale-105 ${
                            selectedPlan === 'opensource'
                              ? 'bg-green-500 text-white'
                              : 'bg-gray-900 text-white hover:bg-gray-800'
                          } rounded-lg`}
                          onMouseEnter={() => setSelectedPlan('opensource')}
                          onMouseLeave={() => setSelectedPlan(null)}
                          asChild
                        >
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
                        <Button 
                          className={`w-full h-10 font-medium transition-all duration-300 hover:scale-105 ${
                          selectedPlan === 'free' 
                            ? 'bg-blue-500 text-white' 
                            : 'bg-gray-900 text-white hover:bg-gray-800'
                          } rounded-lg`}
                          onMouseEnter={() => setSelectedPlan('free')}
                          onMouseLeave={() => setSelectedPlan(null)}
                          asChild
                        >
                          <a href="/early-access">
                          Get Started
                          <ArrowRight className="w-4 h-4 ml-2" />
                          </a>
                        </Button>
                        </td>
                      <td className="p-6 text-center bg-primary/5">
                        <Button
                          className={`w-full h-10 font-medium transition-all duration-300 hover:scale-105 ${
                            selectedPlan === 'pro'
                              ? 'bg-primary text-white shadow-lg'
                              : 'bg-primary text-white hover:bg-primary/90'
                          } rounded-lg`}
                          onMouseEnter={() => setSelectedPlan('pro')}
                          onMouseLeave={() => setSelectedPlan(null)}
                          asChild
                        >
                          <a href="/early-access">
                            Subscribe Pro
                            <ArrowRight className="w-4 h-4 ml-2" />
                          </a>
                        </Button>
                      </td>
                        <td className="p-6 text-center">
                        <Button 
                          className={`w-full h-10 font-medium transition-all duration-300 hover:scale-105 ${
                          selectedPlan === 'enterprise' 
                            ? 'bg-blue-500 text-white' 
                            : 'bg-gray-900 text-white hover:bg-gray-800'
                          } rounded-lg`}
                          onMouseEnter={() => setSelectedPlan('enterprise')}
                          onMouseLeave={() => setSelectedPlan(null)}
                          asChild
                        >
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
                      <td className="p-4 font-medium text-black">API Requests/Day</td>
                      <td className="p-4 text-center"><X className="w-4 h-4 mx-auto text-red-400" /></td>
                      <td className="p-4 text-center text-sm">500</td>
                      <td className="p-4 text-center text-primary font-semibold bg-primary/5 text-sm">
                        {billingCycle === 'monthly' ? '10,000' : '15,000'}
                      </td>
                      <td className="p-4 text-center text-sm">Custom</td>
                    </tr>
                    
                    <tr className="border-b border-gray-100">
                      <td className="p-4 font-medium text-black">Support Type</td>
                      <td className="p-4 text-center text-sm">Community</td>
                      <td className="p-4 text-center text-sm">Email</td>
                      <td className="p-4 text-center text-primary font-semibold bg-primary/5 text-sm">
                        {billingCycle === 'monthly' ? 'Priority Email' : 'Priority + Chat'}
                      </td>
                      <td className="p-4 text-center text-sm">Custom</td>
                    </tr>
                    
                    <tr className="border-b border-gray-100">
                      <td className="p-4 font-medium text-black">Private Repositories</td>
                      <td className="p-4 text-center"><X className="w-4 h-4 mx-auto text-red-400" /></td>
                    <td className="p-4 text-center">
                        <Check className="w-4 h-4 mx-auto text-blue-500" />
                    </td>
                    <td className="p-4 text-center bg-primary/5">
                        <Check className="w-4 h-4 mx-auto text-blue-500" />
                    </td>
                    <td className="p-4 text-center">
                        <Check className="w-4 h-4 mx-auto text-blue-500" />
                    </td>
                    </tr>
                    
                    <tr className="border-b border-gray-100">
                      <td className="p-4 font-medium text-black">Custom API Keys</td>
                      <td className="p-4 text-center"><X className="w-4 h-4 mx-auto text-red-400" /></td>
                    <td className="p-4 text-center">
                        <Check className="w-4 h-4 mx-auto text-blue-500" />
                    </td>                    
                    <td className="p-4 text-center bg-primary/5">
                        <Check className="w-4 h-4 mx-auto text-blue-500" />
                    </td>
                    <td className="p-4 text-center">
                        <Check className="w-4 h-4 mx-auto text-blue-500" />
                    </td>
                    </tr>
                    
                    <tr className="border-b border-gray-100">
                      <td className="p-4 font-medium text-black">Security Features</td>
                      <td className="p-4 text-center"><X className="w-4 h-4 mx-auto text-red-400" /></td>
                    <td className="p-4 text-center">
                        <Check className="w-4 h-4 mx-auto text-blue-500" />
                    </td>                    <td className="p-4 text-center bg-primary/5">
                        <Check className="w-4 h-4 mx-auto text-blue-500" />
                    </td>
                    <td className="p-4 text-center">
                        <Check className="w-4 h-4 mx-auto text-blue-500" />
                    </td>
                    </tr>
                    
                    <tr className="border-b border-gray-100">
                      <td className="p-4 font-medium text-black">SLA Guarantee</td>
                      <td className="p-4 text-center"><X className="w-4 h-4 mx-auto text-red-400" /></td>
                      <td className="p-4 text-center"><X className="w-4 h-4 mx-auto text-red-400" /></td>
                      <td className="p-4 text-center bg-primary/5">
                        <div className="text-sm text-primary font-medium">
                          {billingCycle === 'monthly' ? '99.9%' : '99.95%'}
                        </div>
                      </td>
                      <td className="p-4 text-center">
                        <div className="text-sm text-black font-medium">Custom</div>
                      </td>
                    </tr>
                    
                    <tr className="border-b border-gray-100">
                      <td className="p-4 font-medium text-black">Team Members</td>
                      <td className="p-4 text-center text-sm">1</td>
                      <td className="p-4 text-center text-sm">3</td>
                      <td className="p-4 text-center text-primary font-semibold bg-primary/5 text-sm">
                        {billingCycle === 'monthly' ? '10' : '15'}
                      </td>
                      <td className="p-4 text-center text-sm">Custom</td>
                    </tr>
                    
                    <tr className="border-b border-gray-100">
                      <td className="p-4 font-medium text-black">Storage</td>
                      <td className="p-4 text-center"><X className="w-4 h-4 mx-auto text-red-400" /></td>
                      <td className="p-4 text-center text-sm">1GB</td>
                      <td className="p-4 text-center text-primary font-semibold bg-primary/5 text-sm">
                        {billingCycle === 'monthly' ? '100GB' : '200GB'}
                      </td>
                      <td className="p-4 text-center text-sm">Custom</td>
                    </tr>
                    
                    <tr>
                      <td className="p-4 font-medium text-black">Advanced Analytics</td>
                      <td className="p-4 text-center"><X className="w-4 h-4 mx-auto text-red-400" /></td>
                      <td className="p-4 text-center"><X className="w-4 h-4 mx-auto text-red-400" /></td>
                    <td className="p-4 text-center bg-primary/5">
                        <Check className="w-4 h-4 mx-auto text-blue-500" />
                    </td>
                    <td className="p-4 text-center">
                        <Check className="w-4 h-4 mx-auto text-blue-500" />
                    </td>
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
