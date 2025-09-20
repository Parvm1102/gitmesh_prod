"use client";

import { useState } from "react";
import Link from "next/link";
import Navigation from "@/components/sections/navigation";
import Footer from "@/components/sections/footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Mail, Code, ArrowRight, Loader2, AlertTriangle, Info } from "lucide-react";
import Image from "next/image";

export default function EarlyAccessPage() {
  const [requestForm, setRequestForm] = useState({
    name: "",
    email: "",
    company: "",
    plan: "pro", // Default plan selection
    useCase: "",
  });
  
  const [loginForm, setLoginForm] = useState({
    email: "",
    accessCode: ""
  });

  const [requestSubmitted, setRequestSubmitted] = useState(false);
  const [loginSuccess, setLoginSuccess] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const handleRequestSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError("");

    try {
      const response = await fetch('/api/early-access', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestForm),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to submit request');
      }

      console.log("Early access request submitted successfully:", requestForm);
      setRequestSubmitted(true);
    } catch (error) {
      console.error("Error submitting request:", error);
      setSubmitError(error instanceof Error ? error.message : 'An unexpected error occurred');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    setIsLoggingIn(true);
    
    const codePattern = /^GM-[A-Z0-9]{6}$/;
    if (!codePattern.test(loginForm.accessCode)) {
      setLoginError("Please enter a valid access code in the format GM-XXXXXX.");
      setIsLoggingIn(false);
      return;
    }

    await new Promise(resolve => setTimeout(resolve, 1500));
    console.log("Login attempt:", loginForm);
    setIsLoggingIn(false);
    setLoginSuccess(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navigation />
      
      <main className="pt-20 md:pt-24">
        {/* Hero Section */}
        <section className="bg-white border-b border-slate-200">
          <div className="container mx-auto px-4 py-20 text-center">
            <div className="max-w-3xl mx-auto">
              <div className="relative inline-block mb-6">
                <Image
                  src="/gitmesh.png" // Reverted to light mode logo
                  alt="GitMesh Logo"
                  width={400}
                  height={48}
                  className="h-auto"
                  priority
                />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 mb-4">
                Exclusive Early Access
              </h1>
              <p className="text-lg text-slate-600">
                Join a select group of developers to shape the future of GitMesh.
              </p>
            </div>
          </div>
        </section>

        {/* Main Content - Tabs */}
        <section className="py-16 sm:py-24">
          <div className="container mx-auto px-4 max-w-lg">
            <Tabs defaultValue="request" className="w-full">
              <TabsList className="grid w-full grid-cols-2 bg-slate-200 p-1 h-11 rounded-lg">
                <TabsTrigger 
                  value="request" 
                  className="flex items-center gap-2 rounded-md data-[state=active]:bg-white data-[state=active]:text-slate-900 data-[state=active]:shadow-sm transition-all text-sm font-medium"
                >
                  <Mail className="w-4 h-4" />
                  Request Access
                </TabsTrigger>
                <TabsTrigger 
                  value="login" 
                  className="flex items-center gap-2 rounded-md data-[state=active]:bg-white data-[state=active]:text-slate-900 data-[state=active]:shadow-sm transition-all text-sm font-medium"
                >
                  <Code className="w-4 h-4" />
                  Enter Code
                </TabsTrigger>
              </TabsList>
              
              {/* Request Access Tab */}
              <TabsContent value="request" className="mt-8">
                <Card className="border-slate-200 shadow-sm">
                  <CardHeader className="text-center">
                    <CardTitle className="text-2xl font-semibold">Request Early Access</CardTitle>
                    <CardDescription>
                      Complete the form below. We will review your application and reply via email.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    {!requestSubmitted ? (
                      <form onSubmit={handleRequestSubmit} className="space-y-5">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <Label htmlFor="name" className="text-sm font-medium">Full Name</Label>
                            <Input id="name" type="text" required value={requestForm.name} onChange={(e) => setRequestForm({...requestForm, name: e.target.value})} placeholder="Your Full Name" className="mt-1"/>
                          </div>
                          <div>
                            <Label htmlFor="email" className="text-sm font-medium">Email Address</Label>
                            <Input id="email" type="email" required value={requestForm.email} onChange={(e) => setRequestForm({...requestForm, email: e.target.value})} placeholder="Your Email ID" className="mt-1"/>
                          </div>
                        </div>
                        
                        <div>
                          <Label htmlFor="company" className="text-sm font-medium">Company / Organization <span className="text-slate-500">(Optional)</span></Label>
                          <Input id="company" type="text" value={requestForm.company} onChange={(e) => setRequestForm({...requestForm, company: e.target.value})} placeholder="Your Company/ Organisation" className="mt-1"/>
                        </div>

                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <Label className="text-sm font-medium">Which plan are you interested in?</Label>
                            <Button asChild variant="ghost" size="icon" className="h-6 w-6 text-slate-500 hover:text-slate-900">
                              <Link href="/our-service" aria-label="Learn more about our service plans">
                                <Info className="h-4 w-4" />
                              </Link>
                            </Button>
                          </div>
                          <RadioGroup
                            required
                            value={requestForm.plan}
                            onValueChange={(value) => setRequestForm({ ...requestForm, plan: value })}
                            className="grid grid-cols-3 gap-4"
                          >
                            <div className="flex items-center space-x-2">
                              <RadioGroupItem value="personal" id="r1" />
                              <Label htmlFor="r1">Personal</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <RadioGroupItem value="pro" id="r2" />
                              <Label htmlFor="r2">Pro</Label>
                            </div>
                          </RadioGroup>
                        </div>
                        
                        <div>
                          <Label htmlFor="useCase" className="text-sm font-medium">Primary Use Case</Label>
                          <Textarea id="useCase" required value={requestForm.useCase} onChange={(e) => setRequestForm({...requestForm, useCase: e.target.value})} placeholder="Describe how you plan to use GitMesh..." className="mt-1 min-h-[100px]"/>
                        </div>

                        {submitError && (
                          <div className="flex items-center gap-x-3 p-3 border border-red-200 rounded-lg bg-red-50 text-red-700">
                            <AlertTriangle className="w-5 h-5 flex-shrink-0" />
                            <p className="text-sm font-medium">{submitError}</p>
                          </div>
                        )}
                                                
                        <Button type="submit" disabled={isSubmitting} className="w-full h-11">
                          {isSubmitting ? ( <><Loader2 className="w-5 h-5 mr-2 animate-spin" /> Submitting...</> ) : "Submit Request"}
                        </Button>
                      </form>
                    ) : (
                      <div className="text-center py-8">
                        <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                        <h3 className="text-xl font-semibold text-slate-900 mb-2">Request Submitted Successfully!</h3>
                        <p className="text-slate-600 mb-4">
                          Thank you for your interest in GitMesh. We've received your early access request and sent a confirmation email to <strong>{requestForm.email}</strong>.
                        </p>
                        <Badge variant="secondary" className="mb-4">
                          Review time is typically within a week.
                        </Badge>
                        <p className="text-sm text-slate-500">
                          You'll receive an access code via email if your application is approved.
                        </p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="login" className="mt-8">
                <Card className="border-slate-200 shadow-sm">
                  <CardHeader className="text-center">
                    <CardTitle className="text-2xl font-semibold">Enter Access Code</CardTitle>
                    <CardDescription>Already have a code? Enter it below to get started.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    {!loginSuccess ? (
                      <form onSubmit={handleLoginSubmit} className="space-y-4">
                        <div>
                          <Label htmlFor="loginEmail" className="text-sm font-medium">Email Address</Label>
                          <Input id="loginEmail" type="email" required value={loginForm.email} onChange={(e) => setLoginForm({...loginForm, email: e.target.value})} placeholder="The email you used to sign up" className="mt-1"/>
                        </div>
                        
                        <div>
                          <Label htmlFor="accessCode" className="text-sm font-medium">Access Code</Label>
                          <Input id="accessCode" type="text" required value={loginForm.accessCode} onChange={(e) => setLoginForm({...loginForm, accessCode: e.target.value.toUpperCase()})} placeholder="GM-XXXXXX" pattern="GM-[A-Z0-9]{6}" maxLength={9} className="mt-1 font-mono text-center tracking-widest"/>
                        </div>
                        
                        {loginError && (
                          <div className="flex items-center gap-x-3 p-3 border border-red-200 rounded-lg bg-red-50 text-red-700">
                             <AlertTriangle className="w-5 h-5 flex-shrink-0" />
                            <p className="text-sm font-medium">{loginError}</p>
                          </div>
                        )}
                        
                        <Button type="submit" disabled={isLoggingIn} className="w-full h-11">
                          {isLoggingIn ? ( <><Loader2 className="w-5 h-5 mr-2 animate-spin" /> Verifying...</> ) : "Access Platform"}
                        </Button>
                      </form>
                    ) : (
                      <div className="text-center py-8">
                        <h3 className="text-xl font-semibold text-slate-900 mb-2">Access Failed</h3>
                        <p className="text-slate-600 mb-6 max-w-sm mx-auto">
                          Invalid GitMesh Code
                        </p>
                        <Button className="w-full h-11" asChild>
                          <Link href="/">
                          Try Again
                          <ArrowRight className="w-4 h-4 ml-2" />
                          </Link>
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}