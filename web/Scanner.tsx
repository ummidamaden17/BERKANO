
import { useState } from 'react';
import { translations } from './translations';
import type { Language } from './translations';

type Analysis = {
  plant: string;
  scientific: string;
  health: string;
  watering: string;
  sunlight: string;
  temperature: string;
  humidity: string;
  soil: string;
  care: string[];
  comparison: string;
};

type Observation = {
  image: string;
  result: Analysis;
  date: string;
};

type Plant = {
  id: string;
  name: string;
  observations: Observation[];
};

const STORAGE = 'berkano_my_plants_v1';

function loadPlants(): Plant[] {
  try {
    const saved = localStorage.getItem(STORAGE);

    if (saved) {
      const plants = JSON.parse(saved);
      return Array.isArray(plants) ? plants : [];
    }

    // Preserve observations from the previous version.
    const old = JSON.parse(
      localStorage.getItem('berkano_plant_history_v2') || '[]'
    );

    if (Array.isArray(old) && old.length) {
      return [{
        id: 'previous-plant',
        name: old[old.length - 1].result.plant,
        observations: old,
      }];
    }

    return [];
  } catch {
    return [];
  }
}

function compressImage(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onerror = reject;

    reader.onload = () => {
      const photo = new Image();

      photo.onerror = reject;

      photo.onload = () => {
        const scale = Math.min(
          1,
          768 / Math.max(photo.width, photo.height)
        );

        const canvas = document.createElement('canvas');

        canvas.width = Math.max(
          1, Math.round(photo.width * scale)
        );

        canvas.height = Math.max(
          1, Math.round(photo.height * scale)
        );

        const ctx = canvas.getContext('2d');

        if (!ctx) {
          reject(new Error('Image processing failed'));
          return;
        }

        ctx.fillStyle = '#ffffff';

        ctx.fillRect(
          0, 0, canvas.width, canvas.height
        );

        ctx.drawImage(
          photo, 0, 0, canvas.width, canvas.height
        );

        resolve(canvas.toDataURL('image/jpeg', 0.75));
      };

      photo.src = reader.result as string;
    };

    reader.readAsDataURL(file);
  });
}

