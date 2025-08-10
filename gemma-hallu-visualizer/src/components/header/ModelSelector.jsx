// components/header/ModelSelector.jsx
import { useEffect, useState } from "react";
import TagsInput from "../inputs/TagsInput";
import { useAppStore } from "../../store/appStore";

export default function ModelSelector() {
  const freeTextModels = useAppStore(s => s.freeTextModels);
  const setFreeTextModels = useAppStore(s => s.setFreeTextModels);

  // Lookup optionnel OpenRouter (auto‑complétion)
  const [suggestions, setSuggestions] = useState([]);
  const [query, setQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    
    const fetchSuggestions = async () => {
      if (!query.trim()) {
        setSuggestions([]);
        return;
      }
      
      setIsLoading(true);
      try {
        const response = await fetch(
          `/api/openrouter/models?q=${encodeURIComponent(query)}`, 
          { signal: controller.signal }
        );
        
        if (response.ok) {
          const data = await response.json();
          setSuggestions(data.map(d => d.id));
        } else {
          setSuggestions([]);
        }
      } catch (error) {
        if (error.name !== 'AbortError') {
          console.warn('Erreur lors de la recherche de modèles:', error);
          setSuggestions([]);
        }
      } finally {
        setIsLoading(false);
      }
    };

    const timeoutId = setTimeout(fetchSuggestions, 300);
    
    return () => {
      clearTimeout(timeoutId);
      controller.abort();
    };
  }, [query]);

  const addModelFromSuggestion = (modelId) => {
    const newModels = Array.from(new Set([...freeTextModels, modelId]));
    setFreeTextModels(newModels);
    setQuery("");
    setSuggestions([]);
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-900 mb-2">
          Modèles (saisie libre)
        </label>
        <TagsInput
          value={freeTextModels}
          onChange={setFreeTextModels}
          placeholder="ex : openrouter/gemma-2-27b, meta-llama/3.1-8b"
        />
      </div>

      <div className="relative">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Rechercher des modèles OpenRouter (optionnel)
        </label>
        <input
          className="w-full rounded-xl border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:ring-opacity-20"
          placeholder="Rechercher des modèles..."
          value={query}
          onChange={e => setQuery(e.target.value)}
          aria-label="Recherche de modèles OpenRouter"
        />
        
        {isLoading && (
          <div className="absolute right-3 top-9 text-gray-400">
            <div className="animate-spin h-4 w-4 border-2 border-gray-300 border-t-blue-500 rounded-full"></div>
          </div>
        )}
        
        {suggestions.length > 0 && (
          <ul className="absolute z-10 mt-1 max-h-56 w-full overflow-auto rounded-xl border border-gray-200 bg-white shadow-lg">
            {suggestions.map(id => (
              <li key={id}>
                <button
                  type="button"
                  onClick={() => addModelFromSuggestion(id)}
                  className="w-full text-left px-3 py-2 hover:bg-blue-50 focus:bg-blue-50 focus:outline-none text-sm"
                >
                  {id}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
      
      <p className="text-xs text-slate-500">
        Vous pouvez taper/coller des IDs de modèles. La recherche OpenRouter est facultative.
      </p>
    </div>
  );
}

