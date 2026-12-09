import React, { useState } from 'react';
import { FileText, Users, BookOpen, Sparkles } from 'lucide-react';

const ProductCard = () => {
  const [pricing, setPricing] = useState("partially-paid");
  const [status, setStatus] = useState("featured");
  const [layoutOption, setLayoutOption] = useState("A");
  
  // Example product data
  const product = {
    title: "Global Tech Industry Analysis 2024",
    description: "Comprehensive insights into emerging technologies, market dynamics, and key industry players shaping the future of technology.",
    category: "Technology",
    dataTypes: ["Market Players", "Industry Report", "Buying Guide"],
    pricing: pricing,
    status: status,
    imageUrl: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80"
  };

  const getDataTypeIcon = (type) => {
    switch(type) {
      case "Market Players": return <Users className="w-4 h-4" />;
      case "Buying Guide": return <BookOpen className="w-4 h-4" />;
      case "Industry Report": return <FileText className="w-4 h-4" />;
      default: return <FileText className="w-4 h-4" />;
    }
  };

  const getStatusConfig = () => {
    if (!product.status) return null;
    
    const statusConfig = {
      "sponsored": {
        bg: "bg-gradient-to-r from-yellow-400 to-amber-500",
        text: "Sponsored",
        icon: "⭐"
      },
      "featured": {
        bg: "bg-gradient-to-r from-purple-500 to-pink-500",
        text: "Featured",
        icon: "✨"
      },
      "coming-soon": {
        bg: "bg-gradient-to-r from-slate-500 to-slate-600",
        text: "Coming Soon",
        icon: "🚀"
      }
    };

    return statusConfig[product.status];
  };

  // Option A: Ribbon banner above image
  const renderOptionA = () => {
    const config = getStatusConfig();
    return (
      <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden border border-slate-200">
        {/* Status Ribbon Banner */}
        {config && (
          <div className={`${config.bg} text-white py-2 px-4 text-center text-sm font-bold`}>
            <span className="mr-2">{config.icon}</span>
            {config.text}
          </div>
        )}
        
        {/* Image Section */}
        <div className="relative h-48 bg-slate-200 overflow-hidden">
          <img src={product.imageUrl} alt={product.title} className="w-full h-full object-cover" />
          {/* Free Content Badge */}
          <div className="absolute top-3 right-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-3 py-1.5 rounded-full text-xs font-semibold shadow-lg flex items-center gap-1">
            <Sparkles className="w-3 h-3" />
            {product.pricing === "free" ? "100% Free" : "Free Content"}
          </div>
          {/* Category Badge */}
          <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium text-slate-700 shadow-md">
            {product.category}
          </div>
        </div>

        {renderCardContent()}
      </div>
    );
  };

  // Option B: Status stacked with category
  const renderOptionB = () => {
    const config = getStatusConfig();
    return (
      <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden border border-slate-200">
        {/* Image Section */}
        <div className="relative h-48 bg-slate-200 overflow-hidden">
          <img src={product.imageUrl} alt={product.title} className="w-full h-full object-cover" />
          {/* Free Content Badge */}
          <div className="absolute top-3 right-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-3 py-1.5 rounded-full text-xs font-semibold shadow-lg flex items-center gap-1">
            <Sparkles className="w-3 h-3" />
            {product.pricing === "free" ? "100% Free" : "Free Content"}
          </div>
          {/* Status and Category Badge Stack */}
          <div className="absolute bottom-3 left-3 flex flex-col gap-2">
            {config && (
              <div className={`${config.bg} text-white px-3 py-1 rounded-full text-xs font-semibold shadow-lg`}>
                <span className="mr-1">{config.icon}</span>
                {config.text}
              </div>
            )}
            <div className="bg-white/95 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium text-slate-700 shadow-md">
              {product.category}
            </div>
          </div>
        </div>

        {renderCardContent()}
      </div>
    );
  };

  // Option C: Status banner below image
  const renderOptionC = () => {
    const config = getStatusConfig();
    return (
      <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden border border-slate-200">
        {/* Image Section */}
        <div className="relative h-48 bg-slate-200 overflow-hidden">
          <img src={product.imageUrl} alt={product.title} className="w-full h-full object-cover" />
          {/* Free Content Badge */}
          <div className="absolute top-3 right-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-3 py-1.5 rounded-full text-xs font-semibold shadow-lg flex items-center gap-1">
            <Sparkles className="w-3 h-3" />
            {product.pricing === "free" ? "100% Free" : "Free Content"}
          </div>
          {/* Category Badge */}
          <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium text-slate-700 shadow-md">
            {product.category}
          </div>
        </div>

        {/* Status Banner */}
        {config && (
          <div className={`${config.bg} text-white py-2 px-4 text-center text-xs font-bold`}>
            <span className="mr-1">{config.icon}</span>
            {config.text}
          </div>
        )}

        {renderCardContent()}
      </div>
    );
  };

  // Option D: Free badge moved to content area
  const renderOptionD = () => {
    const config = getStatusConfig();
    return (
      <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden border border-slate-200">
        {/* Image Section */}
        <div className="relative h-48 bg-slate-200 overflow-hidden">
          <img src={product.imageUrl} alt={product.title} className="w-full h-full object-cover" />
          {/* Status Badge - Top Right */}
          {config && (
            <div className={`absolute top-3 right-3 ${config.bg} text-white px-3 py-1.5 rounded-full text-xs font-semibold shadow-lg`}>
              <span className="mr-1">{config.icon}</span>
              {config.text}
            </div>
          )}
          {/* Category Badge */}
          <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium text-slate-700 shadow-md">
            {product.category}
          </div>
        </div>

        {/* Content with Free Badge */}
        <div className="p-5">
          {/* Free Badge at top of content */}
          <div className="mb-3 inline-flex bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-3 py-1.5 rounded-full text-xs font-semibold shadow-md items-center gap-1">
            <Sparkles className="w-3 h-3" />
            {product.pricing === "free" ? "100% Free" : "Free Content"}
          </div>
          
          {/* Title */}
          <h3 className="text-xl font-bold text-slate-900 mb-2 line-clamp-2">
            {product.title}
          </h3>

          {/* Description */}
          <p className="text-sm text-slate-600 mb-4 line-clamp-3 leading-relaxed">
            {product.description}
          </p>

          {/* Data Types */}
          <div className="flex flex-wrap gap-2 mb-4">
            {product.dataTypes.map((type, index) => (
              <div 
                key={index}
                className="flex items-center gap-1.5 bg-slate-100 text-slate-700 px-2.5 py-1.5 rounded-lg text-xs font-medium"
              >
                {getDataTypeIcon(type)}
                <span>{type}</span>
              </div>
            ))}
          </div>

          {/* Pricing Information */}
          <div className="pt-4 border-t border-slate-200">
            {product.pricing === "free" ? (
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-600">Full Access</span>
                <span className="text-lg font-bold text-emerald-600">Free</span>
              </div>
            ) : (
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-emerald-600 font-medium">✓ Free Preview Available</span>
                </div>
                <div className="text-xs text-slate-500">
                  Premium content available for purchase
                </div>
              </div>
            )}
          </div>

          {/* Action Button */}
          <button className="w-full mt-4 bg-slate-900 hover:bg-slate-800 text-white font-semibold py-3 rounded-lg transition-colors duration-200">
            {product.pricing === "free" ? "Access Now" : "View Details"}
          </button>
        </div>
      </div>
    );
  };

  const renderCardContent = () => (
    <div className="p-5">
      {/* Title */}
      <h3 className="text-xl font-bold text-slate-900 mb-2 line-clamp-2">
        {product.title}
      </h3>

      {/* Description */}
      <p className="text-sm text-slate-600 mb-4 line-clamp-3 leading-relaxed">
        {product.description}
      </p>

      {/* Data Types */}
      <div className="flex flex-wrap gap-2 mb-4">
        {product.dataTypes.map((type, index) => (
          <div 
            key={index}
            className="flex items-center gap-1.5 bg-slate-100 text-slate-700 px-2.5 py-1.5 rounded-lg text-xs font-medium"
          >
            {getDataTypeIcon(type)}
            <span>{type}</span>
          </div>
        ))}
      </div>

      {/* Pricing Information */}
      <div className="pt-4 border-t border-slate-200">
        {product.pricing === "free" ? (
          <div className="flex items-center justify-between">
            <span className="text-sm text-slate-600">Full Access</span>
            <span className="text-lg font-bold text-emerald-600">Free</span>
          </div>
        ) : (
          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-sm text-emerald-600 font-medium">✓ Free Preview Available</span>
            </div>
            <div className="text-xs text-slate-500">
              Premium content available for purchase
            </div>
          </div>
        )}
      </div>

      {/* Action Button */}
      <button className="w-full mt-4 bg-slate-900 hover:bg-slate-800 text-white font-semibold py-3 rounded-lg transition-colors duration-200">
        {product.pricing === "free" ? "Access Now" : "View Details"}
      </button>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-900 mb-8 text-center">Product Card Layout Options</h1>
        
        {/* Layout Options Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-8">
          {/* Option A */}
          <div>
            <div className="mb-4">
              <button
                onClick={() => setLayoutOption("A")}
                className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                  layoutOption === "A"
                    ? "bg-blue-600 text-white"
                    : "bg-white text-slate-700 border-2 border-slate-200 hover:border-blue-400"
                }`}
              >
                Option A: Ribbon Banner (Top)
              </button>
              <p className="text-xs text-slate-600 mt-2">Status as horizontal banner above image - very prominent</p>
            </div>
            {renderOptionA()}
          </div>

          {/* Option B */}
          <div>
            <div className="mb-4">
              <button
                onClick={() => setLayoutOption("B")}
                className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                  layoutOption === "B"
                    ? "bg-blue-600 text-white"
                    : "bg-white text-slate-700 border-2 border-slate-200 hover:border-blue-400"
                }`}
              >
                Option B: Stacked Badges
              </button>
              <p className="text-xs text-slate-600 mt-2">Status stacked with category on image - keeps info grouped</p>
            </div>
            {renderOptionB()}
          </div>

          {/* Option C */}
          <div>
            <div className="mb-4">
              <button
                onClick={() => setLayoutOption("C")}
                className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                  layoutOption === "C"
                    ? "bg-blue-600 text-white"
                    : "bg-white text-slate-700 border-2 border-slate-200 hover:border-blue-400"
                }`}
              >
                Option C: Banner Below Image
              </button>
              <p className="text-xs text-slate-600 mt-2">Status banner between image and content - clean separation</p>
            </div>
            {renderOptionC()}
          </div>

          {/* Option D */}
          <div>
            <div className="mb-4">
              <button
                onClick={() => setLayoutOption("D")}
                className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                  layoutOption === "D"
                    ? "bg-blue-600 text-white"
                    : "bg-white text-slate-700 border-2 border-slate-200 hover:border-blue-400"
                }`}
              >
                Option D: Repositioned Free Badge
              </button>
              <p className="text-xs text-slate-600 mt-2">Free badge moved to content, status gets top-right position</p>
            </div>
            {renderOptionD()}
          </div>
        </div>

        {/* Demo Controls */}
        <div className="bg-white rounded-xl p-6 shadow-md border border-slate-200">
          <h4 className="text-sm font-semibold text-slate-900 mb-4">Customize All Cards:</h4>
          
          {/* Pricing Variants */}
          <div className="mb-6">
            <p className="text-xs font-medium text-slate-500 mb-2">PRICING OPTIONS:</p>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setPricing("free")}
                className={`p-3 rounded-lg border-2 text-left transition-all ${
                  pricing === "free" 
                    ? "bg-emerald-50 border-emerald-500" 
                    : "bg-emerald-50 border-emerald-200 hover:border-emerald-400"
                }`}
              >
                <p className="text-xs font-semibold text-emerald-800">Free</p>
              </button>

              <button
                onClick={() => setPricing("partially-paid")}
                className={`p-3 rounded-lg border-2 text-left transition-all ${
                  pricing === "partially-paid" 
                    ? "bg-blue-50 border-blue-500" 
                    : "bg-blue-50 border-blue-200 hover:border-blue-400"
                }`}
              >
                <p className="text-xs font-semibold text-blue-800">Partially Paid</p>
              </button>
            </div>
          </div>

          {/* Status Variants */}
          <div>
            <p className="text-xs font-medium text-slate-500 mb-2">STATUS OPTIONS:</p>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setStatus(null)}
                className={`p-3 rounded-lg border-2 text-left transition-all ${
                  status === null 
                    ? "bg-slate-50 border-slate-500" 
                    : "bg-slate-50 border-slate-200 hover:border-slate-400"
                }`}
              >
                <p className="text-xs font-semibold text-slate-800">None</p>
              </button>

              <button
                onClick={() => setStatus("sponsored")}
                className={`p-3 rounded-lg border-2 text-left transition-all ${
                  status === "sponsored" 
                    ? "bg-yellow-50 border-yellow-500" 
                    : "bg-yellow-50 border-yellow-200 hover:border-yellow-400"
                }`}
              >
                <p className="text-xs font-semibold text-yellow-800">⭐ Sponsored</p>
              </button>

              <button
                onClick={() => setStatus("featured")}
                className={`p-3 rounded-lg border-2 text-left transition-all ${
                  status === "featured" 
                    ? "bg-purple-50 border-purple-500" 
                    : "bg-purple-50 border-purple-200 hover:border-purple-400"
                }`}
              >
                <p className="text-xs font-semibold text-purple-800">✨ Featured</p>
              </button>

              <button
                onClick={() => setStatus("coming-soon")}
                className={`p-3 rounded-lg border-2 text-left transition-all ${
                  status === "coming-soon" 
                    ? "bg-slate-50 border-slate-500" 
                    : "bg-slate-50 border-slate-200 hover:border-slate-400"
                }`}
              >
                <p className="text-xs font-semibold text-slate-700">🚀 Coming Soon</p>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;