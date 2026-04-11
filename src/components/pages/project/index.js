/* eslint-disable */
"use client";
import React, { useState, useEffect } from "react";
import projectList from "./projectList.json";
import { FilterProject } from "./FilterProject";
import Projects from "./projects";
import { Input } from "@/components/ui/input";
import { HiViewGrid, HiViewList } from "react-icons/hi";
import { Search, Info } from "lucide-react";
import { motion } from "framer-motion";

export default function ProjectPage() {
  const [initialItems, setInitialItems] = useState([]);
  const [items, setItems] = useState([]);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedTypes, setSelectedTypes] = useState([]);
  const [isGridView, setIsGridView] = useState(true);

  useEffect(() => {
    const list = [...projectList].sort((b, a) => a.id - b.id);
    setInitialItems(list);

    // Load view preference from localStorage if available
    const savedView = localStorage.getItem("viewMode");
    if (savedView) {
      setIsGridView(savedView === "grid");
    }
  }, []);

  const toggleView = (view) => {
    setIsGridView(view);
    localStorage.setItem("viewMode", view ? "grid" : "list");
  };

  useEffect(() => {
    let filteredItems = initialItems;

    if (searchTerm !== "") {
      filteredItems = filteredItems.filter(
        (project) =>
          project?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          project?.description?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedCategories.length > 0) {
      filteredItems = filteredItems.filter((project) =>
        selectedCategories.some((category) => project?.category?.includes(category))
      );
    }

    if (selectedTypes.includes("associated")) {
      filteredItems = filteredItems.filter((project) => project.worked_company_id);
    }
    if (selectedTypes.includes("personal")) {
      filteredItems = filteredItems.filter((project) => !project.worked_company_id);
    }

    setItems(filteredItems);
  }, [searchTerm, selectedCategories, selectedTypes, initialItems]);

  const filterProps = {
    selectedCategories,
    setSelectedCategories,
    selectedTypes,
    setSelectedTypes,
  };

  return (
    <div className="containerCustom gap mt-6 min-h-[70vh]">
      
      {/* Controls Bar: Search, Filter, Layout Toggle */}
      <div className="flex flex-col lg:flex-row items-center justify-between gap-4 mb-10 p-3 rounded-xl bg-white dark:bg-[#1e293b] border border-gray-100 dark:border-gray-800 shadow-sm">
        
        <div className="flex-1 w-full relative flex items-center gap-3">
          <div className="flex-1 relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 group-focus-within:text-blue-500 transition-colors" />
            <Input
              type="text"
              placeholder="Search by project name or description..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-11 pr-4 py-5 rounded-lg bg-gray-50 dark:bg-[#0f172a] border-gray-200 dark:border-gray-700 focus-visible:ring-1 focus-visible:ring-blue-500 placeholder:text-gray-400 dark:placeholder:text-gray-500 text-sm dark:text-gray-200"
            />
          </div>
          
          {/* Project count badge (Hidden on smallest screens to save space) */}
          <div className="hidden md:inline-flex items-center shrink-0 gap-2 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 px-4 py-2 rounded-lg font-medium text-sm border border-blue-100 dark:border-blue-800/30 h-full">
            <Info className="w-4 h-4" />
            {items.length} {items.length === 1 ? "Project" : "Projects"}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto">
          <FilterProject {...filterProps} itemsLength={items.length} />

          <div className="flex items-center gap-1 bg-gray-50 dark:bg-[#0f172a] p-1 rounded-lg border border-gray-200 dark:border-gray-700">
            <button
              title="Grid View"
              onClick={() => toggleView(true)}
              className={`p-2 rounded-md transition-all duration-200 ${
                isGridView
                  ? "bg-white dark:bg-[#1e293b] text-blue-600 dark:text-blue-400 shadow-sm"
                  : "text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
              }`}
            >
              <HiViewGrid className="w-5 h-5" />
            </button>
            <button
              title="List View"
              onClick={() => toggleView(false)}
              className={`p-2 rounded-md transition-all duration-200 ${
                !isGridView
                  ? "bg-white dark:bg-[#1e293b] text-blue-600 dark:text-blue-400 shadow-sm"
                  : "text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
              }`}
            >
              <HiViewList className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Grid or List Display */}
      {items.length > 0 ? (
        <div
          className={
            isGridView
              ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 justify-items-center"
              : "flex flex-col gap-5 w-full"
          }
        >
          <Projects items={items} isGridView={isGridView} />
        </div>
      ) : (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="w-full py-20 flex flex-col items-center justify-center text-center"
        >
          <div className="w-20 h-20 mb-5 rounded-full bg-gray-50 dark:bg-gray-800/50 flex items-center justify-center border border-gray-100 dark:border-gray-700">
            <Search className="w-8 h-8 text-gray-400 dark:text-gray-500" />
          </div>
          <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200">No projects found</h3>
          <p className="text-gray-500 dark:text-gray-400 mt-2 max-w-sm text-sm">
            We couldn't find any projects matching your current search or filter criteria.
          </p>
          <button 
            onClick={() => {
              setSearchTerm("");
              setSelectedCategories([]);
              setSelectedTypes([]);
            }}
            className="mt-6 px-5 py-2 bg-white dark:bg-[#1e293b] border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-200 rounded-lg transition-colors text-sm font-medium shadow-sm"
          >
            Clear all filters
          </button>
        </motion.div>
      )}
    </div>
  );
}