export default function Scanner({
  language,
  initialMode = 'library',
  onHistory,
}: {
  language: Language;
  initialMode?: 'library' | 'new';
  onHistory?: () => void;
}) {
  const t = translations[language];

  const [plants, setPlants] = useState<Plant[]>(loadPlants);

  const [mode, setMode] = useState<
  'library' | 'new' | 'followup'
>(initialMode);

  const [selectedId, setSelectedId] =
    useState<string | null>(null);

  const [image, setImage] =
    useState<string | null>(null);

  const [result, setResult] =
    useState<Analysis | null>(null);

  const [previous, setPrevious] =
    useState<Observation | null>(null);

  const [loading, setLoading] = useState(false);
  const [preparing, setPreparing] = useState(false);
  const [error, setError] = useState('');

  const w = {
    en: {
      title: 'My plants',
      add: 'Add a new plant',
      followup: 'Add follow-up photo',
      history: 'Observation history',
      back: 'Back to my plants',
      newTitle: 'Scan a new plant',
      followTitle: 'Monitor your plant',
      previous: 'Previous photo',
      current: 'New photo',
      compare: 'Compare photographs',
      comparison: 'Visible changes',
      plant: 'Likely plant identification',
      health: 'Plant health',
      temperature: 'Temperature',
      humidity: 'Humidity',
      soil: 'Soil',
      plan: 'Personalized care plan',
      next: 'Next recommended check',
      last: 'Last observation',
      empty: 'Add your first plant to begin monitoring.',
      instructions: 'Upload a new photo of the same plant.',
      tip: 'Use similar lighting, distance and camera angle.',
      wait: 'AI is analyzing your plant. Please wait.',
      warning: 'AI identification and recommendations may be inaccurate.',
      rename: 'Rename plant',
      remove: 'Remove plant',
      confirm: 'Delete this plant and its observations?',
      saved: 'Observation saved',
      invalid: 'Choose a JPG, PNG or WebP image under 5 MB.',
      storage: 'Browser storage is full. Changes could not be saved permanently.',
      failed: 'Analysis failed',
      change: 'Change photo',
      format: 'JPG, PNG or WebP · Max 5 MB',
      days: '14 days',
      baseline: 'First observation saved. Add another photo to compare changes.',
    },

    kk: {
      title: 'Менің өсімдіктерім',
      add: 'Жаңа өсімдік қосу',
      followup: 'Жаңа бақылау суретін қосу',
      history: 'Бақылау тарихы',
      back: 'Менің өсімдіктеріме оралу',
      newTitle: 'Жаңа өсімдікті талдау',
      followTitle: 'Өсімдіктің жағдайын бақылау',
      previous: 'Алдыңғы сурет',
      current: 'Жаңа сурет',
      compare: 'Суреттерді салыстыру',
      comparison: 'Байқалған өзгерістер',
      plant: 'Өсімдіктің болжамды түрі',
      health: 'Өсімдіктің жағдайы',
      temperature: 'Температура',
      humidity: 'Ылғалдылық',
      soil: 'Топырақ',
      plan: 'Жеке күтім жоспары',
      next: 'Келесі ұсынылатын бақылау күні',
      last: 'Соңғы бақылау',
      empty: 'Бақылауды бастау үшін алғашқы өсімдігіңізді қосыңыз.',
      instructions: 'Осы өсімдіктің жаңа суретін жүктеңіз.',
      tip: 'Суреттерді бірдей жарықта, қашықтықта және бұрыштан түсіріңіз.',
      wait: 'Жасанды интеллект өсімдіктің жағдайын талдап жатыр. Сәл күте тұрыңыз.',
      warning: 'Жасанды интеллект өсімдіктің түрін анықтауда және күтім ұсынуда қателесуі мүмкін.',
      rename: 'Өсімдіктің атауын өзгерту',
      remove: 'Өсімдікті өшіру',
      confirm: 'Өсімдікті және оның бақылау тарихын өшіру керек пе?',
      saved: 'Бақылау нәтижесі сақталды',
      invalid: '5 МБ-тан кіші JPG, PNG немесе WebP суретін таңдаңыз.',
      storage: 'Браузер жады толды. Өзгерістер тұрақты сақталмады.',
      failed: 'Талдау сәтсіз аяқталды',
      change: 'Суретті өзгерту',
      format: 'JPG, PNG немесе WebP · 5 МБ дейін',
      days: '14 күн',
      baseline: 'Алғашқы бақылау сақталды. Өзгерістерді салыстыру үшін жаңа сурет қосыңыз.',
    },

    ru: {
      title: 'Мои растения',
      add: 'Добавить новое растение',
      followup: 'Добавить фото для наблюдения',
      history: 'История наблюдений',
      back: 'Вернуться к моим растениям',
      newTitle: 'Анализ нового растения',
      followTitle: 'Наблюдение за растением',
      previous: 'Предыдущее фото',
      current: 'Новое фото',
      compare: 'Сравнить фотографии',
      comparison: 'Заметные изменения',
      plant: 'Предполагаемый вид растения',
      health: 'Состояние растения',
      temperature: 'Температура',
      humidity: 'Влажность',
      soil: 'Почва',
      plan: 'Индивидуальный план ухода',
      next: 'Следующая рекомендуемая проверка',
      last: 'Последнее наблюдение',
      empty: 'Добавьте первое растение, чтобы начать наблюдение.',
      instructions: 'Загрузите новое фото этого же растения.',
      tip: 'Используйте одинаковое освещение, расстояние и ракурс.',
      wait: 'Искусственный интеллект анализирует растение. Пожалуйста, подождите.',
      warning: 'ИИ может ошибаться при определении растения и составлении рекомендаций.',
      rename: 'Переименовать растение',
      remove: 'Удалить растение',
      confirm: 'Удалить растение и историю наблюдений?',
      saved: 'Наблюдение сохранено',
      invalid: 'Выберите JPG, PNG или WebP до 5 МБ.',
      storage: 'Память браузера заполнена. Изменения не сохранены постоянно.',
      failed: 'Ошибка анализа',
      change: 'Изменить фото',
      format: 'JPG, PNG или WebP · До 5 МБ',
      days: '14 дней',
      baseline: 'Первое наблюдение сохранено. Добавьте новое фото для сравнения.',
    },
  }[language];

  const locale = {
    en: 'en-GB',
    kk: 'kk-KZ',
    ru: 'ru-RU',
  }[language];

  function formatDate(date: string | Date) {
    return new Date(date).toLocaleDateString(locale);
  }

  function nextDate(date: string) {
    const next = new Date(date);
    next.setDate(next.getDate() + 14);
    return formatDate(next);
  }

  function savePlants(updated: Plant[]) {
    setPlants(updated);

    try {
      localStorage.setItem(
        STORAGE,
        JSON.stringify(updated)
      );
      return true;
    } catch {
      setError(w.storage);
      return false;
    }
  }

  function startNew() {
    setMode('new');
    setSelectedId(null);
    setImage(null);
    setResult(null);
    setPrevious(null);
    setError('');
  }

  function startFollowup(plant: Plant) {
    const last =
      plant.observations[plant.observations.length - 1];

    setSelectedId(plant.id);
    setPrevious(last);
    setMode('followup');
    setImage(null);
    setResult(null);
    setError('');
  }

  function goBack() {
  setMode('library');
  setResult(null);
  setImage(null);
  setPrevious(null);
  setError('');

  if (onHistory) {
    onHistory();
  }
}

  function renamePlant(plant: Plant) {
    const name = window.prompt(w.rename, plant.name);

    if (!name?.trim()) return;

    savePlants(
      plants.map(p =>
        p.id === plant.id
          ? { ...p, name: name.trim() }
          : p
      )
    );
  }

  function removePlant(id: string) {
    if (!window.confirm(w.confirm)) return;

    savePlants(plants.filter(p => p.id !== id));
  }

  async function selectImage(
    event: React.ChangeEvent<HTMLInputElement>
  ) {
    const file = event.target.files?.[0];

    if (!file) return;

    setError('');
    setImage(null);

    if (
      !['image/jpeg', 'image/png', 'image/webp']
        .includes(file.type) ||
      file.size > 5 * 1024 * 1024
    ) {
      setError(w.invalid);
      return;
    }

    setPreparing(true);

    try {
      setImage(await compressImage(file));
    } catch {
      setError(w.invalid);
    } finally {
      setPreparing(false);
    }
  }

  async function analyzePlant() {
    if (!image || loading || preparing || result) return;

    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',

        headers: {
          'Content-Type': 'application/json',
        },

        body: JSON.stringify({
          image,
          language,
          previousImage: previous?.image,
          previousResult: previous
            ? JSON.stringify(previous.result)
            : undefined,
        }),
      });

      const raw = await response.text();

      if (!raw.trim()) {
        throw new Error(
          `Empty server response: HTTP ${response.status}`
        );
      }

      const data = JSON.parse(raw);

      if (!response.ok || !data.result) {
        throw new Error(data.error || w.failed);
      }

      const analysis: Analysis = data.result;

      if (typeof analysis.plant !== 'string') {
        throw new Error(w.failed);
      }

      const observation: Observation = {
        image,
        result: analysis,
        date: new Date().toISOString(),
      };

      if (mode === 'followup' && selectedId) {
        savePlants(
          plants.map(plant =>
            plant.id === selectedId
              ? {
                  ...plant,
                  observations: [
                    ...plant.observations,
                    observation,
                  ],
                }
              : plant
          )
        );
      } else {
        const plant: Plant = {
          id: crypto.randomUUID(),
          name: analysis.plant,
          observations: [observation],
        };

        savePlants([...plants, plant]);
        setSelectedId(plant.id);
      }

      setResult(analysis);

    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : w.failed
      );
    } finally {
      setLoading(false);
    }
  }

  const cardStyle = {
    padding: '18px',
    marginTop: '14px',
    borderRadius: '18px',
    background: 'rgba(120,160,120,0.12)',
    border: '1px solid rgba(120,160,120,0.25)',
    overflowWrap: 'anywhere' as const,
  };

  const secondaryButton = {
    padding: '12px',
    borderRadius: '12px',
    border: '1px solid #789680',
    background: 'transparent',
    color: 'inherit',
    cursor: 'pointer',
    width: '100%',
    marginTop: '10px',
  };

  function infoCard(
    icon: string,
    title: string,
    value: string
  ) {
    return (
      <div style={cardStyle}>
        <div style={{ fontSize: '26px' }}>
          {icon}
        </div>

        <strong>{title}</strong>

        <p style={{
          lineHeight: 1.7,
          marginTop: '10px',
        }}>
          {value || '—'}
        </p>
      </div>
    );
  }

  function photoCard(
    src: string,
    title: string,
    date?: string
  ) {
    return (
      <div>
        <img
          src={src}
          alt={title}
          style={{
            width: '100%',
            height: '170px',
            objectFit: 'contain',
            borderRadius: '14px',
            background: 'rgba(120,160,120,0.08)',
          }}
        />

        <strong>{title}</strong>

        {date && (
          <p>{formatDate(date)}</p>
        )}
      </div>
    );
  }

  return (
    <section className="page">

      <h1>
        🌿 {mode === 'library'
          ? w.title
          : mode === 'new'
            ? w.newTitle
            : w.followTitle}
      </h1>

      {mode === 'library' ? (
        <>

          <button
            className="analyze"
            onClick={startNew}
          >
            ＋ {w.add}
          </button>

          {!plants.length && (
            <section className="card">
              <p>{w.empty}</p>
            </section>
          )}

          {plants.map(plant => {
            const last =
              plant.observations[
                plant.observations.length - 1
              ];

            if (!last) return null;

            return (
              <section
                className="card"
                key={plant.id}
                style={{ marginTop: '18px' }}
              >

                <img
                  className="preview"
                  src={last.image}
                  alt={plant.name}
                />

                <h2>🪴 {plant.name}</h2>

                <i>{last.result.scientific}</i>

                <p>
                  {w.last}: {formatDate(last.date)}
                </p>

                <div style={cardStyle}>
                  <small>📅 {w.next}</small>

                  <h2 style={{ margin: '10px 0' }}>
                    {nextDate(last.date)}
                  </h2>

                  <p>{w.tip}</p>
                </div>

                <button
                  className="analyze"
                  onClick={() => startFollowup(plant)}
                  style={{ marginTop: '16px' }}
                >
                  📷 {w.followup}
                </button>

                <details style={cardStyle}>
                  <summary style={{
                    cursor: 'pointer',
                    fontWeight: 600,
                  }}>
                    📊 {w.history}
                    {' '}({plant.observations.length})
                  </summary>

                  {[...plant.observations]
                    .reverse()
                    .map((observation, index) => (
                      <div
                        key={`${observation.date}-${index}`}
                        style={cardStyle}
                      >
                        {photoCard(
                          observation.image,
                          formatDate(observation.date)
                        )}

                        <p>{observation.result.health}</p>

                        {infoCard(
                          '💧',
                          t.watering,
                          observation.result.watering
                        )}

                        {infoCard(
                          '☀️',
                          t.sunlight,
                          observation.result.sunlight
                        )}

                        <strong>📋 {w.plan}</strong>

                        <ol>
                          {observation.result.care.map(
                            (step, i) => (
                              <li key={i}>{step}</li>
                            )
                          )}
                        </ol>

                        <p>
                          {observation.result.comparison}
                        </p>
                      </div>
                    ))}
                </details>

                <button
                  style={secondaryButton}
                  onClick={() => renamePlant(plant)}
                >
                  ✏️ {w.rename}
                </button>

                <button
                  style={secondaryButton}
                  onClick={() => removePlant(plant.id)}
                >
                  {w.remove}
                </button>

              </section>
            );
          })}

        </>
      ) : (
        <>

          <button
            style={secondaryButton}
            onClick={goBack}
            disabled={loading || preparing}
          >
            ← {w.back}
          </button>

          <section
            className="card"
            style={{ marginTop: '18px' }}
          >

            {previous && (
              <>
                <p>{w.instructions}</p>

                <div style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '12px',
                }}>

                  {photoCard(
                    previous.image,
                    w.previous,
                    previous.date
                  )}

                  {image ? (
                    photoCard(image, w.current)
                  ) : (
                    <div style={{
                      ...cardStyle,
                      display: 'grid',
                      placeItems: 'center',
                      textAlign: 'center',
                    }}>
                      📷 {w.current}
                    </div>
                  )}

                </div>

                <p>{w.tip}</p>
              </>
            )}

            {!previous && image && (
              <img
                className="preview"
                src={image}
                alt={w.current}
              />
            )}

            {!result && (
              <>
                <label className="upload">
                  <span className="upload-icon">
                    📷
                  </span>

                  <strong>
                    {image ? w.change : t.upload}
                  </strong>

                  <small>{w.format}</small>

                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={selectImage}
                    disabled={loading || preparing}
                  />
                </label>

                <button
                  className="analyze"
                  onClick={analyzePlant}
                  disabled={
                    !image || loading || preparing
                  }
                >
                  {loading || preparing
                    ? t.analyzing
                    : previous
                      ? `📊 ${w.compare}`
                      : `✦ ${t.analyze}`}
                </button>
              </>
            )}

            {loading && (
              <div style={cardStyle}>
                <progress style={{
                  width: '100%',
                  accentColor: '#20583e',
                }} />

                <p>{w.wait}</p>
              </div>
            )}

          </section>

          {result && (
            <section className="insights">

              <h2>🌿 {t.results}</h2>

              <div style={cardStyle}>
                <small>{w.plant}</small>
                <h2>{result.plant}</h2>
                <i>{result.scientific}</i>
              </div>

              {previous && infoCard(
                '📊',
                w.comparison,
                result.comparison
              )}

              {infoCard(
                '🩺', w.health, result.health
              )}

              <div style={{
                display: 'grid',
                gridTemplateColumns:
                  'repeat(2, minmax(0, 1fr))',
                gap: '12px',
              }}>
                {infoCard(
                  '💧', t.watering, result.watering
                )}

                {infoCard(
                  '☀️', t.sunlight, result.sunlight
                )}

                {infoCard(
                  '🌡️',
                  w.temperature,
                  result.temperature
                )}

                {infoCard(
                  '💦',
                  w.humidity,
                  result.humidity
                )}
              </div>

              {infoCard('🪴', w.soil, result.soil)}

              <div style={cardStyle}>
                <strong>📋 {w.plan}</strong>

                <ol style={{ lineHeight: 1.8 }}>
                  {(result.care || []).map(
                    (step, index) => (
                      <li key={index}>{step}</li>
                    )
                  )}
                </ol>
              </div>

              {!previous && (
                <p style={cardStyle}>
                  {w.baseline}
                </p>
              )}

              <div style={cardStyle}>
                <small>📅 {w.next}</small>

                <h1>{w.days}</h1>

                <strong>
                  {nextDate(
                    plants.find(p => p.id === selectedId)
                      ?.observations.slice(-1)[0]?.date
                    || new Date().toISOString()
                  )}
                </strong>
              </div>

              <small style={{
                display: 'block',
                marginTop: '16px',
              }}>
                {w.warning}
              </small>

              {!error && (
                <p style={cardStyle}>
                  ✓ {w.saved}
                </p>
              )}

              <button
                className="analyze"
                onClick={goBack}
                style={{ marginTop: '16px' }}
              >
                {w.back}
              </button>

            </section>
          )}

        </>
      )}

      {error && (
        <div className="error">{error}</div>
      )}

    </section>
  );
}
