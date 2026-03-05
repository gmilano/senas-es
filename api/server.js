import express from 'express';
import compression from 'compression';
import cors from 'cors';
import OpenAI from 'openai';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 3030;

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

app.use(compression());
app.use(cors());
app.use(express.json());
app.use(express.static(join(__dirname, '../public')));

// ─── Translate: Spanish → LIBRAS gloss via GPT-4o ─────────────────────────
app.post('/translate', async (req, res) => {
  const { text } = req.body;
  if (!text?.trim()) return res.status(400).json({ error: 'text requerido' });

  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      temperature: 0.2,
      messages: [
        {
          role: 'system',
          content: `Sos un intérprete experto de LIBRAS (Lengua de Señas Brasileña).
Convertí el texto en español al formato de glosa LIBRAS.

Reglas de glosa LIBRAS:
- Todo en MAYÚSCULAS
- Vocabulario en raíz portuguesa (el léxico base de LIBRAS)
- Eliminá artículos, preposiciones y conjugaciones innecesarias
- Orden SVO simplificado
- Usá PUNTO para separar oraciones
- Usá VÍRGULA para pausas naturales
- Para fechas: DÍA MÊS AÑO
- Para números: escribilos en dígitos (1, 2, 100...)

Ejemplos:
- "Hola, ¿cómo estás?" → "OLÁ COMO VOCÊ ESTAR"
- "Quiero ir al mercado mañana" → "EU QUERER IR MERCADO AMANHÃ"
- "Buenos días, mi nombre es Jazmín" → "BOM DIA MEU NOME JAZMÍN"
- "Fundación Jazmín construye espacios inclusivos" → "FUNDAÇÃO JAZMÍN CONSTRUIR ESPAÇO INCLUSIVO"

IMPORTANTE: Devolvé SOLO la glosa, sin explicaciones ni comillas.`
        },
        {
          role: 'user',
          content: text.trim()
        }
      ]
    });

    const gloss = completion.choices[0].message.content.trim();
    console.log(`[translate] "${text.slice(0,50)}" → "${gloss.slice(0,60)}"`);
    res.send(gloss);

  } catch (err) {
    console.error('[translate] Error:', err.message);
    res.status(500).json({ error: err.message });
  }
});

// ─── Health check ──────────────────────────────────────────────────────────
app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'senas-es', version: '1.0.0' });
});

app.listen(PORT, () => {
  console.log(`🤟 Señas-ES corriendo en http://localhost:${PORT}`);
  console.log(`   Translator: POST /translate`);
  console.log(`   Demo:       http://localhost:${PORT}/`);
});
