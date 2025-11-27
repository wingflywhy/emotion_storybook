import React from "react";
import { Card, CardContent, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import AnimateOnScroll from "../../components/utils/AnimateOnScroll";

const AboutPage: React.FC = () => {


  return (
    <div className="relative">
      {/* 标题区域 */}
      <AnimateOnScroll delay={0} threshold={0.1}>
        <section className="mb-16">
          <h1 className="text-[clamp(2rem,5vw,3.5rem)] font-bold mb-4 text-gradient">About Us</h1>
          <div className="w-24 h-1 bg-gradient-custom mb-8"></div>
          <p className="text-gray-300 text-lg max-w-3xl">
            We are a team of passionate designers and developers dedicated to creating 
            immersive digital experiences that connect with audiences on an emotional level.
          </p>
        </section>
      </AnimateOnScroll>

      {/* 我们的故事 */}
      <AnimateOnScroll delay={200} threshold={0.1}>
        <section className="mb-20 grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="order-2 md:order-1">
            <h2 className="text-2xl md:text-3xl font-bold mb-6 text-white">Our Story</h2>
            <p className="text-gray-400 mb-4">
              Founded in 2020, Emotion Storybook began as a small team with a big vision: 
              to bridge the gap between technology and human emotion through design.
            </p>
            <p className="text-gray-400 mb-4">
              We believe that the most successful digital products are those that evoke genuine 
              emotional responses from their users. Our approach combines cutting-edge technology
              with thoughtful design to create experiences that resonate deeply.
            </p>
            <Button variant="secondary" className="mt-4">Learn More</Button>
          </div>
          <div className="order-1 md:order-2 glass-effect rounded-xl p-8">
            <div className="aspect-video bg-gradient-to-br from-primary-cyan/20 to-primary-purple/20 rounded-lg flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary-cyan">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <circle cx="12" cy="12" r="3"></circle>
                <line x1="19.4" y1="5.2" x2="19.41" y2="5.2"></line>
              </svg>
            </div>
          </div>
        </section>
      </AnimateOnScroll>

      {/* 我们的价值观 */}
      <AnimateOnScroll delay={400} threshold={0.1}>
        <section className="mb-20">
          <h2 className="text-2xl md:text-3xl font-bold mb-12 text-center text-white">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: "Creativity", icon: "palette", desc: "Pushing boundaries to create innovative solutions" },
            { title: "Empathy", icon: "heart", desc: "Understanding our clients' needs and their audience" },
            { title: "Excellence", icon: "star", desc: "Striving for perfection in every project we undertake" },
          ].map((value, index) => (
            <Card key={index} className="glass-effect border-0 bg-black/40 hover:bg-black/60 transition-all duration-300 hover:shadow-lg hover:shadow-primary-cyan/10">
              <CardContent className="p-8">
                <div className="h-14 w-14 rounded-full bg-gradient-custom flex items-center justify-center mb-6 mx-auto">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
                    {value.icon === "palette" && (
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
                    {value.icon === "heart" && <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>}
                    {value.icon === "star" && <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path>}
                  </svg>
                </div>
                <CardTitle className="text-center text-xl">{value.title}</CardTitle>
                <p className="text-gray-400 text-center mt-4">{value.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        </section>
      </AnimateOnScroll>
    </div>
  );
};

export default AboutPage;