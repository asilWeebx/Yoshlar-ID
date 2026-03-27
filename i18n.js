(function () {
  var STORAGE_KEY = "yoshlar-lang";
  var DEFAULT_LANG = "uz";

  var STRINGS = {
    uz: {
      metaTitle: "Yoshlar ID · Yoshlar uchun milliy raqamli ekotizim",
      metaDesc:
        "Yoshlar ID — Oʻzbekiston yoshlari uchun milliy raqamli ekotizim: shaxs, imkoniyatlar, karera va boshqalar.",
      navAbout: "Biz haqimizda",
      navWhy: "Nima uchun biz",
      navHow: "Qanday ishlaydi",
      navTrust: "Ishonch",
      navPlatform: "Platforma",
      navFaq: "Savol-javob",
      navGetApp: "Ilovani yuklash",
      navTrustMobile: "Ishonch va xavfsizlik",
      navPlatformMobile: "Platforma tuzilmasi",
      ariaNavPrimary: "Asosiy navigatsiya",
      ariaNavFooter: "Pastki navigatsiya",
      ariaOpenMenu: "Menyuni ochish",
      ariaCloseMenu: "Menyuni yopish",
      ariaLang: "Tilni tanlash",
      heroEyebrow: "Oʻzbekiston · Davlat raqami · 14–35 yosh",
      heroTitle1: "Yoshlar uchun yagona",
      heroTitle2: "milliy ekotizim.",
      heroLead:
        "Yoshlar ID — yoshlar shaxsi, taʼlim, karera, startaplar va jamiyat hayoti uchun rejalashtirilgan raqamli qatlam. U millionlarga moʻljallangan, avvalo mobil va ishonchli foydalanish uchun yaratiladi.",
      heroCta1: "Tuzilmani koʻrish",
      heroCta2: "Ilovalarni yuklash",
      heroPill1: "Raqamli yoshlar kartasi va QR",
      heroPill2: "Imkoniyatlar va dasturlar",
      heroPill3: "Veb + mobil",
      idVerified: "Tasdiqlangan",
      idCardLabel: "Raqamli Yoshlar ID",
      idMemberName: "Yosh aʼzosi",
      idAgeLabel: "Yosh",
      idEduLabel: "Taʼlim",
      idSkillsLabel: "Koʻnikmalar",
      aboutHeading: "Ekotizim haqida",
      aboutIntro:
        "Zamonaviy davlat raqami, professional tarmoqlar va taʼlim platformalari gʻoyasidagi aniq axborot tuzilmasi — ochiq interfeys va kengayish imkoniyati bilan.",
      aboutWhoTitle: "Kimlar uchun",
      aboutWhoText:
        "Oʻzbekiston boʻylab 14–35 yoshdagi yoshlar, maktablar, ish beruvchilar, dasturlar va yoshlar bilan ishlaydigan davlat muassasalari.",
      aboutSolveTitle: "Nima muammoni hal qiladi",
      aboutSolveText:
        "Ishonchli shaxs, haqiqiy imkoniyatlarni topish, koʻnikma va karera yoʻllari, startaplar, tadbirlar va volontyorlik — bitta bogʻlangan ekotizimda.",
      aboutBuiltTitle: "Qanday quriladi",
      aboutBuiltText:
        "Oq, minimal yuzalar; koʻk, firuza va och yashil urgʻular; aniq tipografiya; modulli tuzilma — veb va mobil birga.",
      whyHeading: "Nima uchun Yoshlar ID",
      whyIntro:
        "Ekotizim yoshlar, tashkilotlar va mamlakat uchun muhimligi — alohida ilova emas, balki yagona milliy qatlam.",
      why1Title: "Bitta tasdiqlangan shaxs",
      why1Text:
        "Yagona raqamli yoshlar profili va kartasi qayta-qayta hujjatlarni kamaytiradi va dasturlarga kimga xizmat qilayotganini ishonch bilan koʻrsatadi.",
      why2Title: "Hammasi bir joyda",
      why2Text:
        "Ish, grantlar, taʼlim, tadbirlar, volontyorlik va startaplar — profil bilan bogʻlangan; saytlar boʻylab tarqalib ketmaydi.",
      why3Title: "Kengaytirish uchun",
      why3Text:
        "Avvalo mobil UX va modulli platforma ishtirok oʻsishi bilan millionlab foydalanuvchilarni qoʻllab-quvvatlash uchun moʻljallangan.",
      why4Title: "Aqlli yoʻl-yoʻriq",
      why4Text:
        "Tavsiyalar va karyera vositalari keyingi qadamni topishga yordam beradi — taʼlim, ish yoki tadbirkorlik.",
      why5Title: "Jamiyat foydasiga",
      why5Text:
        "Shaffoflik uchun tuzilgan: davlat va hamkorlar umumiy taʼsirni koʻradi, shaxsiy maʼlumotlar himoyalangan.",
      why6Title: "Yoshlar uchun dizayn",
      why6Text:
        "14–35 yosh uchun interfeys va til — tez, aniq va yoshlar texnologiyadan foydalanishiga hurmat bilan.",
      howHeading: "Qanday ishlaydi",
      howIntro: "Toʻrt oddiy bosqich — birinchi tashrifdan faol ishtirokgacha.",
      howStepsAria: "Yoshlar ID qanday ishlaydi",
      step1Title: "Yuklash va roʻyxatdan oʻtish",
      step1Text:
        "Ilovani oʻrnating yoki veb-platformani oching, akkaunt yarating va Yoshlar ID profilingizni boshlang.",
      step2Title: "Shaxsingizni tasdiqlang",
      step2Text:
        "Tasdiqlash bosqichlarini yakunlang — Raqamli yoshlar kartangiz va QR ID dastur va ish beruvchilar uchun ishonchli boʻladi.",
      step3Title: "Profilingizni toʻldiring",
      step3Text:
        "Taʼlim, koʻnikmalar va yutuqlarni qoʻshing — profil arizalar, tavsiyalar va imkoniyatlarni taʼminlaydi.",
      step4Title: "Toping va ariza bering",
      step4Text:
        "Boshqaruv paneli va bozor orqali dasturlar, tadbirlar, ishlar va startap qoʻllab-quvvatlashini toping — bir necha bosishda ariza bering.",
      trustHeading: "Ishonch va xavfsizlik",
      trustIntro:
        "Yoshlar ID foydalanuvchilar, oilalar va tashkilotlar ishonchini qoʻlga kiritish uchun — maxfiylik va xavfsizlikni hisobga olgan holda loyihalanadi.",
      trust1Title: "Maʼlumotlarni himoya qilish",
      trust1Text:
        "Shaxsiy maʼlumotlar kuchli xavfsizlik amaliyotlari boʻyicha qayta ishlanadi; har bir xizmat uchun faqat kerakli ulashiladi.",
      trust2Title: "Tasdiqlangan shaxs",
      trust2Text:
        "Shaxs tekshiruvlari firibgarlikni kamaytiradi va imkoniyatlar haqiqiy yoshlarga yetishini taʼminlaydi.",
      trust3Title: "Ochiq jarayonlar",
      trust3Text:
        "Foydalanuvchilar nimaga ariza berayotganini, kim maʼlumot olayotganini va har bir bosqichda nima boʻlishini koʻradi.",
      trust4Title: "Moderatsiya va qoʻllab-quvvatlash",
      trust4Text:
        "Admin vositalari va siyosatlar adolatli foydalanish, shikoyatlar va platforma sifati uchun ekotizim oʻsishi bilan birga.",
      structHeading: "Platforma tuzilmasi",
      structIntroHtml:
        "Quyida <strong>Yoshlar ID mahsulot xaritasi</strong> — asosiy modullar va har birining tarkibi. Ushbu sahifa viziyani tushuntiradi; jonli mahsulot ushbu yoʻnalishlarni bosqichma-bosqich joriy qiladi.",
      m1t: "Roʻyxatdan oʻtish va raqamli shaxs",
      m1i1: "Roʻyxatdan oʻtish, shaxsni tasdiqlash, Yoshlar ID yaratish",
      m1i2: "Raqamli yoshlar kartasi — pasport uslubidagi karta interfeysi",
      m1i3: "QR kod ID, profil tasdiqlash, koʻnikma profili",
      m1i4: "Karta maydonlari: ism, yosh, taʼlim, koʻnikmalar, yutuqlar",
      m2t: "Shaxsiy boshqaruv paneli",
      m2i1: "Yoshlar ID kartasi, imkoniyatlar lentasi",
      m2i2: "Tavsiya etilgan dasturlar (AI), yutuqlar, faollik statistikasi",
      m2i3: "Kelgusi tadbirlar, gamifikatsiya jarayoni",
      m3t: "Imkoniyatlar bozori",
      m3i1: "Taʼlim, amaliyot, ish, grantlar, startaplar, volontyorlik, tanlovlar",
      m3i2: "Filtrlar, qidiruv, AI tavsiyalari, tez ariza",
      m3i3: "Kartalar: tashkilot, muddat, talablar, mukofotlar",
      m4t: "Karyera rivojlanish markazi",
      m4i1: "Koʻnikma baholash, karyera yoʻllari, oʻquv dasturlari",
      m4i2: "Onlayn taʼlim platformalari bilan integratsiya",
      m4i3: "AI karyera maslahatchisi (chat yordamchisi)",
      m5t: "Startap va innovatsiya markazi",
      m5i1: "Akseleratorlar, investitsiya, tanlovlar, mentorlar, pitch yuborish",
      m5i2: "Startap profil kartalari",
      m6t: "Tadbirlar platformasi",
      m6i1: "Yoshlar tadbirlari, forumlar, hackathonlar, konferensiyalarni koʻrish",
      m6i2: "Kartalar: sana, joy, maʼruzachilar, roʻyxatdan oʻtish",
      m7t: "Volontyor tarmogʻi",
      m7i1: "Ijtimoiy taʼsir loyihalari, volontyor tadbirlari, reyting",
      m7i2: "Volontyor ballari va tan olinishi",
      m8t: "Gamifikatsiya",
      m8i1: "Nishonlar: Faol yosh, Startap yetakchisi, Volontyor qahramoni, Innovator",
      m8i2: "Foydalanuvchi reytingi va jarayon",
      m9t: "AI aqlli tavsiyalar",
      m9i1: "Amaliyotlar, grantlar, karyera yoʻllari, startap dasturlari",
      m9i2: "Boshqaruv paneli tajribasida koʻrsatiladi",
      m10t: "Bildirishnomalar markazi",
      m10i1: "Dastur muddatlari, tadbir eslatmalari, ariza yangilanishlari",
      m11t: "Mobil va veb",
      m11i1: "Mobil ilova: ID karta, imkoniyat qidiruv, tadbirlar, bildirishnomalar",
      m11i2: "Chuqurroq jarayonlar uchun toʻliq veb-platforma",
      m12t: "Admin · davlat boshqaruv paneli",
      m12i1: "Foydalanuvchi va dastur boshqaruvi, moderatsiya",
      m12i2: "Analitika: yoshlar bandligi, ishtirok, startap faolligi",
      faqHeading: "Tez-tez beriladigan savollar",
      faqIntro:
        "Umumiy savollarga qisqa javoblar. Rasmiy mahsulot va siyosatlar yakunlangach, tafsilotlar oʻzgarshi mumkin.",
      faq1q: "Yoshlar IDdan kim foydalanishi mumkin?",
      faq1a:
        "Platforma taxminan 14–35 yoshdagi Oʻzbekiston yoshlari hamda xizmatlarni ekotizim orqali taklif qiluvchi vakolatli hamkorlar (maktablar, ish beruvchilar, dastur operatorlari va davlat) uchun moʻljallangan.",
      faq2q: "Yoshlar ID bepulmi?",
      faq2a:
        "Asosiy yoshlar akkaunti va shaxs tajribasi davlat raqamli xizmat sifatida rejalashtirilgan. Pullik dasturlar yoki uchinchi tomon xizmatlari aniq belgilanadi.",
      faq3q: "Raqamli yoshlar kartasi nima?",
      faq3a:
        "Ilova (va veb) ichidagi tasdiqlangan Yoshlar IDingizni ifodalovchi raqamli karta — zamonaviy raqamli propuska uslubida, qoʻllab-quvvatlanadigan joylarda tez tekshiruv uchun QR kod bilan.",
      faq4q: "Ilova va sayt ikkalasiga ham ehtiyoj bormi?",
      faq4a:
        "Yoʻq. ID, bildirishnomalar va tez harakatlar uchun ilova qulayroq; veb-platforma chuqurroq formalar va admin uslubidagi jarayonlarni qoʻllab-quvvatlaydi. Vaziyatingizga mosini tanlang.",
      faq5q: "Imkoniyatlar qanday tanlanadi yoki tartiblanadi?",
      faq5a:
        "Roʻyxatlar hamkor tashkilotlardan keladi; AI tavsiyalari profilingiz va maqsadlaringizga moslash uchun moʻljallangan, rasmiy variantlarni yashirmaydi — filtrlar va qidiruv ochiq qoladi.",
      dlHeading: "Yoshlar IDni oling",
      dlText:
        "Telefon va kompyuterda bir xil ekotizim. Ilovalar chop etilgach, quyidagi havolalarni haqiqiy doʻkon manzillaringiz bilan almashtiring.",
      storeAppleSub: "Yuklab olish",
      storeAppleName: "App Store",
      storeGoogleSub: "OLISH",
      storeGoogleName: "Google Play",
      footerRest: " Yoshlar ID. Barcha huquqlar himoyalangan.",
    },
    ru: {
      metaTitle: "Yoshlar ID · Национальная цифровая экосистема для молодёжи",
      metaDesc:
        "Yoshlar ID — национальная цифровая экосистема для молодёжи Узбекистана: идентичность, возможности, карьера и другое.",
      navAbout: "О нас",
      navWhy: "Почему мы",
      navHow: "Как это работает",
      navTrust: "Доверие",
      navPlatform: "Платформа",
      navFaq: "Вопросы и ответы",
      navGetApp: "Скачать приложение",
      navTrustMobile: "Доверие и безопасность",
      navPlatformMobile: "Структура платформы",
      ariaNavPrimary: "Основная навигация",
      ariaNavFooter: "Нижняя навигация",
      ariaOpenMenu: "Открыть меню",
      ariaCloseMenu: "Закрыть меню",
      ariaLang: "Выбор языка",
      heroEyebrow: "Узбекистан · ГосTech · 14–35 лет",
      heroTitle1: "Единая национальная",
      heroTitle2: "экосистема для молодёжи.",
      heroLead:
        "Yoshlar ID — цифровой слой для идентичности молодёжи, обучения, карьеры, стартапов и гражданской активности: рассчитан на миллионы пользователей, mobile-first и надёжный по замыслу.",
      heroCta1: "Смотреть структуру",
      heroCta2: "Скачать приложения",
      heroPill1: "Цифровая карта молодёжи и QR",
      heroPill2: "Возможности и программы",
      heroPill3: "Веб + мобильные",
      idVerified: "Проверено",
      idCardLabel: "Цифровой Yoshlar ID",
      idMemberName: "Участник (молодёжь)",
      idAgeLabel: "Возраст",
      idEduLabel: "Образование",
      idSkillsLabel: "Навыки",
      aboutHeading: "Об экосистеме",
      aboutIntro:
        "Видение государственной цифровой платформы — ясная информационная архитектура, доступный интерфейс и возможность роста — в духе современного GovTech, профессиональных сетей и образовательных платформ.",
      aboutWhoTitle: "Для кого",
      aboutWhoText:
        "Молодые люди по всему Узбекистану (14–35), а также школы, работодатели, программы и государственные учреждения, работающие с молодёжью.",
      aboutSolveTitle: "Какие задачи решает",
      aboutSolveText:
        "Доверенная идентичность, поиск реальных возможностей, навыки и карьерные траектории, поддержка стартапов, мероприятия, волонтёрство — в одной связанной экосистеме.",
      aboutBuiltTitle: "Как построено",
      aboutBuiltText:
        "Светлые минимальные поверхности; сине-бирюзовые и светло-зелёные акценты; сильная типографика; модульная архитектура — веб и мобильные вместе.",
      whyHeading: "Почему Yoshlar ID",
      whyIntro:
        "Понятные причины, почему экосистема важна для молодёжи, организаций и страны — не очередное изолированное приложение, а единый национальный слой.",
      why1Title: "Одна проверенная личность",
      why1Text:
        "Единый цифровой профиль и карта молодёжи сокращают повторные бумаги и помогают программам доверять аудитории.",
      why2Title: "Всё в одном месте",
      why2Text:
        "Работа, гранты, обучение, события, волонтёрство и стартапы — привязаны к профилю, а не разбросаны по сайтам.",
      why3Title: "Масштабируемость",
      why3Text:
        "Mobile-first UX и модульная платформа рассчитаны на миллионы пользователей по мере роста участия.",
      why4Title: "Умные подсказки",
      why4Text:
        "Рекомендации и карьерные инструменты помогают найти следующий шаг — образование, работа или предпринимательство.",
      why5Title: "В интересах общества",
      why5Text:
        "Прозрачная модель: государство и партнёры видят агрегированный эффект, персональные данные защищены.",
      why6Title: "Дизайн для молодёжи",
      why6Text:
        "Интерфейс и язык для 14–35 — быстро, ясно и с уважением к тому, как молодёжь пользуется технологиями.",
      howHeading: "Как это работает",
      howIntro: "Четыре простых этапа — от первого визита до активного участия.",
      howStepsAria: "Как работает Yoshlar ID",
      step1Title: "Скачать и зарегистрироваться",
      step1Text:
        "Установите приложение или откройте веб-платформу, создайте аккаунт и начните профиль Yoshlar ID.",
      step2Title: "Подтвердите личность",
      step2Text:
        "Пройдите проверку — цифровая карта молодёжи и QR ID будут доверенными для программ и работодателей.",
      step3Title: "Заполните профиль",
      step3Text:
        "Добавьте образование, навыки и достижения — профиль питает заявки, рекомендации и возможности.",
      step4Title: "Найдите и подайте заявку",
      step4Text:
        "Через панель и маркетплейс находите программы, события, вакансии и поддержку стартапов — заявка в несколько нажатий.",
      trustHeading: "Доверие и безопасность",
      trustIntro:
        "Yoshlar ID проектируется так, чтобы заслужить доверие пользователей, семей и организаций — с приоритетом приватности и безопасности.",
      trust1Title: "Защита данных",
      trust1Text:
        "Персональные данные обрабатываются по строгим практикам безопасности; для каждой услуги передаётся только необходимое.",
      trust2Title: "Проверенная личность",
      trust2Text:
        "Проверки снижают мошенничество и помогают доставлять возможности реальной молодёжи.",
      trust3Title: "Прозрачные процессы",
      trust3Text:
        "Пользователи видят, на что подают заявку, кто получает данные и что происходит на каждом шаге.",
      trust4Title: "Модерация и поддержка",
      trust4Text:
        "Инструменты администрирования и политики поддерживают честное использование, жалобы и качество платформы по мере роста.",
      structHeading: "Структура платформы",
      structIntroHtml:
        "Ниже <strong>карта продукта Yoshlar ID</strong> — основные модули и их содержание. Эта страница описывает видение; живой продукт будет внедрять направления поэтапно.",
      m1t: "Регистрация и цифровая идентичность",
      m1i1: "Регистрация, верификация личности, создание Yoshlar ID",
      m1i2: "Цифровая карта молодёжи — интерфейс в духе паспорта",
      m1i3: "QR ID, верификация профиля, профиль навыков",
      m1i4: "Поля карты: имя, возраст, образование, навыки, достижения",
      m2t: "Личный кабинет",
      m2i1: "Снимок карты Yoshlar ID, лента возможностей",
      m2i2: "Рекомендованные программы (ИИ), достижения, статистика активности",
      m2i3: "Предстоящие события, прогресс геймификации",
      m3t: "Маркетплейс возможностей",
      m3i1: "Обучение, стажировки, работа, гранты, стартапы, волонтёрство, конкурсы",
      m3i2: "Фильтры, поиск, ИИ-рекомендации, быстрая заявка",
      m3i3: "Карточки: организация, дедлайн, требования, награды",
      m4t: "Центр развития карьеры",
      m4i1: "Оценка навыков, карьерные треки, учебные программы",
      m4i2: "Интеграция с онлайн-платформами образования",
      m4i3: "ИИ-советник по карьере (чат-ассистент)",
      m5t: "Хаб стартапов и инноваций",
      m5i1: "Акселераторы, инвестиции, конкурсы, менторы, подача питчей",
      m5i2: "Карточки профилей стартапов",
      m6t: "Платформа событий",
      m6i1: "События для молодёжи, форумы, хакатоны, конференции",
      m6i2: "Карточки: дата, место, спикеры, регистрация",
      m7t: "Волонтёрская сеть",
      m7i1: "Проекты социального воздействия, волонтёрские события, лидерборд",
      m7i2: "Волонтёрские баллы и признание",
      m8t: "Геймификация",
      m8i1: "Бейджи: Активная молодёжь, Лидер стартапов, Герой-волонтёр, Создатель инноваций",
      m8i2: "Рейтинг пользователя и прогресс",
      m9t: "Умные ИИ-рекомендации",
      m9i1: "Стажировки, гранты, карьерные треки, программы для стартапов",
      m9i2: "Показ в интерфейсе панели",
      m10t: "Центр уведомлений",
      m10i1: "Дедлайны программ, напоминания о событиях, обновления заявок",
      m11t: "Мобильные и веб",
      m11i1: "Приложение: карта ID, поиск возможностей, события, уведомления",
      m11i2: "Полноценная веб-платформа для глубоких сценариев",
      m12t: "Админ-панель государства",
      m12i1: "Управление пользователями и программами, модерация",
      m12i2: "Аналитика: занятость молодёжи, участие, активность стартапов",
      faqHeading: "Частые вопросы",
      faqIntro:
        "Краткие ответы на распространённые вопросы. Детали могут измениться после финализации продукта и политик.",
      faq1q: "Кто может пользоваться Yoshlar ID?",
      faq1a:
        "Платформа предназначена для молодых людей примерно 14–35 лет в Узбекистане и уполномоченных партнёров (школы, работодатели, операторы программ и государство), предоставляющих услуги через экосистему.",
      faq2q: "Yoshlar ID бесплатен?",
      faq2a:
        "Базовый аккаунт молодёжи и опыт идентичности планируется как государственная цифровая услуга. Платные программы или сторонние услуги будут явно обозначены.",
      faq3q: "Что такое цифровая карта молодёжи?",
      faq3a:
        "Цифровая карта в приложении (и на вебе), представляющая ваш проверенный Yoshlar ID — по сути современный цифровой пропуск с QR для быстрых проверок там, где это поддерживается.",
      faq4q: "Нужны ли и приложение, и сайт?",
      faq4a:
        "Нет. Приложение удобнее для ID, уведомлений и быстрых действий; веб поддерживает более сложные формы и админ-сценарии. Используйте то, что подходит.",
      faq5q: "Как отбираются или ранжируются возможности?",
      faq5a:
        "Размещения приходят от партнёрских организаций; ИИ-рекомендации подстраиваются под профиль и цели и не скрывают официальные варианты — фильтры и поиск остаются доступны.",
      dlHeading: "Получить Yoshlar ID",
      dlText:
        "Одна экосистема на телефоне и компьютере. Замените ссылки ниже на реальные URL магазинов после публикации приложений.",
      storeAppleSub: "Загрузите в",
      storeAppleName: "App Store",
      storeGoogleSub: "ДОСТУПНО В",
      storeGoogleName: "Google Play",
      footerRest: " Yoshlar ID. Все права защищены.",
    },
    en: {
      metaTitle: "Yoshlar ID · National Youth Digital Ecosystem",
      metaDesc:
        "Yoshlar ID — national digital ecosystem for youth in Uzbekistan: identity, opportunities, careers, and more.",
      navAbout: "About",
      navWhy: "Why us",
      navHow: "How it works",
      navTrust: "Trust",
      navPlatform: "Platform",
      navFaq: "FAQ",
      navGetApp: "Get the app",
      navTrustMobile: "Trust & security",
      navPlatformMobile: "Platform structure",
      ariaNavPrimary: "Primary navigation",
      ariaNavFooter: "Footer navigation",
      ariaOpenMenu: "Open menu",
      ariaCloseMenu: "Close menu",
      ariaLang: "Choose language",
      heroEyebrow: "Uzbekistan · GovTech · Ages 14–35",
      heroTitle1: "One national ecosystem",
      heroTitle2: "for young Uzbekistan.",
      heroLead:
        "Yoshlar ID is the planned digital layer for youth identity, learning, careers, startups, and civic life — designed to scale for millions, mobile-first, and trustworthy by design.",
      heroCta1: "Explore the structure",
      heroCta2: "Download apps",
      heroPill1: "Digital youth card & QR",
      heroPill2: "Opportunities & programs",
      heroPill3: "Web + mobile",
      idVerified: "Verified",
      idCardLabel: "Digital Yoshlar ID",
      idMemberName: "Youth member",
      idAgeLabel: "Age",
      idEduLabel: "Education",
      idSkillsLabel: "Skills",
      aboutHeading: "About the ecosystem",
      aboutIntro:
        "A government-grade digital platform vision — clear information architecture, accessible UI, and room to grow — inspired by modern GovTech, professional networks, and learning platforms.",
      aboutWhoTitle: "Who it serves",
      aboutWhoText:
        "Young people across Uzbekistan (14–35), plus schools, employers, programs, and public institutions that work with youth.",
      aboutSolveTitle: "What it aims to solve",
      aboutSolveText:
        "Trusted identity, discovery of real opportunities, skills and career pathways, startup support, events, volunteering — in one coherent ecosystem.",
      aboutBuiltTitle: "How it’s built",
      aboutBuiltText:
        "White, minimal surfaces; blue, turquoise, and light green accents; strong typography; scalable modules — web and mobile together.",
      whyHeading: "Why Yoshlar ID",
      whyIntro:
        "Clear reasons the ecosystem matters for youth, institutions, and the country — not another siloed app, but one connected national layer.",
      why1Title: "One verified identity",
      why1Text:
        "A single digital youth profile and card reduces repeated paperwork and helps programs trust who they are serving.",
      why2Title: "Everything in one place",
      why2Text:
        "Jobs, grants, learning, events, volunteering, and startups — linked to your profile instead of scattered across many websites.",
      why3Title: "Built for scale",
      why3Text:
        "Mobile-first UX and a modular platform designed to support millions of users as participation grows.",
      why4Title: "Smarter guidance",
      why4Text:
        "Recommendations and career tools help young people discover the next right step — education, work, or entrepreneurship.",
      why5Title: "Public-good aligned",
      why5Text:
        "Structured for transparency: government and partners can see aggregate impact while protecting personal data.",
      why6Title: "Youth-first design",
      why6Text:
        "Interfaces and language aimed at ages 14–35 — fast, clear, and respectful of how young people actually use technology.",
      howHeading: "How it works",
      howIntro: "Four simple stages — from first visit to active participation in the ecosystem.",
      howStepsAria: "How Yoshlar ID works",
      step1Title: "Download & register",
      step1Text:
        "Install the app or open the web platform, create an account, and start your Yoshlar ID profile.",
      step2Title: "Verify your identity",
      step2Text:
        "Complete verification steps so your Digital Youth Card and QR ID are trusted by programs and employers.",
      step3Title: "Build your profile",
      step3Text:
        "Add education, skills, and achievements — your profile powers applications, recommendations, and opportunities.",
      step4Title: "Explore & apply",
      step4Text:
        "Use the dashboard and marketplace to find programs, events, jobs, and startup support — then apply in a few taps.",
      trustHeading: "Trust & security",
      trustIntro:
        "Yoshlar ID is designed to earn confidence — for users, families, and institutions — with privacy and safety in mind.",
      trust1Title: "Data protection",
      trust1Text:
        "Personal information is handled according to strong security practices; only what is needed is shared for each service.",
      trust2Title: "Verified identity",
      trust2Text:
        "Identity checks help reduce fraud and make sure opportunities reach real young people.",
      trust3Title: "Transparent flows",
      trust3Text:
        "Users see what they are applying for, who receives their data, and what happens at each step.",
      trust4Title: "Moderation & support",
      trust4Text:
        "Admin tools and policies support fair use, reporting, and platform quality as the ecosystem grows.",
      structHeading: "Platform structure",
      structIntroHtml:
        "Below is the <strong>product map</strong> for Yoshlar ID — the main modules and what each one contains. This landing page describes the vision; the live product will implement these areas step by step.",
      m1t: "Registration & digital identity",
      m1i1: "Sign-up, identity verification, Yoshlar ID creation",
      m1i2: "Digital Youth Card — passport-style card UI",
      m1i3: "QR code ID, profile verification, skill profile",
      m1i4: "Card fields: name, age, education, skills, achievements",
      m2t: "Personal dashboard",
      m2i1: "Yoshlar ID card snapshot, opportunities feed",
      m2i2: "Recommended programs (AI), achievements, activity stats",
      m2i3: "Upcoming events, gamification progress",
      m3t: "Opportunities marketplace",
      m3i1: "Education, internships, jobs, grants, startups, volunteer, competitions",
      m3i2: "Filters, search, AI recommendations, quick apply",
      m3i3: "Cards: organization, deadline, requirements, rewards",
      m4t: "Career development center",
      m4i1: "Skill assessments, career paths, learning programs",
      m4i2: "Integration with online education platforms",
      m4i3: "AI Career Advisor (chat assistant)",
      m5t: "Startup & innovation hub",
      m5i1: "Accelerators, investment, competitions, mentors, pitch submission",
      m5i2: "Startup profile cards",
      m6t: "Events platform",
      m6i1: "Browse youth events, forums, hackathons, conferences",
      m6i2: "Cards: date, location, speakers, registration",
      m7t: "Volunteer network",
      m7i1: "Impact projects, volunteering events, leaderboard",
      m7i2: "Volunteer points and recognition",
      m8t: "Gamification",
      m8i1: "Badges: Active Youth, Startup Leader, Volunteer Hero, Innovation Creator",
      m8i2: "User ranking and progress",
      m9t: "AI smart recommendations",
      m9i1: "Internships, grants, career paths, startup programs",
      m9i2: "Surfaces inside the dashboard experience",
      m10t: "Notifications center",
      m10i1: "Program deadlines, event reminders, application updates",
      m11t: "Mobile & web",
      m11i1: "Mobile app: ID card, opportunity search, events, notifications",
      m11i2: "Full web platform for deeper workflows",
      m12t: "Admin · government dashboard",
      m12i1: "User & program management, moderation",
      m12i2: "Analytics: youth employment, participation, startup activity",
      faqHeading: "Frequently asked questions",
      faqIntro:
        "Short answers to common questions. Details may change as the official product and policies are finalized.",
      faq1q: "Who can use Yoshlar ID?",
      faq1a:
        "The platform is intended for young people aged roughly 14–35 in Uzbekistan, plus authorized partners (schools, employers, program operators, and government) who offer services through the ecosystem.",
      faq2q: "Is Yoshlar ID free?",
      faq2a:
        "The core youth account and identity experience is planned as a public digital service. Specific paid programs or third-party services will always be labeled clearly.",
      faq3q: "What is the Digital Youth Card?",
      faq3a:
        "A digital card in the app (and on the web) that represents your verified Yoshlar ID — similar in spirit to a modern digital pass, with QR code for quick checks where supported.",
      faq4q: "Do I need both the app and the website?",
      faq4a:
        "No. The app is best for your ID, notifications, and quick actions; the web platform supports deeper forms and admin-style workflows. Use what fits your situation.",
      faq5q: "How are opportunities chosen or ranked?",
      faq5a:
        "Listings come from partner organizations; AI recommendations are designed to match your profile and goals, not to hide official options — filters and search stay available.",
      dlHeading: "Get Yoshlar ID",
      dlText:
        "Same ecosystem on phone and desktop. Replace the links below with your real store URLs when the apps are published.",
      storeAppleSub: "Download on the",
      storeAppleName: "App Store",
      storeGoogleSub: "GET IT ON",
      storeGoogleName: "Google Play",
      footerRest: " Yoshlar ID. All rights reserved.",
    },
  };

  function getLang() {
    try {
      var stored = localStorage.getItem(STORAGE_KEY);
      if (stored === "uz" || stored === "ru" || stored === "en") return stored;
    } catch (e) {}
    return DEFAULT_LANG;
  }

  function setLang(lang) {
    if (lang !== "uz" && lang !== "ru" && lang !== "en") lang = DEFAULT_LANG;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {}
    return lang;
  }

  function applyLanguage(lang) {
    var t = STRINGS[lang] || STRINGS[DEFAULT_LANG];
    var htmlLang = lang === "uz" ? "uz" : lang;
    document.documentElement.lang = htmlLang;

    document.title = t.metaTitle;
    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", t.metaDesc);

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (key && t[key] != null) el.textContent = t[key];
    });

    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-html");
      if (key && t[key] != null) el.innerHTML = t[key];
    });

    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-aria");
      if (key && t[key] != null) el.setAttribute("aria-label", t[key]);
    });

    var toggle = document.querySelector(".menu-toggle");
    if (toggle) {
      var open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-label", open ? t.ariaCloseMenu : t.ariaOpenMenu);
    }

    var navPrimary = document.querySelector(".nav");
    if (navPrimary) navPrimary.setAttribute("aria-label", t.ariaNavPrimary);

    var navFooter = document.querySelector(".footer__nav");
    if (navFooter) navFooter.setAttribute("aria-label", t.ariaNavFooter);

    var langGroup = document.querySelector(".lang-switch");
    if (langGroup) langGroup.setAttribute("aria-label", t.ariaLang);

    document.querySelectorAll(".lang-switch__btn").forEach(function (btn) {
      var l = btn.getAttribute("data-set-lang");
      var active = l === lang;
      btn.setAttribute("aria-pressed", active ? "true" : "false");
      btn.classList.toggle("is-active", active);
    });
  }

  function initLangSwitch() {
    document.querySelectorAll(".lang-switch__btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var lang = btn.getAttribute("data-set-lang");
        setLang(lang);
        applyLanguage(lang);
      });
    });
  }

  window.YoshlarI18n = {
    apply: applyLanguage,
    getLang: getLang,
    setLang: setLang,
    STRINGS: STRINGS,
  };

  document.addEventListener("DOMContentLoaded", function () {
    var lang = getLang();
    applyLanguage(lang);
    initLangSwitch();
  });
})();
