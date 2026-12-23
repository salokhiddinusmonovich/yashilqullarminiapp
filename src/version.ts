// Версия Mini App и история обновлений. Новая версия → добавить запись сверху
// и поднять APP_VERSION: у всех один раз откроется окно «Что нового».
import type { Lang } from "./types";

export const APP_VERSION = "2.0.0";

interface Release { v: string; date: Record<Lang, string>; items: Record<Lang, string[]> }

export const CHANGELOG: Release[] = [
  {
    v: "2.0",
    date: { uz: "Dekabr, 2026", ru: "Декабрь 2026", en: "December 2026" },
    items: {
      uz: ["Yangi ko'rinish, sayt bilan bir xil uslubda", "Kaft endi sizniki: ballaringiz bilan pastdan yuqoriga to'ladi", "Yorug' va qorong'i mavzu bitta tugma bilan", "Asosiy ekran soddalashdi, tafsilotlar Profilda"],
      ru: ["Новый вид, в одном стиле с сайтом", "Ладонь теперь ваша: она заполняется баллами снизу вверх", "Светлая и тёмная тема одной кнопкой", "Главная стала проще, подробности лежат в Профиле"],
      en: ["A new look that matches the website", "The hand is yours now: your points fill it from the bottom up", "Light and dark theme in one tap", "A simpler home screen, with the details in your profile"],
    },
  },
  {
    v: "1.8",
    date: { uz: "Dekabr, 2026", ru: "Декабрь 2026", en: "December 2026" },
    items: {
      uz: ["Ballaringiz nimadan yig'ilgani, reytingdagi va hududdagi o'rningiz Profilda", "Tadbirni shu yerning o'zida baholang", "Asosiy ekranda hozir nima qilish mumkinligi ko'rinadi"],
      ru: ["В Профиле видно, из чего сложились баллы и какое у вас место в рейтинге и в регионе", "Мероприятие можно оценить прямо в приложении", "На главной подсказываем, что сделать сейчас"],
      en: ["Profile shows where your points came from and your rank overall and in your region", "Rate an event right in the app", "Home suggests what to do now"],
    },
  },
  {
    v: "1.7",
    date: { uz: "22-dekabr, 2026", ru: "22 декабря 2026", en: "22 December 2026" },
    items: {
      uz: ["❄ Qishki ko'rinish: sovuq ranglar, qor va pasportda qor qirrasi", "🧹 Ilova yengillashdi: eko-xarita va do'kon olib tashlandi, faqat eng kerakli qoldi"],
      ru: ["❄ Зимний вид: холодные оттенки, снег и снежная кромка на паспорте", "🧹 Приложение стало легче: убрали эко-карту и магазин, осталось только нужное"],
      en: ["❄ Winter look: cool tones, snowfall and a snowy edge on the passport", "🧹 A lighter app: the eco-map and shop are gone, only what matters is left"],
    },
  },
  {
    v: "1.6",
    date: { uz: "22-dekabr, 2026", ru: "22 декабря 2026", en: "22 December 2026" },
    items: {
      uz: ["📸 Skrinshot → ball: Yashil Qo'llar haqida ulashing, skrinshot yuboring — +5 ball"],
      ru: ["📸 Скриншот → баллы: расскажите о Yashil Qo'llar и пришлите скриншот — +5 баллов"],
      en: ["📸 Screenshot → points: share Yashil Qo'llar and send a screenshot — +5 points"],
    },
  },
  {
    v: "1.5",
    date: { uz: "28-sentabr, 2026", ru: "28 сентября 2026", en: "28 September 2026" },
    items: {
      uz: ["🗺 Eko-xarita — volontyorlar xabar bergan iflos joylar va qaysilari tozalandi", "📍 Iflos joy haqida xabar bering: rasm + joylashuv → qabul qilinsa +5 ball, tozalansa +10", "🧹 «Oldin / keyin» — siz xabar bergan joy tozalanganda"],
      ru: ["🗺 Эко-карта — грязные места, о которых сообщили волонтёры, и какие уже убраны", "📍 Сообщите о грязном месте: фото + геолокация → примем — +5 баллов, уберём — +10", "🧹 «До / после» — когда место, о котором вы сообщили, убрано"],
      en: ["🗺 Eco-map — dirty spots reported by volunteers and which ones are cleaned", "📍 Report a dirty spot: photo + location → accepted +5 points, cleaned +10", "🧹 «Before / after» — when a spot you reported is cleaned"],
    },
  },
  {
    v: "1.4",
    date: { uz: "28-sentabr, 2026", ru: "28 сентября 2026", en: "28 September 2026" },
    items: {
      uz: ["🌍 Mening hissam — nechta kg chiqindi yig'dingiz va nechta ko'chat ekdingiz", "📸 Tadbirlardan rasmlar — koordinatorlar yuklaydi, Profildagi muhrni bosing", "🎁 Dekabrda — «Yashil Qo'llar Wrapped»: yilingiz hikoya ko'rinishida, stories uchun rasm bilan"],
      ru: ["🌍 Мой вклад — сколько кг мусора вы собрали и сколько деревьев посадили", "📸 Фото с мероприятий — загружают координаторы, нажмите на печать в Профиле", "🎁 В декабре — «Yashil Qo'llar Wrapped»: ваш год в формате историй, с картинкой для сторис"],
      en: ["🌍 My impact — how many kg of litter you collected and trees you planted", "📸 Event photos — uploaded by coordinators, tap a stamp in Profile", "🎁 In December — «Yashil Qo'llar Wrapped»: your year as a story, with a picture for stories"],
    },
  },
  {
    v: "1.3",
    date: { uz: "28-sentabr, 2026", ru: "28 сентября 2026", en: "28 September 2026" },
    items: {
      uz: ["📄 Volontyorlik CV (PDF) — barcha tadbirlaringiz bitta hujjatda", "⏳ Navbat — joy qolmasa, navbatga yoziling: joy bo'shasa avtomatik yozamiz", "🎓 Sertifikatlar endi fasl dizaynida (kuz, qish, bahor, yoz)", "📅 Har dushanba — hududingiz tadbirlari botga keladi"],
      ru: ["📄 Волонтёрское CV (PDF) — все мероприятия одним документом", "⏳ Очередь — нет мест? Встаньте в очередь: освободится — запишем автоматически", "🎓 Сертификаты теперь в сезонном дизайне (осень, зима, весна, лето)", "📅 По понедельникам — мероприятия вашего региона приходят в бот"],
      en: ["📄 Volunteer CV (PDF) — all your events in one document", "⏳ Waitlist — event full? Join the queue and we'll sign you up automatically", "🎓 Certificates now use seasonal designs (autumn, winter, spring, summer)", "📅 Every Monday — your region's events arrive in the bot"],
    },
  },
  {
    v: "1.2",
    date: { uz: "28-sentabr, 2026", ru: "28 сентября 2026", en: "28 September 2026" },
    items: {
      uz: ["🎓 Sertifikatlarim — barcha sertifikatlaringiz Profilda, tadbirdan keyin botga ham keladi", "🔥 Seriyalar va oy chellenji — har oy tadbirga keling", "🗺 Hududlar reytingi — qaysi hudud eng faol", "👥 Do'stni taklif qiling — birinchi tadbiriga kelsa +5 ball", "⏰ Botda eslatmalar: tadbirdan bir kun va 2 soat oldin", "🤖 Botda yordamchi: «❓ Qo'llanma» → «🤖 Savol berish»"],
      ru: ["🎓 Мои сертификаты — все сертификаты в Профиле, после мероприятия приходят и в бот", "🔥 Серии и челлендж месяца — приходите каждый месяц", "🗺 Рейтинг регионов — какой регион самый активный", "👥 Пригласите друга — +5 баллов, когда он придёт на первое мероприятие", "⏰ Напоминания в боте: за день и за 2 часа до мероприятия", "🤖 Помощник в боте: «❓ Инструкция» → «🤖 Задать вопрос»"],
      en: ["🎓 My certificates — all your certificates in Profile, also sent to the bot after events", "🔥 Streaks and a monthly challenge — come every month", "🗺 Region ranking — which region is the most active", "👥 Invite a friend — +5 points when they attend their first event", "⏰ Bot reminders a day and 2 hours before events", "🤖 Help assistant in the bot: «❓ How it works» → «🤖 Ask a question»"],
    },
  },
  {
    v: "1.1",
    date: { uz: "27-sentabr, 2026", ru: "27 сентября 2026", en: "27 September 2026" },
    items: {
      uz: ["🛍 Eko-do'kon (beta): sovg'alar, narxlar va «Xohlayman» tugmasi", "📍 Skaner endi faqat o'z hududingiz tadbirlarini ko'rsatadi", "✨ Versiyalar va «Yangiliklar» oynasi"],
      ru: ["🛍 Эко-магазин (бета): подарки, цены и кнопка «Хочу»", "📍 Сканер показывает только мероприятия вашего региона", "✨ Версии и окно «Что нового»"],
      en: ["🛍 Eco shop (beta): gifts, prices and an «I want it» button", "📍 The scanner now shows only your region's events", "✨ Versions and a «What's new» window"],
    },
  },
  {
    v: "1.0",
    date: { uz: "Sentabr, 2026", ru: "Сентябрь 2026", en: "September 2026" },
    items: {
      uz: ["🪪 Volontyor pasporti: ballar va daraja", "🎟 Tadbirlarga bir bosishda yozilish", "📱 Shaxsiy QR-kod — internetsiz ham", "🏅 Muhrlar va nishonlar", "🏆 Reyting va hudud jamoasi", "📷 Koordinatorlar uchun skaner", "✏️ Profilni tahrirlash"],
      ru: ["🪪 Паспорт волонтёра: баллы и уровень", "🎟 Запись на мероприятия в одно касание", "📱 Личный QR-код — даже без интернета", "🏅 Печати и нашивки", "🏆 Рейтинг и команда региона", "📷 Сканер для координаторов", "✏️ Редактирование профиля"],
      en: ["🪪 Volunteer passport: points and level", "🎟 One-tap event sign-up", "📱 Personal QR code — works offline", "🏅 Stamps and badges", "🏆 Leaderboard and regional team", "📷 Scanner for coordinators", "✏️ Profile editing"],
    },
  },
];

const SEEN_KEY = "yq_seen_version";
export function shouldShowWhatsNew(): boolean {
  try { return localStorage.getItem(SEEN_KEY) !== APP_VERSION; } catch { return false; }
}
export function markWhatsNewSeen() {
  try { localStorage.setItem(SEEN_KEY, APP_VERSION); } catch { /* */ }
}
