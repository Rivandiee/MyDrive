// src/components/CardItem.jsx
import React from "react";

const CardItem = ({ title, description, meta, onClick }) => {
  return (
    <button
      onClick={onClick}
      className="group flex w-full flex-col rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold text-slate-900 group-hover:text-indigo-600">
            {title}
          </h3>
          {description && (
            <p className="mt-1 line-clamp-2 text-xs text-slate-500">
              {description}
            </p>
          )}
        </div>
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-50 text-xs font-semibold text-indigo-600">
          {meta}
        </span>
      </div>

      <div className="mt-3 flex items-center justify-between text-xs text-slate-400">
        <span>Tap to open</span>
        <span className="transition group-hover:translate-x-0.5">→</span>
      </div>
    </button>
  );
};

export default CardItem;
