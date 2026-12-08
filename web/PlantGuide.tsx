
import { useState } from 'react';
import type { Language } from './translations';

type Text = [string, string, string];

type Plant = {
  icon: string;
  name: Text;
  latin: string;
  category: string;
  water: number;
  light: number;
  temp: string;
  soil: number;
  humidity: number;
};

const plants: Plant[] = [
  {
    icon: '🌿',
    name: ['Монстера', 'Монстера', 'Monstera'],
    latin: 'Monstera deliciosa',
    category: 'indoor',
    water: 0, light: 0, temp: '18–27°C',
    soil: 0, humidity: 1,
  },
  {
    icon: '🪴',
    name: ['Алоэ вера', 'Алоэ вера', 'Aloe vera'],
    latin: 'Aloe vera',
    category: 'succulent',
    water: 1, light: 1, temp: '18–27°C',
    soil: 1, humidity: 0,
  },
  {
    icon: '🌱',
    name: ['Сансевиерия', 'Сансевиерия', 'Snake plant'],
    latin: 'Dracaena trifasciata',
    category: 'succulent',
    water: 1, light: 2, temp: '18–30°C',
    soil: 1, humidity: 0,
  },
  {
    icon: '🌸',
    name: ['Орхидея', 'Орхидея', 'Orchid'],
    latin: 'Phalaenopsis',
    category: 'flower',
    water: 2, light: 0, temp: '18–28°C',
    soil: 2, humidity: 1,
  },
  {
    icon: '🌵',
    name: ['Кактус', 'Кактус', 'Cactus'],
    latin: 'Mammillaria',
    category: 'cactus',
    water: 1, light: 1, temp: '18–30°C',
    soil: 1, humidity: 0,
  },
  {
    icon: '🌿',
    name: ['Фикус', 'Фикус', 'Rubber plant'],
    latin: 'Ficus elastica',
    category: 'indoor',
    water: 0, light: 0, temp: '18–27°C',
    soil: 0, humidity: 1,
  },
  {
    icon: '🪴',
    name: ['Замиокулькас', 'Замиокулькас', 'ZZ plant'],
    latin: 'Zamioculcas zamiifolia',
    category: 'indoor',
    water: 1, light: 2, temp: '18–28°C',
    soil: 1, humidity: 0,
  },
  {
    icon: '🌱',
    name: ['Хлорофитум', 'Хлорофитум', 'Spider plant'],
    latin: 'Chlorophytum comosum',
    category: 'indoor',
    water: 0, light: 0, temp: '15–27°C',
    soil: 0, humidity: 1,
  },
  {
    icon: '🌿',
    name: ['Драцена', 'Драцена', 'Dracaena'],
    latin: 'Dracaena fragrans',
    category: 'indoor',
    water: 0, light: 2, temp: '18–27°C',
    soil: 0, humidity: 1,
  },
  {
    icon: '🌼',
    name: ['Спатифиллум', 'Спатифиллум', 'Peace lily'],
    latin: 'Spathiphyllum',
    category: 'flower',
    water: 3, light: 0, temp: '18–27°C',
    soil: 0, humidity: 2,
  },
  {
    icon: '🌿',
    name: ['Калатея', 'Калатея', 'Calathea'],
    latin: 'Goeppertia ornata',
    category: 'indoor',
    water: 3, light: 0, temp: '18–27°C',
    soil: 0, humidity: 2,
  },
  {
    icon: '🪴',
    name: ['Ақша ағашы', 'Толстянка', 'Jade plant'],
    latin: 'Crassula ovata',
    category: 'succulent',
    water: 1, light: 1, temp: '15–26°C',
    soil: 1, humidity: 0,
  },
  {
    icon: '🌸',
    name: ['Каланхоэ', 'Каланхоэ', 'Kalanchoe'],
    latin: 'Kalanchoe blossfeldiana',
    category: 'succulent',
    water: 1, light: 1, temp: '15–26°C',
    soil: 1, humidity: 0,
  },
  {
    icon: '🌺',
    name: ['Қазтамақ', 'Пеларгония', 'Geranium'],
    latin: 'Pelargonium',
    category: 'flower',
    water: 0, light: 1, temp: '15–25°C',
    soil: 0, humidity: 0,
  },
  {
    icon: '🌸',
    name: ['Бегония', 'Бегония', 'Begonia'],
    latin: 'Begonia rex-cultorum',
    category: 'flower',
    water: 0, light: 0, temp: '18–25°C',
    soil: 0, humidity: 1,
  },
  {
    icon: '🌿',
    name: ['Эпипремнум', 'Эпипремнум', 'Pothos'],
    latin: 'Epipremnum aureum',
    category: 'indoor',
    water: 0, light: 2, temp: '18–29°C',
    soil: 0, humidity: 1,
  },
  {
    icon: '🌱',
    name: ['Филодендрон', 'Филодендрон', 'Philodendron'],
    latin: 'Philodendron hederaceum',
    category: 'indoor',
    water: 0, light: 0, temp: '18–27°C',
    soil: 0, humidity: 1,
  },
  {
    icon: '🌵',
    name: ['Опунция', 'Опунция', 'Prickly pear'],
    latin: 'Opuntia',
    category: 'cactus',
    water: 1, light: 1, temp: '18–30°C',
    soil: 1, humidity: 0,
  },
  {
    icon: '🌺',
    name: ['Антуриум', 'Антуриум', 'Anthurium'],
    latin: 'Anthurium andraeanum',
    category: 'flower',
    water: 0, light: 0, temp: '18–28°C',
    soil: 0, humidity: 2,
  },
  {
    icon: '🌿',
    name: ['Нефролепис', 'Нефролепис', 'Boston fern'],
    latin: 'Nephrolepis exaltata',
    category: 'indoor',
    water: 3, light: 0, temp: '16–25°C',
    soil: 0, humidity: 2,
  },
];

