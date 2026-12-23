// Переводы Mini App. Язык — тот же, что выбран в боте (приходит с сервера).
import type { Lang } from "./types";

const uz = {
  // личный кабинет
  dbPoints: "Ballarim", dbMonth: "Shu oyda", dbPlace: "Reytingda", dbRegion: "Hududda", dbOf: "{n} kishidan", dbToNext: "Yuqoriroq o'rin uchun yana {n} ball", dbFrom: "Ballar nimadan yig'ildi", dbYear: "Oxirgi 12 oy, ball", dbLast: "Oxirgi ballar", dbNone: "Hali ball yo'q. Birinchi tadbir +10, tasdiqlangan skrinshot +30.", dbLevel: "Keyingi darajagacha {n} ball: {e} ta tadbir yoki {s} ta skrinshot", dbLevelE: "Keyingi darajagacha {n} ball: {e} ta tadbir", dbPending: "Tekshirilmoqda: {n} ta skrinshot", k_event: "Tadbirlar", k_shot: "Skrinshotlar", k_friend: "Do'stlar", k_birthday: "Tug'ilgan kun", k_spot: "Iflos joylar", k_other: "Boshqa", stTitle: "Hozir qilsa bo'ladi", stRegion: "Hududingizni tanlang", stRegionS: "Hududsiz tadbirga yozilib bo'lmaydi", stProfile: "Profilni to'ldiring", stRate: "«{t}» qanday o'tdi?", stRateS: "Bahongizni jamoa ko'radi", rateNote: "Nima yoqdi yoki yoqmadi? (ixtiyoriy)", rateSend: "Yuborish", rateOk: "Rahmat, bahongiz jamoaga yetib bordi", rateErr: "Yuborilmadi, qayta urinib ko'ring", pf_f_photo: "rasm", pf_f_phone: "telefon", pf_f_age: "tug'ilgan sana", pf_f_region: "hudud", mon: "Yan Fev Mar Apr May Iyn Iyl Avg Sen Okt Noy Dek",
  founder: "Asoschi", tabRating: "Reyting", tabTeam: "Jamoa", teamEmpty: "Hududingizda hozircha jamoa yo'q", notFound: "Topilmadi",
  noShow: "Oldingi tadbirga kelmadingiz",
  otherRegion: "Boshqa hudud", otherRegionHint: "Bu tadbir {region} uchun. Faqat o'z hududingizdagi tadbirlarga yozilish mumkin.",
  passTitle: "Eko-talon",
  edit: "Tahrirlash", editTitle: "Profilni tahrirlash", changePhoto: "Rasmni almashtirish",
  fName: "Ism familiya", fRegion: "Hudud", fPhone: "Telefon", fromTg: "Telegramdan olish", fEmail: "Email",
  fBirth: "Tug'ilgan sana", fBirthHint: "Faqat sizga va jamoaga ko'rinadi", fOccupation: "Mashg'ulot", fDistrict: "Tuman yoki shahar", fDistrictFirst: "Avval hududni tanlang", fOptionsRetry: "Ro'yxat yuklanmadi. Qayta urinish", fEdu: "O'qish yoki ish joyi", fExp: "Volontyorlik tajribasi",
  save: "Saqlash", saving: "Saqlanmoqda…",
  err_required: "To'ldiring", err_invalid: "Noto'g'ri", err_taken: "Bu email band",
  accounts: "Hisoblar", connected: "Ulangan", notConnected: "Ulanmagan",
  accSite: "Sayt · yashilqollar.uz",
  accSiteOn: "Email va parol bilan kirasiz: {email}",
  accSiteNoEmail: "Saytga email orqali kirish uchun avval email qo'shing",
  accSiteTg: "Saytga Telegram orqali ham kirish mumkin",
  setPw: "Parol o'rnatish", changePw: "Parolni almashtirish", addEmail: "Email qo'shish", openSite: "Saytni ochish",
  pwTitle: "Sayt uchun parol", pwShort: "Kamida 8 belgi",
  filterMine: "Hududim", filterAll: "Barchasi", filterJoined: "Yozilganlarim", noJoined: "Siz hali hech qayerga yozilmagansiz",
  share: "Ulashish", shareText: "Keling, birga qatnashamiz: {title} 🌿",
  startsIn: "Boshlanishiga", live: "Hozir bo'lyapti", cdD: "kun", cdH: "soat", cdM: "daq", cdS: "son",
  badges: "Yutuqlar",
  b_first: "Birinchi qadam", b_first_d: "1 ta tadbirda qatnashing",
  b_five: "Faol volontyor", b_five_d: "5 ta tadbir",
  b_ten: "Tabiat do'sti", b_ten_d: "10 ta tadbir",
  b_legend: "Afsona", b_legend_d: "25 ta tadbir",
  b_tree: "Daraxt", b_tree_d: "150 ball to'plang",
  b_guard: "Himoyachi", b_guard_d: "300 ball to'plang",
  b_plan: "Rejachi", b_plan_d: "Kelgusi tadbirga yoziling",
  b_team: "Jamoa a'zosi", b_team_d: "Koordinator yoki tashkilotchi bo'ling",
  invite: "Do'stingizni taklif qiling", inviteBtn: "Taklif qilish",
  inviteMsg: "Men Yashil Qo'llar volontyoriman! Sen ham qo'shil 🌿",
  theme: "Mavzu", themeDark: "Qorong'i", themeLight: "Yorug'", themeAuto: "Avto",
  tabHome: "Asosiy", tabEvents: "Tadbirlar", tabQr: "QR", tabScan: "Skaner", tabTop: "Reyting", tabProfile: "Profil",
  hello: "Salom", points: "eko-ball",
  attendedN: "{n} ta tadbirda qatnashgan",
  nextEvent: "Keyingi tadbiringiz", showQr: "QR-kodni ko'rsatish", joinGroup: "Guruhga qo'shilish",
  noNext: "Siz hali hech qaysi tadbirga yozilmagansiz",
  upcoming: "Kelgusi tadbirlar", seeAll: "Barchasi",
  noEvents: "Hududingizda hozircha tadbirlar yo'q",
  today: "Bugun", tomorrow: "Ertaga", inDays: "{n} kundan keyin",
  spots: "{n}/{max} joy", spotsLeft: "{n} joy qoldi", full: "Joylar tugadi",
  registered: "Yozilgansiz", attended: "Qatnashgansiz",
  register: "Yozilish", registering: "Yozilmoqda…",
  joinedHint: "Tadbir kuni QR-kodingizni koordinatorga ko'rsating.",
  subscribeFirst: "Avval kanalimizga a'zo bo'ling", openChannel: "Kanalni ochish",
  gone: "Bu tadbir endi mavjud emas", fullErr: "Afsuski, joylar tugadi",
  topTitle: "Eng faol volontyorlar", myPlace: "Sizning o'rningiz", you: "Siz",

  language: "Til", openBot: "Botni ochish", region: "Hudud", role: "Rol",
  scanTitle: "Skaner", pickEvent: "Tadbirni tanlang", scanBtn: "Skanerlash", continuous: "Uzluksiz rejim",
  scanPopup: "Volontyorning QR-kodini skaner qiling",
  cameFrom: "keldi",
  scanOk: "+10 ball berildi",
  scanAlready: "Allaqachon belgilangan", scanNotFound: "Foydalanuvchi topilmadi", scanBadQr: "Bu Yashil Qo'llar QR-kodi emas",
  searchPh: "Ism, @username yoki telefon", mark: "Belgilash",
  noStaffEvents: "Yaqin kunlarda tadbirlar yo'q", scanUnsupported: "Skaner ishlashi uchun Telegram'ni yangilang",
  unregTitle: "Avval botda ro'yxatdan o'ting", unregText: "Ro'yxatdan o'tish bir daqiqa oladi. Keyin ilovaga qayting.",
  errTitle: "Ulanib bo'lmadi", errText: "Internetni tekshirib, qayta urinib ko'ring.", retry: "Qayta urinish",
  onlyTelegram: "Bu ilova Telegram ichida ochiladi.",
  whatsNew: "Yangiliklar", wnGot: "Tushunarli", wnNew: "Yangi",
  scanWrongRegion: "Bu odam {pregion}dan, tadbir esa {eregion}da — boshqa hudud odamini belgilab bo'lmaydi. Tadbirni tekshiring.",
  scanAdminAll: "Admin: barcha hududlar va oxirgi 60 kunlik tadbirlar", scanFromShot: "Skrinshotdan (QR rasmi)", scanReading: "QR o'qilmoqda…",
  scanRegionOnly: "Faqat hududingiz tadbirlari: {region}", scanOtherRegion: "Bu tadbir boshqa hududda — skaner qila olmaysiz",
  scanConfirmTitle: "Boshqa hudud!", scanConfirmText: "{name} — {pregion}. Tanlangan tadbir: «{title}» ({eregion}). Tadbir to'g'ri tanlanganmi?",
  scanConfirmYes: "Ha, belgilash", scanConfirmNo: "Yo'q, tadbirni almashtiraman", scanUndo: "Bekor qilish",
  scanNow: "Hozir skaner qilinmoqda", scanPopupFor: "«{title}» — volontyor QR-kodini skaner qiling",
  tabRegions: "Hududlar", regMonth: "bu oy", regTotal: "jami", regVols: "volontyor", regMine: "Sizning hududingiz",
  b_streak3: "Barqaror", b_streak3_d: "3 oy ketma-ket", b_streak6: "Olmos", b_streak6_d: "6 oy ketma-ket",
  refTitle: "Do'stlaringiz", refStats: "Taklif qilganlar: {invited} · kelganlar: {joined} · +{earned} ball",
  certs: "Sertifikatlarim",
  waitLeave: "Navbatdan chiqish", waitCount: "navbatda {n} kishi",
  impTitle: "Mening hissam", impKg: "kg chiqindi", impBags: "qop", impTrees: "ko'chat", impEvents: "tadbir",
  impHint: "{n} ta tadbir natijasi bo'yicha: umumiy natija qatnashchilarga teng bo'linadi",
  impEmpty: "Koordinator tadbir natijasini kiritgach, hissangiz shu yerda chiqadi",
  impEvTitle: "Tadbir natijasi", impTogether: "Birgalikda", impMine: "Sizning hissangiz", impPeople: "{n} kishi qatnashdi", impNoPhotos: "Rasmlar hali yo'q",
  impOpen: "Natija",
  wrBanner: "{y} yakunlari tayyor!",
  wrHi: "{name}, bu sizning {y}-yilingiz", wrTap: "Davom etish uchun bosing", wrEvents: "tadbirda qatnashdingiz",
  wrImpact: "Sizning hissangiz", wrMonths: "Faol oylaringiz", wrSeason: "Sevimli faslingiz",
  wrAmong: "{region} volontyorlari orasida", wrPlace: "{n}-o'rin · {total} kishidan", wrTogether: "{y}-yilda birgalikda",
  wrShareTitle: "Yilingizni ulashing",
  wrStory: "Telegram stories", wrSave: "Rasmni saqlash", wrSend: "Do'stlarga yuborish",
  wrShareText: "Mening {y}-yilim Yashil Qo'llar bilan 💚", wrSaveHint: "Save the picture and add it to your Instagram story",
  wrVol: "volontyor",
  rpSending: "Yuborilmoqda…",
  rpRetry: "Qayta urinish",
  s_kuz: "Kuz", s_qish: "Qish", s_bahor: "Bahor", s_yoz: "Yoz",
  close: "Yopish",
  // 📸 Skrinshot → ball
  pfEarned: "+{n} ball olindi",
  pfPending: "{n} ta tekshiruvda",
  pfHint: "Yashil Qo'llar haqida ulashing va skrinshot yuboring. Asoschi tekshiradi, ball balansingizga tushadi.",
  pfPick: "Skrinshot yuborish, +{n} ball",
  pfOk: "Yuborildi! Asoschi tekshirgach, botga xabar keladi.",
  pfLeft: "Bugun yana {n} ta yuborish mumkin",
  pf_limit: "Bugun {n} ta yubordingiz. Ertaga yana yuborishingiz mumkin.",
  pf_dup: "Bu skrinshot allaqachon yuborilgan. Boshqasini tanlang.",
  pf_bad: "Rasmni ochib bo'lmadi. Boshqa rasm tanlang.",
  pfError: "Yuborib bo'lmadi. Internetni tekshirib, qayta urinib ko'ring.",
  pfMine: "Mening skrinshotlarim",
  ps_new: "Tekshiruvda",
  ps_rejected: "Rad etildi",
  // дизайн 2027
  heroLeft: "Yana {n} ball, va kaft to'ladi", heroFull: "Kaft to'ldi: bu eng yuqori daraja", palmAria: "Kaft logotipi {n}% to'lgan", seats: "{n} joy qoldi", noNextHint: "Quyidan tadbir tanlang va yoziling", noEventsHint: "Yangi sana belgilanishi bilan shu yerda chiqadi", noRegion: "Hududingiz tanlanmagan. Tanlasangiz, shu yerda yaqin tadbirlar chiqadi.", inviteText: "Yangi odam bilan qop tezroq to'ladi.", joinedOk: "Yozildingiz", stamps: "Qatnashgan tadbirlaringiz", stampsEmpty: "Birinchi tadbirdan keyin bu yerda yozuv paydo bo'ladi", noHistory: "Hali tadbirlarda qatnashmagan", certHint: "Sertifikat tadbirdan keyingi kuni botga keladi va shu yerda, Profilda saqlanadi.", certOpen: "Ochish", certSend: "Botga", certSent: "Yuborildi", certNone: "Tadbirga kelib QR-kodni skanerlating, sertifikat shu yerda paydo bo'ladi", waitJoin: "Navbatga turish", waitYou: "Navbatdasiz, o'rningiz: {pos}", waitHint: "Kimdir kela olmasa, joy avtomatik sizga o'tadi va bot xabar beradi.", cvBtn: "Volontyor CV (PDF)", cvHint: "Barcha tadbirlar bitta hujjatda: o'qish, ish yoki grant uchun", regHint: "Shu oydagi qatnashuvlar bo'yicha hududlar.", teamHint: "Hududingiz jamoasi va loyiha asoschilari. Savol bo'lsa, ularga yozing.", noShowHint: "Yozilib kelmadingiz, shuning uchun keyingi 2 ta tadbirga yozila olmaysiz. Undan keyin yana mumkin.", qrTitle: "Kodingizni ko'rsating", qrHint: "Koordinator uni joyida skanerlaydi, ball o'zi tushadi", qrTip: "Ekran yorug'ligini oshiring, tezroq skanerlanadi", accSiteNoPw: "Email bor, parol yo'q. Saytga kirish uchun parol qo'ying", pwHint: "Kamida 8 belgi. Saytga {email} va shu parol bilan kirasiz.", refHint: "Do'stingiz havolangiz orqali kelib, birinchi tadbirda qatnashsa, sizga +{bonus} ball", pfTitle: "Skrinshot uchun ball", pfCard: "Biz haqimizda hikoya joylang va skrinshotini yuboring", mTitle: "Oylar bo'yicha", mStreak: "Ketma-ket oylar: {n}", mGoal: "Bu oy {goal} tadbirdan {n} tasida bo'ldingiz", mNone: "Hali bu oy tadbirda bo'lmadingiz", wrBannerText: "Yilingiz hikoyalarda, musiqa bilan", wrPreview: "Admin uchun oldindan ko'rish", wrZero: "Bu yil kelolmadingiz. Kelasi yil birga bo'lamiz!", wrStreak: "Eng uzun seriyangiz, ketma-ket oylar: {n}", wrFirst: "Birinchisi: «{t}», {d}", themeBtn: "Mavzuni almashtirish", password: "Parol", settings: "Sozlamalar", scanAdded: "Yozilmagan edi, avtomatik qo'shildi", scanUndone: "Bekor qilindi, ballar qaytarildi",
};

