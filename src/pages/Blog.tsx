
import React, { useEffect, useState } from "react";
import BlogPost from "@/components/BlogPost";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

const Blog = () => {
  // Scroll to top on page load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  
  const [searchTerm, setSearchTerm] = useState("");
  
  const blogPosts = [
    {
      id: "nepal-workforce-advantage",
      title: "Why Nepali Workers Excel in Global Markets",
      excerpt: "Discover the unique qualities that make Nepali workers highly sought after worldwide - from their renowned discipline and loyalty to their exceptional work ethic and adaptability.",
      date: "March 15, 2024",
      readTime: "6 min read",
      author: "HR Team",
      category: "Recruitment",
      imageSrc: "/lovable-uploads/8dced82a-6a2c-48ee-a060-463c28764183.png",
      featured: true
    },
    {
      id: "2",
      title: "Navigating EU Work Visa Requirements",
      excerpt: "A comprehensive guide to understanding European Union work visa requirements and how our in-house legal team ensures smooth processing for your workforce.",
      date: "February 22, 2024",
      readTime: "7 min read",
      author: "Legal Department",
      category: "Legal",
      imageSrc: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&q=80"
    },
    {
      id: "3",
      title: "Construction Sector Workforce Solutions",
      excerpt: "How we've successfully deployed over 500 skilled and semi-skilled workers to major construction projects across Europe and the Middle East.",
      date: "March 10, 2024",
      readTime: "6 min read",
      author: "Recruitment Team",
      category: "Industry",
      imageSrc: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80"
    },
    {
      id: "4",
      title: "Healthcare Staffing: Meeting International Standards",
      excerpt: "Our approach to recruiting qualified healthcare professionals who meet stringent international certification and competency requirements.",
      date: "April 5, 2024",
      readTime: "8 min read",
      author: "Healthcare Division",
      category: "Healthcare",
      imageSrc: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80"
    },
    {
      id: "5",
      title: "The Role of Pre-Deployment Training",
      excerpt: "How comprehensive training programs ensure your workforce is ready to contribute from day one, reducing onboarding time and costs.",
      date: "May 18, 2024",
      readTime: "4 min read",
      author: "Training Department",
      category: "Training",
      imageSrc: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80"
    },
    {
      id: "6",
      title: "Success Story: IT Team Augmentation in Southeast Asia",
      excerpt: "A case study on how we successfully recruited and deployed 50+ skilled IT professionals for a rapidly growing tech company.",
      date: "June 30, 2024",
      readTime: "9 min read",
      author: "Case Studies",
      category: "Success",
      imageSrc: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80"
    }
  ];
  
  const categories = [
    "All",
    "Recruitment",
    "Legal",
    "Industry",
    "Healthcare",
    "Training",
    "Success"
  ];
  
  const [activeCategory, setActiveCategory] = useState("All");
  
  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.author.toLowerCase().includes(searchTerm.toLowerCase());
      
    const matchesCategory = activeCategory === "All" || post.category === activeCategory;
    
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="bg-psyco-black-light py-16 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 animate-fade-in">Recruitment Insights & News</h1>
            <p className="text-xl text-gray-300 mb-8 animate-fade-in animation-delay-100">
              Expert insights on global workforce recruitment, visa processing, and industry trends from our experienced team
            </p>
          </div>
          
          <div className="flex flex-col md:flex-row gap-4 items-center animate-fade-in animation-delay-200">
            <div className="relative w-full md:w-1/2">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <Input
                type="text"
                placeholder="Search articles..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-psyco-black-DEFAULT border-psyco-green-muted/50 w-full"
              />
            </div>
            
            <div className="w-full md:w-1/2 flex gap-2 overflow-x-auto pb-2 no-scrollbar flex-nowrap md:justify-end">
              {categories.map(category => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 rounded-full whitespace-nowrap transition-colors ${
                    activeCategory === category
                      ? "bg-psyco-green-DEFAULT text-white"
                      : "bg-psyco-black-DEFAULT text-gray-300 hover:bg-psyco-black-card"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
      
      {/* Blog Posts */}
      <section className="py-16 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          {filteredPosts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts.map((post, index) => (
                <BlogPost
                  key={post.id}
                  {...post}
                  className={`animate-fade-in ${post.featured ? "md:col-span-2" : ""}`}
                  style={{ animationDelay: `${index * 100}ms` }}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <h3 className="text-xl text-white mb-2">No posts found</h3>
              <p className="text-gray-400">Try adjusting your search or category filter</p>
            </div>
          )}
        </div>
      </section>
      
      {/* Newsletter Section */}
      <section className="py-16 px-6 md:px-12 bg-psyco-black-light">
        <div className="max-w-7xl mx-auto">
          <div className="glassmorphism p-8 md:p-12 text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Stay Updated with Recruitment Insights</h2>
            <p className="text-gray-300 max-w-2xl mx-auto mb-8">
              Subscribe to our newsletter to receive the latest recruitment trends, visa updates, and industry news directly in your inbox.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
              <Input
                type="email"
                placeholder="Your email address"
                className="bg-psyco-black-DEFAULT border-psyco-green-muted/50 flex-grow"
              />
              <button className="bg-psyco-green-DEFAULT hover:bg-psyco-green-dark text-white font-medium py-2 px-6 rounded-lg transition-colors">
                Subscribe
              </button>
            </div>
            
            <p className="text-gray-400 text-sm mt-4">
              We respect your privacy. Unsubscribe at any time.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;
