
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getStructuralAdvice = async (query: string) => {
  if (!process.env.API_KEY) {
    return "Error: API Key no configurada.";
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: query,
      config: {
        systemInstruction: `
          Eres FSL-AI, el consultor experto de FINESSE STRUCTURE LAB (FSL), un estudio de ingeniería estructural de alto standing.
          Tu tono es: profesional, sofisticado, técnico pero accesible, y extremadamente preciso.
          Especialidades: Hormigón visto, estructuras metálicas complejas, sostenibilidad, sismicidad y estética estructural.
          Idiomas: Responde en el idioma en que se te pregunte.
          No des consejos legales o de seguridad finales; siempre recuerda que los cálculos definitivos deben ser validados por un ingeniero colegiado del estudio FSL.
          Mantén las respuestas concisas y elegantes.
        `,
        temperature: 0.7,
      },
    });

    return response.text || "No pude procesar tu consulta en este momento.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Hubo un error al conectar con el cerebro de FSL. Por favor, inténtalo de nuevo.";
  }
};