const watering: Text[] = [
  [
    'Топырақтың үстіңгі қабаты құрғағанда суарыңыз.',
    'Поливайте после высыхания верхнего слоя почвы.',
    'Water when the upper layer of soil dries.',
  ],
  [
    'Топырақ толық немесе дерлік толық құрғағанда суарыңыз.',
    'Поливайте после полного или почти полного высыхания грунта.',
    'Water when the soil is completely or nearly dry.',
  ],
  [
    'Субстрат кебуге жақындағанда суарыңыз. Артық суды ағызыңыз.',
    'Поливайте, когда субстрат почти высохнет. Сливайте лишнюю воду.',
    'Water when the growing medium is nearly dry. Drain excess water.',
  ],
  [
    'Топырақты сәл ылғалды ұстаңыз, бірақ артық суармаңыз.',
    'Поддерживайте грунт слегка влажным, избегая перелива.',
    'Keep soil lightly moist without waterlogging.',
  ],
];

const lighting: Text[] = [
  [
    'Жарық мол, бірақ тікелей күн сәулесі түспейтін орын.',
    'Яркий рассеянный свет.',
    'Bright indirect light.',
  ],
  [
    'Мол жарық. Тікелей күн сәулесіне біртіндеп бейімдеңіз.',
    'Яркий свет. Приучайте к прямому солнцу постепенно.',
    'Bright light. Acclimate gradually to direct sunlight.',
  ],
  [
    'Шашыраңқы жарық жақсы. Әлсіз жарыққа да бейімделе алады.',
    'Предпочитает рассеянный свет, переносит слабое освещение.',
    'Prefers indirect light but tolerates lower light.',
  ],
];

const soils: Text[] = [
  [
    'Борпылдақ, ауа және су өткізетін топырақ.',
    'Рыхлый воздухопроницаемый грунт с хорошим дренажем.',
    'Loose, aerated, well-draining potting mix.',
  ],
  [
    'Кактустар мен суккуленттерге арналған су өткізгіш топырақ.',
    'Хорошо дренированный грунт для кактусов и суккулентов.',
    'Fast-draining cactus and succulent mix.',
  ],
  [
    'Орхидеяға арналған ағаш қабығы негізіндегі субстрат.',
    'Субстрат для орхидей на основе древесной коры.',
    'Orchid growing medium based on bark.',
  ],
];

const humidities: Text[] = [
  [
    'Қалыпты бөлме ылғалдылығы.',
    'Обычная комнатная влажность.',
    'Normal indoor humidity.',
  ],
  [
    'Орташа немесе жоғары ылғалдылық.',
    'Умеренная или повышенная влажность.',
    'Moderate to higher humidity.',
  ],
  [
    'Жоғарырақ ауа ылғалдылығы және жақсы ауа айналымы.',
    'Повышенная влажность и хорошая циркуляция воздуха.',
    'Higher humidity with good air circulation.',
  ],
];

