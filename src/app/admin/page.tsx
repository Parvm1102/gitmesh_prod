"use client";

import { useState, useEffect } from "react";
import Navigation from "@/components/sections/navigation";
import Footer from "@/components/sections/footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { RefreshCw, Download, Search, Users, Mail, Calendar } from "lucide-react";

interface EarlyAccessSubmission {
  timestamp: string;
  name: string;
  email: string;
  company: string;
  plan: string;
  useCase: string;
}

export default function AdminDashboard() {
  const [submissions, setSubmissions] = useState<EarlyAccessSubmission[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedPlan, setSelectedPlan] = useState<string>("all");

  // Mock data for demonstration - replace with actual Google Sheets API call
  useEffect(() => {
    const mockData: EarlyAccessSubmission[] = [
      {
        timestamp: "2025-09-14T10:30:00Z",
        name: "John Doe",
        email: "john.doe@example.com",
        company: "Tech Corp",
        plan: "pro",
        useCase: "We need GitMesh for our microservices architecture to improve code collaboration across teams."
      },
      {
        timestamp: "2025-09-14T09:15:00Z",
        name: "Jane Smith",
        email: "jane.smith@startup.io",
        company: "StartupIO",
        plan: "enterprise",
        useCase: "Looking to implement GitMesh for our growing development team and multiple repositories."
      },
      {
        timestamp: "2025-09-13T16:45:00Z",
        name: "Alex Johnson",
        email: "alex@freelancer.dev",
        company: "",
        plan: "free",
        useCase: "Individual developer interested in exploring GitMesh for personal projects."
      }
    ];

    setTimeout(() => {
      setSubmissions(mockData);
      setLoading(false);
    }, 1000);
  }, []);

  const filteredSubmissions = submissions.filter(submission => {
    const matchesSearch = 
      submission.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      submission.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      submission.company.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesPlan = selectedPlan === "all" || submission.plan === selectedPlan;
    
    return matchesSearch && matchesPlan;
  });

  const planCounts = {
    free: submissions.filter(s => s.plan === "free").length,
    pro: submissions.filter(s => s.plan === "pro").length,
    enterprise: submissions.filter(s => s.plan === "enterprise").length,
  };

  const exportToCSV = () => {
    const headers = ["Timestamp", "Name", "Email", "Company", "Plan", "Use Case"];
    const csvContent = [
      headers.join(","),
      ...filteredSubmissions.map(submission => [
        submission.timestamp,
        `"${submission.name}"`,
        submission.email,
        `"${submission.company || 'N/A'}"`,
        submission.plan,
        `"${submission.useCase.replace(/"/g, '""')}"`
      ].join(","))
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `gitmesh-early-access-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <RefreshCw className="w-8 h-8 animate-spin mx-auto mb-4 text-blue-600" />
          <p className="text-slate-600">Loading submissions...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navigation />
      
      <main className="pt-20 md:pt-24">
        <div className="container mx-auto px-4 py-8 max-w-7xl">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-slate-900 mb-2">Early Access Dashboard</h1>
            <p className="text-slate-600">Monitor and manage early access requests</p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-600">Total Requests</p>
                    <p className="text-2xl font-bold">{submissions.length}</p>
                  </div>
                  <Users className="w-8 h-8 text-blue-600" />
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-600">Free Plan</p>
                    <p className="text-2xl font-bold">{planCounts.free}</p>
                  </div>
                  <Badge variant="secondary" className="text-lg px-3 py-1">Free</Badge>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-600">Pro Plan</p>
                    <p className="text-2xl font-bold">{planCounts.pro}</p>
                  </div>
                  <Badge className="text-lg px-3 py-1">Pro</Badge>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-600">Enterprise Plan</p>
                    <p className="text-2xl font-bold">{planCounts.enterprise}</p>
                  </div>
                  <Badge variant="outline" className="text-lg px-3 py-1">Enterprise</Badge>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Filters and Actions */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Submissions</CardTitle>
              <CardDescription>
                View and manage early access requests from potential users
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
                    <Input
                      placeholder="Search by name, email, or company..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                
                <select
                  value={selectedPlan}
                  onChange={(e) => setSelectedPlan(e.target.value)}
                  className="px-3 py-2 border border-slate-300 rounded-md"
                >
                  <option value="all">All Plans</option>
                  <option value="free">Free</option>
                  <option value="pro">Pro</option>
                  <option value="enterprise">Enterprise</option>
                </select>
                
                <Button onClick={exportToCSV} variant="outline">
                  <Download className="w-4 h-4 mr-2" />
                  Export CSV
                </Button>
              </div>

              {/* Submissions Table */}
              <div className="border rounded-lg overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Date</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Company</TableHead>
                      <TableHead>Plan</TableHead>
                      <TableHead>Use Case</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredSubmissions.map((submission, index) => (
                      <TableRow key={index}>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-slate-400" />
                            {new Date(submission.timestamp).toLocaleDateString()}
                          </div>
                        </TableCell>
                        <TableCell className="font-medium">{submission.name}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Mail className="w-4 h-4 text-slate-400" />
                            {submission.email}
                          </div>
                        </TableCell>
                        <TableCell>{submission.company || "Individual"}</TableCell>
                        <TableCell>
                          <Badge 
                            variant={
                              submission.plan === "enterprise" ? "outline" :
                              submission.plan === "pro" ? "default" : "secondary"
                            }
                          >
                            {submission.plan.charAt(0).toUpperCase() + submission.plan.slice(1)}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="max-w-xs truncate" title={submission.useCase}>
                            {submission.useCase}
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              {filteredSubmissions.length === 0 && (
                <div className="text-center py-8 text-slate-500">
                  No submissions found matching your criteria.
                </div>
              )}
            </CardContent>
          </Card>

          {/* Note */}
          <Card>
            <CardContent className="p-6">
              <p className="text-sm text-slate-600">
                <strong>Note:</strong> This dashboard shows mock data for demonstration. 
                In production, this would connect to your Google Sheets to display real submissions. 
                You can also integrate with your Google Sheets API to fetch real-time data.
              </p>
            </CardContent>
          </Card>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
