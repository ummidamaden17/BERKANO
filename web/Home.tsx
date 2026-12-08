
import { useState } from 'react';
import { translations } from './translations';
import type { Language } from './translations';

type Props = {
  language: Language;
  onScan: () => void;
  onGuide: () => void;
  onHistory?: () => void;
};

type Plant = {
  id: string;
  name: string;
  observations: {
    image: string;
    date: string;
    result: {
      plant: string;
      scientific: string;
      health: string;
    };
  }[];
};

function getPlants(): Plant[] {
  try {
    const data = JSON.parse(
      localStorage.getItem('berkano_my_plants_v1') || '[]'
    );

    return Array.isArray(data)
      ? data.filter(p => p.observations?.length)
      : [];
  } catch {
    return [];
  }
}

function dayKey() {
  const d = new Date();

  return [
    d.getFullYear(),
    d.getMonth() + 1,
    d.getDate(),
  ].join('-');
}

export default function Home({
  language,
  onScan,
  onGuide,
  onHistory,
}: Props) {
  const t = translations[language];

  const plants = getPlants();

  const taskKey = 'berkano_daily_tasks_' + dayKey();

  const [tasks, setTasks] = useState<boolean[]>(() => {
    try {
      return JSON.parse(
        localStorage.getItem(taskKey) ||
        '[false,false,false]'
      );
    } catch {
      return [false, false, false];
    }
  });

  const [storageError, setStorageError] = useState(false);

  const w = {
    kk: {
      greeting: 'Сіздің жасыл әлеміңіз',
      subtitle: 'Өсімдіктеріңізді зерттеңіз, күтіңіз және бақылаңыз.',
      plants: 'Өсімдіктер',
      scans: 'Бақылаулар',
      due: 'Бақылау қажет',
      garden: 'Менің бағым',
      all: 'Барлығын көру',
      empty: 'Сіздің бағыңыз әзірге бос. Алғашқы өсімдігіңізді қосыңыз!',
      add: 'Өсімдік қосу',
      calendar: 'Бақылау күнтізбесі',
      next: 'Келесі бақылау',
      overdue: 'Бақылау уақыты келді',
      noDates: 'Өсімдік қосылғаннан кейін бақылау күні көрсетіледі.',
      daily: 'Күнделікті күтім',
      completed: 'Орындалған тапсырмалар',
      tasks: [
        'Топырақтың ылғалдылығын тексеру',
        'Жапырақтардың жағдайын бақылау',
        'Жарық жағдайын тексеру',
      ],
      journal: 'Ботаникалық журнал',
      read: 'Толық оқу',
      search: 'Өсімдікті іздеу',
      scan: 'AI талдау',
      tip: 'Өсімдік күтімі — күнделікті қамқорлық.',
      saveError: 'Тапсырмалар браузерде сақталмады.',
    },

    ru: {
      greeting: 'Ваш зелёный мир',
      subtitle: 'Изучайте растения, ухаживайте за ними и наблюдайте за изменениями.',
      plants: 'Растения',
      scans: 'Наблюдения',
      due: 'Требуют проверки',
      garden: 'Мой сад',
      all: 'Смотреть все',
      empty: 'Ваш сад пока пуст. Добавьте первое растение!',
      add: 'Добавить растение',
      calendar: 'Календарь наблюдений',
      next: 'Следующая проверка',
      overdue: 'Пора проверить растение',
      noDates: 'Добавьте растение, чтобы получить дату проверки.',
      daily: 'Ежедневный уход',
      completed: 'Выполненные задачи',
      tasks: [
        'Проверить влажность почвы',
        'Осмотреть состояние листьев',
        'Проверить освещение',
      ],
      journal: 'Ботанический журнал',
      read: 'Читать полностью',
      search: 'Поиск растений',
      scan: 'AI-анализ',
      tip: 'Уход за растениями начинается с внимания.',
      saveError: 'Не удалось сохранить задачи.',
    },

    en: {
      greeting: 'Your green world',
      subtitle: 'Discover, care for and monitor your plants.',
      plants: 'Plants',
      scans: 'Observations',
      due: 'Checks due',
      garden: 'My garden',
      all: 'View all',
      empty: 'Your garden is empty. Add your first plant!',
      add: 'Add a plant',
      calendar: 'Monitoring calendar',
      next: 'Next check',
      overdue: 'Time to check your plant',
      noDates: 'Add a plant to receive a monitoring date.',
      daily: 'Daily care',
      completed: 'Completed tasks',
      tasks: [
        'Check soil moisture',
        'Inspect the leaves',
        'Check lighting conditions',
      ],
      journal: 'Botanical journal',
      read: 'Read more',
      search: 'Find a plant',
      scan: 'AI analysis',
      tip: 'Healthy plants begin with everyday care.',
      saveError: 'Tasks could not be saved.',
    },
  }[language];

  const locale = {
    kk: 'kk-KZ',
    ru: 'ru-RU',
    en: 'en-GB',
  }[language];

  const articles = [
    {
      icon: '🍂',
      title: {
        kk: 'Жапырақтар неге сарғаяды?',
        ru: 'Почему желтеют листья?',
        en: 'Why do leaves turn yellow?',
      },
      text: {
        kk: 'Жапырақтардың сарғаюына артық суару, жарықтың жетіспеуі, қоректік заттардың тапшылығы немесе табиғи қартаю себеп болуы мүмкін. Алдымен топырақтың ылғалдылығын және жарық жағдайын тексеріңіз. Себебін анықтамай тыңайтқыш қоспаңыз.',
        ru: 'Причинами могут быть перелив, недостаток света, питательных веществ или естественное старение. Сначала проверьте влажность почвы и освещение. Не добавляйте удобрения, пока не определите причину.',
        en: 'Yellow leaves can result from overwatering, insufficient light, nutrient problems or natural ageing. Check soil moisture and lighting first. Avoid adding fertilizer before identifying the cause.',
      },
    },
    {
      icon: '💧',
      title: {
        kk: 'Өсімдікті қалай дұрыс суару керек?',
        ru: 'Как правильно поливать растения?',
        en: 'How to water plants correctly',
      },
      text: {
        kk: 'Суару жиілігі өсімдіктің түріне, температураға және топыраққа байланысты. Суармас бұрын топырақты тексеріңіз. Құмырада дренаж тесіктері болуы керек. Табақшада артық су қалдырмаңыз.',
        ru: 'Частота полива зависит от вида растения, температуры и почвы. Проверяйте грунт перед поливом. Используйте горшки с дренажными отверстиями и сливайте лишнюю воду из поддона.',
        en: 'Watering frequency depends on species, temperature and soil. Check the soil before watering. Use pots with drainage holes and empty excess water from the saucer.',
      },
    },
    {
      icon: '❄️',
      title: {
        kk: 'Қыста өсімдіктерді күту',
        ru: 'Уход за растениями зимой',
        en: 'Winter plant care',
      },
      text: {
        kk: 'Қыста көптеген бөлме өсімдіктерінің өсуі баяулайды. Оларды суық желден және жылыту құрылғыларының тікелей әсерінен қорғаңыз. Жарық пен топырақтың ылғалдылығын бақылап, суаруды өсімдіктің қажеттілігіне қарай реттеңіз.',
        ru: 'Зимой рост многих комнатных растений замедляется. Защищайте их от сквозняков и прямого воздействия отопительных приборов. Следите за светом и влажностью грунта, регулируйте полив.',
        en: 'Many houseplants grow more slowly in winter. Protect them from cold drafts and direct heater exposure. Monitor light and soil moisture, adjusting watering to the plant’s needs.',
      },
    },
    {
      icon: '☀️',
      title: {
        kk: 'Өсімдікке жарық не үшін қажет?',
        ru: 'Зачем растениям нужен свет?',
        en: 'Why plants need light',
      },
      text: {
        kk: 'Өсімдіктер фотосинтез арқылы жарық энергиясын пайдаланады. Кейбір түрлер мол жарықты, ал басқалары шашыраңқы жарықты жақсы көреді. Өсімдікті жаңа жарық жағдайына біртіндеп бейімдеңіз.',
        ru: 'Растения используют энергию света для фотосинтеза. Одним видам нужен яркий свет, другим — рассеянный. Приучайте растение к новым условиям постепенно.',
        en: 'Plants use light energy for photosynthesis. Some species prefer bright light while others prefer indirect light. Acclimate plants gradually to new lighting conditions.',
      },
    },
  ];

  const schedule = plants.map(plant => {
    const last =
      plant.observations[plant.observations.length - 1];

    const next = new Date(last.date);
    next.setDate(next.getDate() + 14);

    return {
      plant,
      last,
      next,
    };
  }).sort(
    (a, b) => a.next.getTime() - b.next.getTime()
  );

  const today = new Date();
  today.setHours(23, 59, 59, 999);

  const due = schedule.filter(
    item => item.next <= today
  ).length;

  const observations = plants.reduce(
    (sum, plant) => sum + plant.observations.length,
    0
  );

  const completed = tasks.filter(Boolean).length;

  function toggleTask(index: number) {
    const updated = tasks.map(
      (task, i) => i === index ? !task : task
    );

    setTasks(updated);

    try {
      localStorage.setItem(
        taskKey,
        JSON.stringify(updated)
      );
      setStorageError(false);
    } catch {
      setStorageError(true);
    }
  }

  const panel = {
    padding: '18px',
    borderRadius: '20px',
    background: 'rgba(120,160,120,0.12)',
    border: '1px solid rgba(120,160,120,0.25)',
    marginTop: '14px',
  };

  const heading = {
    marginTop: '28px',
    marginBottom: '12px',
  };

  return (
    <section className="page">

      <div style={{
        padding: '28px',
        borderRadius: '26px',
        background:
          'linear-gradient(135deg,#153e2b,#43865b)',
        color: '#ffffff',
      }}>
        <small style={{
          letterSpacing: '3px',
          opacity: 0.8,
        }}>
          BERKANO • SMART BOTANY
        </small>

        <div style={{
          fontSize: '56px',
          marginTop: '18px',
        }}>
          🌿
        </div>

        <h1 style={{
          color: '#ffffff',
          fontSize: '32px',
          margin: '12px 0',
        }}>
          {w.greeting}
        </h1>

        <p style={{
          lineHeight: 1.7,
          opacity: 0.9,
        }}>
          {w.subtitle}
        </p>

        <button
          onClick={onScan}
          style={{
            width: '100%',
            background: '#ffffff',
            color: '#20583e',
            padding: '15px',
            border: 'none',
            borderRadius: '14px',
            fontWeight: 700,
            marginTop: '18px',
            cursor: 'pointer',
          }}
        >
          📷 {t.analyze}
        </button>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3,minmax(0,1fr))',
        gap: '8px',
      }}>
        {[
          { icon: '🪴', value: plants.length, label: w.plants },
          { icon: '📊', value: observations, label: w.scans },
          { icon: '📅', value: due, label: w.due },
        ].map(item => (
          <div
            key={item.label}
            style={{
              ...panel,
              padding: '12px 5px',
              textAlign: 'center',
            }}
          >
            <div style={{ fontSize: '23px' }}>
              {item.icon}
            </div>

            <h1 style={{
              fontSize: '30px',
              margin: '8px 0',
            }}>
              {item.value}
            </h1>

            <small style={{ fontSize: '11px' }}>
              {item.label}
            </small>
          </div>
        ))}
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '12px',
        marginTop: '16px',
      }}>
        <button
          className="feature-card"
          onClick={onScan}
        >
          <span>📷</span>
          <h3>{w.scan}</h3>
        </button>

        <button
          className="feature-card"
          onClick={onGuide}
        >
          <span>🔎</span>
          <h3>{w.search}</h3>
        </button>
      </div>

      <h2 style={heading}>🪴 {w.garden}</h2>

      {!plants.length ? (
        <div style={panel}>
          <p>{w.empty}</p>

          <button
            className="analyze"
            onClick={onScan}
          >
            ＋ {w.add}
          </button>
        </div>
      ) : (
        <>
          <div style={{
            display: 'grid',
            gridTemplateColumns:
              'repeat(2,minmax(0,1fr))',
            gap: '12px',
          }}>
            {plants.slice(0, 4).map(plant => {
              const last = plant.observations[
                plant.observations.length - 1
              ];

              return (
                <div
                  key={plant.id}
                  style={{
                    ...panel,
                    padding: '10px',
                  }}
                >
                  <img
                    src={last.image}
                    alt={plant.name}
                    style={{
                      width: '100%',
                      height: '130px',
                      objectFit: 'cover',
                      borderRadius: '14px',
                    }}
                  />

                  <h3 style={{
                    marginTop: '10px',
                    overflowWrap: 'anywhere',
                  }}>
                    {plant.name}
                  </h3>

                  <small>
                    {last.result.scientific}
                  </small>
                </div>
              );
            })}
          </div>

          {onHistory && (
            <button
              className="analyze"
              onClick={onHistory}
              style={{ marginTop: '12px' }}
            >
              {w.all} →
            </button>
          )}
        </>
      )}

      <h2 style={heading}>📅 {w.calendar}</h2>

      {!schedule.length && (
        <div style={panel}>
          {w.noDates}
        </div>
      )}

      {schedule.slice(0, 5).map(item => (
        <div
          key={item.plant.id}
          style={{
            ...panel,
            display: 'flex',
            alignItems: 'center',
            gap: '14px',
          }}
        >
          <div style={{
            minWidth: '65px',
            background: '#20583e',
            color: '#ffffff',
            padding: '12px',
            borderRadius: '14px',
            textAlign: 'center',
          }}>
            <strong style={{ fontSize: '26px' }}>
              {item.next.getDate()}
            </strong>

            <div style={{ fontSize: '11px' }}>
              {item.next.toLocaleDateString(
                locale,
                { month: 'short' }
              )}
            </div>
          </div>

          <div>
            <strong>{item.plant.name}</strong>

            <p style={{ fontSize: '13px' }}>
              {item.next <= today
                ? w.overdue
                : w.next}
            </p>

            <small>
              {item.next.toLocaleDateString(locale)}
            </small>
          </div>
        </div>
      ))}

      <h2 style={heading}>✅ {w.daily}</h2>

      <div style={panel}>
        <p>{w.completed}: {completed}/3</p>

        <div style={{
          height: '9px',
          background: 'rgba(120,160,120,0.25)',
          borderRadius: '10px',
          overflow: 'hidden',
          margin: '14px 0',
        }}>
          <div style={{
            height: '100%',
            width: `${completed / 3 * 100}%`,
            background: '#43865b',
            transition: 'width 0.3s',
          }} />
        </div>

        {w.tasks.map((task, index) => (
          <label
            key={index}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '12px 0',
              cursor: 'pointer',
            }}
          >
            <input
              type="checkbox"
              checked={tasks[index]}
              onChange={() => toggleTask(index)}
              style={{
                width: '20px',
                height: '20px',
                accentColor: '#43865b',
              }}
            />

            <span style={{
              textDecoration: tasks[index]
                ? 'line-through'
                : 'none',
              opacity: tasks[index] ? 0.6 : 1,
            }}>
              {task}
            </span>
          </label>
        ))}

        {storageError && (
          <p>{w.saveError}</p>
        )}
      </div>

      <h2 style={heading}>📖 {w.journal}</h2>

      {articles.map(article => (
        <details
          key={article.icon}
          style={panel}
        >
          <summary style={{
            cursor: 'pointer',
            fontWeight: 700,
            lineHeight: 1.6,
          }}>
            {article.icon} {article.title[language]}
          </summary>

          <p style={{
            marginTop: '16px',
            lineHeight: 1.8,
          }}>
            {article.text[language]}
          </p>
        </details>
      ))}

      <p style={{
        textAlign: 'center',
        opacity: 0.7,
        margin: '28px 0',
      }}>
        🌱 {w.tip}
      </p>

    </section>
  );
}
