// components/filters/EventProperties.jsx
import TagsInput from "../inputs/TagsInput";
import { useAppStore } from "../../store/appStore";

export default function EventProperties() {
  const freeTextCategories = useAppStore(s => s.freeTextCategories);
  const setFreeTextCategories = useAppStore(s => s.setFreeTextCategories);

  return (
    <section className="space-y-3">
      <h4 className="text-sm font-medium text-gray-900">Catégories (saisie libre)</h4>
      <TagsInput
        value={freeTextCategories}
        onChange={setFreeTextCategories}
        placeholder="ex : Politics, Science & Technology, Arts"
      />
      <p className="text-xs text-slate-500">
        Ces catégories seront envoyées au back‑end et utilisées pour filtrer/agréger.
      </p>
    </section>
  );
}

