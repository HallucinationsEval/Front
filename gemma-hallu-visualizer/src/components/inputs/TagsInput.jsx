// components/inputs/TagsInput.jsx
import React, { useState } from "react";

const TagsInput = ({ value = [], onChange, placeholder, allowDuplicates = false }) => {
  const [draft, setDraft] = useState("");

  const commit = (raw) => {
    const parts = raw.split(/[,\n]/).map(s => s.trim()).filter(Boolean);
    if (!parts.length) return;
    const next = allowDuplicates ? [...value, ...parts] : Array.from(new Set([...value, ...parts]));
    onChange(next);
    setDraft("");
  };

  const onKeyDown = (e) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      commit(draft);
    } else if (e.key === "Backspace" && !draft && value.length) {
      onChange(value.slice(0, -1));
    }
  };

  const removeTag = (indexToRemove) => {
    onChange(value.filter((_, idx) => idx !== indexToRemove));
  };

  return (
    <div className="w-full rounded-2xl border border-slate-300 bg-white p-2 focus-within:ring-2 focus-within:ring-blue-500">
      <div className="flex flex-wrap gap-2">
        {value.map((tag, i) => (
          <span key={`${tag}-${i}`} className="inline-flex items-center rounded-2xl border px-2 py-1 text-sm bg-blue-50 border-blue-200">
            {tag}
            <button
              type="button"
              className="ml-2 rounded-full border px-1 leading-none hover:bg-slate-100 text-xs"
              onClick={() => removeTag(i)}
              aria-label={`Supprimer ${tag}`}
            >
              ×
            </button>
          </span>
        ))}
        <input
          aria-label={placeholder || "Saisir"}
          className="flex-1 min-w-[12ch] outline-none p-1"
          value={draft}
          onChange={e => setDraft(e.target.value)}
          onKeyDown={onKeyDown}
          onBlur={() => draft && commit(draft)}
          placeholder={placeholder || "Tapez puis Entrée ou ,"}
        />
      </div>
      <p className="mt-1 text-xs text-slate-500">Astuce : collez une liste séparée par des virgules ou des retours ligne.</p>
    </div>
  );
};

export default TagsInput;