type Dict = typeof uz;

const ru: Dict = {
  // личный кабинет
  dbPoints: "Мои баллы", dbMonth: "В этом месяце", dbPlace: "В рейтинге", dbRegion: "В регионе", dbOf: "из {n}", dbToNext: "Ещё {n} баллов, и вы подниметесь на место выше", dbFrom: "Из чего сложились баллы", dbYear: "Баллы за 12 месяцев", dbLast: "Последние начисления", dbNone: "Баллов пока нет. Первое мероприятие даст +10, одобренный скриншот +30.", dbLevel: "До следующего уровня {n} баллов. Мероприятий: {e} или скриншотов: {s}", dbLevelE: "До следующего уровня {n} баллов. Мероприятий: {e}", dbPending: "Скриншотов на проверке: {n}", k_event: "Мероприятия", k_shot: "Скриншоты", k_friend: "Друзья", k_birthday: "День рождения", k_spot: "Грязные места", k_other: "Другое", stTitle: "Что сделать сейчас", stRegion: "Укажите свой регион", stRegionS: "Без региона нельзя записаться на мероприятие", stProfile: "Заполните профиль", stRate: "Как прошло «{t}»?", stRateS: "Оценку увидит команда", rateNote: "Что понравилось или нет? (необязательно)", rateSend: "Отправить", rateOk: "Спасибо, оценка дошла до команды", rateErr: "Не отправилось, попробуйте ещё раз", pf_f_photo: "фото", pf_f_phone: "телефон", pf_f_age: "дата рождения", pf_f_region: "регион", mon: "Янв Фев Мар Апр Май Июн Июл Авг Сен Окт Ноя Дек",
  founder: "Основатель", tabRating: "Рейтинг", tabTeam: "Команда", teamEmpty: "В вашем регионе пока нет команды", notFound: "Не найдено",
  noShow: "Вы не пришли на прошлое мероприятие",
  otherRegion: "Другой регион", otherRegionHint: "Это мероприятие для региона «{region}». Записаться можно только в своём регионе.",
  passTitle: "Эко-талон",
  edit: "Изменить", editTitle: "Редактировать профиль", changePhoto: "Сменить фото",
  fName: "Имя и фамилия", fRegion: "Регион", fPhone: "Телефон", fromTg: "Взять из Telegram", fEmail: "Email",
  fBirth: "Дата рождения", fBirthHint: "Видна только вам и команде", fOccupation: "Чем занимаетесь", fDistrict: "Район или город", fDistrictFirst: "Сначала выберите регион", fOptionsRetry: "Список не загрузился. Повторить", fEdu: "Место учёбы или работы", fExp: "Волонтёрский опыт",
  save: "Сохранить", saving: "Сохраняем…",
  err_required: "Заполните", err_invalid: "Неверно", err_taken: "Этот email уже занят",
  accounts: "Аккаунты", connected: "Подключено", notConnected: "Не подключено",
  accSite: "Сайт · yashilqollar.uz",
  accSiteOn: "Вход по email и паролю: {email}",
  accSiteNoEmail: "Чтобы входить на сайт по email, сначала добавьте email",
  accSiteTg: "На сайт можно войти и через Telegram",
  setPw: "Задать пароль", changePw: "Сменить пароль", addEmail: "Добавить email", openSite: "Открыть сайт",
  pwTitle: "Пароль для сайта", pwShort: "Минимум 8 символов",
  filterMine: "Мой регион", filterAll: "Все", filterJoined: "Мои записи", noJoined: "Вы пока никуда не записаны",
  share: "Поделиться", shareText: "Пойдём вместе: {title} 🌿",
  startsIn: "До начала", live: "Идёт сейчас", cdD: "дн", cdH: "ч", cdM: "мин", cdS: "сек",
  badges: "Достижения",
  b_first: "Первый шаг", b_first_d: "Поучаствуйте в 1 мероприятии",
  b_five: "Активист", b_five_d: "5 мероприятий",
  b_ten: "Друг природы", b_ten_d: "10 мероприятий",
  b_legend: "Легенда", b_legend_d: "25 мероприятий",
  b_tree: "Дерево", b_tree_d: "Наберите 150 баллов",
  b_guard: "Защитник", b_guard_d: "Наберите 300 баллов",
  b_plan: "Планировщик", b_plan_d: "Запишитесь на ближайшее мероприятие",
  b_team: "В команде", b_team_d: "Станьте координатором или организатором",
  invite: "Пригласите друга", inviteBtn: "Пригласить",
  inviteMsg: "Я волонтёр Yashil Qo'llar! Присоединяйся 🌿",
  theme: "Тема", themeDark: "Тёмная", themeLight: "Светлая", themeAuto: "Авто",
  tabHome: "Главная", tabEvents: "События", tabQr: "QR", tabScan: "Сканер", tabTop: "Рейтинг", tabProfile: "Профиль",
  hello: "Привет", points: "эко-баллов",
  attendedN: "Мероприятий: {n}",
  nextEvent: "Ваше ближайшее мероприятие", showQr: "Показать QR-код", joinGroup: "Вступить в группу",
  noNext: "Вы пока не записаны ни на одно мероприятие",
  upcoming: "Ближайшие мероприятия", seeAll: "Все",
  noEvents: "В вашем регионе пока нет мероприятий",
  today: "Сегодня", tomorrow: "Завтра", inDays: "через {n} дн.",
  spots: "{n}/{max} мест", spotsLeft: "осталось {n} мест", full: "Мест нет",
  registered: "Вы записаны", attended: "Вы участвовали",
  register: "Записаться", registering: "Записываем…",
  joinedHint: "В день мероприятия покажите QR-код координатору.",
  subscribeFirst: "Сначала подпишитесь на наш канал", openChannel: "Открыть канал",
  gone: "Мероприятие больше недоступно", fullErr: "К сожалению, мест нет",
  topTitle: "Самые активные волонтёры", myPlace: "Ваше место", you: "Вы",

  language: "Язык", openBot: "Открыть бота", region: "Регион", role: "Роль",
  scanTitle: "Сканер", pickEvent: "Выберите мероприятие", scanBtn: "Сканировать", continuous: "Сканировать подряд",
  scanPopup: "Наведите камеру на QR-код волонтёра",
  cameFrom: "пришли",
  scanOk: "+10 баллов начислено",
  scanAlready: "Уже отмечен", scanNotFound: "Пользователь не найден", scanBadQr: "Это не QR-код Yashil Qo'llar",
  searchPh: "Имя, @username или телефон", mark: "Отметить",
  noStaffEvents: "Мероприятий на ближайшие дни нет", scanUnsupported: "Обновите Telegram, чтобы работал сканер",
  unregTitle: "Сначала зарегистрируйтесь в боте", unregText: "Это займёт минуту. Потом вернитесь в приложение.",
  errTitle: "Не удалось подключиться", errText: "Проверьте интернет и попробуйте ещё раз.", retry: "Повторить",
  onlyTelegram: "Это приложение открывается внутри Telegram.",
  whatsNew: "Что нового", wnGot: "Понятно", wnNew: "Новое",
  scanWrongRegion: "Человек из региона {pregion}, а мероприятие — {eregion}. Людей из другого региона отмечать нельзя — проверьте мероприятие.",
  scanAdminAll: "Админ: все регионы и мероприятия за последние 60 дней", scanFromShot: "Со скриншота (фото QR)", scanReading: "Читаем QR…",
  scanRegionOnly: "Только мероприятия вашего региона: {region}", scanOtherRegion: "Мероприятие другого региона — сканировать нельзя",
  scanConfirmTitle: "Другой регион!", scanConfirmText: "{name} — {pregion}. Выбрано мероприятие: «{title}» ({eregion}). Мероприятие выбрано правильно?",
  scanConfirmYes: "Да, отметить", scanConfirmNo: "Нет, сменю мероприятие", scanUndo: "Отменить",
  scanNow: "Сейчас сканируем", scanPopupFor: "«{title}» — наведите камеру на QR волонтёра",
  tabRegions: "Регионы", regMonth: "за месяц", regTotal: "всего", regVols: "волонтёров", regMine: "Ваш регион",
  b_streak3: "Стабильный", b_streak3_d: "3 месяца подряд", b_streak6: "Алмаз", b_streak6_d: "6 месяцев подряд",
  refTitle: "Ваши друзья", refStats: "Приглашено: {invited} · пришли: {joined} · +{earned} баллов",
  certs: "Мои сертификаты",
  waitLeave: "Выйти из очереди", waitCount: "в очереди {n}",
  impTitle: "Мой вклад", impKg: "кг мусора", impBags: "мешков", impTrees: "саженцев", impEvents: "мероприятий",
  impHint: "По итогам {n} мероприятий: общий результат делится поровну между участниками",
  impEmpty: "Когда координатор внесёт итоги мероприятия, ваш вклад появится здесь",
  impEvTitle: "Итоги мероприятия", impTogether: "Вместе", impMine: "Ваш вклад", impPeople: "Участвовало: {n}", impNoPhotos: "Фото пока нет",
  impOpen: "Итоги",
  wrBanner: "Итоги {y} готовы!",
  wrHi: "{name}, это ваш {y} год", wrTap: "Нажмите, чтобы продолжить", wrEvents: "мероприятий с вашим участием",
  wrImpact: "Ваш вклад", wrMonths: "Ваши активные месяцы", wrSeason: "Ваш любимый сезон",
  wrAmong: "Среди волонтёров: {region}", wrPlace: "{n}-е место из {total}", wrTogether: "Вместе в {y} году",
  wrShareTitle: "Поделитесь своим годом",
  wrStory: "Сторис в Telegram", wrSave: "Сохранить картинку", wrSend: "Отправить друзьям",
  wrShareText: "Мой {y} год с Yashil Qo'llar 💚", wrSaveHint: "Сохраните картинку и добавьте её в историю Instagram",
  wrVol: "волонтёров",
  rpSending: "Отправляем…",
  rpRetry: "Попробовать ещё",
  s_kuz: "Осень", s_qish: "Зима", s_bahor: "Весна", s_yoz: "Лето",
  close: "Закрыть",
  // 📸 Skrinshot → ball
  pfEarned: "Получено: +{n}",
  pfPending: "На проверке: {n}",
  pfHint: "Расскажите о Yashil Qo'llar и пришлите скриншот. Основатель проверит, и баллы придут на баланс.",
  pfPick: "Отправить скриншот, +{n}",
  pfOk: "Отправлено! Когда основатель проверит, бот пришлёт сообщение.",
  pfLeft: "Сегодня можно отправить ещё: {n}",
  pf_limit: "Сегодня вы уже отправили {n}. Завтра можно снова.",
  pf_dup: "Этот скриншот уже присылали. Выберите другой.",
  pf_bad: "Не получилось открыть картинку. Выберите другую.",
  pfError: "Не получилось отправить. Проверьте интернет и попробуйте ещё раз.",
  pfMine: "Мои скриншоты",
  ps_new: "На проверке",
  ps_rejected: "Отклонено",
  // дизайн 2027
  heroLeft: "Ещё {n} {pts}, и ладонь заполнится", heroFull: "Ладонь заполнена: это высший уровень", palmAria: "Ладонь, логотип движения, заполнена на {n}%", seats: "Осталось мест: {n}", noNextHint: "Выберите мероприятие ниже и запишитесь", noEventsHint: "Появится здесь, как только назначим дату", noRegion: "Регион не выбран. Выберите его, и здесь появятся ближайшие мероприятия.", inviteText: "Вдвоём мешок наполняется быстрее.", joinedOk: "Вы записаны", stamps: "Где вы были", stampsEmpty: "После первого мероприятия здесь появится запись", noHistory: "Пока без мероприятий", certHint: "Сертификат придёт в бот на следующий день и сохранится здесь, в Профиле.", certOpen: "Открыть", certSend: "В бот", certSent: "Отправлено", certNone: "Приходите на мероприятие и отсканируйте QR, сертификат появится здесь", waitJoin: "Встать в очередь", waitYou: "Вы в очереди, место: {pos}", waitHint: "Если кто-то не сможет прийти, место автоматически перейдёт вам, и бот сообщит.", cvBtn: "Волонтёрское CV (PDF)", cvHint: "Все мероприятия одним документом: для вуза, работы или гранта", regHint: "Регионы по числу участий в этом месяце.", teamHint: "Команда вашего региона и основатели проекта. Есть вопрос, пишите им.", noShowHint: "Вы записались и не пришли, поэтому следующие 2 мероприятия пропускаете. Потом снова можно.", qrTitle: "Покажите этот код", qrHint: "Координатор отсканирует его на месте, и баллы придут сами", qrTip: "Прибавьте яркость экрана, так отсканируют быстрее", accSiteNoPw: "Email есть, пароля нет. Задайте его, чтобы входить на сайт", pwHint: "Минимум 8 символов. На сайт входите с {email} и этим паролем.", refHint: "Друг пришёл по вашей ссылке на первое мероприятие, вам +{bonus} баллов", pfTitle: "Баллы за скриншот", pfCard: "Расскажите о нас в сторис и пришлите скриншот", mTitle: "По месяцам", mStreak: "Месяцев подряд: {n}", mGoal: "В этом месяце вы были на {n} из {goal}", mNone: "В этом месяце вы ещё не были", wrBannerText: "Ваш год в историях, с музыкой", wrPreview: "Предпросмотр для админа", wrZero: "В этом году не получилось прийти. В следующем будем вместе!", wrStreak: "Ваша лучшая серия, месяцев подряд: {n}", wrFirst: "Первое: «{t}», {d}", themeBtn: "Сменить тему", password: "Пароль", settings: "Настройки", scanAdded: "Не был записан, добавлен автоматически", scanUndone: "Отменено, баллы возвращены",
};

