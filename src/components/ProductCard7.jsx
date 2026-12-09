import React, { useState } from "react";
import {
  FileText,
  Users,
  BookOpen,
  Tag,
  Video,
  FileCode,
  GraduationCap,
  TrendingUp,
  Award,
} from "lucide-react";

const ProductCard7 = () => {
  const [layoutOption, setLayoutOption] = useState("1");

  const product = {
    title: "Topic title",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    category: "Category",
    contentType: "Case Study",
    format: "Mixed Media",
    skillLevel: "Beginner",
    dataTypes: ["Market Players", "Buying Guide"],
    imageUrl:
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80",
  };

  const getDataTypeIcon = (type) => {
    switch (type) {
      case "Market Players":
        return <Users className="w-4 h-4" />;
      case "Buying Guide":
        return <BookOpen className="w-4 h-4" />;
      case "Industry Report":
        return <FileText className="w-4 h-4" />;
      default:
        return <FileText className="w-4 h-4" />;
    }
  };

  // Layout 1: Three badges in row, then content
  const renderLayout1 = () => {
    return (
      <div className="bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-shadow duration-300 overflow-hidden">
        <div className="relative h-64 bg-slate-200 overflow-hidden">
          <img
            src={product.imageUrl}
            alt={product.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md text-slate-800 px-4 py-2 rounded-lg text-sm font-bold shadow-lg border border-white/20">
            🚀 Coming soon
          </div>
        </div>

        <div className="p-6">
          <div className="flex flex-wrap gap-1.5 mb-4">
            <span className="inline-flex items-center gap-1.5 bg-slate-100 text-slate-700 px-3 py-1.5 rounded-full text-xs font-semibold border border-slate-200">
              <Tag className="w-3.5 h-3.5" />
              {product.contentType}
            </span>
            <span className="inline-flex items-center gap-1.5 bg-slate-100 text-slate-700 px-3 py-1.5 rounded-full text-xs font-semibold border border-slate-200">
              <Video className="w-3.5 h-3.5" />
              {/* {product.format} */}
              Buying Guidance
            </span>
            <span className="inline-flex items-center gap-1.5 bg-slate-100 text-slate-700 px-3 py-1.5 rounded-full text-xs font-semibold border border-slate-200">
              <GraduationCap className="w-3.5 h-3.5" />
              {/* {product.skillLevel} */}
              Industry Report
            </span>
          </div>

          <h3 className="text-2xl font-bold text-left text-slate-900 mb-3">
            {product.title}
          </h3>
          <p className="text-sm text-slate-600 text-left mb-6 leading-relaxed">
            {product.description}
          </p>

          <div className="mb-6">
            <p className="text-xs font-semibold text-left text-slate-500 uppercase tracking-wide mb-3">
              FORMAT:
            </p>
            <div className="flex flex-wrap gap-2">
              <div className="flex items-center gap-4 mb-4 text-slate-600">
                <div
                  className="flex items-center gap-1.5 group cursor-help"
                  title="Content Type"
                >
                  <Tag className="w-4 h-4" />
                  <span className="text-xs font-medium">
                    {product.contentType}
                  </span>
                </div>
                <div className="w-px h-4 bg-slate-300"></div>
                <div
                  className="flex items-center gap-1.5 group cursor-help"
                  title="Format"
                >
                  <Video className="w-4 h-4" />
                  <span className="text-xs font-medium">{product.format}</span>
                </div>
                <div className="w-px h-4 bg-slate-300"></div>
                <div
                  className="flex items-center gap-1.5 group cursor-help"
                  title="Skill Level"
                >
                  <GraduationCap className="w-4 h-4" />
                  <span className="text-xs font-medium">
                    {product.skillLevel}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
            <span className="text-slate-600 text-sm font-medium">
              Full Access
            </span>
            <span className="text-slate-900 text-xl font-bold">Free</span>
          </div>

          <button className="w-full mt-4 bg-white border-2 border-slate-300 text-slate-700 font-semibold py-3 rounded-lg transition-all duration-200 hover:border-slate-900 hover:bg-slate-50 shadow-sm">
            View Details
          </button>
        </div>
      </div>
    );
  };

  // Layout 2: Info bar below image with all metadata
  const renderLayout2 = () => {
    return (
      <div className="bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-shadow duration-300 overflow-hidden">
        <div className="relative h-64 bg-slate-200 overflow-hidden">
          <img
            src={product.imageUrl}
            alt={product.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md text-slate-800 px-4 py-2 rounded-lg text-sm font-bold shadow-lg border border-white/20">
            🚀 Coming soon
          </div>
        </div>

        <div className="bg-slate-50 px-4 py-3 border-b border-slate-200">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="inline-flex items-center gap-1 bg-white text-slate-700 px-2.5 py-1 rounded-full font-semibold border border-slate-200">
              <Tag className="w-3 h-3" />
              {product.category}
            </span>
            <span className="text-slate-300">•</span>
            <span className="inline-flex items-center gap-1 text-slate-600 font-medium">
              <Tag className="w-3 h-3" />
              {product.contentType}
            </span>
            <span className="text-slate-300">•</span>
            <span className="inline-flex items-center gap-1 text-slate-600 font-medium">
              <Video className="w-3 h-3" />
              {product.format}
            </span>
            <span className="text-slate-300">•</span>
            <span className="inline-flex items-center gap-1 text-slate-600 font-medium">
              <GraduationCap className="w-3 h-3" />
              {product.skillLevel}
            </span>
          </div>
        </div>

        <div className="p-6">
          <h3 className="text-2xl font-bold text-slate-900 mb-3">
            {product.title}
          </h3>
          <p className="text-sm text-slate-600 mb-6 leading-relaxed">
            {product.description}
          </p>

          <div className="mb-6">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-3">
              INCLUDES:
            </p>
            <div className="flex flex-wrap gap-2">
              {product.dataTypes.map((type, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 bg-slate-100 text-slate-700 px-3 py-2 rounded text-sm font-medium border border-slate-200"
                >
                  {getDataTypeIcon(type)}
                  <span>{type}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
            <span className="text-slate-600 text-sm font-medium">
              Full Access
            </span>
            <span className="text-slate-900 text-xl font-bold">Free</span>
          </div>

          <button className="w-full mt-4 bg-slate-600 text-white font-semibold py-3 rounded-lg transition-all duration-200 hover:bg-slate-700">
            View Details
          </button>
        </div>
      </div>
    );
  };

  // Layout 3: Badges with labels in separate sections
  const renderLayout3 = () => {
    return (
      <div className="bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-shadow duration-300 overflow-hidden">
        <div className="relative h-64 bg-slate-200 overflow-hidden">
          <img
            src={product.imageUrl}
            alt={product.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md text-slate-800 px-4 py-2 rounded-lg text-sm font-bold shadow-lg border border-white/20">
            🚀 Coming soon
          </div>
          <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-md text-slate-800 px-4 py-2 rounded-full text-sm font-medium shadow-lg border border-white/20">
            {product.category}
          </div>
        </div>

        <div className="p-6">
          <h3 className="text-2xl font-bold text-slate-900 mb-3">
            {product.title}
          </h3>
          <p className="text-sm text-slate-600 mb-5 leading-relaxed">
            {product.description}
          </p>

          <div className="grid grid-cols-3 gap-3 mb-5">
            <div className="text-center">
              <p className="text-xs text-slate-500 mb-1 font-medium">TYPE</p>
              <span className="inline-flex items-center gap-1 bg-slate-100 text-slate-700 px-2.5 py-1.5 rounded text-xs font-semibold border border-slate-200">
                <Tag className="w-3 h-3" />
                {product.contentType}
              </span>
            </div>
            <div className="text-center">
              <p className="text-xs text-slate-500 mb-1 font-medium">FORMAT</p>
              <span className="inline-flex items-center gap-1 bg-slate-100 text-slate-700 px-2.5 py-1.5 rounded text-xs font-semibold border border-slate-200">
                <Video className="w-3 h-3" />
                {product.format}
              </span>
            </div>
            <div className="text-center">
              <p className="text-xs text-slate-500 mb-1 font-medium">LEVEL</p>
              <span className="inline-flex items-center gap-1 bg-slate-100 text-slate-700 px-2.5 py-1.5 rounded text-xs font-semibold border border-slate-200">
                <GraduationCap className="w-3 h-3" />
                {product.skillLevel}
              </span>
            </div>
          </div>

          <div className="mb-6">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-3">
              INCLUDES:
            </p>
            <div className="flex flex-wrap gap-2">
              {product.dataTypes.map((type, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 bg-slate-100 text-slate-700 px-3 py-2 rounded text-sm font-medium border border-slate-200"
                >
                  {getDataTypeIcon(type)}
                  <span>{type}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
            <span className="text-slate-600 text-sm font-medium">
              Full Access
            </span>
            <span className="text-slate-900 text-xl font-bold">Free</span>
          </div>

          <button className="w-full mt-4 bg-white border-2 border-slate-300 text-slate-700 font-semibold py-3 rounded-lg transition-all duration-200 hover:border-slate-900 hover:bg-slate-50 shadow-sm">
            View Details
          </button>
        </div>
      </div>
    );
  };

  // Layout 4: Sidebar style with metadata on left
  const renderLayout4 = () => {
    return (
      <div className="bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-shadow duration-300 overflow-hidden">
        <div className="relative h-64 bg-slate-200 overflow-hidden">
          <img
            src={product.imageUrl}
            alt={product.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md text-slate-800 px-4 py-2 rounded-lg text-sm font-bold shadow-lg border border-white/20">
            🚀 Coming soon
          </div>
          <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-md text-slate-800 px-4 py-2 rounded-full text-sm font-medium shadow-lg border border-white/20">
            {product.category}
          </div>
        </div>

        <div className="p-6">
          <div className="flex gap-4 mb-4">
            <div className="flex-shrink-0 space-y-2">
              <div className="bg-slate-100 px-3 py-2 rounded-lg border border-slate-200">
                <p className="text-xs text-slate-500 font-medium mb-1">TYPE</p>
                <p className="text-xs font-semibold text-slate-700 flex items-center gap-1">
                  <Tag className="w-3 h-3" />
                  {product.contentType}
                </p>
              </div>
              <div className="bg-slate-100 px-3 py-2 rounded-lg border border-slate-200">
                <p className="text-xs text-slate-500 font-medium mb-1">
                  FORMAT
                </p>
                <p className="text-xs font-semibold text-slate-700 flex items-center gap-1">
                  <Video className="w-3 h-3" />
                  {product.format}
                </p>
              </div>
              <div className="bg-slate-100 px-3 py-2 rounded-lg border border-slate-200">
                <p className="text-xs text-slate-500 font-medium mb-1">LEVEL</p>
                <p className="text-xs font-semibold text-slate-700 flex items-center gap-1">
                  <GraduationCap className="w-3 h-3" />
                  {product.skillLevel}
                </p>
              </div>
            </div>

            <div className="flex-1">
              <h3 className="text-xl font-bold text-slate-900 mb-2">
                {product.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {product.description}
              </p>
            </div>
          </div>

          <div className="mb-6">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-3">
              INCLUDES:
            </p>
            <div className="flex flex-wrap gap-2">
              {product.dataTypes.map((type, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 bg-slate-100 text-slate-700 px-3 py-2 rounded text-sm font-medium border border-slate-200"
                >
                  {getDataTypeIcon(type)}
                  <span>{type}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
            <span className="text-slate-600 text-sm font-medium">
              Full Access
            </span>
            <span className="text-slate-900 text-xl font-bold">Free</span>
          </div>

          <button className="w-full mt-4 bg-slate-600 text-white font-semibold py-3 rounded-lg transition-all duration-200 hover:bg-slate-700">
            View Details
          </button>
        </div>
      </div>
    );
  };

  // Layout 5: Compact with colored tags
  const renderLayout5 = () => {
    return (
      <div className="bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-shadow duration-300 overflow-hidden border border-slate-200">
        <div className="relative h-64 bg-slate-200 overflow-hidden">
          <img
            src={product.imageUrl}
            alt={product.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute top-4 right-4 bg-slate-800 text-white px-3 py-1.5 rounded text-sm font-bold shadow-lg">
            🚀 Coming soon
          </div>
          <div className="absolute bottom-4 left-4 right-4">
            <div className="bg-white/95 backdrop-blur-sm rounded-lg p-3 shadow-xl border border-white/20">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-slate-500">
                  {product.category}
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                <span className="inline-flex items-center gap-1 bg-blue-100 text-blue-700 px-2 py-0.5 rounded text-xs font-semibold">
                  <Tag className="w-3 h-3" />
                  {product.contentType}
                </span>
                <span className="inline-flex items-center gap-1 bg-purple-100 text-purple-700 px-2 py-0.5 rounded text-xs font-semibold">
                  <Video className="w-3 h-3" />
                  {product.format}
                </span>
                <span className="inline-flex items-center gap-1 bg-green-100 text-green-700 px-2 py-0.5 rounded text-xs font-semibold">
                  <GraduationCap className="w-3 h-3" />
                  {product.skillLevel}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6">
          <h3 className="text-2xl font-bold text-slate-900 mb-3">
            {product.title}
          </h3>
          <p className="text-sm text-slate-600 mb-6 leading-relaxed">
            {product.description}
          </p>

          <div className="mb-6">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-3">
              INCLUDES:
            </p>
            <div className="flex flex-wrap gap-2">
              {product.dataTypes.map((type, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 bg-slate-100 text-slate-700 px-3 py-2 rounded text-sm font-medium border border-slate-200"
                >
                  {getDataTypeIcon(type)}
                  <span>{type}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
            <span className="text-slate-600 text-sm font-medium">
              Full Access
            </span>
            <span className="text-slate-900 text-xl font-bold">Free</span>
          </div>

          <button className="w-full mt-4 bg-slate-800 text-white font-semibold py-3 rounded-lg transition-all duration-200 hover:bg-slate-700">
            View Details
          </button>
        </div>
      </div>
    );
  };

  // Layout 6: Minimal with icons only
  const renderLayout6 = () => {
    return (
      <div className="bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-shadow duration-300 overflow-hidden">
        <div className="relative h-64 bg-slate-200 overflow-hidden">
          <img
            src={product.imageUrl}
            alt={product.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md text-slate-800 px-4 py-2 rounded-lg text-sm font-bold shadow-lg border border-white/20">
            🚀 Coming soon
          </div>
        </div>

        <div className="p-4">
          <div className="flex items-center gap-4 mb-4 text-slate-600">
            <div
              className="flex items-center gap-1.5 group cursor-help"
              title="Content Type"
            >
              <Tag className="w-4 h-4" />
              <span className="text-xs font-medium">{product.contentType}</span>
            </div>
            <div className="w-px h-4 bg-slate-300"></div>
            <div
              className="flex items-center gap-1.5 group cursor-help"
              title="Format"
            >
              <Video className="w-4 h-4" />
              <span className="text-xs font-medium">{product.format}</span>
            </div>
            <div className="w-px h-4 bg-slate-300"></div>
            <div
              className="flex items-center gap-1.5 group cursor-help"
              title="Skill Level"
            >
              <GraduationCap className="w-4 h-4" />
              <span className="text-xs font-medium">{product.skillLevel}</span>
            </div>
          </div>

          <h3 className="text-2xl text-left font-bold text-slate-900 mb-3">
            {product.title}
          </h3>
          <p className="text-sm text-left text-slate-600 mb-6 leading-relaxed">
            {product.description}
          </p>

       

          <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
            <span className="text-slate-600 text-sm font-medium">
              Full Access
            </span>
            <span className="text-slate-900 text-xl font-bold">Free</span>
          </div>

          <button className="w-full bg-slate-200 mt-4 border-slate-300 text-slate-700 font-semibold py-3 rounded-lg transition-all duration-200 hover:border-slate-900 hover:bg-slate-50 shadow-sm">
            View Details
          </button>
        </div>
      </div>
    );
  };

  const renderSelectedLayout = () => {
    switch (layoutOption) {
      case "1":
        return renderLayout1();
      case "2":
        return renderLayout2();
      case "3":
        return renderLayout3();
      case "4":
        return renderLayout4();
      case "5":
        return renderLayout5();
      case "6":
        return renderLayout6();
      default:
        return renderLayout1();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-900 mb-2 text-center">
          Layout Comparison
        </h1>
        <p className="text-slate-600 text-center mb-8">
          6 different ways to display all product information
        </p>

        <div className="bg-white rounded-xl p-6 shadow-lg mb-8 border border-slate-200">
          <h4 className="text-sm font-semibold text-slate-900 mb-4">
            Choose Layout:
          </h4>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            <button
              onClick={() => setLayoutOption("1")}
              className={`p-4 rounded-lg border-2 text-left transition-all ${
                layoutOption === "1"
                  ? "bg-blue-50 border-blue-500"
                  : "bg-white border-slate-200 hover:border-blue-300"
              }`}
            >
              <p className="text-sm font-bold text-slate-900 mb-1">Layout 1</p>
              <p className="text-xs text-slate-600">Three badges in row</p>
            </button>

            <button
              onClick={() => setLayoutOption("2")}
              className={`p-4 rounded-lg border-2 text-left transition-all ${
                layoutOption === "2"
                  ? "bg-blue-50 border-blue-500"
                  : "bg-white border-slate-200 hover:border-blue-300"
              }`}
            >
              <p className="text-sm font-bold text-slate-900 mb-1">Layout 2</p>
              <p className="text-xs text-slate-600">Info bar below image</p>
            </button>

            <button
              onClick={() => setLayoutOption("3")}
              className={`p-4 rounded-lg border-2 text-left transition-all ${
                layoutOption === "3"
                  ? "bg-blue-50 border-blue-500"
                  : "bg-white border-slate-200 hover:border-blue-300"
              }`}
            >
              <p className="text-sm font-bold text-slate-900 mb-1">Layout 3</p>
              <p className="text-xs text-slate-600">Grid with labels</p>
            </button>

            <button
              onClick={() => setLayoutOption("4")}
              className={`p-4 rounded-lg border-2 text-left transition-all ${
                layoutOption === "4"
                  ? "bg-blue-50 border-blue-500"
                  : "bg-white border-slate-200 hover:border-blue-300"
              }`}
            >
              <p className="text-sm font-bold text-slate-900 mb-1">Layout 4</p>
              <p className="text-xs text-slate-600">Sidebar style</p>
            </button>

            <button
              onClick={() => setLayoutOption("5")}
              className={`p-4 rounded-lg border-2 text-left transition-all ${
                layoutOption === "5"
                  ? "bg-blue-50 border-blue-500"
                  : "bg-white border-slate-200 hover:border-blue-300"
              }`}
            >
              <p className="text-sm font-bold text-slate-900 mb-1">Layout 5</p>
              <p className="text-xs text-slate-600">Colored tags on image</p>
            </button>

            <button
              onClick={() => setLayoutOption("6")}
              className={`p-4 rounded-lg border-2 text-left transition-all ${
                layoutOption === "6"
                  ? "bg-blue-50 border-blue-500"
                  : "bg-white border-slate-200 hover:border-blue-300"
              }`}
            >
              <p className="text-sm font-bold text-slate-900 mb-1">Layout 6</p>
              <p className="text-xs text-slate-600">Minimal with dividers</p>
            </button>
          </div>
        </div>

        <div className="max-w-md mx-auto">{renderSelectedLayout()}</div>
      </div>
    </div>
  );
};

export default ProductCard7;
