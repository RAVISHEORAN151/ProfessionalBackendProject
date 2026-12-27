import { useState } from "react";

export default function Tabs({ tabs = [], defaultTab, onChange, className = "" }) {
  const [activeTab, setActiveTab] = useState(defaultTab || tabs[0]?.value);

  const select = (value) => {
    setActiveTab(value);
    onChange?.(value);
  };

  return (
    <div role="tablist" className={`flex max-w-full gap-1 self-start overflow-x-auto rounded-2xl border border-white/[0.07] bg-[#1B1A27] p-1 ${className}`}>
      {tabs.map((tab) => (
        <button
          key={tab.value}
          type="button"
          role="tab"
          aria-selected={activeTab === tab.value}
          onClick={() => select(tab.value)}
          className={`shrink-0 rounded-xl px-4 py-2 text-sm font-medium transition ${
            activeTab === tab.value ? "bg-[#6D4AFF] text-white" : "text-gray-400 hover:bg-white/5 hover:text-white"
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}