const en: Dict = {
  // личный кабинет
  dbPoints: "My points", dbMonth: "This month", dbPlace: "Overall rank", dbRegion: "In my region", dbOf: "of {n}", dbToNext: "{n} more points to move up a place", dbFrom: "Where the points came from", dbYear: "Points over 12 months", dbLast: "Latest points", dbNone: "No points yet. Your first event gives +10, an approved screenshot +30.", dbLevel: "{n} points to the next level. Events: {e} or screenshots: {s}", dbLevelE: "{n} points to the next level. Events: {e}", dbPending: "Screenshots in review: {n}", k_event: "Events", k_shot: "Screenshots", k_friend: "Friends", k_birthday: "Birthday", k_spot: "Dirty spots", k_other: "Other", stTitle: "What to do now", stRegion: "Set your region", stRegionS: "You can't sign up for events without one", stProfile: "Complete your profile", stRate: "How was «{t}»?", stRateS: "The team will see your rating", rateNote: "What did you like or not? (optional)", rateSend: "Send", rateOk: "Thanks, the team got your rating", rateErr: "Couldn't send, please try again", pf_f_photo: "photo", pf_f_phone: "phone", pf_f_age: "date of birth", pf_f_region: "region", mon: "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec",
  founder: "Founder", tabRating: "Leaderboard", tabTeam: "Team", teamEmpty: "No team in your region yet", notFound: "Not found",
  noShow: "You missed the previous event",
  otherRegion: "Other region", otherRegionHint: "This event is for {region}. You can only register in your own region.",
  passTitle: "Eco pass",
  edit: "Edit", editTitle: "Edit profile", changePhoto: "Change photo",
  fName: "Full name", fRegion: "Region", fPhone: "Phone", fromTg: "Use Telegram number", fEmail: "Email",
  fBirth: "Date of birth", fBirthHint: "Only you and the team can see it", fOccupation: "What you do", fDistrict: "District or city", fDistrictFirst: "Choose a region first", fOptionsRetry: "The list didn't load. Retry", fEdu: "Where you study or work", fExp: "Volunteering experience",
  save: "Save", saving: "Saving…",
  err_required: "Required", err_invalid: "Invalid", err_taken: "This email is already used",
  accounts: "Accounts", connected: "Connected", notConnected: "Not connected",
  accSite: "Website · yashilqollar.uz",
  accSiteOn: "Sign in with email & password: {email}",
  accSiteNoEmail: "Add an email first to sign in on the website",
  accSiteTg: "You can also sign in on the website with Telegram",
  setPw: "Set password", changePw: "Change password", addEmail: "Add email", openSite: "Open website",
  pwTitle: "Website password", pwShort: "At least 8 characters",
  filterMine: "My region", filterAll: "All", filterJoined: "My events", noJoined: "You haven't registered anywhere yet",
  share: "Share", shareText: "Let's go together: {title} 🌿",
  startsIn: "Starts in", live: "Happening now", cdD: "d", cdH: "h", cdM: "min", cdS: "sec",
  badges: "Achievements",
  b_first: "First step", b_first_d: "Attend 1 event",
  b_five: "Activist", b_five_d: "5 events",
  b_ten: "Nature's friend", b_ten_d: "10 events",
  b_legend: "Legend", b_legend_d: "25 events",
  b_tree: "Tree", b_tree_d: "Earn 150 points",
  b_guard: "Guardian", b_guard_d: "Earn 300 points",
  b_plan: "Planner", b_plan_d: "Register for an upcoming event",
  b_team: "Team member", b_team_d: "Become a coordinator or organizer",
  invite: "Invite a friend", inviteBtn: "Invite",
  inviteMsg: "I'm a Yashil Qo'llar volunteer! Join me 🌿",
  theme: "Theme", themeDark: "Dark", themeLight: "Light", themeAuto: "Auto",
  tabHome: "Home", tabEvents: "Events", tabQr: "QR", tabScan: "Scanner", tabTop: "Top", tabProfile: "Profile",
  hello: "Hi", points: "eco points",
  attendedN: "Attended {n} events",
  nextEvent: "Your next event", showQr: "Show my QR code", joinGroup: "Join the group",
  noNext: "You haven't registered for any event yet",
  upcoming: "Upcoming events", seeAll: "All",
  noEvents: "No events in your region yet",
  today: "Today", tomorrow: "Tomorrow", inDays: "in {n} days",
  spots: "{n}/{max} spots", spotsLeft: "{n} spots left", full: "Full",
  registered: "You're registered", attended: "You attended",
  register: "Register", registering: "Registering…",
  joinedHint: "Show your QR code to the coordinator on the event day.",
  subscribeFirst: "Please join our channel first", openChannel: "Open channel",
  gone: "This event is no longer available", fullErr: "Sorry, no spots left",
  topTitle: "Most active volunteers", myPlace: "Your place", you: "You",

  language: "Language", openBot: "Open the bot", region: "Region", role: "Role",
  scanTitle: "Scanner", pickEvent: "Choose the event", scanBtn: "Scan", continuous: "Continuous scanning",
  scanPopup: "Point the camera at the volunteer's QR code",
  cameFrom: "checked in",
  scanOk: "+10 points given",
  scanAlready: "Already checked in", scanNotFound: "User not found", scanBadQr: "Not a Yashil Qo'llar QR code",
  searchPh: "Name, @username or phone", mark: "Check in",
  noStaffEvents: "No events in the next few days", scanUnsupported: "Update Telegram to use the scanner",
  unregTitle: "Sign up in the bot first", unregText: "It takes a minute. Then come back to the app.",
  errTitle: "Couldn't connect", errText: "Check your internet and try again.", retry: "Retry",
  onlyTelegram: "This app opens inside Telegram.",
  whatsNew: "What's new", wnGot: "Got it", wnNew: "New",
  scanWrongRegion: "This person is from {pregion}, the event is in {eregion}. You can't mark people from another region — check the event.",
  scanAdminAll: "Admin: all regions and events from the last 60 days", scanFromShot: "From a screenshot (QR image)", scanReading: "Reading the QR…",
  scanRegionOnly: "Only your region's events: {region}", scanOtherRegion: "This event is in another region — you can't scan it",
  scanConfirmTitle: "Different region!", scanConfirmText: "{name} is from {pregion}. Selected event: «{title}» ({eregion}). Is this the right event?",
  scanConfirmYes: "Yes, check in", scanConfirmNo: "No, change the event", scanUndo: "Undo",
  scanNow: "Now scanning", scanPopupFor: "«{title}» — scan the volunteer's QR code",
  tabRegions: "Regions", regMonth: "this month", regTotal: "total", regVols: "volunteers", regMine: "Your region",
  b_streak3: "Steady", b_streak3_d: "3 months in a row", b_streak6: "Diamond", b_streak6_d: "6 months in a row",
  refTitle: "Your friends", refStats: "Invited: {invited} · came: {joined} · +{earned} points",
  certs: "My certificates",
  waitLeave: "Leave the waitlist", waitCount: "{n} waiting",
  impTitle: "My impact", impKg: "kg of litter", impBags: "bags", impTrees: "trees", impEvents: "events",
  impHint: "Based on {n} events: each result is split equally among participants",
  impEmpty: "Once a coordinator enters an event's results, your impact shows up here",
  impEvTitle: "Event results", impTogether: "Together", impMine: "Your share", impPeople: "{n} people took part", impNoPhotos: "No photos yet",
  impOpen: "Results",
  wrBanner: "Your {y} Wrapped is ready!",
  wrHi: "{name}, this was your {y}", wrTap: "Tap to continue", wrEvents: "events you took part in",
  wrImpact: "Your impact", wrMonths: "Your active months", wrSeason: "Your favourite season",
  wrAmong: "Among volunteers of {region}", wrPlace: "#{n} of {total}", wrTogether: "Together in {y}",
  wrShareTitle: "Share your year",
  wrStory: "Telegram story", wrSave: "Save picture", wrSend: "Send to friends",
  wrShareText: "My {y} with Yashil Qo'llar 💚", wrSaveHint: "Save the picture and add it to your Instagram story",
  wrVol: "volunteers",
  rpSending: "Sending…",
  rpRetry: "Try again",
  s_kuz: "Autumn", s_qish: "Winter", s_bahor: "Spring", s_yoz: "Summer",
  close: "Close",
  // 📸 Skrinshot → ball
  pfEarned: "+{n} points earned",
  pfPending: "{n} in review",
  pfHint: "Share Yashil Qo'llar and send a screenshot. The founder checks it and the points go to your balance.",
  pfPick: "Send a screenshot, +{n}",
  pfOk: "Sent! The bot will message you once the founder has checked it.",
  pfLeft: "You can send {n} more today",
  pf_limit: "You've sent {n} today. You can send more tomorrow.",
  pf_dup: "This screenshot was already sent. Please choose another.",
  pf_bad: "We couldn't open this image. Please choose another.",
  pfError: "Couldn't send. Check your connection and try again.",
  pfMine: "My screenshots",
  ps_new: "In review",
  ps_rejected: "Rejected",
  // дизайн 2027
  heroLeft: "{n} more points fill the hand", heroFull: "The hand is full: that's the top level", palmAria: "The hand logo, {n}% full", seats: "{n} spots left", noNextHint: "Pick an event below and sign up", noEventsHint: "It will show up here as soon as we set a date", noRegion: "No region chosen. Set one and nearby events will appear here.", inviteText: "A bag fills up faster with two.", joinedOk: "You're in", stamps: "Where you've been", stampsEmpty: "Your first event will be listed here", noHistory: "No events yet", certHint: "The certificate arrives in the bot the next day and stays here in your profile.", certOpen: "Open", certSend: "To the bot", certSent: "Sent", certNone: "Come to an event and get your QR scanned. The certificate will appear here", waitJoin: "Join the waitlist", waitYou: "You're on the waitlist, place {pos}", waitHint: "If someone can't make it, their spot goes to you automatically and the bot will tell you.", cvBtn: "Volunteer CV (PDF)", cvHint: "All your events in one document: for university, work or a grant", regHint: "Regions by check-ins this month.", teamHint: "Your region's team and the project founders. Got a question? Write to them.", noShowHint: "You signed up and didn't come, so you sit out the next 2 events. After that you can join again.", qrTitle: "Show this code", qrHint: "The coordinator scans it on the spot and your points arrive on their own", qrTip: "Turn up your screen brightness, it scans faster", accSiteNoPw: "There's an email but no password. Set one to sign in on the website", pwHint: "At least 8 characters. Sign in on the website with {email} and this password.", refHint: "When a friend comes to their first event through your link, you get +{bonus} points", pfTitle: "Points for a screenshot", pfCard: "Post a story about us and send the screenshot", mTitle: "Month by month", mStreak: "Months in a row: {n}", mGoal: "{n} of {goal} events this month", mNone: "No events yet this month", wrBannerText: "Your year in stories, with music", wrPreview: "Admin preview", wrZero: "You couldn't make it this year. See you in the next one!", wrStreak: "Your longest streak, months in a row: {n}", wrFirst: "The first: «{t}», {d}", themeBtn: "Switch theme", password: "Password", settings: "Settings", scanAdded: "Wasn't signed up, added automatically", scanUndone: "Undone, points returned",
};

