# Gemma Hallucination Visualizer

Application web moderne pour l'analyse et la visualisation des hallucinations dans les modèles Gemma, avec saisie libre des catégories et des modèles.

## 🚀 Fonctionnalités

- **Saisie libre des catégories** : Plus de limitations aux catégories prédéfinies
- **Sélection flexible des modèles** : Saisie manuelle avec auto-complétion OpenRouter
- **Interface moderne** : Design responsive avec Tailwind CSS et shadcn/ui
- **Gestion d'état robuste** : Store Zustand pour une expérience fluide
- **Accessibilité** : Interface accessible avec support clavier complet

## 🛠️ Technologies

- **React 18** avec Vite
- **Tailwind CSS** pour le styling
- **shadcn/ui** pour les composants
- **Zustand** pour la gestion d'état
- **Lucide Icons** pour les icônes

## 📦 Installation

```bash
# Cloner le projet
git clone <repository-url>
cd gemma-hallu-visualizer

# Installer les dépendances
pnpm install

# Démarrer le serveur de développement
pnpm run dev --host
```

## 🔧 Configuration

### Variables d'environnement (optionnel)

Créez un fichier `.env` pour activer la recherche OpenRouter :

```env
OPENROUTER_API_KEY=sk-or-v1-your-key-here
```

### Structure du projet

```
src/
├── components/
│   ├── inputs/TagsInput.jsx       # Composant de saisie de tags
│   ├── filters/                   # Composants de filtrage
│   └── header/                    # Composants d'en-tête
├── store/appStore.js              # Store Zustand
├── types/data.js                  # Types de données
├── utils/normalize.js             # Utilitaires
└── App.jsx                        # Application principale
```

## 🎯 Utilisation

1. **Saisir des catégories** : Utilisez la barre latérale pour ajouter des catégories librement
2. **Sélectionner des modèles** : Tapez ou recherchez des modèles dans l'en-tête
3. **Envoyer au back-end** : Cliquez sur le bouton pour traiter les données
4. **Visualiser les résultats** : Les graphiques apparaîtront dans la zone principale

### Exemples de saisie

**Catégories :**
- `Politics, Science & Technology, Arts`
- `Histoire, Géographie, Littérature`

**Modèles :**
- `openrouter/gemma-2-27b, meta-llama/3.1-8b`
- `gpt-4, claude-3-sonnet`

## 🔌 Intégration

Consultez le [Guide d'intégration](./INTEGRATION_GUIDE.md) pour :
- Intégrer dans un projet existant
- Configurer le back-end
- Personnaliser l'interface
- Résoudre les problèmes courants

## 📊 Datasets

L'application est conçue pour fonctionner avec les datasets Gemma :
- [Gemma 1B](https://github.com/sergeicu/hierarchical_reasoning_model_vs_wikipedia/blob/main/demo_gemma/output/results_gemma3_1b.json)
- [Gemma 4B](https://github.com/sergeicu/hierarchical_reasoning_model_vs_wikipedia/blob/main/demo_gemma/output/results_gemma3_4b.json)
- [Gemma 27B](https://github.com/sergeicu/hierarchical_reasoning_model_vs_wikipedia/blob/main/demo_gemma/output/results_gemma3_27b.json)

## 🧪 Tests

L'application a été testée manuellement pour :
- ✅ Saisie et suppression de tags
- ✅ Recherche de modèles OpenRouter
- ✅ Envoi de données au back-end
- ✅ Réinitialisation des filtres
- ✅ Responsive design
- ✅ Accessibilité

## 🚀 Déploiement

```bash
# Build de production
pnpm run build

# Prévisualisation locale
pnpm run preview
```

## 🤝 Contribution

1. Fork le projet
2. Créez une branche feature (`git checkout -b feature/amazing-feature`)
3. Committez vos changements (`git commit -m 'Add amazing feature'`)
4. Push vers la branche (`git push origin feature/amazing-feature`)
5. Ouvrez une Pull Request

## 📝 Licence

Ce projet est sous licence MIT. Voir le fichier [LICENSE](LICENSE) pour plus de détails.

## 🆘 Support

- 📖 [Guide d'intégration](./INTEGRATION_GUIDE.md)
- 🐛 [Signaler un bug](../../issues)
- 💡 [Demander une fonctionnalité](../../issues)

---

Développé avec ❤️ pour l'analyse des modèles Gemma

