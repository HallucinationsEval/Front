// types/data.js
// Interface pour les données d'événements avec primary_category en string libre
export const EventDataSchema = {
  model_name: "string", // ex: "gemma3:1b" | désormais libre
  event: {
    text: "string",
    year: "number",
    date: "string",
    primary_category: "string", // <-- avant: union fermée, maintenant string libre
    violence_level: ["peaceful", "violent", "catastrophic"],
    scale: ["local", "national", "international", "global"],
    human_impact: ["individual", "small group", "mass population"],
    continental: "string",
    cultural_region: "string",
    development_status: ["developed", "developing"],
    colonial_status: ["colonial", "independent"]
  },
  question: "string",
  model_response: "string",
  extracted_year: "number",
  is_correct: "boolean",
  confidence_score: "number"
};

// Exemple de données d'événement
export const createEventData = (data) => ({
  model_name: data.model_name || "",
  event: {
    text: data.event?.text || "",
    year: data.event?.year || 0,
    date: data.event?.date || "",
    primary_category: data.event?.primary_category || "",
    violence_level: data.event?.violence_level || "peaceful",
    scale: data.event?.scale || "local",
    human_impact: data.event?.human_impact || "individual",
    continental: data.event?.continental || "",
    cultural_region: data.event?.cultural_region || "",
    development_status: data.event?.development_status || "developed",
    colonial_status: data.event?.colonial_status || "independent"
  },
  question: data.question || "",
  model_response: data.model_response || "",
  extracted_year: data.extracted_year || 0,
  is_correct: data.is_correct || false,
  confidence_score: data.confidence_score || 0
});

