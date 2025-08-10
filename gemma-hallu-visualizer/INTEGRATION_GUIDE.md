# Guide d'intégration - Gemma Hallucination Visualizer

## Vue d'ensemble

Cette implémentation transforme l'application Gemma Hallucination Visualizer pour passer de catégories codées en dur à une saisie libre (tags) et permet la saisie manuelle des modèles avec lookup OpenRouter optionnel.

## Fonctionnalités implémentées

### ✅ Saisie libre des catégories
- Composant `TagsInput` réutilisable
- Support de la saisie au clavier (Entrée, virgule, Backspace)
- Collage de listes séparées par virgules ou retours ligne
- Déduplication automatique
- Interface accessible avec labels et boutons de suppression

### ✅ Saisie libre des modèles
- Même composant `TagsInput` pour la cohérence
- Recherche optionnelle via API OpenRouter
- Auto-complétion avec suggestions
- Gestion des erreurs réseau

### ✅ Gestion d'état avec Zustand
- Store centralisé pour les catégories et modèles
- Actions pour parser, valider et soumettre
- Réinitialisation complète

### ✅ Interface utilisateur moderne
- Design responsive avec Tailwind CSS
- Composants shadcn/ui
- Feedback visuel (loading, erreurs, succès)
- Instructions d'utilisation intégrées

## Structure des fichiers

```
src/
├── components/
│   ├── inputs/
│   │   └── TagsInput.jsx          # Composant de saisie de tags réutilisable
│   ├── filters/
│   │   ├── EventProperties.jsx    # Saisie des catégories
│   │   └── SmartFilterSidebar.jsx # Barre latérale des filtres
│   └── header/
│       ├── Header.jsx             # En-tête principal
│       ├── ModelSelector.jsx      # Sélection des modèles
│       └── Actions.jsx            # Bouton d'envoi au back-end
├── store/
│   └── appStore.js                # Store Zustand
├── types/
│   └── data.js                    # Types de données
├── utils/
│   └── normalize.js               # Utilitaires de normalisation
├── api/
│   └── openrouter-proxy.js        # Exemple d'API proxy
└── App.jsx                        # Application principale
```

## Installation et configuration

### 1. Dépendances
```bash
pnpm add zustand
```

### 2. Variables d'environnement (optionnel pour OpenRouter)
```bash
# .env
OPENROUTER_API_KEY=sk-or-v1-your-key-here
```

### 3. Démarrage
```bash
pnpm run dev --host
```

## Intégration dans un projet existant

### 1. Copier les composants
Copiez les dossiers suivants dans votre projet :
- `src/components/inputs/`
- `src/components/filters/`
- `src/components/header/`
- `src/store/`
- `src/utils/`

### 2. Installer les dépendances
```bash
npm install zustand
```

### 3. Intégrer dans votre layout
```jsx
import Header from './components/header/Header';
import SmartFilterSidebar from './components/filters/SmartFilterSidebar';

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="flex">
        <SmartFilterSidebar />
        <main className="flex-1">
          {/* Votre contenu principal */}
        </main>
      </div>
    </div>
  );
}
```

### 4. Utiliser le store
```jsx
import { useAppStore } from './store/appStore';

function YourComponent() {
  const categories = useAppStore(s => s.freeTextCategories);
  const models = useAppStore(s => s.freeTextModels);
  const submitQuery = useAppStore(s => s.submitQuery);
  
  // Utiliser les données...
}
```

## Configuration du back-end

### Option 1: Express.js
```javascript
// routes/openrouter.js
import express from 'express';

const router = express.Router();

router.get('/models', async (req, res) => {
  try {
    const { q } = req.query;
    const response = await fetch('https://openrouter.ai/api/v1/models', {
      headers: { 
        'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}` 
      }
    });
    const data = await response.json();
    const filtered = data.data.filter(m => 
      q ? m.id.toLowerCase().includes(q.toLowerCase()) : true
    );
    res.json(filtered.slice(0, 30));
  } catch (error) {
    res.status(500).json([]);
  }
});

// Route pour recevoir les données
router.post('/search', async (req, res) => {
  const { categories, models, filters } = req.body;
  
  // Traiter la requête...
  console.log('Catégories:', categories);
  console.log('Modèles:', models);
  console.log('Filtres:', filters);
  
  res.json({ success: true, message: 'Données reçues' });
});

