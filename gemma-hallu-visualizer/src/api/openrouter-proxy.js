// api/openrouter-proxy.js
// Exemple d'implémentation d'un proxy pour l'API OpenRouter
// À adapter selon votre architecture backend (Express, Next.js API routes, etc.)

/**
 * Exemple d'endpoint pour récupérer la liste des modèles OpenRouter
 * GET /api/openrouter/models?q=search_term
 */
export async function getOpenRouterModels(searchQuery = '') {
  try {
    const response = await fetch('https://openrouter.ai/api/v1/models', {
      headers: {
        'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json'
      }
    });

    if (!response.ok) {
      throw new Error(`OpenRouter API error: ${response.status}`);
    }

    const data = await response.json();
    let models = (data?.data || []).map(model => ({
      id: model.id,
      name: model.name || model.id,
      description: model.description || '',
      pricing: model.pricing || {}
    }));

    // Filtrer par terme de recherche si fourni
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      models = models.filter(model => 
        model.id.toLowerCase().includes(query) ||
        model.name.toLowerCase().includes(query)
      );
    }

    // Limiter à 30 résultats pour éviter les réponses trop lourdes
    return models.slice(0, 30);
  } catch (error) {
    console.error('Erreur lors de la récupération des modèles OpenRouter:', error);
    return [];
  }
}

/**
 * Exemple d'implémentation Express.js
 */
export const expressRouteExample = `
// routes/openrouter.js
import express from 'express';
import { getOpenRouterModels } from '../api/openrouter-proxy.js';

const router = express.Router();

router.get('/models', async (req, res) => {
  try {
    const { q } = req.query;
    const models = await getOpenRouterModels(q);
    res.json(models);
  } catch (error) {
    console.error('Erreur API OpenRouter:', error);
    res.status(500).json({ error: 'Erreur interne du serveur' });
  }
});

export default router;
`;

/**
 * Exemple d'implémentation Next.js API route
 */
export const nextjsApiExample = `
// pages/api/openrouter/models.js (ou app/api/openrouter/models/route.js pour App Router)
import { getOpenRouterModels } from '../../../src/api/openrouter-proxy.js';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Méthode non autorisée' });
  }

  try {
    const { q } = req.query;
    const models = await getOpenRouterModels(q);
    res.status(200).json(models);
  } catch (error) {
    console.error('Erreur API OpenRouter:', error);
    res.status(500).json({ error: 'Erreur interne du serveur' });
  }
}
`;

/**
 * Configuration des variables d'environnement requises
 */
export const environmentConfig = `
# .env
OPENROUTER_API_KEY=your_openrouter_api_key_here

# .env.example
OPENROUTER_API_KEY=sk-or-v1-...
`;

