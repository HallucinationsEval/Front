// components/filters/SmartFilterSidebar.jsx
import EventProperties from "./EventProperties";
import { useAppStore } from "../../store/appStore";

export default function SmartFilterSidebar() {
  const reset = useAppStore(s => s.reset);
  const categories = useAppStore(s => s.freeTextCategories);
  const models = useAppStore(s => s.freeTextModels);

  const hasFilters = categories.length > 0 || models.length > 0;

  return (
    <aside className="w-80 bg-white border-r border-gray-200 p-6 overflow-y-auto">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900">Filtres intelligents</h3>
          {hasFilters && (
            <button
              onClick={reset}
              className="text-sm text-blue-600 hover:text-blue-800 underline"
            >
              Réinitialiser
            </button>
          )}
        </div>

        <EventProperties />

        {/* Section pour d'autres filtres futurs */}
        <section className="space-y-3">
          <h4 className="text-sm font-medium text-gray-900">Filtres additionnels</h4>
          <div className="text-sm text-gray-500">
            D'autres options de filtrage peuvent être ajoutées ici (période historique, région, etc.)
          </div>
        </section>

        {/* Résumé des filtres actifs */}
        {hasFilters && (
          <section className="space-y-3 pt-4 border-t border-gray-200">
            <h4 className="text-sm font-medium text-gray-900">Filtres actifs</h4>
            <div className="space-y-2 text-xs">
              {categories.length > 0 && (
                <div>
                  <span className="font-medium">Catégories:</span> {categories.length}
                </div>
              )}
              {models.length > 0 && (
                <div>
                  <span className="font-medium">Modèles:</span> {models.length}
                </div>
              )}
            </div>
          </section>
        )}
      </div>
    </aside>
  );
}

