"use client";

import { useState } from "react";
import Navigation from "@/components/sections/navigation";
import Footer from "@/components/sections/footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Calendar, Clock, User, ArrowRight, Sparkles } from "lucide-react";
import Image from "next/image";

// Mock blog data - replace with actual data source
const blogPosts = [
  {
    id: 1,
    title: "Introducing GitMesh: The Future of Open Source Collaboration",
    excerpt: "Discover how GitMesh is revolutionizing the way developers collaborate on open source projects with innovative tools and features.",
    author: "GitMesh Team",
    date: "2025-01-15",
    category: "Product Updates",
    image: "/gitmesh.png",
    readTime: "5 min read"
  },
];

const categories = ["All", "Product Updates", "Community", "Best Practices"];

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const filteredPosts = blogPosts.filter(post => {
    const matchesCategory = selectedCategory === "All" || post.category === selectedCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubscribed(true);
    setTimeout(() => setIsSubscribed(false), 3000);
  };
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      <main className="pt-24">
        {/* Hero Section */}
        <section className="relative bg-black py-24 overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20"></div>
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(90,103,255,0.1)_0%,transparent_70%)]"></div>
          </div>
          
          <div className="container mx-auto px-4 relative z-10">
            <div className="text-center max-w-4xl mx-auto">              
              <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
                GitMesh Blogs
              </h1>
              
              <p className="text-xl text-white/80 max-w-2xl mx-auto mb-8 leading-relaxed">
                Insights, updates, and stories from the GitMesh community.
              </p>
              
              {/* Search Bar */}
              <div className="max-w-md mx-auto relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  type="text"
                  placeholder="Search articles..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 bg-white/90 backdrop-blur-sm border-white/20 focus:border-accent h-12 text-black placeholder:text-gray-500"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Category Filter */}
        <section className="py-12 bg-gray-50/50">
          <div className="container mx-auto px-4">
            <div className="flex flex-wrap gap-3 justify-center max-w-4xl mx-auto">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  onClick={() => setSelectedCategory(category)}
                  className={`cursor-pointer px-6 py-2 text-sm font-medium transition-all duration-300 hover:scale-105 ${
                    selectedCategory === category 
                      ? "bg-primary text-white shadow-lg" 
                      : "bg-white hover:bg-primary hover:text-white border-gray-200"
                  }`}
                >
                  {category}
                  {selectedCategory === category && (
                    <span className="ml-2 w-2 h-2 bg-accent rounded-full"></span>
                  )}
                </Button>
              ))}
            </div>
            
            {/* Results Count */}
            <div className="text-center mt-6">
              <p className="text-sm text-gray-600">
                {filteredPosts.length} article{filteredPosts.length !== 1 ? 's' : ''} found
                {searchQuery && ` for "${searchQuery}"`}
              </p>
            </div>
          </div>
        </section>

        {/* Blog Grid */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            {filteredPosts.length === 0 ? (
              <div className="text-center py-16">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No articles found</h3>
                <p className="text-gray-600 mb-6">Try adjusting your search or category filter</p>
                <Button 
                  onClick={() => {setSearchQuery(""); setSelectedCategory("All");}}
                  variant="outline"
                >
                  Clear filters
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredPosts.map((post, index) => (
                  <Card 
                    key={post.id} 
                    className="group cursor-pointer transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 border-0 shadow-md bg-white/80 backdrop-blur-sm"
                    style={{
                      animationDelay: `${index * 100}ms`
                    }}
                  >
                    <div className="relative overflow-hidden rounded-t-lg">
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      <Image
                        src={post.image}
                        alt={post.title}
                        width={400}
                        height={240}
                        className="w-full h-56 object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute top-4 left-4 z-20">
                        <Badge className="bg-primary/90 backdrop-blur-sm text-white border-white/20 shadow-lg">
                          {post.category}
                        </Badge>
                      </div>
                      <div className="absolute bottom-4 right-4 z-20 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-4 group-hover:translate-x-0">
                        <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center shadow-lg">
                          <ArrowRight className="w-5 h-5 text-black" />
                        </div>
                      </div>
                    </div>
                    
                    <CardHeader className="p-6">
                      <div className="flex items-center gap-3 text-sm text-muted-foreground mb-3">
                        <div className="flex items-center gap-1">
                          <User className="w-4 h-4" />
                          <span>{post.author}</span>
                        </div>
                        <span>•</span>
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          <span>{new Date(post.date).toLocaleDateString()}</span>
                        </div>
                        <span>•</span>
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          <span>{post.readTime}</span>
                        </div>
                      </div>
                      <CardTitle className="line-clamp-2 group-hover:text-primary transition-colors duration-300 text-lg font-bold leading-tight">
                        {post.title}
                      </CardTitle>
                      <CardDescription className="line-clamp-3 text-gray-600 leading-relaxed">
                        {post.excerpt}
                      </CardDescription>
                    </CardHeader>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}