export default router;
```

### Option 2: Next.js API Routes
```javascript
// pages/api/openrouter/models.js
export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Méthode non autorisée' });
  }

  try {
    const { q } = req.query;
    const response = await fetch('https://openrouter.ai/api/v1/models', {
      headers: { 
        'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}` 
      }
    });
    const data = await response.json();
    const filtered = data.data.filter(m => 
      q ? m.id.toLowerCase().includes(q.toLowerCase()) : true
    );
    res.status(200).json(filtered.slice(0, 30));
  } catch (error) {
    res.status(500).json([]);
  }
}
```

## Format des données envoyées

Lorsque l'utilisateur clique sur "Envoyer au back-end", le payload suivant est envoyé :

```json
{
  "categories": ["Politics", "Science & Technology", "Arts"],
  "models": ["openrouter/gemma-2-27b", "meta-llama/3.1-8b"],
  "filters": {
    "continental": ["Europe"],
    "historical_period": ["Modern"]
  }
}
```

## Personnalisation

### Modifier les placeholders
```jsx
// Dans EventProperties.jsx
<TagsInput
  placeholder="ex : Politique, Sciences, Arts"
  // ...
/>

// Dans ModelSelector.jsx
<TagsInput
  placeholder="ex : gpt-4, claude-3, gemma-2"
  // ...
/>
```

### Ajouter des validations
```javascript
// Dans appStore.js
setFreeTextCategories: (cats) => {
  const validCats = cats
    .map(n => n.trim())
    .filter(Boolean)
    .filter(cat => cat.length >= 2); // Minimum 2 caractères
  set({ freeTextCategories: validCats });
},
```

### Personnaliser les styles
Les composants utilisent Tailwind CSS. Modifiez les classes selon vos besoins :

```jsx
// Exemple : changer la couleur des tags
<span className="inline-flex items-center rounded-2xl border px-2 py-1 text-sm bg-green-50 border-green-200">
```

## Tests manuels effectués

### ✅ Saisie de catégories
- [x] Saisie au clavier avec Entrée
- [x] Saisie avec virgules
- [x] Collage de liste multi-ligne
- [x] Suppression de tags individuels
- [x] Déduplication automatique

### ✅ Saisie de modèles
- [x] Saisie manuelle
- [x] Recherche OpenRouter (simulation)
- [x] Ajout depuis suggestions
- [x] Gestion des erreurs réseau

### ✅ Actions
- [x] Envoi au back-end (avec gestion d'erreur 404)
- [x] Réinitialisation complète
- [x] Validation des champs requis

### ✅ Interface
- [x] Responsive design
- [x] Feedback visuel
- [x] Accessibilité (labels, ARIA)
- [x] Instructions d'utilisation

## Migration depuis l'ancienne version

### 1. Remplacer les sélecteurs de catégories
```jsx
// Ancien code
<CategorySelector 
  options={FIXED_CATEGORIES}
  value={selectedCategory}
  onChange={setSelectedCategory}
/>

// Nouveau code
<EventProperties />
```

### 2. Remplacer les sélecteurs de modèles
```jsx
// Ancien code
<ModelDropdown 
  options={FIXED_MODELS}
  value={selectedModel}
  onChange={setSelectedModel}
/>

// Nouveau code
<ModelSelector />
```

### 3. Adapter le traitement des données
```javascript
// Ancien code
const processData = (data) => {
  return data.filter(item => item.primary_category === selectedCategory);
};

// Nouveau code
import { normalizeCategories, groupByNormalizedCategory } from './utils/normalize';

const processData = (data, categories) => {
  const normalizedCats = normalizeCategories(categories);
  return data.filter(item => 
    normalizedCats.includes(norm(item.primary_category))
  );
};
```

## Dépannage

### Problème : Les suggestions OpenRouter ne s'affichent pas
**Solution :** Vérifiez que :
1. La variable `OPENROUTER_API_KEY` est définie
2. L'endpoint `/api/openrouter/models` est accessible
3. Les CORS sont configurés correctement

### Problème : Les tags ne se créent pas
**Solution :** Vérifiez que :
1. L'événement `onKeyDown` est bien géré
2. La fonction `commit` est appelée
3. Le store Zustand est correctement configuré

### Problème : Erreur 404 lors de l'envoi
**Solution :** Implémentez l'endpoint `/api/search` dans votre back-end ou modifiez l'URL dans `submitQuery`.

## Prochaines étapes

1. **Intégration avec les datasets Gemma** : Utiliser les URLs fournies pour charger les données réelles
2. **Visualisations** : Implémenter les graphiques et comparaisons de modèles
3. **Filtres avancés** : Ajouter d'autres critères de filtrage
4. **Persistance** : Sauvegarder les préférences utilisateur
5. **Performance** : Optimiser pour de gros volumes de données

## Support

Pour toute question ou problème d'intégration, consultez :
- Les commentaires dans le code source
- Les exemples d'utilisation dans `App.jsx`
- Les tests manuels documentés ci-dessus