const DICTS: Record<Lang, Dict> = { uz, ru, en };
export type Key = keyof Dict;

let current: Lang = "uz";
export const setLang = (l: Lang) => { current = DICTS[l] ? l : "uz"; };
export const getLang = () => current;

export function t(key: Key, vars?: Record<string, string | number>): string {
  let s = DICTS[current][key] ?? uz[key];
  if (vars) for (const k in vars) s = s.replace(`{${k}}`, String(vars[k]));
  return s;
}

const LOCALES: Record<Lang, string> = { uz: "uz-Latn-UZ", ru: "ru-RU", en: "en-GB" };

// В браузерах (особенно в WebView Telegram) нет узбекских названий месяцев —
// вместо «okt» выводится «M10». Поэтому для uz — свои таблицы.
const UZ_MONTHS = ["yanvar", "fevral", "mart", "aprel", "may", "iyun", "iyul", "avgust", "sentabr", "oktabr", "noyabr", "dekabr"];
const UZ_MONTHS_SHORT = ["yan", "fev", "mar", "apr", "may", "iyn", "iyl", "avg", "sen", "okt", "noy", "dek"];
const UZ_DAYS = ["yakshanba", "dushanba", "seshanba", "chorshanba", "payshanba", "juma", "shanba"];
const UZ_DAYS_SHORT = ["yak", "du", "se", "chor", "pay", "ju", "shan"];

