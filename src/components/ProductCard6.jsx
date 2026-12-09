import React, { useState } from "react";
import {
  FileText,
  Users,
  BookOpen,
  Tag,
  Video,
  GraduationCap,
  X,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

const ProductCard6 = () => {
  const [approachOption, setApproachOption] = useState("hover");
  const [isExpanded, setIsExpanded] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");

  const product = {
    title: "Topic title",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    category: "Category",
    contentType: "Case Study",
    format: "Mixed Media",
    skillLevel: "Beginner",
    dataTypes: ["Market Players", "Buying Guide", "Industry Report", "+2"],
    imageUrl:
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80",
  };

  // Approach 1: Show Less, Reveal More on Hover
  const renderHoverApproach = () => {
    return (
      <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group">
        <div className="relative h-48 bg-slate-200 overflow-hidden">
          <img
            src={product.imageUrl}
            alt={product.title}
            className="w-full h-full object-cover"
          />

          <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-md text-slate-800 px-3 py-1.5 rounded-lg text-xs font-bold shadow-lg">
            🚀 Coming soon
          </div>

          <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-md text-slate-800 px-3 py-1.5 rounded-full text-xs font-medium shadow-lg">
            {product.category}
          </div>
        </div>

        <div className="p-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="inline-flex items-center gap-1 bg-slate-100 text-slate-700 px-2 py-1 rounded text-xs font-semibold">
              <Tag className="w-3 h-3" />
              {product.contentType}
            </span>
            <span className="inline-flex items-center gap-1 bg-slate-100 text-slate-700 px-2 py-1 rounded text-xs font-semibold">
              <GraduationCap className="w-3 h-3" />
              {product.skillLevel}
            </span>
          </div>

          <h3 className="text-lg font-bold text-slate-900 mb-2 line-clamp-2">
            {product.title}
          </h3>
          <p className="text-sm text-slate-600 mb-3 line-clamp-1 group-hover:line-clamp-3 transition-all">
            {product.description}
          </p>

          {/* Hidden details - shown on hover */}
          <div className="max-h-0 overflow-hidden group-hover:max-h-40 transition-all duration-300">
            <div className="pt-3 border-t border-slate-200">
              <p className="text-xs font-semibold text-slate-500 mb-2">
                INCLUDES:
              </p>
              <div className="flex flex-wrap gap-1.5 mb-3">
                {product.dataTypes.map((type, index) => (
                  <span
                    key={index}
                    className="text-xs bg-slate-100 text-slate-700 px-2 py-1 rounded border border-slate-200"
                  >
                    {type}
                  </span>
                ))}
              </div>
              <p className="text-xs text-slate-500 flex items-center gap-1">
                <Video className="w-3 h-3" />
                Format: {product.format}
              </p>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-200 flex items-center justify-between mt-3">
            <span className="text-slate-900 text-lg font-bold">Free</span>
            <button className="bg-slate-800 text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-slate-700 transition-colors">
              View
            </button>
          </div>
        </div>
      </div>
    );
  };

  // Approach 2: Icons Only
  const renderIconsApproach = () => {
    return (
      <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden">
        <div className="relative h-48 bg-slate-200 overflow-hidden">
          <img
            src={product.imageUrl}
            alt={product.title}
            className="w-full h-full object-cover"
          />

          <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-md text-slate-800 px-3 py-1.5 rounded-lg text-xs font-bold shadow-lg">
            🚀 Coming soon
          </div>

          <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-md text-slate-800 px-3 py-1.5 rounded-full text-xs font-medium shadow-lg">
            {product.category}
          </div>
        </div>

        <div className="p-4">
          <div className="flex items-center gap-2 mb-3">
            <div
              className="flex items-center gap-1 text-slate-600"
              title="Case Study"
            >
              <Tag className="w-4 h-4" />
            </div>
            <div className="w-px h-4 bg-slate-300"></div>
            <div
              className="flex items-center gap-1 text-slate-600"
              title="Mixed Media"
            >
              <Video className="w-4 h-4" />
            </div>
            <div className="w-px h-4 bg-slate-300"></div>
            <div
              className="flex items-center gap-1 text-slate-600"
              title="Beginner Level"
            >
              <GraduationCap className="w-4 h-4" />
            </div>
          </div>

          <h3 className="text-lg font-bold text-slate-900 mb-2 line-clamp-2">
            {product.title}
          </h3>
          <p className="text-sm text-slate-600 mb-4 line-clamp-2">
            {product.description}
          </p>

          <div className="pt-3 border-t border-slate-200 flex items-center justify-between">
            <span className="text-slate-900 text-lg font-bold">Free</span>
            <button className="bg-slate-800 text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-slate-700 transition-colors">
              View Details
            </button>
          </div>
        </div>
      </div>
    );
  };

  // Approach 3: Collapse Description with Expand Button
  const renderCollapseApproach = () => {
    return (
      <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden">
        <div className="relative h-48 bg-slate-200 overflow-hidden">
          <img
            src={product.imageUrl}
            alt={product.title}
            className="w-full h-full object-cover"
          />

          <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-md text-slate-800 px-3 py-1.5 rounded-lg text-xs font-bold shadow-lg">
            🚀 Coming soon
          </div>

          <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-md text-slate-800 px-3 py-1.5 rounded-full text-xs font-medium shadow-lg">
            {product.category}
          </div>
        </div>

        <div className="p-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="inline-flex items-center gap-1 bg-slate-100 text-slate-700 px-2 py-1 rounded text-xs font-semibold">
              <Tag className="w-3 h-3" />
              {product.contentType}
            </span>
            <span className="inline-flex items-center gap-1 bg-slate-100 text-slate-700 px-2 py-1 rounded text-xs font-semibold">
              <GraduationCap className="w-3 h-3" />
              {product.skillLevel}
            </span>
          </div>

          <h3 className="text-lg font-bold text-slate-900 mb-2 line-clamp-2">
            {product.title}
          </h3>

          <p
            className={`text-sm text-slate-600 mb-2 ${
              isExpanded ? "" : "line-clamp-1"
            }`}
          >
            {product.description}
          </p>

          {isExpanded && (
            <div className="mb-3 space-y-2">
              <div>
                <p className="text-xs font-semibold text-slate-500 mb-1">
                  FORMAT:
                </p>
                <p className="text-xs text-slate-600">{product.format}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-500 mb-1">
                  INCLUDES:
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {product.dataTypes.map((type, index) => (
                    <span
                      key={index}
                      className="text-xs bg-slate-100 text-slate-700 px-2 py-1 rounded"
                    >
                      {type}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-xs text-slate-600 hover:text-slate-900 font-medium flex items-center gap-1 mb-3"
          >
            {isExpanded ? (
              <>
                Show less <ChevronUp className="w-3 h-3" />
              </>
            ) : (
              <>
                Show more <ChevronDown className="w-3 h-3" />
              </>
            )}
          </button>

          <div className="pt-3 border-t border-slate-200 flex items-center justify-between">
            <span className="text-slate-900 text-lg font-bold">Free</span>
            <button className="bg-slate-800 text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-slate-700 transition-colors">
              View Details
            </button>
          </div>
        </div>
      </div>
    );
  };

  // Approach 4: Minimal - Keep Only 3-4 Most Important Fields
  const renderMinimalApproach = () => {
    return (
      <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden">
        <div className="relative h-48 bg-slate-200 overflow-hidden">
          <img
            src={product.imageUrl}
            alt={product.title}
            className="w-full h-full object-cover"
          />

          <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-md text-slate-800 px-3 py-1.5 rounded-lg text-xs font-bold shadow-lg">
            🚀 Coming soon
          </div>

          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
            <div className="bg-white/90 backdrop-blur-md text-slate-800 px-3 py-1.5 rounded-full text-xs font-medium shadow-lg">
              {product.category}
            </div>
            <div className="bg-slate-800 text-white px-3 py-1.5 rounded-full text-xs font-bold shadow-lg">
              Free
            </div>
          </div>
        </div>

        <div className="p-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="inline-flex items-center gap-1 bg-slate-100 text-slate-700 px-2 py-1 rounded text-xs font-semibold">
              {product.contentType}
            </span>
            <span className="inline-flex items-center gap-1 bg-slate-100 text-slate-700 px-2 py-1 rounded text-xs font-semibold">
              {product.skillLevel}
            </span>
          </div>

          <h3 className="text-lg font-bold text-slate-900 mb-2 line-clamp-2">
            {product.title}
          </h3>
          <p className="text-sm text-slate-600 mb-4 line-clamp-2">
            {product.description}
          </p>

          <button className="w-full bg-slate-800 text-white text-sm font-semibold py-2.5 rounded-lg hover:bg-slate-700 transition-colors">
            View Details
          </button>
        </div>
      </div>
    );
  };

  // Approach 5: Tabbed Content
  const renderTabbedApproach = () => {
    return (
      <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden">
        <div className="relative h-48 bg-slate-200 overflow-hidden">
          <img
            src={product.imageUrl}
            alt={product.title}
            className="w-full h-full object-cover"
          />

          <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-md text-slate-800 px-3 py-1.5 rounded-lg text-xs font-bold shadow-lg">
            🚀 Coming soon
          </div>

          <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-md text-slate-800 px-3 py-1.5 rounded-full text-xs font-medium shadow-lg">
            {product.category}
          </div>
        </div>

        <div className="p-4">
          <h3 className="text-lg font-bold text-slate-900 mb-3 line-clamp-2">
            {product.title}
          </h3>

          {/* Tabs */}
          <div className="flex gap-1 mb-3 border-b border-slate-200">
            <button
              onClick={() => setActiveTab("overview")}
              className={`px-3 py-1.5 text-xs font-semibold transition-colors ${
                activeTab === "overview"
                  ? "text-slate-900 border-b-2 border-slate-900"
                  : "text-slate-500 hover:text-slate-700"
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => setActiveTab("details")}
              className={`px-3 py-1.5 text-xs font-semibold transition-colors ${
                activeTab === "details"
                  ? "text-slate-900 border-b-2 border-slate-900"
                  : "text-slate-500 hover:text-slate-700"
              }`}
            >
              Details
            </button>
          </div>

          {/* Tab Content */}
          {activeTab === "overview" ? (
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="inline-flex items-center gap-1 bg-slate-100 text-slate-700 px-2 py-1 rounded text-xs font-semibold">
                  <Tag className="w-3 h-3" />
                  {product.contentType}
                </span>
                <span className="inline-flex items-center gap-1 bg-slate-100 text-slate-700 px-2 py-1 rounded text-xs font-semibold">
                  <GraduationCap className="w-3 h-3" />
                  {product.skillLevel}
                </span>
              </div>
              <p className="text-sm text-slate-600 mb-4 line-clamp-3">
                {product.description}
              </p>
            </div>
          ) : (
            <div>
              <div className="mb-3">
                <p className="text-xs font-semibold text-slate-500 mb-1">
                  FORMAT:
                </p>
                <p className="text-sm text-slate-700">{product.format}</p>
              </div>
              <div className="mb-3">
                <p className="text-xs font-semibold text-slate-500 mb-2">
                  INCLUDES:
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {product.dataTypes.map((type, index) => (
                    <span
                      key={index}
                      className="text-xs bg-slate-100 text-slate-700 px-2 py-1 rounded"
                    >
                      {type}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          <div className="pt-3 border-t border-slate-200 flex items-center justify-between">
            <span className="text-slate-900 text-lg font-bold">Free</span>
            <button className="bg-slate-800 text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-slate-700 transition-colors">
              View Details
            </button>
          </div>
        </div>
      </div>
    );
  };

  // Approach 6: Modal on Click
  const renderModalApproach = () => {
    return (
      <>
        <div
          className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden cursor-pointer"
          onClick={() => setShowModal(true)}
        >
          <div className="relative h-48 bg-slate-200 overflow-hidden">
            <img
              src={product.imageUrl}
              alt={product.title}
              className="w-full h-full object-cover"
            />

            <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-md text-slate-800 px-3 py-1.5 rounded-lg text-xs font-bold shadow-lg">
              🚀 Coming soon
            </div>

            <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-md text-slate-800 px-3 py-1.5 rounded-full text-xs font-medium shadow-lg">
              {product.category}
            </div>
          </div>

          <div className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <span className="inline-flex items-center gap-1 bg-slate-100 text-slate-700 px-2 py-1 rounded text-xs font-semibold">
                {product.contentType}
              </span>
              <span className="inline-flex items-center gap-1 bg-slate-100 text-slate-700 px-2 py-1 rounded text-xs font-semibold">
                {product.skillLevel}
              </span>
            </div>

            <h3 className="text-lg font-bold text-slate-900 mb-2 line-clamp-2">
              {product.title}
            </h3>
            <p className="text-sm text-slate-600 mb-4 line-clamp-2">
              {product.description}
            </p>

            <div className="flex items-center justify-between">
              <span className="text-slate-900 text-lg font-bold">Free</span>
              <span className="text-xs text-slate-500">Click for details</span>
            </div>
          </div>
        </div>

        {/* Modal */}
        {showModal && (
          <div
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            onClick={() => setShowModal(false)}
          >
            <div
              className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="sticky top-0 bg-white border-b border-slate-200 p-4 flex items-center justify-between">
                <h2 className="text-xl font-bold text-slate-900">
                  Product Details
                </h2>
                <button
                  onClick={() => setShowModal(false)}
                  className="text-slate-500 hover:text-slate-900"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6">
                <img
                  src={product.imageUrl}
                  alt={product.title}
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />

                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="bg-slate-800 text-white px-3 py-1.5 rounded-lg text-xs font-bold">
                    🚀 Coming soon
                  </span>
                  <span className="bg-slate-100 text-slate-700 px-3 py-1.5 rounded-full text-xs font-medium">
                    {product.category}
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-slate-900 mb-3">
                  {product.title}
                </h3>

                <div className="grid grid-cols-3 gap-3 mb-4">
                  <div>
                    <p className="text-xs text-slate-500 mb-1">TYPE</p>
                    <p className="text-sm font-semibold text-slate-700">
                      {product.contentType}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 mb-1">FORMAT</p>
                    <p className="text-sm font-semibold text-slate-700">
                      {product.format}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 mb-1">LEVEL</p>
                    <p className="text-sm font-semibold text-slate-700">
                      {product.skillLevel}
                    </p>
                  </div>
                </div>

                <p className="text-sm text-slate-600 mb-4 leading-relaxed">
                  {product.description}
                </p>

                <div className="mb-6">
                  <p className="text-sm font-semibold text-slate-900 mb-2">
                    Includes:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {product.dataTypes.map((type, index) => (
                      <span
                        key={index}
                        className="bg-slate-100 text-slate-700 px-3 py-2 rounded text-sm font-medium border border-slate-200"
                      >
                        {type}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200 flex items-center justify-between mb-4">
                  <span className="text-slate-600 text-sm font-medium">
                    Full Access
                  </span>
                  <span className="text-slate-900 text-2xl font-bold">
                    Free
                  </span>
                </div>

                <button className="w-full bg-slate-800 text-white font-semibold py-3 rounded-lg hover:bg-slate-700 transition-colors">
                  Access Now
                </button>
              </div>
            </div>
          </div>
        )}
      </>
    );
  };

  const renderSelectedApproach = () => {
    switch (approachOption) {
      case "hover":
        return renderHoverApproach();
      case "icons":
        return renderIconsApproach();
      case "collapse":
        return renderCollapseApproach();
      case "minimal":
        return renderMinimalApproach();
      case "tabbed":
        return renderTabbedApproach();
      case "modal":
        return renderModalApproach();
      default:
        return renderHoverApproach();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-900 mb-2 text-center">
          Browseable Card Approaches
        </h1>
        <p className="text-slate-600 text-center mb-8">
          Optimized for multiple cards on screen
        </p>

        <div className="bg-white rounded-xl p-6 shadow-lg mb-8 border border-slate-200">
          <h4 className="text-sm font-semibold text-slate-900 mb-4">
            Choose Approach:
          </h4>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            <button
              onClick={() => setApproachOption("hover")}
              className={`p-4 rounded-lg border-2 text-left transition-all ${
                approachOption === "hover"
                  ? "bg-blue-50 border-blue-500"
                  : "bg-white border-slate-200 hover:border-blue-300"
              }`}
            >
              <p className="text-sm font-bold text-slate-900 mb-1">
                Hover Reveal
              </p>
              <p className="text-xs text-slate-600">Show details on hover</p>
            </button>

            <button
              onClick={() => setApproachOption("icons")}
              className={`p-4 rounded-lg border-2 text-left transition-all ${
                approachOption === "icons"
                  ? "bg-blue-50 border-blue-500"
                  : "bg-white border-slate-200 hover:border-blue-300"
              }`}
            >
              <p className="text-sm font-bold text-slate-900 mb-1">
                Icons Only
              </p>
              <p className="text-xs text-slate-600">Minimal with tooltips</p>
            </button>

            <button
              onClick={() => setApproachOption("collapse")}
              className={`p-4 rounded-lg border-2 text-left transition-all ${
                approachOption === "collapse"
                  ? "bg-blue-50 border-blue-500"
                  : "bg-white border-slate-200 hover:border-blue-300"
              }`}
            >
              <p className="text-sm font-bold text-slate-900 mb-1">
                Expandable
              </p>
              <p className="text-xs text-slate-600">Show more button</p>
            </button>

            <button
              onClick={() => setApproachOption("minimal")}
              className={`p-4 rounded-lg border-2 text-left transition-all ${
                approachOption === "minimal"
                  ? "bg-blue-50 border-blue-500"
                  : "bg-white border-slate-200 hover:border-blue-300"
              }`}
            >
              <p className="text-sm font-bold text-slate-900 mb-1">Minimal</p>
              <p className="text-xs text-slate-600">Only essentials</p>
            </button>

            <button
              onClick={() => setApproachOption("tabbed")}
              className={`p-4 rounded-lg border-2 text-left transition-all ${
                approachOption === "tabbed"
                  ? "bg-blue-50 border-blue-500"
                  : "bg-white border-slate-200 hover:border-blue-300"
              }`}
            >
              <p className="text-sm font-bold text-slate-900 mb-1">Tabbed</p>
              <p className="text-xs text-slate-600">Overview/Details tabs</p>
            </button>

            <button
              onClick={() => setApproachOption("modal")}
              className={`p-4 rounded-lg border-2 text-left transition-all ${
                approachOption === "modal"
                  ? "bg-blue-50 border-blue-500"
                  : "bg-white border-slate-200 hover:border-blue-300"
              }`}
            >
              <p className="text-sm font-bold text-slate-900 mb-1">Modal</p>
              <p className="text-xs text-slate-600">Click for full details</p>
            </button>
          </div>
        </div>

        <div className="max-w-sm mx-auto">{renderSelectedApproach()}</div>

        <div className="bg-white rounded-xl p-6 shadow-lg mt-8 border border-slate-200">
          <h4 className="text-sm font-semibold text-slate-900 mb-4">
            Approach Comparison:
          </h4>
          <div className="grid md:grid-cols-2 gap-4 text-sm">
            <div className="p-3 bg-slate-50 rounded-lg">
              <p className="font-semibold text-slate-900 mb-1">
                ✨ Hover Reveal (Recommended)
              </p>
              <p className="text-xs text-slate-600">
                Clean by default, full info on hover. Best for desktop browsing.
              </p>
            </div>
            <div className="p-3 bg-slate-50 rounded-lg">
              <p className="font-semibold text-slate-900 mb-1">🎯 Icons Only</p>
              <p className="text-xs text-slate-600">
                Most compact. Uses tooltips. Great for dense grids.
              </p>
            </div>
            <div className="p-3 bg-slate-50 rounded-lg">
              <p className="font-semibold text-slate-900 mb-1">📋 Expandable</p>
              <p className="text-xs text-slate-600">
                User controls detail level. Good for mobile.
              </p>
            </div>
            <div className="p-3 bg-slate-50 rounded-lg">
              <p className="font-semibold text-slate-900 mb-1">⚡ Minimal</p>
              <p className="text-xs text-slate-600">
                Fastest to scan. Shows only critical info.
              </p>
            </div>
            <div className="p-3 bg-slate-50 rounded-lg">
              <p className="font-semibold text-slate-900 mb-1">📑 Tabbed</p>
              <p className="text-xs text-slate-600">
                Organized sections. Slightly more complex.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard6;