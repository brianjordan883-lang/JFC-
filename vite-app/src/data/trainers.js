import pokatilovPhoto from '../assets/trainers/image_2de40d2a.webp';
import slesarekoPhoto from '../assets/trainers/image_239573ba.webp';
import tokarPhoto from '../assets/trainers/image_a558003b.webp';
import ironlensPhoto from '../assets/trainers/image_9691cc0e.webp' ;
import masterPhoto from '../assets/trainers/image_1b4a30b9.webp' ;
import IronLensPhoto from '../assets/trainers/image_33bb647.webp' ;
import IskraPhoto from '../assets/trainers/image_e40ce5c8.webp' ;
import NoirShotsPhoto from '../assets/trainers/image_b7b0f587.webp' ;
import FramePhoto from '../assets/trainers/image_508d5bd.webp' ;
import KutmanPhoto from '../assets/trainers/image_ed8f77f1.webp' ; 
import  slesarenkoPhoto from '../assets/trainers/image_f57ac439.webp' ;
import oomatbekPhoto from '../assets/trainers/image_702bbf03.webp' ;
import yieldPhoto from '../assets/trainers/image_2114e5d6.webp' ;

// Тренеры. Тексты на трёх языках: ru — русский, ky — кыргызский, en — английский.
// В админ-панели эти поля тоже редактируются на RU / KG / EN.
const trainers = [
  {
    id: 1,
    name: 'ПОКАТИЛОВ АЛЕКСАНДР',
    direction: { ru: 'ТАЙСКИЙ БОКС', ky: 'ТАЙ БОКСУ', en: 'MUAY THAI' },
    experience: { ru: '20 лет', ky: '20 жыл', en: '20 years' },
    achievements: { ru: 'Мастер спорта Тайскому боксу', ky: 'Тай боксу боюнча спорт чебери', en: 'Master of Sports in Muay Thai' },
    bio: { ru: 'ПОСТАНОВКА УДАРНОЙ ТЕХНИКИ, РАЗВИТИЕ ВЫНОСЛИВОСТИ, КОРРЕКЦИЯ ФИГУРЫ, ФУНКЦИОНАЛЬНЫЕ ТРЕНИРОВКИ, ИНДИВИДУАЛЬНЫЕ ТРЕНИРОВКИ.', ky: 'СОККУ ТЕХНИКАСЫН КОЮУ, ЧЫДАМКАЙЛЫКТЫ ӨНҮКТҮРҮҮ, ДЕНЕ ТҮЗҮЛҮШҮН ОҢДОО, ФУНКЦИОНАЛДЫК МАШЫГУУЛАР, ЖЕКЕ МАШЫГУУЛАР.', en: 'STRIKING TECHNIQUE, ENDURANCE, BODY SHAPING, FUNCTIONAL TRAINING, PERSONAL TRAINING.' },
    photo: pokatilovPhoto,
  },
  {
    id: 2,
    name: 'РАИМЖАНОВА ЗАМИРА',
    direction: { ru: 'ФИТНЕС-ТРЕНЕР', ky: 'ФИТНЕС-МАШЫКТЫРУУЧУ', en: 'FITNESS TRAINER' },
    experience: { ru: 'СЕРТИФИЦИРОВАННЫЙ ТРЕНЕР ФУНКЦИОНАЛЬНЫЕ ТРЕНИРОВКИ ДЛЯ ТЕЛА И БАЛАНСА', ky: 'СЕРТИФИКАТТАЛГАН МАШЫКТЫРУУЧУ: ДЕНЕ ЖАНА ТЕҢ САЛМАКТУУЛУК ҮЧҮН ФУНКЦИОНАЛДЫК МАШЫГУУЛАР', en: 'CERTIFIED TRAINER: FUNCTIONAL TRAINING FOR BODY AND BALANCE' },
    achievements: { ru: 'СИЛОВЫЕ СТРЕТЧИНГ ОСАНКА ВОССТАНОВЛЕНИЕ', ky: 'КҮЧ МАШЫГУУЛАРЫ, СТРЕТЧИНГ, ТУУРА ТУРУШ, КАЛЫБЫНА КЕЛТИРҮҮ', en: 'STRENGTH, STRETCHING, POSTURE, RECOVERY' },
    bio: { ru: 'СНИЖЕНИЕ ВЕСА, НАБОР МЫШЕЧНОЙ МАССЫ, ИСПРАВЛЕНИЕ ОСАНКИ, ВОССТАНОВЛЕНИЕ ПОСЛЕ РОДОВ.', ky: 'САЛМАК ТАШТОО, БУЛЧУҢ МАССАСЫН ЧОГУЛТУУ, ТУУРА ТУРУШТУ ОҢДОО, ТӨРӨТТӨН КИЙИН КАЛЫБЫНА КЕЛТИРҮҮ.', en: 'WEIGHT LOSS, MUSCLE GAIN, POSTURE CORRECTION, POSTPARTUM RECOVERY.' },
    photo: slesarekoPhoto,
  },
  {
    id: 3,
    name: 'НАСИРДИНОВ БЕКЖАН',
    direction: { ru: 'ПЕРСОНАЛЬНЫЙ ТРЕНЕР', ky: 'ЖЕКЕ МАШЫКТЫРУУЧУ', en: 'PERSONAL TRAINER' },
    experience: { ru: 'ФИТНЕС-ТРЕНЕР С ОПЫТОМ РАБОТЫ 1 год', ky: 'ФИТНЕС-МАШЫКТЫРУУЧУ, 1 ЖЫЛДЫК ТАЖРЫЙБА', en: 'FITNESS TRAINER, 1 YEAR OF EXPERIENCE' },
    achievements: { ru: 'СНИЖЕНИЕ ВЕСА (ПОХУДЕНИЕ), НАБОР МЫШЕЧНОЙ МАССЫ, РЕКОМПОЗИЦИЯ ТЕЛА, ФУНКЦИОНАЛЬНЫЙ ТРЕНИНГ.', ky: 'САЛМАК ТАШТОО, БУЛЧУҢ МАССАСЫН ЧОГУЛТУУ, ДЕНЕ КУРАМЫН ӨЗГӨРТҮҮ, ФУНКЦИОНАЛДЫК ТРЕНИНГ.', en: 'WEIGHT LOSS, MUSCLE GAIN, BODY RECOMPOSITION, FUNCTIONAL TRAINING.' },
    bio: { ru: 'СНИЖЕНИЕ ВЕСА (ПОХУДЕНИЕ) НАБОР МЫШЕЧНОЙ МАССЫ РЕКОМПОЗИЦИЯ ТЕЛА ФУНКЦИОНАЛЬНЫЙ ТРЕНИНГ.', ky: 'САЛМАК ТАШТОО, БУЛЧУҢ МАССАСЫН ЧОГУЛТУУ, ДЕНЕ КУРАМЫН ӨЗГӨРТҮҮ, ФУНКЦИОНАЛДЫК ТРЕНИНГ.', en: 'WEIGHT LOSS, MUSCLE GAIN, BODY RECOMPOSITION, FUNCTIONAL TRAINING.' },
    photo: tokarPhoto,
  },
  {
    id: 4,
    name: 'МУНАРБЕКОВА АЙТУРГАН',
    direction: { ru: 'GYM, FUNCTIONAL, PILATES, STRETCHING, MOBILITY', ky: 'GYM, FUNCTIONAL, PILATES, STRETCHING, MOBILITY', en: 'GYM, FUNCTIONAL, PILATES, STRETCHING, MOBILITY' },
    experience: { ru: '6 лет', ky: '6 жыл', en: '6 years' },
    achievements: { ru: 'ПЕРСОНАЛЬНЫЙ И ГРУППОВОЙ ТРЕНЕР. СЕРТИФИЦИРОВАННЫЙ ТРЕНЕР ПО СИЛОВОМУ И ФУНКЦИОНАЛЬНОМУ ТРЕНИНГУ', ky: 'ЖЕКЕ ЖАНА ТОПТУК МАШЫКТЫРУУЧУ. КҮЧ ЖАНА ФУНКЦИОНАЛДЫК ТРЕНИНГ БОЮНЧА СЕРТИФИКАТТАЛГАН МАШЫКТЫРУУЧУ', en: 'PERSONAL AND GROUP TRAINER. CERTIFIED STRENGTH AND FUNCTIONAL TRAINING COACH' },
    bio: { ru: 'ВОССТАНОВЛЕНИЕ ПОСЛЕ РОДОВ, ИСПРАВЛЕНИЕ ОСАНКИ, РАЗВИТИЕ ГИБКОСТИ, СНИЖЕНИЕ ВЕСА, НАБОР МЫШЕЧНОЙ МАССЫ.', ky: 'ТӨРӨТТӨН КИЙИН КАЛЫБЫНА КЕЛТИРҮҮ, ТУУРА ТУРУШТУ ОҢДОО, ИЙКЕМДҮҮЛҮКТҮ ӨНҮКТҮРҮҮ, САЛМАК ТАШТОО, БУЛЧУҢ МАССАСЫН ЧОГУЛТУУ.', en: 'POSTPARTUM RECOVERY, POSTURE CORRECTION, FLEXIBILITY, WEIGHT LOSS, MUSCLE GAIN.' },
    photo: ironlensPhoto,
  },
  {
    id: 5,
    name: 'КУБАКАЕВА АЙДАНА',
    direction: { ru: 'FLY-YOGA, ЙОГА ДЛЯ БЕРЕМЕННЫХ, ДЫХАТЕЛЬНЫЕ ПРАКТИКИ', ky: 'FLY-YOGA, КОШ БОЙЛУУЛАР ҮЧҮН ЙОГА, ДЕМ АЛУУ ПРАКТИКАЛАРЫ', en: 'FLY YOGA, PRENATAL YOGA, BREATHING PRACTICES' },
    experience: { ru: '6 лет', ky: '6 жыл', en: '6 years' },
    achievements: { ru: 'ЙОГА-ИНСТРУКТОР', ky: 'ЙОГА ИНСТРУКТОРУ', en: 'YOGA INSTRUCTOR' },
    bio: { ru: 'ФЛАЙ-ЙОГА, ЙОГА ДЛЯ БЕРЕМЕННЫХ (ВСЕ ТРИМЕСТРЫ), ДЫХАТЕЛЬНЫЕ ТЕХНИКИ И ПОДГОТОВКА К РОДАМ.', ky: 'ФЛАЙ-ЙОГА, КОШ БОЙЛУУЛАР ҮЧҮН ЙОГА (БАРДЫК ТРИМЕСТРЛЕР), ДЕМ АЛУУ ТЕХНИКАЛАРЫ ЖАНА ТӨРӨТКӨ ДАЯРДАНУУ.', en: 'FLY YOGA, PRENATAL YOGA (ALL TRIMESTERS), BREATHING TECHNIQUES AND BIRTH PREPARATION.' },
    photo: masterPhoto,
  },
  {
    id: 6,
    name: 'ТУРАЕВ МУСА',
    direction: { ru: 'БОКС', ky: 'БОКС', en: 'BOXING' },
    experience: { ru: 'БОЛЕЕ 20 лет', ky: '20 ЖЫЛДАН АШЫК', en: 'OVER 20 YEARS' },
    achievements: { ru: 'ТРЕНЕР ПО БОКСУ. МНОГОКРАТНЫЙ ЧЕМПИОН РЕСПУБЛИКИ УЗБЕКИСТАН.', ky: 'БОКС БОЮНЧА МАШЫКТЫРУУЧУ. ӨЗБЕКСТАН РЕСПУБЛИКАСЫНЫН КӨП ЖОЛКУ ЧЕМПИОНУ.', en: 'BOXING COACH. MULTIPLE CHAMPION OF UZBEKISTAN.' },
    bio: { ru: 'ОПЫТ ТРЕНЕРСКОЙ ДЕЯТЕЛЬНОСТИ БОЛЕЕ 20 ЛЕТ С ОГРОМНЫМ ОПЫТОМ РАБОТЫ', ky: 'МАШЫКТЫРУУЧУЛУК ТАЖРЫЙБАСЫ 20 ЖЫЛДАН АШЫК.', en: 'OVER 20 YEARS OF COACHING EXPERIENCE.' },
    photo: IronLensPhoto,
  },
  {
    id: 7,
    name: 'КУСТИКОВ ДАНИИЛ',
    direction: { ru: 'ФИТНЕС', ky: 'ФИТНЕС', en: 'FITNESS' },
    experience: { ru: 'БОЛЕЕ 10 лет', ky: '10 ЖЫЛДАН АШЫК', en: 'OVER 10 YEARS' },
    achievements: { ru: 'ТРЕНЕР ПО ФИТНЕСУ', ky: 'ФИТНЕС БОЮНЧА МАШЫКТЫРУУЧУ', en: 'FITNESS COACH' },
    bio: { ru: 'СОСТАВЛЕНИЕ ИНДИВИДУАЛЬНЫХ ТРЕНИРОВОЧНЫХ ПРОГРАММ ДЛЯ НАБОРА МЫШЕЧНОЙ МАССЫ И ПОХУДЕНИЯ.', ky: 'БУЛЧУҢ МАССАСЫН ЧОГУЛТУУ ЖАНА АРЫКТОО ҮЧҮН ЖЕКЕ МАШЫГУУ ПРОГРАММАЛАРЫН ТҮЗҮҮ.', en: 'CUSTOM TRAINING PROGRAMS FOR MUSCLE GAIN AND WEIGHT LOSS.' },
    photo: IskraPhoto,
  },
  {
    id: 8,
    name: 'ВИТМАН ИЛЬЯ',
    direction: { ru: 'СИЛОВОЙ ЭКСТРИМ, ВОССТАНОВЛЕНИЕ ПОСЛЕ ТРАВМ, КРОССФИТ, ПАУЭРЛИФТИНГ, ИНДИВИДУАЛЬНЫЕ ТРЕНИРОВКИ', ky: 'КҮЧ ЭКСТРИМИ, ЖАРААТТАН КИЙИН КАЛЫБЫНА КЕЛТИРҮҮ, КРОССФИТ, ПАУЭРЛИФТИНГ, ЖЕКЕ МАШЫГУУЛАР', en: 'STRONGMAN, INJURY REHAB, CROSSFIT, POWERLIFTING, PERSONAL TRAINING' },
    experience: { ru: 'БОЛЕЕ 10 лет', ky: '10 ЖЫЛДАН АШЫК', en: 'OVER 10 YEARS' },
    achievements: { ru: 'ПЕРСОНАЛЬНЫЙ ТРЕНЕР.', ky: 'ЖЕКЕ МАШЫКТЫРУУЧУ.', en: 'PERSONAL TRAINER.' },
    bio: { ru: 'НАПРАВЛЕНИЯ: СИЛОВОЙ ЭКСТРИМ, ВОССТАНОВЛЕНИЕ ПОСЛЕ ТРАВМ, КРОССФИТ, ПАУЭРЛИФТИНГ.', ky: 'БАГЫТТАР: КҮЧ ЭКСТРИМИ, ЖАРААТТАН КИЙИН КАЛЫБЫНА КЕЛТИРҮҮ, КРОССФИТ, ПАУЭРЛИФТИНГ.', en: 'FOCUS: STRONGMAN, INJURY REHAB, CROSSFIT, POWERLIFTING.' },
    photo: NoirShotsPhoto,
  },
  {
    id: 9,
    name: 'ЖАНБУЛАТ АМАНТАЕВ',
    direction: { ru: 'КИКБОКСИНГ', ky: 'КИКБОКСИНГ', en: 'KICKBOXING' },
    experience: { ru: 'БОЛЕЕ 10 лет', ky: '10 ЖЫЛДАН АШЫК', en: 'OVER 10 YEARS' },
    achievements: { ru: '4-КРАТНЫЙ ЧЕМПИОН МИРА, 2-КРАТНЫЙ ЧЕМПИОН ЕВРОПЫ', ky: '4 ЖОЛКУ ДҮЙНӨ ЧЕМПИОНУ, 2 ЖОЛКУ ЕВРОПА ЧЕМПИОНУ', en: '4-TIME WORLD CHAMPION, 2-TIME EUROPEAN CHAMPION' },
    bio: { ru: 'ОБЛАДАТЕЛЬ ИНТЕРКОНТИНЕНТАЛЬНОГО ПОЯСА И КОРОНЫ КОРОЛЯ КИКБОКСИНГА.', ky: 'КОНТИНЕНТ АРАЛЫК КУРДУН ЖАНА «КИКБОКСИНГ ПАДЫШАСЫ» ТАЖЫНЫН ЭЭСИ.', en: 'HOLDER OF THE INTERCONTINENTAL BELT AND THE KING OF KICKBOXING CROWN.' },
    photo: FramePhoto,
  },
  {
    id: 10,
    name: 'МУКАШЕВ КУТМАН',
    direction: { ru: 'ТХЭКВОНДО', ky: 'ТХЭКВОНДО', en: 'TAEKWONDO' },
    experience: { ru: 'БОЛЕЕ 5 лет', ky: '5 ЖЫЛДАН АШЫК', en: 'OVER 5 YEARS' },
    achievements: { ru: 'ЧЕРНЫЙ ПОЯС 2 ДАН, ГЛАВНЫЙ СУДЬЯ ФЕДЕРАЦИИ', ky: 'КАРА КУР 2 ДАН, ФЕДЕРАЦИЯНЫН БАШКЫ КАЛЫСЫ', en: 'BLACK BELT 2ND DAN, FEDERATION CHIEF REFEREE' },
    bio: { ru: 'ЧЛЕН ФЕДЕРАЦИИ ОРИГИНАЛЬНОГО ТХЭКВОН-ДО ITF КР. ИНСТРУКТОР И ГЛАВНЫЙ СУДЬЯ С 2021 ГОДА, ЧЕМПИОН И ПРИЗЕР МЕЖДУНАРОДНЫХ ТУРНИРОВ.', ky: 'КР ОРИГИНАЛДУУ ТХЭКВОН-ДО ITF ФЕДЕРАЦИЯСЫНЫН МҮЧӨСҮ. 2021-ЖЫЛДАН БЕРИ ИНСТРУКТОР ЖАНА БАШКЫ КАЛЫС, ЭЛ АРАЛЫК ТУРНИРЛЕРДИН ЧЕМПИОНУ ЖАНА ПРИЗЁРУ.', en: 'MEMBER OF THE ORIGINAL ITF TAEKWON-DO FEDERATION OF KYRGYZSTAN. INSTRUCTOR AND CHIEF REFEREE SINCE 2021, CHAMPION AND MEDALIST OF INTERNATIONAL TOURNAMENTS.' },
    photo: KutmanPhoto,
  },
  {
    id: 11,
    name: 'СЛЕСАРЕНКО ЕВГЕНИЙ',
    direction: { ru: 'BJJ, ДЖИУ-ДЖИТСУ, ДЗЮДО, ГРЭППЛИНГ', ky: 'BJJ, ДЖИУ-ДЖИТСУ, ДЗЮДО, ГРЭППЛИНГ', en: 'BJJ, JIU-JITSU, JUDO, GRAPPLING' },
    experience: { ru: '8 лет', ky: '8 жыл', en: '8 years' },
    achievements: { ru: 'МСМК, ЧЕРНЫЙ ПОЯС ПО BJJ, СЕРЕБРЯНЫЙ ПРИЗЕР ЧЕМПИОНАТОВ МИРА', ky: 'ЭЛ АРАЛЫК КЛАССТАГЫ СПОРТ ЧЕБЕРИ, BJJ БОЮНЧА КАРА КУР, ДҮЙНӨ ЧЕМПИОНАТТАРЫНЫН КҮМҮШ ПРИЗЁРУ', en: 'INTERNATIONAL MASTER OF SPORTS, BJJ BLACK BELT, WORLD CHAMPIONSHIP SILVER MEDALIST' },
    bio: { ru: 'МАСТЕР СПОРТА МЕЖДУНАРОДНОГО КЛАССА. ЗАНИМАЕТ 1 МЕСТО В ЛИГЕ BJJ TOP 10 ПО ЦЕНТРАЛЬНОЙ АЗИИ. 16-КРАТНЫЙ ЧЕМПИОН ТУРНИРОВ В КР И КЗ. МС ПО ДЗЮДО, САМБО, ПАНКРАТИОНУ, ГРЭППЛИНГУ И АРМЕЙСКОМУ РУКОПАШНОМУ БОЮ.', ky: 'ЭЛ АРАЛЫК КЛАССТАГЫ СПОРТ ЧЕБЕРИ. БОРБОРДУК АЗИЯ БОЮНЧА BJJ TOP 10 ЛИГАСЫНДА 1-ОРУНДА. КР ЖАНА КЗ ТУРНИРЛЕРИНИН 16 ЖОЛКУ ЧЕМПИОНУ. ДЗЮДО, САМБО, ПАНКРАТИОН, ГРЭППЛИНГ ЖАНА АСКЕРДИК КОЛ ДОБУШ САЛЫШУУ БОЮНЧА СПОРТ ЧЕБЕРИ.', en: 'INTERNATIONAL MASTER OF SPORTS. RANKED 1ST IN THE BJJ TOP 10 LEAGUE OF CENTRAL ASIA. 16-TIME TOURNAMENT CHAMPION IN KYRGYZSTAN AND KAZAKHSTAN. MASTER OF SPORTS IN JUDO, SAMBO, PANKRATION, GRAPPLING AND ARMY HAND-TO-HAND COMBAT.' },
    photo: slesarenkoPhoto,
  },
  {
    id: 13,
    name: 'ООМАТБЕК ЭЛЧОРО УУЛУ',
    direction: { ru: 'БОКС', ky: 'БОКС', en: 'BOXING' },
    experience: { ru: '4 года', ky: '4 жыл', en: '4 years' },
    achievements: { ru: 'МАСТЕР СПОРТА КР, ЧЕМПИОН КР 2022, ПРИЗЕР ЧЕМПИОНАТА АЗИИ.', ky: 'КР СПОРТ ЧЕБЕРИ, 2022-ЖЫЛКЫ КР ЧЕМПИОНУ, АЗИЯ ЧЕМПИОНАТЫНЫН ПРИЗЁРУ.', en: 'MASTER OF SPORTS OF KYRGYZSTAN, 2022 NATIONAL CHAMPION, ASIAN CHAMPIONSHIP MEDALIST.' },
    bio: { ru: 'Мастер спорта КР. Многократный победитель и призер международных турниров (Таиланд, Бангкок), бронзовый призер Кубка мира среди нефтяных стран.', ky: 'КР спорт чебери. Эл аралык турнирлердин көп жолку жеңүүчүсү жана призёру (Таиланд, Бангкок), мунайзат өлкөлөрүнүн арасындагы Дүйнөлүк кубоктун коло призёру.', en: 'Master of Sports of Kyrgyzstan. Multiple winner and medalist of international tournaments (Bangkok, Thailand), bronze medalist of the World Cup among oil-producing countries.' },
    photo: oomatbekPhoto,
  },
  {
    id: 14,
    name: 'УЛАНОВА ЭЛЕНОРА',
    direction: { ru: 'ФИТНЕС', ky: 'ФИТНЕС', en: 'FITNESS' },
    experience: { ru: 'БОЛЕЕ 5 лет', ky: '5 ЖЫЛДАН АШЫК', en: 'OVER 5 YEARS' },
    achievements: { ru: 'ПЕРСОНАЛЬНЫЙ ТРЕНЕР', ky: 'ЖЕКЕ МАШЫКТЫРУУЧУ', en: 'PERSONAL TRAINER' },
    bio: { ru: 'Мастер спорта КР. Многократный победитель и призер международных турниров (Таиланд, Бангкок), бронзовый призер Кубка мира среди нефтяных стран.', ky: 'КР спорт чебери. Эл аралык турнирлердин көп жолку жеңүүчүсү жана призёру (Таиланд, Бангкок), мунайзат өлкөлөрүнүн арасындагы Дүйнөлүк кубоктун коло призёру.', en: 'Master of Sports of Kyrgyzstan. Multiple winner and medalist of international tournaments (Bangkok, Thailand), bronze medalist of the World Cup among oil-producing countries.' },
    photo: yieldPhoto,
  },
];

export default trainers;