const intl = (iso: string, o: Intl.DateTimeFormatOptions) => {
  try { return new Intl.DateTimeFormat(LOCALES[current], o).format(new Date(iso)); }
  catch { return new Date(iso).toLocaleDateString(); }
};
const pad = (n: number) => String(n).padStart(2, "0");

export const fmt = {
  /** 14:30 */
  time: (iso: string) => { const d = new Date(iso); return `${pad(d.getHours())}:${pad(d.getMinutes())}`; },
  /** 6 */
  day: (iso: string) => String(new Date(iso).getDate()),
  /** okt / окт / Oct */
  monthShort: (iso: string) =>
    current === "uz" ? UZ_MONTHS_SHORT[new Date(iso).getMonth()] : intl(iso, { month: "short" }).replace(".", ""),
  /** 6 okt */
  dayMonth: (iso: string) =>
    current === "uz" ? `${new Date(iso).getDate()} ${UZ_MONTHS_SHORT[new Date(iso).getMonth()]}` : intl(iso, { day: "numeric", month: "short" }),
  /** 6 oktabr / 6 октября / 6 October */
  dayMonthLong: (iso: string) =>
    current === "uz" ? `${new Date(iso).getDate()}-${UZ_MONTHS[new Date(iso).getMonth()]}` : intl(iso, { day: "numeric", month: "long" }),
  /** seshanba, 6-oktabr */
  full: (iso: string) => {
    const d = new Date(iso);
    return current === "uz"
      ? `${UZ_DAYS[d.getDay()]}, ${d.getDate()}-${UZ_MONTHS[d.getMonth()]}`
      : intl(iso, { weekday: "long", day: "numeric", month: "long" });
  },
  /** seshanba / вторник */
  weekday: (iso: string) => current === "uz" ? UZ_DAYS[new Date(iso).getDay()] : intl(iso, { weekday: "long" }),
  /** se 14:30 */
  weekdayTime: (iso: string) => {
    const w = current === "uz" ? UZ_DAYS_SHORT[new Date(iso).getDay()] : intl(iso, { weekday: "short" });
    return `${w} ${fmt.time(iso)}`;
  },
};

