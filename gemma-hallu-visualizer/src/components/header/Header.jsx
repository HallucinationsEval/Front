// components/header/Header.jsx
import ModelSelector from "./ModelSelector";
import Actions from "./Actions";

export default function Header() {
  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <h1 className="text-xl font-bold text-gray-900">
            Gemma Hallucination Visualizer
          </h1>
          <div className="text-sm text-gray-500">
            Analyse des hallucinations dans les modèles Gemma
          </div>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="flex-1 max-w-2xl">
            <ModelSelector />
          </div>
          <div className="min-w-[200px]">
            <Actions />
          </div>
        </div>
      </div>
    </header>
  );
}