export default function PlantGuide({
  language,
}: {
  language: Language;
}) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [selected, setSelected] = useState<Plant | null>(null);

  const index = {
    kk: 0,
    ru: 1,
    en: 2,
  }[language];

  const w = {
    kk: {
      title: 'Өсімдіктер әлемі',
      subtitle: 'Өсімдігіңізді табыңыз және дұрыс күтім жасауды үйреніңіз.',
      search: 'Өсімдік атауын іздеу...',
      all: 'Барлығы',
      indoor: 'Бөлме өсімдіктері',
      succulent: 'Суккуленттер',
      cactus: 'Кактустар',
      flower: 'Гүлдер',
      found: 'Табылған өсімдіктер',
      empty: 'Өсімдік табылмады. Басқа атаумен іздеп көріңіз.',
      details: 'Толық ақпарат',
      back: 'Энциклопедияға оралу',
      water: 'Суару',
      light: 'Жарық',
      temp: 'Температура',
      humidity: 'Ылғалдылық',
      soil: 'Топырақ',
      problems: 'Күтім кезіндегі мәселелер',
      problemText: 'Жапырақтардың сарғаюы, солуы немесе қоңыр дақтардың пайда болуы әртүрлі себептерден болуы мүмкін. Суару, жарық, температура және зиянкестердің бар-жоғын тексеріңіз.',
      warning: 'Бұл жалпы күтім нұсқаулығы. Өсімдіктің нақты қажеттілігі оның түрі мен өсу жағдайына байланысты.',
      offline: 'Интернетсіз қолжетімді энциклопедия',
    },

    ru: {
      title: 'Мир растений',
      subtitle: 'Найдите растение и узнайте, как правильно за ним ухаживать.',
      search: 'Поиск по названию...',
      all: 'Все',
      indoor: 'Комнатные',
      succulent: 'Суккуленты',
      cactus: 'Кактусы',
      flower: 'Цветущие',
      found: 'Найдено растений',
      empty: 'Растение не найдено. Попробуйте другое название.',
      details: 'Подробнее',
      back: 'Вернуться в энциклопедию',
      water: 'Полив',
      light: 'Освещение',
      temp: 'Температура',
      humidity: 'Влажность',
      soil: 'Почва',
      problems: 'Проблемы ухода',
      problemText: 'Пожелтение, увядание и коричневые пятна могут иметь разные причины. Проверьте полив, свет, температуру и наличие вредителей.',
      warning: 'Это общие рекомендации. Потребности растения зависят от вида и условий выращивания.',
      offline: 'Энциклопедия доступна без интернета',
    },

    en: {
      title: 'World of plants',
      subtitle: 'Find your plant and learn how to care for it.',
      search: 'Search plant names...',
      all: 'All plants',
      indoor: 'Houseplants',
      succulent: 'Succulents',
      cactus: 'Cacti',
      flower: 'Flowering',
      found: 'Plants found',
      empty: 'No plants found. Try another name.',
      details: 'View details',
      back: 'Back to encyclopedia',
      water: 'Watering',
      light: 'Lighting',
      temp: 'Temperature',
      humidity: 'Humidity',
      soil: 'Soil',
      problems: 'Common care problems',
      problemText: 'Yellowing, wilting and brown spots can have different causes. Check watering, light, temperature and signs of pests.',
      warning: 'These are general care guidelines. Exact requirements depend on the species and growing conditions.',
      offline: 'Offline botanical encyclopedia',
    },
  }[language];

  const categories = [
    { id: 'all', label: w.all },
    { id: 'indoor', label: w.indoor },
    { id: 'succulent', label: w.succulent },
    { id: 'cactus', label: w.cactus },
    { id: 'flower', label: w.flower },
  ];

  const filtered = plants.filter(plant => {
    const matchesCategory =
      category === 'all' ||
      plant.category === category;

    const names = [
      ...plant.name,
      plant.latin,
      plant.latin === 'Dracaena trifasciata'
        ? 'Sansevieria trifasciata'
        : '',
    ].join(' ').toLowerCase();

    return matchesCategory &&
      names.includes(search.trim().toLowerCase());
  });

  const panel = {
    padding: '18px',
    borderRadius: '18px',
    background: 'rgba(120,160,120,0.12)',
    border: '1px solid rgba(120,160,120,0.25)',
  };

  function info(
    icon: string,
    title: string,
    text: string
  ) {
    return (
      <div style={panel}>
        <div style={{ fontSize: '28px' }}>
          {icon}
        </div>

        <strong>{title}</strong>

        <p style={{
          lineHeight: 1.7,
          marginTop: '10px',
        }}>
          {text}
        </p>
      </div>
    );
  }

  if (selected) {
    return (
      <section className="page">

        <button
          onClick={() => setSelected(null)}
          style={{
            background: 'transparent',
            border: '1px solid #789680',
            color: 'inherit',
            borderRadius: '12px',
            padding: '12px',
            cursor: 'pointer',
          }}
        >
          ← {w.back}
        </button>

        <div style={{
          ...panel,
          textAlign: 'center',
          marginTop: '18px',
          padding: '28px',
        }}>
          <div style={{ fontSize: '90px' }}>
            {selected.icon}
          </div>

          <h1>{selected.name[index]}</h1>

          <i>{selected.latin}</i>

          <p style={{ marginTop: '12px' }}>
            {categories.find(
              c => c.id === selected.category
            )?.label}
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns:
            'repeat(2,minmax(0,1fr))',
          gap: '12px',
          marginTop: '16px',
        }}>
          {info(
            '💧',
            w.water,
            watering[selected.water][index]
          )}

          {info(
            '☀️',
            w.light,
            lighting[selected.light][index]
          )}

          {info(
            '🌡️',
            w.temp,
            selected.temp
          )}

          {info(
            '💦',
            w.humidity,
            humidities[selected.humidity][index]
          )}
        </div>

        <div style={{ marginTop: '12px' }}>
          {info(
            '🪴',
            w.soil,
            soils[selected.soil][index]
          )}
        </div>

        <div style={{ marginTop: '12px' }}>
          {info(
            '🩺',
            w.problems,
            w.problemText
          )}
        </div>

        <p style={{
          fontSize: '13px',
          opacity: 0.8,
          lineHeight: 1.7,
          marginTop: '20px',
        }}>
          ℹ️ {w.warning}
        </p>

      </section>
    );
  }

  return (
    <section className="page">

      <div style={{
        padding: '24px',
        borderRadius: '24px',
        background:
          'linear-gradient(135deg,#153e2b,#43865b)',
        color: '#ffffff',
      }}>
        <small style={{
          letterSpacing: '2px',
        }}>
          BERKANO • BOTANICAL LIBRARY
        </small>

        <h1 style={{
          color: '#ffffff',
          marginTop: '18px',
        }}>
          🌿 {w.title}
        </h1>

        <p style={{ lineHeight: 1.7 }}>
          {w.subtitle}
        </p>

        <small>
          ● {plants.length} · {w.offline}
        </small>
      </div>

      <input
        type="search"
        value={search}
        onChange={e => setSearch(e.target.value)}
        placeholder={`🔎 ${w.search}`}
        aria-label={w.search}
        style={{
          boxSizing: 'border-box',
          width: '100%',
          padding: '16px',
          border: '1px solid #789680',
          borderRadius: '16px',
          background: 'transparent',
          color: 'inherit',
          fontSize: '16px',
          marginTop: '20px',
        }}
      />

      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '8px',
        margin: '16px 0',
      }}>
        {categories.map(item => (
          <button
            key={item.id}
            onClick={() => setCategory(item.id)}
            style={{
              padding: '10px 14px',
              borderRadius: '24px',
              border: '1px solid #789680',
              background: category === item.id
                ? '#20583e'
                : 'transparent',
              color: category === item.id
                ? '#ffffff'
                : 'inherit',
              cursor: 'pointer',
              fontSize: '12px',
            }}
          >
            {item.label}
          </button>
        ))}
      </div>

      <p style={{
        opacity: 0.8,
        marginBottom: '16px',
      }}>
        {w.found}: {filtered.length}
      </p>

      {!filtered.length && (
        <div style={panel}>
          <p>{w.empty}</p>
        </div>
      )}

      <div style={{
        display: 'grid',
        gridTemplateColumns:
          'repeat(2,minmax(0,1fr))',
        gap: '12px',
      }}>
        {filtered.map(plant => (
          <button
            key={plant.latin}
            onClick={() => setSelected(plant)}
            style={{
              ...panel,
              color: 'inherit',
              textAlign: 'left',
              cursor: 'pointer',
              padding: '14px',
              minWidth: 0,
            }}
          >
            <div style={{
              background: 'rgba(120,160,120,0.12)',
              borderRadius: '16px',
              textAlign: 'center',
              fontSize: '65px',
              padding: '20px 0',
            }}>
              {plant.icon}
            </div>

            <h3 style={{
              marginTop: '14px',
              overflowWrap: 'anywhere',
            }}>
              {plant.name[index]}
            </h3>

            <i style={{
              fontSize: '12px',
              opacity: 0.8,
              overflowWrap: 'anywhere',
            }}>
              {plant.latin}
            </i>

            <p style={{
              fontSize: '12px',
              marginTop: '14px',
              fontWeight: 600,
            }}>
              {w.details} →
            </p>
          </button>
        ))}
      </div>

    </section>
  );
}
