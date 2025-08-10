// store/appStore.js
import { create } from "zustand";

export const useAppStore = create((set, get) => ({
  // États existants (exemple)
  activeFilters: {},
  
  // Nouveaux états pour la saisie libre
  freeTextCategories: [],
  freeTextModels: [],
  
  // Actions pour les catégories
  setFreeTextCategories: (cats) => set({ 
    freeTextCategories: cats.map(n => n.trim()).filter(Boolean) 
  }),
  
  // Actions pour les modèles
  setFreeTextModels: (models) => set({ 
    freeTextModels: models.map(n => n.trim()).filter(Boolean) 
  }),
  
  // Parser les catégories depuis une chaîne
  parseAndSetCategories: (input) => {
    const cats = input
      .split(/[,\n]/)
      .map(s => s.trim())
      .filter(Boolean);
    set({ freeTextCategories: Array.from(new Set(cats)) });
  },
  
  // Parser les modèles depuis une chaîne
  parseAndSetModels: (input) => {
    const models = input
      .split(/[,\n]/)
      .map(s => s.trim())
      .filter(Boolean);
    set({ freeTextModels: Array.from(new Set(models)) });
  },
  
  // Soumettre la requête au back-end
  submitQuery: async () => {
    const { freeTextCategories, freeTextModels, activeFilters } = get();
    const payload = {
      categories: freeTextCategories,
      models: freeTextModels,
      filters: activeFilters,
    };
    
    try {
      const response = await fetch("/api/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const result = await response.json();
      console.log("Requête envoyée avec succès:", result);
      return result;
    } catch (error) {
      console.error("Erreur lors de l'envoi de la requête:", error);
      throw error;
    }
  },
  
  // Mettre à jour les filtres actifs
  setActiveFilters: (filters) => set({ activeFilters: filters }),
  
  // Réinitialiser tous les états
  reset: () => set({
    freeTextCategories: [],
    freeTextModels: [],
    activeFilters: {}
  })
}));