/** «Сегодня / Завтра / через 3 дн.» — или null, если дальше недели. */
export function relDay(iso: string): string | null {
  const d = new Date(iso);
  const start = new Date(); start.setHours(0, 0, 0, 0);
  const day = new Date(d); day.setHours(0, 0, 0, 0);
  const diff = Math.round((day.getTime() - start.getTime()) / 86400000);
  if (diff === 0) return t("today");
  if (diff === 1) return t("tomorrow");
  if (diff > 1 && diff <= 7) return t("inDays", { n: diff });
  return null;
}

export const LANG_LABELS: Record<Lang, string> = { uz: "O'zbekcha", ru: "Русский", en: "English" };

/** «1 эко-балл, 2 эко-балла, 5 эко-баллов»; short — без «эко». */
export function pts(n: number, short = false): string {
  if (current !== "ru") return short ? (current === "uz" ? "ball" : "points") : t("points");
  const a = n % 10, b = n % 100;
  return (short ? "" : "эко-") + (a === 1 && b !== 11 ? "балл" : a > 1 && a < 5 && (b < 12 || b > 14) ? "балла" : "баллов");
}
/** Без эмодзи: названия мероприятий и уровней приходят с ними с сервера. */
export const plain = (s: string) => s.replace(/\p{Extended_Pictographic}\uFE0F?/gu, "").replace(/\s{2,}/g, " ").trim();
/** Месяцы коротко: Янв, Фев… */
export const months = () => t("mon").split(" ");
