// components/header/Actions.jsx
import { useState } from "react";
import { useAppStore } from "../../store/appStore";
import { Button } from "@/components/ui/button";

export default function Actions() {
  const submitQuery = useAppStore(s => s.submitQuery);
  const categories = useAppStore(s => s.freeTextCategories);
  const models = useAppStore(s => s.freeTextModels);
  const [isLoading, setIsLoading] = useState(false);
  const [lastResult, setLastResult] = useState(null);

  const disabled = !categories.length && !models.length;

  const handleSubmit = async () => {
    if (disabled) return;
    
    setIsLoading(true);
    try {
      const result = await submitQuery();
      setLastResult(result);
      console.log("Données envoyées avec succès:", result);
    } catch (error) {
      console.error("Erreur lors de l'envoi:", error);
      setLastResult({ error: error.message });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-2">
      <Button
        onClick={handleSubmit}
        disabled={disabled || isLoading}
        className="w-full rounded-2xl bg-blue-600 hover:bg-blue-700 text-white shadow disabled:opacity-50"
      >
        {isLoading ? (
          <div className="flex items-center gap-2">
            <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full"></div>
            Envoi en cours...
          </div>
        ) : (
          "Envoyer au back‑end"
        )}
      </Button>
      
      {lastResult && (
        <div className="text-xs">
          {lastResult.error ? (
            <div className="text-red-600 bg-red-50 p-2 rounded">
              Erreur: {lastResult.error}
            </div>
          ) : (
            <div className="text-green-600 bg-green-50 p-2 rounded">
              Envoyé avec succès
            </div>
          )}
        </div>
      )}
      
      {disabled && (
        <p className="text-xs text-slate-500">
          Ajoutez au moins une catégorie ou un modèle pour envoyer
        </p>
      )}
    </div>
  );
}

