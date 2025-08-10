import { useState } from 'react'
import Header from './components/header/Header'
import SmartFilterSidebar from './components/filters/SmartFilterSidebar'
import { useAppStore } from './store/appStore'
import './App.css'

function App() {
  const categories = useAppStore(s => s.freeTextCategories);
  const models = useAppStore(s => s.freeTextModels);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="flex">
        <SmartFilterSidebar />
        
        <main className="flex-1 p-6">
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Aperçu de la configuration
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-sm font-medium text-gray-700 mb-2">
                    Catégories sélectionnées ({categories.length})
                  </h3>
                  <div className="space-y-1">
                    {categories.length > 0 ? (
                      categories.map((cat, index) => (
                        <div key={index} className="text-sm bg-blue-50 text-blue-700 px-2 py-1 rounded">
                          {cat}
                        </div>
                      ))
                    ) : (
                      <div className="text-sm text-gray-500">Aucune catégorie sélectionnée</div>
                    )}
                  </div>
                </div>
                
                <div>
                  <h3 className="text-sm font-medium text-gray-700 mb-2">
                    Modèles sélectionnés ({models.length})
                  </h3>
                  <div className="space-y-1">
                    {models.length > 0 ? (
                      models.map((model, index) => (
                        <div key={index} className="text-sm bg-green-50 text-green-700 px-2 py-1 rounded">
                          {model}
                        </div>
                      ))
                    ) : (
                      <div className="text-sm text-gray-500">Aucun modèle sélectionné</div>
                    )}
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Zone de visualisation
              </h2>
              <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center">
                <div className="text-center text-gray-500">
                  <div className="text-lg mb-2">📊</div>
                  <div>Les visualisations apparaîtront ici</div>
                  <div className="text-sm mt-1">
                    Configurez les filtres et envoyez une requête pour commencer
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Instructions d'utilisation
              </h2>
              <div className="space-y-3 text-sm text-gray-600">
                <div className="flex items-start gap-2">
                  <span className="font-medium text-blue-600">1.</span>
                  <span>Utilisez la barre latérale pour saisir des catégories librement (ex: Politics, Science & Technology)</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="font-medium text-blue-600">2.</span>
                  <span>Sélectionnez des modèles dans le header (saisie libre ou recherche OpenRouter)</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="font-medium text-blue-600">3.</span>
                  <span>Cliquez sur "Envoyer au back-end" pour lancer l'analyse</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="font-medium text-blue-600">4.</span>
                  <span>Les résultats s'afficheront dans la zone de visualisation</span>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

export default App

