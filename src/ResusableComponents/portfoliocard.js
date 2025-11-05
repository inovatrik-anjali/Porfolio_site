import React from "react";

export default function PortfolioCard({ image, title, description, tags }) {
  return (
    <div
      className="
        bg-white 
        rounded-2xl 
        shadow-md 
        overflow-hidden 
        transform transition duration-300 
        hover:shadow-xl      
        hover:scale-105      
        hover:bg-indigo-100   
        w-full 
        h-[450px]            
        flex flex-col
      "
    >
      {/* Image */}
      <img
        src={image}
        alt={title}
        className="w-full h-52 sm:h-56 md:h-60 object-cover" 
      />

      {/* Content */}
      <div className="p-6 flex-1 flex flex-col text-left">
        {/* Title */}
        <h3 className="text-xl sm:text-2xl font-semibold text-gray-900">{title}</h3>

        {/* Description */}
        <p className="mt-3 mb-3 text-gray-600 text-l leading-relaxed flex-1">
          {description}
        </p>

        {/* Tags */}
        <div className="mt-4 flex flex-wrap gap-3 sm:gap-4 md:gap-4">
          {tags?.map((tag, i) => (
            <span
              key={i}
              className="
                px-3 py-2 h-8 flex items-center 
                text-sm font-medium text-gray-600 
                bg-gray-100 rounded-full border border-gray-200 hover:border-myblue 
                cursor-pointer transition-colors duration-300 
                hover:bg-myblue   
                hover:text-white    
                hover:shadow-md 
                
              "
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
