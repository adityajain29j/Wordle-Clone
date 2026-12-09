import React, { useState } from 'react';
import { FileText, Users, BookOpen, Tag, Sparkles } from 'lucide-react';

const ProductCard5 = () => {
  const [styleOption, setStyleOption] = useState("glassmorphism");
  const [pricing, setPricing] = useState("free");
  const [status, setStatus] = useState("coming-soon");
  
  // Example product data
  const product = {
    title: "Topic title",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    category: "Category",
    dataTypes: ["Market Players", "Buying Guide", "Industry Report"],
    pricing: pricing,
    status: status,
    imageUrl: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80"
  };

  const getDataTypeIcon = (type) => {
    switch(type) {
      case "Market Players": return <Users className="w-4 h-4" />;
      case "Buying Guide": return <BookOpen className="w-4 h-4" />;
      case "Industry Report": return <FileText className="w-4 h-4" />;
      default: return <FileText className="w-4 h-4" />;
    }
  };

  // Option 1: Glassmorphism
  const renderGlassmorphism = () => {
    return (
      <div className="bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-shadow duration-300 overflow-hidden">
        <div className="relative h-64 bg-slate-200 overflow-hidden">
          <img src={product.imageUrl} alt={product.title} className="w-full h-full object-cover" />
          
          {product.status && (
            <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md text-slate-800 px-4 py-2 rounded-lg text-sm font-bold shadow-lg border border-white/20">
              🚀 Coming soon
            </div>
          )}
          
          <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-md text-slate-800 px-4 py-2 rounded-full text-sm font-medium shadow-lg border border-white/20">
            {product.category}
          </div>
        </div>

        <div className="p-6">
          <h3 className="text-2xl font-bold text-slate-900 mb-3">{product.title}</h3>
          <p className="text-sm text-slate-600 mb-6 leading-relaxed">{product.description}</p>

          <div className="mb-6">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-3">INCLUDES:</p>
            <div className="flex flex-wrap gap-2">
              {product.dataTypes.map((type, index) => (
                <div key={index} className="flex items-center gap-2 bg-slate-100 text-slate-700 px-3 py-2 rounded text-sm font-medium border border-slate-200">
                  {getDataTypeIcon(type)}
                  <span>{type}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
            <span className="text-slate-600 text-sm font-medium">Full Access</span>
            <span className="text-slate-900 text-xl font-bold">Free</span>
          </div>

          <button className="w-full mt-4 bg-white border-2 border-slate-300 text-slate-700 font-semibold py-3 rounded-lg transition-all duration-200 hover:border-slate-900 hover:bg-slate-50 shadow-sm">
            View Details
          </button>
        </div>
      </div>
    );
  };

  // Option 2: Neumorphism
  const renderNeumorphism = () => {
    return (
      <div className="bg-slate-100 rounded-2xl overflow-hidden" style={{ boxShadow: '8px 8px 16px #bebebe, -8px -8px 16px #ffffff' }}>
        <div className="relative h-64 bg-slate-200 overflow-hidden">
          <img src={product.imageUrl} alt={product.title} className="w-full h-full object-cover" />
          
          {product.status && (
            <div className="absolute top-4 right-4 bg-slate-100 text-slate-800 px-4 py-2 rounded-lg text-sm font-bold" style={{ boxShadow: '4px 4px 8px #bebebe, -4px -4px 8px #ffffff' }}>
              🚀 Coming soon
            </div>
          )}
          
          <div className="absolute bottom-4 left-4 bg-slate-100 text-slate-800 px-4 py-2 rounded-full text-sm font-medium" style={{ boxShadow: '4px 4px 8px #bebebe, -4px -4px 8px #ffffff' }}>
            {product.category}
          </div>
        </div>

        <div className="p-6">
          <h3 className="text-2xl font-bold text-slate-900 mb-3">{product.title}</h3>
          <p className="text-sm text-slate-600 mb-6 leading-relaxed">{product.description}</p>

          <div className="mb-6">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-3">INCLUDES:</p>
            <div className="flex flex-wrap gap-2">
              {product.dataTypes.map((type, index) => (
                <div key={index} className="flex items-center gap-2 bg-slate-100 text-slate-700 px-3 py-2 rounded text-sm font-medium" style={{ boxShadow: 'inset 2px 2px 4px #bebebe, inset -2px -2px 4px #ffffff' }}>
                  {getDataTypeIcon(type)}
                  <span>{type}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-300 flex items-center justify-between">
            <span className="text-slate-600 text-sm font-medium">Full Access</span>
            <span className="text-slate-900 text-xl font-bold">Free</span>
          </div>

          <button className="w-full mt-4 bg-slate-100 text-slate-700 font-semibold py-3 rounded-lg transition-all duration-200 hover:text-slate-900" style={{ boxShadow: '4px 4px 8px #bebebe, -4px -4px 8px #ffffff' }}>
            View Details
          </button>
        </div>
      </div>
    );
  };

  // Option 3: Minimal High Contrast
  const renderMinimalContrast = () => {
    return (
      <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden border-2 border-black">
        <div className="relative h-64 bg-slate-200 overflow-hidden">
          <img src={product.imageUrl} alt={product.title} className="w-full h-full object-cover" />
          
          {product.status && (
            <div className="absolute top-4 right-4 bg-black text-white px-4 py-2 rounded text-sm font-bold">
              🚀 COMING SOON
            </div>
          )}
          
          <div className="absolute bottom-4 left-4 bg-white text-black px-4 py-2 rounded-full text-sm font-bold border-2 border-black">
            {product.category}
          </div>
        </div>

        <div className="p-6">
          <h3 className="text-2xl font-bold text-black mb-3">{product.title}</h3>
          <p className="text-sm text-slate-700 mb-6 leading-relaxed">{product.description}</p>

          <div className="mb-6">
            <p className="text-xs font-bold text-black uppercase tracking-wider mb-3">INCLUDES:</p>
            <div className="flex flex-wrap gap-2">
              {product.dataTypes.map((type, index) => (
                <div key={index} className="flex items-center gap-2 bg-white text-black px-3 py-2 rounded text-sm font-bold border-2 border-black">
                  {getDataTypeIcon(type)}
                  <span>{type}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t-2 border-black flex items-center justify-between">
            <span className="text-black text-sm font-bold">FULL ACCESS</span>
            <span className="text-black text-xl font-bold">FREE</span>
          </div>

          <button className="w-full mt-4 bg-black text-white font-bold py-3 rounded transition-all duration-200 hover:bg-slate-800">
            VIEW DETAILS
          </button>
        </div>
      </div>
    );
  };

  // Option 4: Subtle Gray Tones
  const renderSubtleGray = () => {
    return (
      <div className="bg-slate-50 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden border border-slate-200">
        <div className="relative h-64 bg-slate-200 overflow-hidden">
          <img src={product.imageUrl} alt={product.title} className="w-full h-full object-cover" />
          
          {product.status && (
            <div className="absolute top-4 right-4 bg-slate-700 text-white px-4 py-2 rounded-lg text-sm font-semibold shadow-lg">
              🚀 Coming soon
            </div>
          )}
          
          <div className="absolute bottom-4 left-4 bg-slate-200 text-slate-700 px-4 py-2 rounded-full text-sm font-semibold shadow-md border border-slate-300">
            {product.category}
          </div>
        </div>

        <div className="p-6">
          <h3 className="text-2xl font-bold text-slate-800 mb-3">{product.title}</h3>
          <p className="text-sm text-slate-600 mb-6 leading-relaxed">{product.description}</p>

          <div className="mb-6">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-3">INCLUDES:</p>
            <div className="flex flex-wrap gap-2">
              {product.dataTypes.map((type, index) => (
                <div key={index} className="flex items-center gap-2 bg-slate-200 text-slate-700 px-3 py-2 rounded text-sm font-medium border border-slate-300">
                  {getDataTypeIcon(type)}
                  <span>{type}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-300 flex items-center justify-between">
            <span className="text-slate-600 text-sm font-medium">Full Access</span>
            <span className="text-slate-800 text-xl font-bold">Free</span>
          </div>

          <button className="w-full mt-4 bg-slate-600 text-white font-semibold py-3 rounded-lg transition-all duration-200 hover:bg-slate-700">
            View Details
          </button>
        </div>
      </div>
    );
  };

  // Option 5: White with Strong Shadows
  const renderWhiteShadows = () => {
    return (
      <div className="bg-white rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-300 overflow-hidden">
        <div className="relative h-64 bg-slate-200 overflow-hidden">
          <img src={product.imageUrl} alt={product.title} className="w-full h-full object-cover" />
          
          {product.status && (
            <div className="absolute top-4 right-4 bg-white text-slate-800 px-4 py-2 rounded-xl text-sm font-bold shadow-2xl">
              🚀 Coming soon
            </div>
          )}
          
          <div className="absolute bottom-4 left-4 bg-white text-slate-800 px-4 py-2 rounded-full text-sm font-semibold shadow-xl">
            {product.category}
          </div>
        </div>

        <div className="p-6">
          <h3 className="text-2xl font-bold text-slate-900 mb-3">{product.title}</h3>
          <p className="text-sm text-slate-600 mb-6 leading-relaxed">{product.description}</p>

          <div className="mb-6">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-3">INCLUDES:</p>
            <div className="flex flex-wrap gap-2">
              {product.dataTypes.map((type, index) => (
                <div key={index} className="flex items-center gap-2 bg-white text-slate-700 px-3 py-2 rounded-lg text-sm font-medium shadow-md">
                  {getDataTypeIcon(type)}
                  <span>{type}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
            <span className="text-slate-600 text-sm font-medium">Full Access</span>
            <span className="text-slate-900 text-xl font-bold">Free</span>
          </div>

          <button className="w-full mt-4 bg-white text-slate-700 font-semibold py-3 rounded-lg transition-all duration-200 hover:bg-slate-50 shadow-lg hover:shadow-xl border border-slate-200">
            View Details
          </button>
        </div>
      </div>
    );
  };

  // Option 6: Dark Mode Friendly
  const renderDarkMode = () => {
    return (
      <div className="bg-slate-800 rounded-2xl shadow-xl hover:shadow-2xl transition-shadow duration-300 overflow-hidden border border-slate-700">
        <div className="relative h-64 bg-slate-900 overflow-hidden">
          <img src={product.imageUrl} alt={product.title} className="w-full h-full object-cover opacity-90" />
          
          {product.status && (
            <div className="absolute top-4 right-4 bg-slate-700 text-white px-4 py-2 rounded-lg text-sm font-semibold shadow-lg border border-slate-600">
              🚀 Coming soon
            </div>
          )}
          
          <div className="absolute bottom-4 left-4 bg-slate-700 text-slate-200 px-4 py-2 rounded-full text-sm font-semibold shadow-lg border border-slate-600">
            {product.category}
          </div>
        </div>

        <div className="p-6">
          <h3 className="text-2xl font-bold text-white mb-3">{product.title}</h3>
          <p className="text-sm text-slate-300 mb-6 leading-relaxed">{product.description}</p>

          <div className="mb-6">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-3">INCLUDES:</p>
            <div className="flex flex-wrap gap-2">
              {product.dataTypes.map((type, index) => (
                <div key={index} className="flex items-center gap-2 bg-slate-700 text-slate-200 px-3 py-2 rounded text-sm font-medium border border-slate-600">
                  {getDataTypeIcon(type)}
                  <span>{type}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-700 flex items-center justify-between">
            <span className="text-slate-400 text-sm font-medium">Full Access</span>
            <span className="text-white text-xl font-bold">Free</span>
          </div>

          <button className="w-full mt-4 bg-slate-700 text-white font-semibold py-3 rounded-lg transition-all duration-200 hover:bg-slate-600 border border-slate-600">
            View Details
          </button>
        </div>
      </div>
    );
  };

  const renderSelectedStyle = () => {
    switch(styleOption) {
      case "glassmorphism": return renderGlassmorphism();
      case "neumorphism": return renderNeumorphism();
      case "minimal-contrast": return renderMinimalContrast();
      case "subtle-gray": return renderSubtleGray();
      case "white-shadows": return renderWhiteShadows();
      case "dark-mode": return renderDarkMode();
      default: return renderGlassmorphism();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-900 mb-2 text-center">Neutral Color Schemes</h1>
        <p className="text-slate-600 text-center mb-8">Using only whites, grays, and blacks - let your images provide the color!</p>
        
        {/* Style Selector */}
        <div className="bg-white rounded-xl p-6 shadow-lg mb-8 border border-slate-200">
          <h4 className="text-sm font-semibold text-slate-900 mb-4">Choose Style:</h4>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            <button
              onClick={() => setStyleOption("glassmorphism")}
              className={`p-4 rounded-lg border-2 text-left transition-all ${
                styleOption === "glassmorphism" 
                  ? "bg-blue-50 border-blue-500" 
                  : "bg-white border-slate-200 hover:border-blue-300"
              }`}
            >
              <p className="text-sm font-bold text-slate-900 mb-1">Glassmorphism</p>
              <p className="text-xs text-slate-600">Frosted glass effect</p>
            </button>

            <button
              onClick={() => setStyleOption("neumorphism")}
              className={`p-4 rounded-lg border-2 text-left transition-all ${
                styleOption === "neumorphism" 
                  ? "bg-blue-50 border-blue-500" 
                  : "bg-white border-slate-200 hover:border-blue-300"
              }`}
            >
              <p className="text-sm font-bold text-slate-900 mb-1">Neumorphism</p>
              <p className="text-xs text-slate-600">Soft 3D embossed</p>
            </button>

            <button
              onClick={() => setStyleOption("minimal-contrast")}
              className={`p-4 rounded-lg border-2 text-left transition-all ${
                styleOption === "minimal-contrast" 
                  ? "bg-blue-50 border-blue-500" 
                  : "bg-white border-slate-200 hover:border-blue-300"
              }`}
            >
              <p className="text-sm font-bold text-slate-900 mb-1">High Contrast</p>
              <p className="text-xs text-slate-600">Bold black & white</p>
            </button>

            <button
              onClick={() => setStyleOption("subtle-gray")}
              className={`p-4 rounded-lg border-2 text-left transition-all ${
                styleOption === "subtle-gray" 
                  ? "bg-blue-50 border-blue-500" 
                  : "bg-white border-slate-200 hover:border-blue-300"
              }`}
            >
              <p className="text-sm font-bold text-slate-900 mb-1">Subtle Gray</p>
              <p className="text-xs text-slate-600">Sophisticated tones</p>
            </button>

            <button
              onClick={() => setStyleOption("white-shadows")}
              className={`p-4 rounded-lg border-2 text-left transition-all ${
                styleOption === "white-shadows" 
                  ? "bg-blue-50 border-blue-500" 
                  : "bg-white border-slate-200 hover:border-blue-300"
              }`}
            >
              <p className="text-sm font-bold text-slate-900 mb-1">White Shadows</p>
              <p className="text-xs text-slate-600">Clean & airy</p>
            </button>

            <button
              onClick={() => setStyleOption("dark-mode")}
              className={`p-4 rounded-lg border-2 text-left transition-all ${
                styleOption === "dark-mode" 
                  ? "bg-blue-50 border-blue-500" 
                  : "bg-white border-slate-200 hover:border-blue-300"
              }`}
            >
              <p className="text-sm font-bold text-slate-900 mb-1">Dark Mode</p>
              <p className="text-xs text-slate-600">Modern & sleek</p>
            </button>
          </div>
        </div>

        {/* Card Display */}
        <div className="max-w-md mx-auto">
          {renderSelectedStyle()}
        </div>

        {/* Style Descriptions */}
        <div className="bg-white rounded-xl p-6 shadow-lg mt-8 border border-slate-200">
          <h4 className="text-sm font-semibold text-slate-900 mb-4">Style Characteristics:</h4>
          <div className="grid md:grid-cols-2 gap-4 text-sm">
            <div className="p-3 bg-slate-50 rounded-lg">
              <p className="font-semibold text-slate-900 mb-1">✨ Glassmorphism</p>
              <p className="text-xs text-slate-600">Modern, transparent, frosted glass badges. Very trendy and premium feel.</p>
            </div>
            <div className="p-3 bg-slate-50 rounded-lg">
              <p className="font-semibold text-slate-900 mb-1">🎨 Neumorphism</p>
              <p className="text-xs text-slate-600">Soft 3D effect with subtle shadows. Tactile and unique appearance.</p>
            </div>
            <div className="p-3 bg-slate-50 rounded-lg">
              <p className="font-semibold text-slate-900 mb-1">⚡ High Contrast</p>
              <p className="text-xs text-slate-600">Bold black and white. Maximum readability and classic aesthetic.</p>
            </div>
            <div className="p-3 bg-slate-50 rounded-lg">
              <p className="font-semibold text-slate-900 mb-1">🌫️ Subtle Gray</p>
              <p className="text-xs text-slate-600">Sophisticated gray tones. Professional and easy on the eyes.</p>
            </div>
            <div className="p-3 bg-slate-50 rounded-lg">
              <p className="font-semibold text-slate-900 mb-1">☁️ White Shadows</p>
              <p className="text-xs text-slate-600">All white with depth from shadows. Clean, airy, and spacious feel.</p>
            </div>
            <div className="p-3 bg-slate-50 rounded-lg">
              <p className="font-semibold text-slate-900 mb-1">🌙 Dark Mode</p>
              <p className="text-xs text-slate-600">Dark gray background. Modern, reduces eye strain, works anywhere.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard5;