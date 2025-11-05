import React from "react";
import PortfolioCard from "../ResusableComponents/portfoliocard";

export default function Portfolio() {
  const cards = [
    {
      image: "/images/working-business-women.jpg",
      title: "E-commerce Platform",
      description:
        "A modern, responsive e-commerce solution with focus on user experience and conversion optimization. Built with scalability and performance in mind.",
      tags: ["React", "Node.js", "MongoDB", "Stripe"],
    },
    {
      image: "/images/computer-desk-stickers.jpg",
      title: "Brand Identity System",
      description:
        "Complete visual identity redesign for a tech startup, including logo, guidelines, and digital assets. Creating a cohesive brand experience across all touchpoints.",
      tags: ["Illustrator", "Photoshop", "Figma", "After Effects"],
    },
    {
      image: "/images/curved-display-pinky-girl.jpg",
      title: "Mobile App Design",
      description:
        "Intuitive mobile app interface for a fitness tracking application with focus on accessibility and user engagement through gamification.",
      tags: ["Figma", "Principle", "React Native", "Lottie"],
    },
    {
      image: "/images/dashboard-interfaces-transparent-displays.jpg",
      title: "Dashboard Interface",
      description:
        "Clean and functional dashboard design for data analytics platform with complex information architecture and real-time data visualization.",
      tags: ["Vue.js", "D3.js", "SCSS","Chart.js"],
    },
    {
      image:"/images/marketing-strategy-women.jpg",
      title:"Marketing Website",
      description:"Modern marketing website with interactive animations and optimized conversion funnels. Built for maximum performance and SEO.",
      tags: ["Next.js", "Framer Motion", "Tailwind CSS","Vercel"],
    },
    {
      image:"/images/portfolio-website-girl.jpg",
      title:"Creative Portfolio",
      description:"Artistic portfolio website featuring immersive galleries, smooth transitions, and creative storytelling for a digital artist.",
      tags: ["React","Three.js", "GSAP", "WebGL"],
    },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="w-full text-center">
        {/* Heading */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-medium text-myblue2">
          Featured Works
        </h2>

        {/* Gradient underline */}
        <div className="w-20 h-1 mx-auto mt-6 mb-12 rounded-full bg-gradient-to-r from-myblue2 via-mypurple to-myblue"></div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 sm:gap-12 px-6 sm:px-12 lg:px-16">
          {cards.map((card, index) => (
            <PortfolioCard
              key={index}
              image={card.image}
              title={card.title}
              description={card.description}
              tags={card.tags}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
