import React, { useEffect, useState } from "react";
import { Card, CardContent } from "../../components/ui/card";
import { Button } from "../../components/ui/button";

const ProjectsPage: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const projects = [
    {
      title: "E-commerce Redesign",
      category: "web",
      description: "Complete redesign of an e-commerce platform with improved user experience.",
      image: "project1"
    },
    {
      title: "Fintech Dashboard",
      category: "app",
      description: "Interactive dashboard for a financial technology company.",
      image: "project2"
    },
    {
      title: "Travel App UI",
      category: "app",
      description: "Mobile application interface for a travel booking platform.",
      image: "project3"
    },
    {
      title: "Creative Agency Website",
      category: "web",
      description: "Portfolio website for a digital creative agency.",
      image: "project4"
    },
    {
      title: "Healthcare Platform",
      category: "web",
      description: "Comprehensive healthcare management system with patient portal.",
      image: "project5"
    },
    {
      title: "Fitness Tracker App",
      category: "app",
      description: "Mobile app for tracking fitness goals and activities.",
      image: "project6"
    }
  ];

  const filteredProjects = filter === "all" 
    ? projects 
    : projects.filter(project => project.category === filter);

  return (
    <div className="relative">
      {/* 标题区域 */}
      <section className={`mb-16 animate-fade-in ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
        <h1 className="text-[clamp(2rem,5vw,3.5rem)] font-bold mb-4 text-gradient">Our Projects</h1>
        <div className="w-24 h-1 bg-gradient-custom mb-8"></div>
        <p className="text-gray-300 text-lg max-w-3xl">
          Explore our portfolio of recent projects showcasing our expertise in design and development.
        </p>
      </section>

      {/* 筛选器 */}
      <section className={`mb-12 flex flex-wrap gap-4 justify-center animate-fade-in ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{ animationDelay: '0.2s' }}>
        <Button 
          variant={filter === "all" ? "gradient" : "secondary"} 
          onClick={() => setFilter("all")}
          size="sm"
        >
          All Projects
        </Button>
        <Button 
          variant={filter === "web" ? "gradient" : "secondary"} 
          onClick={() => setFilter("web")}
          size="sm"
        >
          Web Projects
        </Button>
        <Button 
          variant={filter === "app" ? "gradient" : "secondary"} 
          onClick={() => setFilter("app")}
          size="sm"
        >
          App Projects
        </Button>
      </section>

      {/* 项目网格 */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProjects.map((project, index) => (
          <Card 
            key={index} 
            className={`group overflow-hidden glass-effect border-0 bg-black/40 transition-all duration-500 hover:scale-[1.02] animate-fade-in ${isVisible ? 'opacity-100' : 'opacity-0'}`}
            style={{ animationDelay: `${0.3 + index * 0.1}s` }}
          >
            <div className="relative overflow-hidden">
              {/* 使用渐变背景替代实际图片 */}
              <div className="aspect-video bg-gradient-to-br from-primary-cyan/20 to-primary-purple/20 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary-cyan/50">
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                  <circle cx="8.5" cy="8.5" r="1.5"></circle>
                  <polyline points="21 15 16 10 5 21"></polyline>
                </svg>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                <div className="p-6">
                  <Button variant="secondary" size="sm">View Details</Button>
                </div>
              </div>
            </div>
            <CardContent className="p-6">
              <div className="flex justify-between items-center mb-3">
                <h3 className="font-bold text-lg text-white group-hover:text-primary-cyan transition-colors">{project.title}</h3>
                <span className="text-xs px-2 py-1 rounded-full bg-primary-cyan/20 text-primary-cyan capitalize">{project.category}</span>
              </div>
              <p className="text-gray-400 text-sm">{project.description}</p>
            </CardContent>
          </Card>
        ))}
      </section>

      {/* 无项目状态 */}
      {filteredProjects.length === 0 && (
        <section className="text-center py-16 glass-effect rounded-xl">
          <p className="text-gray-400">No projects found for this category.</p>
          <Button variant="secondary" className="mt-4" onClick={() => setFilter("all")}>View All Projects</Button>
        </section>
      )}
    </div>
  );
};

export default ProjectsPage;