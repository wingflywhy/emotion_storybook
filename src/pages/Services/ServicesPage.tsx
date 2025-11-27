import React, { useEffect, useState } from "react";
import { Card, CardContent, CardTitle, CardDescription, CardFooter } from "../../components/ui/card";
import { Button } from "../../components/ui/button";

const ServicesPage: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const services = [
    {
      title: "UI/UX Design",
      description: "Crafting intuitive and visually stunning user interfaces that enhance user experience.",
      icon: "layout",
      features: ["User Research", "Wireframing", "Prototyping", "Visual Design"]
    },
    {
      title: "Web Development",
      description: "Building responsive, high-performance websites and web applications using modern technologies.",
      icon: "code",
      features: ["React/Next.js", "TypeScript", "Tailwind CSS", "API Integration"]
    },
    {
      title: "Animation & Motion",
      description: "Creating fluid animations and interactive elements that bring your digital products to life.",
      icon: "zap",
      features: ["CSS Animations", "SVG Animations", "Scroll Effects", "Interactive Elements"]
    },
    {
      title: "Brand Identity",
      description: "Developing cohesive brand identities that resonate with your target audience.",
      icon: "palette",
      features: ["Logo Design", "Color Palettes", "Typography", "Brand Guidelines"]
    },
    {
      title: "Digital Marketing",
      description: "Strategies to increase your online presence and drive engagement with your audience.",
      icon: "trending-up",
      features: ["SEO Optimization", "Social Media", "Content Strategy", "Analytics"]
    },
    {
      title: "Consulting",
      description: "Expert guidance to help you navigate digital challenges and achieve your business goals.",
      icon: "brain",
      features: ["Digital Strategy", "Technical Consulting", "Performance Optimization", "User Testing"]
    }
  ];

  return (
    <div className="relative">
      {/* 标题区域 */}
      <section className={`mb-16 animate-fade-in ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
        <h1 className="text-[clamp(2rem,5vw,3.5rem)] font-bold mb-4 text-gradient">Our Services</h1>
        <div className="w-24 h-1 bg-gradient-custom mb-8"></div>
        <p className="text-gray-300 text-lg max-w-3xl">
          We offer comprehensive digital solutions tailored to your specific needs, 
          combining creativity with technical expertise to deliver exceptional results.
        </p>
      </section>

      {/* 服务卡片 */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <Card 
            key={index} 
            className={`glass-effect border-0 bg-black/40 overflow-hidden group animate-fade-in ${isVisible ? 'opacity-100' : 'opacity-0'}`}
            style={{ animationDelay: `${0.2 + index * 0.1}s` }}
          >
            <div className="h-2 bg-gradient-custom transform transition-transform duration-500 group-hover:scale-x-[1.2] origin-left"></div>
            <CardContent className="p-8">
              <div className="h-14 w-14 rounded-full bg-gradient-custom/20 flex items-center justify-center mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary-cyan">
                  {service.icon === "layout" && (
                      <>
                        <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                        <line x1="3" y1="9" x2="21" y2="9"></line>
                        <line x1="9" y1="21" x2="9" y2="9"></line>
                      </>
                    )}
                  {service.icon === "code" && (
                      <>
                        <polyline points="16 18 22 12 16 6"></polyline>
                        <polyline points="8 6 2 12 8 18"></polyline>
                      </>
                    )}
                  {service.icon === "zap" && <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>}
                  {service.icon === "palette" && (
                      <>
                        <circle cx="13.5" cy="6.5" r="1.5"></circle>
                        <circle cx="19.5" cy="6.5" r="1.5"></circle>
                        <circle cx="7.5" cy="17.5" r="1.5"></circle>
                        <circle cx="13.5" cy="17.5" r="1.5"></circle>
                        <circle cx="19.5" cy="17.5" r="1.5"></circle>
                        <path d="M7 2H2v5l5-5Z"></path>
                        <path d="M12 2h5v5l-5-5Z"></path>
                        <path d="M7 12H2v10l5-10Z"></path>
                        <path d="M12 12h10v5l-5-5Z"></path>
                        <path d="M12 22h5v-5l-5 5Z"></path>
                        <path d="M17 12h5v5l-5-5Z"></path>
                      </>
                    )}
                  {service.icon === "trending-up" && (
                    <>
                      <polyline points="22 7 13.5 15.5 8.5 10.5 2 17"></polyline>
                      <polyline points="16 7 22 7 22 13"></polyline>
                    </>
                  )}
                  {service.icon === "brain" && (
                      <>
                        <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M6.34 17.66l2.83-2.83M13.76 6.34l2.83 2.83"></path>
                        <circle cx="12" cy="12" r="4"></circle>
                      </>
                    )}
                </svg>
              </div>
              <CardTitle className="text-xl mb-2 group-hover:text-primary-cyan transition-colors">{service.title}</CardTitle>
              <CardDescription className="mb-6">{service.description}</CardDescription>
              <ul className="space-y-2 mb-6">
                {service.features.map((feature, i) => (
                  <li key={i} className="flex items-center text-gray-400 text-sm">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary-cyan mr-2">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter className="px-8 pb-8 pt-0">
              <Button variant="secondary" size="sm" className="w-full">Learn More</Button>
            </CardFooter>
          </Card>
        ))}
      </section>

      {/* 联系我们部分 */}
      <section className={`mt-24 glass-effect rounded-xl p-12 text-center animate-fade-in ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{ animationDelay: '0.8s' }}>
        <h2 className="text-2xl md:text-3xl font-bold mb-6 text-white">Ready to Transform Your Digital Presence?</h2>
        <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
          Contact us today to discuss how our services can help you achieve your business goals.
        </p>
        <Button variant="gradient" size="lg">Get in Touch</Button>
      </section>
    </div>
  );
};

export default ServicesPage;