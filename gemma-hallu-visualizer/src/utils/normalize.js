// utils/normalize.js
// Utilitaires pour normaliser les données

/**
 * Normalise une chaîne de caractères (trim + lowercase)
 * @param {string} s - La chaîne à normaliser
 * @returns {string} - La chaîne normalisée
 */
export const norm = (s) => s.trim().toLowerCase();

/**
 * Normalise un tableau de catégories
 * @param {string[]} categories - Les catégories à normaliser
 * @returns {string[]} - Les catégories normalisées et dédupliquées
 */
export const normalizeCategories = (categories) => {
  return Array.from(new Set(categories.map(norm).filter(Boolean)));
};

/**
 * Normalise un tableau de modèles
 * @param {string[]} models - Les modèles à normaliser
 * @returns {string[]} - Les modèles normalisés et dédupliqués
 */
export const normalizeModels = (models) => {
  return Array.from(new Set(models.map(s => s.trim()).filter(Boolean)));
};

/**
 * Groupe les données par catégorie normalisée
 * @param {Array} data - Les données à grouper
 * @param {string} categoryField - Le champ contenant la catégorie
 * @returns {Object} - Les données groupées par catégorie
 */
export const groupByNormalizedCategory = (data, categoryField = 'primary_category') => {
  return data.reduce((acc, item) => {
    const normalizedCategory = norm(item[categoryField] || 'unknown');
    if (!acc[normalizedCategory]) {
      acc[normalizedCategory] = [];
    }
    acc[normalizedCategory].push(item);
    return acc;
  }, {});
};

