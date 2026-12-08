
const express = require('express');

const app = express();

const MODEL = 'gemma3:4b';
const OLLAMA = 'http://127.0.0.1:11434';

app.use(express.json({ limit: '20mb' }));

function cleanImage(image) {
  if (typeof image !== 'string' || !image.trim()) {
    throw new Error('Invalid image');
  }

  return image
    .replace(/^data:image\/[^;]+;base64,/i, '')
    .replace(/\s/g, '');
}

app.get('/api/test', async (req, res) => {
  try {
    const response = await fetch(`${OLLAMA}/api/tags`);

    if (!response.ok) {
      throw new Error('Ollama unavailable');
    }

    const data = await response.json();

    res.json({
      message: 'Berkano server is working!',
      ollama: 'connected',
      model: MODEL,
      modelReady: data.models.some(m => m.name === MODEL)
    });

  } catch (error) {
    res.status(503).json({
      error: error.message
    });
  }
});

app.post('/api/analyze', async (req, res) => {
  try {
    const {
      image,
      language,
      previousImage,
      previousResult
    } = req.body;

    if (!image) {
      return res.status(400).json({
        error: 'No image provided'
      });
    }

    const languages = {
      en: 'English',
      ru: 'Russian',
      kk: 'Kazakh'
    };

    const selectedLanguage =
      languages[language] || 'English';

    const images = previousImage
      ? [cleanImage(previousImage), cleanImage(image)]
      : [cleanImage(image)];

    const prompt = `
You are BERKANO, a plant care assistant.

Analyze the plant photograph carefully.

Write all JSON values in natural ${selectedLanguage}.
Keep JSON keys in English.
Use correct grammar and simple sentences.

For Kazakh, use standard modern Kazakh vocabulary:
өсімдік, жапырақ, топырақ, суару,
ылғалдылық, жарық, температура, күтім.

Return a JSON object with these fields:

plant: likely common plant name.
scientific: likely scientific name.
health: visible condition and possible problems.
watering: practical watering advice.
sunlight: suitable light conditions.
temperature: suitable temperature.
humidity: suitable humidity.
soil: suitable soil and drainage.
care: array of three short care recommendations.
comparison: visible progress compared with the previous photo.

Keep each field short.
Use no Markdown.
Do not repeat recommendations.
Do not invent symptoms.
Do not claim a confirmed diagnosis from a photo.
If uncertain, clearly say so.
If the image is not a plant, explain that.

${previousImage
  ? `Image 1 is the previous photo.
     Image 2 is the current photo.
     Compare visible changes.
     Consider lighting and camera angle.
     Describe improvement, stability,
     worsening or uncertainty.`
  : `Only one photo is provided.
     Explain that this is the baseline assessment.`
}

${previousResult
  ? 'Previous analysis: ' +
    String(previousResult).slice(0, 2000)
  : ''}
`;

    console.log('--------------------------');
    console.log('BERKANO analysis started');
    console.log('Language:', selectedLanguage);
    console.log('Images:', images.length);

    const start = Date.now();

    const response = await fetch(`${OLLAMA}/api/chat`, {
      method: 'POST',

      headers: {
        'Content-Type': 'application/json'
      },

      body: JSON.stringify({
        model: MODEL,

        messages: [
          {
            role: 'user',
            content: prompt,
            images
          }
        ],

        format: 'json',
        stream: false,
        keep_alive: '10m',

        options: {
          temperature: 0.1,
          num_ctx: 4096,
          num_predict: 900,
          repeat_penalty: 1.15
        }
      }),

      signal: AbortSignal.timeout(600000)
    });

    if (!response.ok) {
      throw new Error(await response.text());
    }

    const data = await response.json();

    const raw = data.message?.content;

    if (!raw) {
      throw new Error('Empty AI response');
    }

    let result;

    try {
      result = JSON.parse(raw);
    } catch {
      throw new Error(
        'AI returned incomplete data. Please try again.'
      );
    }

    const fields = [
      'plant', 'scientific', 'health', 'watering',
      'sunlight', 'temperature', 'humidity',
      'soil', 'comparison'
    ];

    if (
      !result ||
      fields.some(key => typeof result[key] !== 'string') ||
      !Array.isArray(result.care) ||
      result.care.some(item => typeof item !== 'string')
    ) {
      throw new Error('Invalid AI result. Please try again.');
    }

    console.log('Analysis completed!');
    console.log(
      'Time:',
      ((Date.now() - start) / 1000).toFixed(1),
      'seconds'
    );

    res.json({ result });

  } catch (error) {
    console.error('BERKANO ERROR:', error.message);

    res.status(500).json({
      error: error.message
    });
  }
});

app.listen(3001, '127.0.0.1', () => {
  console.log('================================');
  console.log('BERKANO AI SERVER IS RUNNING');
  console.log('Model: gemma3:4b');
  console.log('Structured plant analysis enabled');
  console.log('Photo comparison enabled');
  console.log('http://127.0.0.1:3001');
  console.log('================================');
});
