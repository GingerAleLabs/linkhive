import { useState, useRef, useEffect } from "react";
import { useSelector } from "react-redux";
import {
  Combobox,
  ComboboxInput,
  ComboboxOptions,
  ComboboxOption,
  ComboboxButton,
} from "@headlessui/react";
import { ChevronUpDownIcon } from "@heroicons/react/20/solid";

export default function CategorySelect({ selectedCategory, onSelect }) {
  const linksByCategory = useSelector((state) => state.links.linksByCategory);
  const categories = Object.keys(linksByCategory);

  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  const filteredCategories =
    query === ""
      ? categories
      : categories.filter((cat) =>
          cat.toLowerCase().includes(query.toLowerCase())
        );

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Dropdown appears if there are categories OR user typed something
  const shouldShowDropdown =
    isOpen && (categories.length > 0 || query.trim() !== "");

  // 🧠 Determine if user can add a *new* category
  const canAddCategory =
    query.trim() !== "" &&
    !categories.some(
      (cat) => cat.toLowerCase() === query.trim().toLowerCase()
    );

  return (
    <div ref={containerRef} className="relative w-full">
      <Combobox
        value={selectedCategory}
        onChange={(value) => {
          if (value !== null && value !== undefined) {
            onSelect(value);
            setIsOpen(false);
          }
        }}
      >
        <div className="relative mt-1">
          <ComboboxInput
            className="w-full rounded-md border border-gray-300 bg-white py-2 pl-3 pr-10 shadow-sm 
                       focus:border-logoOrange focus:ring-1 focus:ring-logoOrange
                       text-textColor placeholder-gray-400"
            onChange={(e) => {
              setQuery(e.target.value);
              setIsOpen(true);
            }}
            displayValue={(cat) => cat || ""}
            placeholder="Select or type a category..."
            onClick={() => setIsOpen(true)}
          />

          <ComboboxButton
            onClick={() => setIsOpen(true)}
            className="absolute inset-y-0 right-0 flex items-center pr-2"
          >
            <ChevronUpDownIcon
              className="h-5 w-5 text-gray-400"
              aria-hidden="true"
            />
          </ComboboxButton>

          {shouldShowDropdown && (
            <ComboboxOptions
              static
              className="absolute mt-1 max-h-60 w-full overflow-auto rounded-md bg-white py-1 text-base 
                         shadow-lg ring-1 ring-black/5 focus:outline-none sm:text-sm"
            >
              {/* Show all matching categories first */}
              {filteredCategories.map((cat) => (
                <ComboboxOption
                  key={cat}
                  value={cat}
                  className={({ active, selected }) =>
                    `relative cursor-default select-none py-2 pl-10 pr-4 ${
                      active ? "bg-logoOrange text-white" : "text-textColor"
                    } ${selected ? "font-semibold" : ""}`
                  }
                >
                  {cat}
                </ComboboxOption>
              ))}

              {/* Then show Add option if it's not an exact match */}
              {canAddCategory && (
                <ComboboxOption
                  value={query}
                  className="relative cursor-default select-none py-2 pl-10 pr-4 text-gray-700"
                >
                  Add “{query.trim()}”
                </ComboboxOption>
              )}
            </ComboboxOptions>
          )}
        </div>
      </Combobox>
    </div>
  );
}
