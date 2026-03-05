# 🤟 Señas-ES — VLibras en Español

Adaptación de [VLibras](https://vlibras.gov.br) para español.  
Traduce texto en español a glosa LIBRAS usando OpenAI GPT-4o, y la reproduce con el avatar 3D de VLibras.

## ¿Cómo funciona?

```
Texto español → GPT-4o (ES→glosa LIBRAS) → VLibras Player → Avatar 3D
```

### Ejemplo
```
Input:  "Hola, ¿cómo estás? Quiero ir al mercado mañana."
Output: "OLÁ COMO VOCÊ ESTAR EU QUERER IR MERCADO AMANHÃ"
```

## Deploy

### Variables de entorno
```
OPENAI_API_KEY=sk-...
PORT=3030 (opcional)
```

### Local
```bash
npm install
OPENAI_API_KEY=sk-... npm start
# Demo en http://localhost:3030
```

### Railway
[![Deploy on Railway](https://railway.app/button.svg)](https://railway.app)

1. Fork este repo
2. Crear nuevo proyecto en Railway
3. Agregar `OPENAI_API_KEY` en variables de entorno
4. Deploy automático

## Integrar en cualquier sitio web

```html
<!-- 1. Incluir el widget Señas-ES -->
<script src="https://tu-deploy.railway.app/senas-widget.js"></script>

<!-- 2. Activar en tu página -->
<script>new SenasES('https://tu-deploy.railway.app');</script>
```

## Stack
- **Node.js + Express** — servidor y API de traducción
- **OpenAI GPT-4o-mini** — traducción ES → glosa LIBRAS  
- **VLibras** (UFPB/RNPI) — avatar 3D y diccionario de señas

## Créditos
- [VLibras](https://github.com/spbgovbr-vlibras) — UFPB / Rede Nacional de Pesquisa e Inovação (RNPI)
- OpenAI GPT-4o — traducción inteligente ES→LIBRAS
