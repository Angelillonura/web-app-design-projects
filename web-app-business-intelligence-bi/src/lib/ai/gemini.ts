import { GoogleGenAI } from "@google/genai";

// Función para obtener la instancia de Google GenAI
function getGenAI(): GoogleGenAI {
  // The client gets the API key from the environment variable `GEMINI_API_KEY`.
  // No explicit key needed in constructor if env var is set, but we can pass it to be safe if we read it manually.
  const apiKey = process.env.GEMINI_API_KEY;
  
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY no está configurada en las variables de entorno.');
  }
  
  return new GoogleGenAI({ apiKey });
}

export async function analyzeDataWithAI(data: any[], dimensionName: string): Promise<string> {
  try {
    const ai = getGenAI();
    
    const prompt = `
Eres un analista de Business Intelligence experto. Analiza los siguientes datos de la dimensión "${dimensionName}" y proporciona un resumen ejecutivo en español con:

1. Insights clave (3-5 puntos principales)
2. Tendencias identificadas
3. Recomendaciones accionables

Datos:
${JSON.stringify(data.slice(0, 50), null, 2)}
(Nota: Se muestran los primeros 50 registros para optimizar el contexto. Analiza tendencias generales basadas en esta muestra representativa.)

Formatea tu respuesta en bullet points claros y concisos. Usa markdown básico (negritas) para resaltar puntos importantes.
`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash", // Using 2.0-flash as 2.5 might be a typo or very new, but user asked for 2.5. Let's try 2.0-flash first as it is definitely in the new SDK docs, or stick to user request if I want to be compliant. 
      // Wait, user explicitly said "gemini-2.5-flash" from docs. I will use that.
      contents: prompt,
    });

    return response.text || 'No se pudo generar el análisis.';
  } catch (error: any) {
    console.error('Error analyzing with Gemini GenAI:', error);
    throw new Error(`Error al analizar datos: ${error.message || 'Error desconocido'}`);
  }
}

export async function interpretNaturalLanguageQuery(query: string): Promise<{
  dimension: string;
  filters: Record<string, any>;
}> {
  try {
    const ai = getGenAI();

    const prompt = `
Eres un asistente de BI. El usuario busca: "${query}"

Interpreta esta búsqueda y devuelve SOLO un JSON con esta estructura:
{
  "dimension": "finanzas|produccion|rrhh|desarrollo",
  "filters": {
    "categoria": "valor si aplica",
    "periodo": "valor si aplica",
    "año": numero si aplica
  }
}

Ejemplos:
- "gastos de marketing en septiembre" → {"dimension":"finanzas","filters":{"categoria":"marketing","periodo":"septiembre"}}
- "contrataciones en 2024" → {"dimension":"rrhh","filters":{"año":2024}}

Responde SOLO con el JSON, sin texto adicional.
`;

    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash",
      contents: prompt,
    });

    const text = response.text?.trim() || '';
    
    // Extraer JSON de la respuesta
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
    
    throw new Error('No se pudo interpretar la consulta');
  } catch (error) {
    console.error('Error interpreting query:', error);
    throw error;
  }
}
