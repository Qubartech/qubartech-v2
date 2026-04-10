/* eslint-disable */
"use client";
import React, { useState, useEffect } from "react";
import projectList from "./projectList.json";
import { FilterProject } from "./FilterProject";
import Projects from "./projects";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { HiViewGrid, HiViewList } from "react-icons/hi";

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

  const toggleView = () => {
    const newView = !isGridView;
    setIsGridView(newView);
    localStorage.setItem("viewMode", newView ? "grid" : "list");
  };

  useEffect(() => {
    let filteredItems = initialItems;

    if (searchTerm !== "") {
      filteredItems = filteredItems.filter((project) =>
        project.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedCategories.length > 0) {
      filteredItems = filteredItems.filter((project) =>
        selectedCategories.every((category) => project?.category?.includes(category))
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
    <div className="containerCustom gap mt-10">
      <div className="w-full flex items-center justify-between sm:justify-end mb-6 gap-3 flex-wrap sm:flex-nowrap">
        <Input
          type="text"
          placeholder="Search projects..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="max-w-sm w-full h-10 border border-gray-300 dark:border-gray-700 bg-white dark:bg-[#1f2937]"
        />
        <div className="flex items-center gap-2">
          <FilterProject {...filterProps} itemsLength={items.length} />
          <Button
            variant="outline"
            className="h-10 px-3"
            onClick={toggleView}
            aria-label="Toggle View"
          >
            {isGridView ? (
              <HiViewList size={22} className="text-gray-700 dark:text-gray-300" />
            ) : (
              <HiViewGrid size={22} className="text-gray-700 dark:text-gray-300" />
            )}
          </Button>
        </div>
      </div>

      <div className="min-h-[50vh]">
        <div
          className={
            isGridView
              ? "grid lg:grid-cols-3 sm:grid-cols-2 columns-1 gap-4 justify-items-center"
              : "flex flex-col gap-4 w-full"
          }
        >
          <Projects items={items} isGridView={isGridView} />
        </div>

        {items.length === 0 && (
          <div className="w-full text-center text-gray-500 mt-10 pt-10">
            No projects found matching your criteria.
          </div>
        )}
      </div>
    </div>
  );
}
