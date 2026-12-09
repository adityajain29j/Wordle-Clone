import React, { useState } from 'react';
import { FileText, Users, BookOpen, Sparkles, Tag } from 'lucide-react';

const ProductCard = () => {
  const [pricing, setPricing] = useState("partially-paid");
  const [status, setStatus] = useState("featured");
  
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

  const getDataTypeStyle = (type) => {
    switch(type) {
      case "Market Players": return "bg-blue-100 text-blue-700 border border-blue-300";
      case "Buying Guide": return "bg-green-100 text-green-700 border border-green-300";
      case "Industry Report": return "bg-orange-100 text-orange-700 border border-orange-300";
      default: return "bg-slate-100 text-slate-700 border border-slate-300";
    }
  };

  const getStatusBadge = () => {
    if (!product.status) return null;
    
    const statusConfig = {
      "sponsored": { bg: "bg-gradient-to-r from-yellow-400 to-amber-500", text: "Sponsored", icon: "⭐" },
      "featured": { bg: "bg-gradient-to-r from-purple-500 to-pink-500", text: "Featured", icon: "✨" },
      "coming-soon": { bg: "bg-gradient-to-r from-slate-500 to-slate-600", text: "Coming Soon", icon: "🚀" }
    };

    return statusConfig[product.status];
  };

  // Variation 1: Status ribbon top, category with title, free badge with data types
  const renderVariation1 = () => {
    const config = getStatusBadge();
    return (
      <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden border border-slate-200">
        {config && (
          <div className={`${config.bg} text-white py-2 px-4 text-center text-sm font-bold`}>
            <span className="mr-2">{config.icon}</span>
            {config.text}
          </div>
        )}
        
        <div className="relative h-48 bg-slate-200 overflow-hidden">
          <img src={product.imageUrl} alt={product.title} className="w-full h-full object-cover" />
        </div>

        <div className="p-5">
          {/* Category + Title Row */}
          <div className="flex items-start gap-2 mb-3">
            <span className="inline-flex items-center bg-slate-100 text-slate-700 px-2 py-1 rounded text-xs font-medium">
              <Tag className="w-3 h-3 mr-1" />
              {product.category}
            </span>
          </div>
          
          <h3 className="text-xl font-bold text-slate-900 mb-2 line-clamp-2">
            {product.title}
          </h3>

          <p className="text-sm text-slate-600 mb-4 line-clamp-3 leading-relaxed">
            {product.description}
          </p>

          {/* Free Badge + Data Types */}
          <div className="mb-4">
            <div className="inline-flex bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-3 py-1.5 rounded-full text-xs font-semibold shadow-md items-center gap-1 mb-3">
              <Sparkles className="w-3 h-3" />
              {product.pricing === "free" ? "100% Free" : "Free Content"}
            </div>
            
            <div className="space-y-2">
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Includes:</p>
              <div className="flex flex-wrap gap-2">
                {product.dataTypes.map((type, index) => (
                  <div key={index} className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold ${getDataTypeStyle(type)}`}>
                    {getDataTypeIcon(type)}
                    <span>{type}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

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
                <div className="text-xs text-slate-500">Premium content available for purchase</div>
              </div>
            )}
          </div>

          <button className="w-full mt-4 bg-slate-900 hover:bg-slate-800 text-white font-semibold py-3 rounded-lg transition-colors duration-200">
            {product.pricing === "free" ? "Access Now" : "View Details"}
          </button>
        </div>
      </div>
    );
  };

  // Variation 2: Status ribbon below image, compact layout
  const renderVariation2 = () => {
    const config = getStatusBadge();
    return (
      <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden border border-slate-200">
        <div className="relative h-48 bg-slate-200 overflow-hidden">
          <img src={product.imageUrl} alt={product.title} className="w-full h-full object-cover" />
        </div>

        {config && (
          <div className={`${config.bg} text-white py-2 px-4 text-xs font-bold flex items-center justify-between`}>
            <span>
              <span className="mr-1">{config.icon}</span>
              {config.text}
            </span>
            <span className="bg-white/20 px-2 py-0.5 rounded text-xs">{product.category}</span>
          </div>
        )}

        <div className="p-5">
          <div className="inline-flex bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-3 py-1.5 rounded-full text-xs font-semibold shadow-md items-center gap-1 mb-3">
            <Sparkles className="w-3 h-3" />
            {product.pricing === "free" ? "100% Free" : "Free Content"}
          </div>
          
          <h3 className="text-xl font-bold text-slate-900 mb-2 line-clamp-2">
            {product.title}
          </h3>

          <p className="text-sm text-slate-600 mb-4 line-clamp-3 leading-relaxed">
            {product.description}
          </p>

          <div className="mb-4">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">Includes:</p>
            <div className="flex flex-wrap gap-2">
              {product.dataTypes.map((type, index) => (
                <div key={index} className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold ${getDataTypeStyle(type)}`}>
                  {getDataTypeIcon(type)}
                  <span>{type}</span>
                </div>
              ))}
            </div>
          </div>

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
                <div className="text-xs text-slate-500">Premium content available for purchase</div>
              </div>
            )}
          </div>

          <button className="w-full mt-4 bg-slate-900 hover:bg-slate-800 text-white font-semibold py-3 rounded-lg transition-colors duration-200">
            {product.pricing === "free" ? "Access Now" : "View Details"}
          </button>
        </div>
      </div>
    );
  };

  // Variation 3: Horizontal info bar below image
  const renderVariation3 = () => {
    const config = getStatusBadge();
    return (
      <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden border border-slate-200">
        <div className="relative h-48 bg-slate-200 overflow-hidden">
          <img src={product.imageUrl} alt={product.title} className="w-full h-full object-cover" />
        </div>

        {/* Info bar with status, category, and free badge */}
        <div className="bg-slate-50 px-4 py-3 flex flex-wrap items-center gap-2 border-b border-slate-200">
          {config && (
            <span className={`${config.bg} text-white px-3 py-1 rounded-full text-xs font-semibold`}>
              <span className="mr-1">{config.icon}</span>
              {config.text}
            </span>
          )}
          <span className="bg-white text-slate-700 px-3 py-1 rounded-full text-xs font-medium border border-slate-200">
            <Tag className="w-3 h-3 inline mr-1" />
            {product.category}
          </span>
          <div className="inline-flex bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-3 py-1 rounded-full text-xs font-semibold items-center gap-1">
            <Sparkles className="w-3 h-3" />
            {product.pricing === "free" ? "100% Free" : "Free Content"}
          </div>
        </div>

        <div className="p-5">
          <h3 className="text-xl font-bold text-slate-900 mb-2 line-clamp-2">
            {product.title}
          </h3>

          <p className="text-sm text-slate-600 mb-4 line-clamp-3 leading-relaxed">
            {product.description}
          </p>

          <div className="mb-4">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">Includes:</p>
            <div className="flex flex-wrap gap-2">
              {product.dataTypes.map((type, index) => (
                <div key={index} className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold ${getDataTypeStyle(type)}`}>
                  {getDataTypeIcon(type)}
                  <span>{type}</span>
                </div>
              ))}
            </div>
          </div>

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
                <div className="text-xs text-slate-500">Premium content available for purchase</div>
              </div>
            )}
          </div>

          <button className="w-full mt-4 bg-slate-900 hover:bg-slate-800 text-white font-semibold py-3 rounded-lg transition-colors duration-200">
            {product.pricing === "free" ? "Access Now" : "View Details"}
          </button>
        </div>
      </div>
    );
  };

  // Variation 4: Minimalist with badges on image
  const renderVariation4 = () => {
    const config = getStatusBadge();
    return (
      <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden border border-slate-200">
        <div className="relative h-48 bg-slate-200 overflow-hidden">
          <img src={product.imageUrl} alt={product.title} className="w-full h-full object-cover" />
          
          {/* Top badges */}
          {config && (
            <div className={`absolute top-3 left-3 ${config.bg} text-white px-3 py-1.5 rounded-full text-xs font-semibold shadow-lg`}>
              <span className="mr-1">{config.icon}</span>
              {config.text}
            </div>
          )}
          
          {/* Bottom badges row */}
          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
            <span className="bg-white/95 backdrop-blur-sm text-slate-700 px-3 py-1 rounded-full text-xs font-medium shadow-md">
              <Tag className="w-3 h-3 inline mr-1" />
              {product.category}
            </span>
            <div className="inline-flex bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-3 py-1.5 rounded-full text-xs font-semibold shadow-lg items-center gap-1">
              <Sparkles className="w-3 h-3" />
              {product.pricing === "free" ? "Free" : "Free Access"}
            </div>
          </div>
        </div>

        <div className="p-5">
          <h3 className="text-xl font-bold text-slate-900 mb-2 line-clamp-2">
            {product.title}
          </h3>

          <p className="text-sm text-slate-600 mb-4 line-clamp-3 leading-relaxed">
            {product.description}
          </p>

          <div className="mb-4">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">Includes:</p>
            <div className="flex flex-wrap gap-2">
              {product.dataTypes.map((type, index) => (
                <div key={index} className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold ${getDataTypeStyle(type)}`}>
                  {getDataTypeIcon(type)}
                  <span>{type}</span>
                </div>
              ))}
            </div>
          </div>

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
                <div className="text-xs text-slate-500">Premium content available for purchase</div>
              </div>
            )}
          </div>

          <button className="w-full mt-4 bg-slate-900 hover:bg-slate-800 text-white font-semibold py-3 rounded-lg transition-colors duration-200">
            {product.pricing === "free" ? "Access Now" : "View Details"}
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-900 mb-2 text-center">Product Card Layout Variations</h1>
        <p className="text-slate-600 text-center mb-8">Compare different arrangements of all elements</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          {/* Variation 1 */}
          <div>
            <div className="mb-4 bg-white rounded-lg p-3 border-2 border-blue-200">
              <h3 className="font-bold text-slate-900 mb-1">Variation 1: Category + Data Types Flow</h3>
              <p className="text-xs text-slate-600">Status ribbon → Category near title → Free badge with data types</p>
            </div>
            {renderVariation1()}
          </div>

          {/* Variation 2 */}
          <div>
            <div className="mb-4 bg-white rounded-lg p-3 border-2 border-purple-200">
              <h3 className="font-bold text-slate-900 mb-1">Variation 2: Compact Status Bar</h3>
              <p className="text-xs text-slate-600">Status bar with category → Free badge at top → Data types below</p>
            </div>
            {renderVariation2()}
          </div>

          {/* Variation 3 */}
          <div>
            <div className="mb-4 bg-white rounded-lg p-3 border-2 border-green-200">
              <h3 className="font-bold text-slate-900 mb-1">Variation 3: Horizontal Info Bar</h3>
              <p className="text-xs text-slate-600">All badges in one horizontal bar below image</p>
            </div>
            {renderVariation3()}
          </div>

          {/* Variation 4 */}
          <div>
            <div className="mb-4 bg-white rounded-lg p-3 border-2 border-orange-200">
              <h3 className="font-bold text-slate-900 mb-1">Variation 4: Minimalist with Image Badges</h3>
              <p className="text-xs text-slate-600">All key badges on image → Clean content area</p>
            </div>
            {renderVariation4()}
          </div>
        </div>

        {/* Demo Controls */}
        <div className="bg-white rounded-xl p-6 shadow-md border border-slate-200">
          <h4 className="text-sm font-semibold text-slate-900 mb-4">Customize All Variations:</h4>
          
          <div className="grid md:grid-cols-2 gap-6">
            {/* Pricing Variants */}
            <div>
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
    </div>
  );
};

export default ProductCard;