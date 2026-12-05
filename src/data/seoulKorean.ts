import { ChapterGroup, WordItem } from '../types';

export const CHAPTER_GROUPS: ChapterGroup[] = [
  {
    "id": "1a-1",
    "book": "1A",
    "chapterNum": 1,
    "name": "Salomlashish",
    "krTitle": "1과. 안녕하세요?",
    "pageRange": "52–69-sahifa",
    "desc": "Hello · 41 ta so‘z"
  },
  {
    "id": "1a-2",
    "book": "1A",
    "chapterNum": 2,
    "name": "Bu nima?",
    "krTitle": "2과. 이거는 뭐예요?",
    "pageRange": "70–89-sahifa",
    "desc": "What is this? · 56 ta so‘z"
  },
  {
    "id": "1a-3",
    "book": "1A",
    "chapterNum": 3,
    "name": "Koreys tilini oʻrganaman",
    "krTitle": "3과. 한국어를 공부해요",
    "pageRange": "90–107-sahifa",
    "desc": "I study Korean · 49 ta so‘z"
  },
  {
    "id": "1a-4",
    "book": "1A",
    "chapterNum": 4,
    "name": "Qayerda joylashgan?",
    "krTitle": "4과. 어디에 있어요?",
    "pageRange": "108–125-sahifa",
    "desc": "Where is it? · 44 ta so‘z"
  },
  {
    "id": "1a-5",
    "book": "1A",
    "chapterNum": 5,
    "name": "Dam olish kunlari doʻstim bilan uchrashdim",
    "krTitle": "5과. 주말에 친구를 만났어요",
    "pageRange": "126–143-sahifa",
    "desc": "I met my friend over the weekend · 54 ta so‘z"
  },
  {
    "id": "1a-6",
    "book": "1A",
    "chapterNum": 6,
    "name": "Qancha turadi?",
    "krTitle": "6과. 얼마예요?",
    "pageRange": "144–165-sahifa",
    "desc": "How much is it? · 88 ta so‘z"
  },
  {
    "id": "1a-7",
    "book": "1A",
    "chapterNum": 7,
    "name": "Ob-havo qanday?",
    "krTitle": "7과. 날씨가 어떻습니까?",
    "pageRange": "166–185-sahifa",
    "desc": "How is the weather? · 61 ta so‘z"
  },
  {
    "id": "1a-8",
    "book": "1A",
    "chapterNum": 8,
    "name": "Kino koʻramizmi?",
    "krTitle": "8과. 영화 볼까요?",
    "pageRange": "186–205-sahifa",
    "desc": "Shall we watch a movie? · 53 ta so‘z"
  }
];

export const HANGUL_INDEX_LETTERS = [
  'ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅅ', 'ㅇ', 'ㅈ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ', 'N',
] as const;

export const SEOUL_WORDS: WordItem[] = [
  {
    "kr": "가수",
    "rom": "gasu",
    "uz": "qoʻshiqchi / xonanda",
    "en": "singer",
    "page": "54",
    "letter": "ㄱ",
    "g": "1a-1",
    "ex": "제 친구는 유명한 가수예요.",
    "exUz": "Do‘stim mashhur qo‘shiqchi."
  },
  {
    "kr": "군인",
    "rom": "gunin",
    "uz": "harbiy / askar",
    "en": "military personnel",
    "page": "54",
    "letter": "ㄱ",
    "g": "1a-1"
  },
  {
    "kr": "기자",
    "rom": "gija",
    "uz": "jurnalist / muxbir",
    "en": "reporter",
    "page": "54",
    "letter": "ㄱ",
    "g": "1a-1"
  },
  {
    "kr": "독일 – 독일 사람",
    "rom": "dogil ‒ dogil saram",
    "uz": "Germaniya ‒ nemis",
    "en": "Germany - German",
    "page": "54",
    "letter": "ㄷ",
    "g": "1a-1"
  },
  {
    "kr": "미국 – 미국 사람",
    "rom": "miguk ‒ miguk saram",
    "uz": "Amerika ‒ amerikalik",
    "en": "America - American",
    "page": "54",
    "letter": "ㅁ",
    "g": "1a-1"
  },
  {
    "kr": "선생님",
    "rom": "seonsaengnim",
    "uz": "oʻqituvchi / ustoz",
    "en": "teacher",
    "page": "54",
    "letter": "ㅅ",
    "g": "1a-1",
    "ex": "선생님, 안녕하세요!",
    "exUz": "Ustoz, assalomu alaykum!"
  },
  {
    "kr": "영국 – 영국 사람",
    "rom": "yeongguk ‒ yeongguk saram",
    "uz": "Buyuk Britaniya ‒ britaniyalik",
    "en": "Britain - British",
    "page": "54",
    "letter": "ㅇ",
    "g": "1a-1"
  },
  {
    "kr": "요리사",
    "rom": "yorisa",
    "uz": "oshpaz",
    "en": "cook",
    "page": "54",
    "letter": "ㅇ",
    "g": "1a-1"
  },
  {
    "kr": "의사",
    "rom": "uisa",
    "uz": "shifokor",
    "en": "doctor",
    "page": "54",
    "letter": "ㅇ",
    "g": "1a-1"
  },
  {
    "kr": "일본 – 일본 사람",
    "rom": "ilbon ‒ ilbon saram",
    "uz": "Yaponiya ‒ yapon",
    "en": "Japan - Japanese",
    "page": "54",
    "letter": "ㅇ",
    "g": "1a-1"
  },
  {
    "kr": "중국 – 중국 사람",
    "rom": "jungguk ‒ jungguk saram",
    "uz": "Xitoy ‒ xitoylik",
    "en": "China - Chinese",
    "page": "54",
    "letter": "ㅈ",
    "g": "1a-1"
  },
  {
    "kr": "프랑스 – 프랑스 사람",
    "rom": "peurangseu ‒ peurangseu saram",
    "uz": "Fransiya ‒ fransuz",
    "en": "France - French",
    "page": "54",
    "letter": "ㅍ",
    "g": "1a-1"
  },
  {
    "kr": "학생",
    "rom": "haksaeng",
    "uz": "oʻquvchi / talaba",
    "en": "student",
    "page": "54",
    "letter": "ㅎ",
    "g": "1a-1",
    "ex": "저는 한국어를 배우는 학생이에요.",
    "exUz": "Men koreys tilini o‘rganayotgan talabaman."
  },
  {
    "kr": "한국 – 한국 사람",
    "rom": "hanguk ‒ hanguk saram",
    "uz": "Koreya ‒ koreys",
    "en": "Korea - Korean",
    "page": "54",
    "letter": "ㅎ",
    "g": "1a-1"
  },
  {
    "kr": "호주 – 호주 사람",
    "rom": "hoju ‒ hoju saram",
    "uz": "Avstraliya ‒ avstraliyalik",
    "en": "Australia - Australian",
    "page": "54",
    "letter": "ㅎ",
    "g": "1a-1"
  },
  {
    "kr": "회사원",
    "rom": "hoesawon",
    "uz": "kompaniya xodimi",
    "en": "company employee",
    "page": "54",
    "letter": "ㅎ",
    "g": "1a-1"
  },
  {
    "kr": "(만나서) 반가워요",
    "rom": "mannaseo bangawoyo",
    "uz": "tanishganimdan xursandman",
    "en": "nice to meet you",
    "page": "55",
    "letter": "ㅂ",
    "g": "1a-1"
  },
  {
    "kr": "안녕하세요",
    "rom": "annyeonghaseyo",
    "uz": "assalomu alaykum / salom",
    "en": "hello",
    "page": "55",
    "letter": "ㅇ",
    "g": "1a-1",
    "ex": "안녕하세요? 만나서 반갑습니다.",
    "exUz": "Assalomu alaykum! Tanishganimdan xursandman."
  },
  {
    "kr": "안녕히 가세요",
    "rom": "annyeonghi gaseyo",
    "uz": "xayr / yaxshi boring",
    "en": "goodbye",
    "page": "55",
    "letter": "ㅇ",
    "g": "1a-1"
  },
  {
    "kr": "안녕히 계세요",
    "rom": "annyeonghi gyeseyo",
    "uz": "xayr / yaxshi qoling",
    "en": "goodbye",
    "page": "55",
    "letter": "ㅇ",
    "g": "1a-1"
  },
  {
    "kr": "네",
    "rom": "ne",
    "uz": "ha",
    "en": "yes",
    "page": "56",
    "letter": "ㄴ",
    "g": "1a-1"
  },
  {
    "kr": "씨",
    "rom": "ssi",
    "uz": "janob / xonim (ismdan keyin qoʻyiladi)",
    "en": "Mr. / Mrs. / Miss",
    "page": "56",
    "letter": "ㅅ",
    "g": "1a-1"
  },
  {
    "kr": "저",
    "rom": "jeo",
    "uz": "men (kamtarona)",
    "en": "I",
    "page": "56",
    "letter": "ㅈ",
    "g": "1a-1"
  },
  {
    "kr": "주부",
    "rom": "jubu",
    "uz": "uy bekasi",
    "en": "housewife",
    "page": "56",
    "letter": "ㅈ",
    "g": "1a-1"
  },
  {
    "kr": "나라",
    "rom": "nara",
    "uz": "mamlakat / davlat",
    "en": "country",
    "page": "57",
    "letter": "ㄴ",
    "g": "1a-1"
  },
  {
    "kr": "어느",
    "rom": "eoneu",
    "uz": "qaysi",
    "en": "which",
    "page": "57",
    "letter": "ㅇ",
    "g": "1a-1"
  },
  {
    "kr": "캐나다",
    "rom": "kaenada",
    "uz": "Kanada",
    "en": "Canada",
    "page": "57",
    "letter": "ㅋ",
    "g": "1a-1"
  },
  {
    "kr": "(만나서) 반갑습니다",
    "rom": "mannaseo bangapseumnida",
    "uz": "tanishganimdan xursandman (rasmiy)",
    "en": "nice to meet you (in a formal setting)",
    "page": "58",
    "letter": "ㅂ",
    "g": "1a-1"
  },
  {
    "kr": "인도",
    "rom": "indo",
    "uz": "Hindiston",
    "en": "India",
    "page": "58",
    "letter": "ㅇ",
    "g": "1a-1"
  },
  {
    "kr": "아니요",
    "rom": "aniyo",
    "uz": "yoʻq",
    "en": "no",
    "page": "59",
    "letter": "ㅇ",
    "g": "1a-1"
  },
  {
    "kr": "러시아",
    "rom": "reosia",
    "uz": "Rossiya",
    "en": "Russia",
    "page": "60",
    "letter": "ㄹ",
    "g": "1a-1"
  },
  {
    "kr": "무엇",
    "rom": "mueot",
    "uz": "nima",
    "en": "what",
    "page": "60",
    "letter": "ㅁ",
    "g": "1a-1"
  },
  {
    "kr": "여러분",
    "rom": "yeoreobun",
    "uz": "hammangiz / azizlar",
    "en": "everyone",
    "page": "60",
    "letter": "ㅇ",
    "g": "1a-1"
  },
  {
    "kr": "직업",
    "rom": "jigeop",
    "uz": "kasb",
    "en": "job",
    "page": "60",
    "letter": "ㅈ",
    "g": "1a-1"
  },
  {
    "kr": "파키스탄",
    "rom": "pakiseutan",
    "uz": "Pokiston",
    "en": "Pakistan",
    "page": "60",
    "letter": "ㅍ",
    "g": "1a-1"
  },
  {
    "kr": "명함",
    "rom": "myeongham",
    "uz": "tashrif qogʻozi (vizitka)",
    "en": "name card",
    "page": "62",
    "letter": "ㅁ",
    "g": "1a-1"
  },
  {
    "kr": "영어",
    "rom": "yeongeo",
    "uz": "ingliz tili",
    "en": "English",
    "page": "62",
    "letter": "ㅇ",
    "g": "1a-1"
  },
  {
    "kr": "이름",
    "rom": "ireum",
    "uz": "ism",
    "en": "name",
    "page": "62",
    "letter": "ㅇ",
    "g": "1a-1",
    "ex": "이름이 무엇입니까?",
    "exUz": "Ismingiz nima?"
  },
  {
    "kr": "전화번호",
    "rom": "jeonhwabeonho",
    "uz": "telefon raqami",
    "en": "telephone number",
    "page": "62",
    "letter": "ㅈ",
    "g": "1a-1"
  },
  {
    "kr": "안녕하십니까",
    "rom": "annyeonghasimnikka",
    "uz": "assalomu alaykum (rasmiy)",
    "en": "hello (in a formal setting)",
    "page": "63",
    "letter": "ㅇ",
    "g": "1a-1"
  },
  {
    "kr": "국적",
    "rom": "gukjeok",
    "uz": "fuqarolik / millat",
    "en": "nationality",
    "page": "65",
    "letter": "ㄱ",
    "g": "1a-1"
  },
  {
    "kr": "가방",
    "rom": "gabang",
    "uz": "sumka",
    "en": "bag",
    "page": "72",
    "letter": "ㄱ",
    "g": "1a-2",
    "ex": "가방 안에 책이 있어요.",
    "exUz": "Sumka ichida kitob bor."
  },
  {
    "kr": "공책",
    "rom": "gongchaek",
    "uz": "daftar",
    "en": "notebook",
    "page": "72",
    "letter": "ㄱ",
    "g": "1a-2",
    "ex": "공책에 새 단어를 써요.",
    "exUz": "Daftarga yangi so‘zlarni yozaman."
  },
  {
    "kr": "모자",
    "rom": "moja",
    "uz": "bosh kiyim / shlyapa",
    "en": "hat",
    "page": "72",
    "letter": "ㅁ",
    "g": "1a-2"
  },
  {
    "kr": "볼펜",
    "rom": "bolpen",
    "uz": "ruchka",
    "en": "ballpoint pen",
    "page": "72",
    "letter": "ㅂ",
    "g": "1a-2"
  },
  {
    "kr": "사전",
    "rom": "sajeon",
    "uz": "lugʻat",
    "en": "dictionary",
    "page": "72",
    "letter": "ㅅ",
    "g": "1a-2"
  },
  {
    "kr": "시계",
    "rom": "sigye",
    "uz": "soat",
    "en": "watch / clock",
    "page": "72",
    "letter": "ㅅ",
    "g": "1a-2"
  },
  {
    "kr": "신문",
    "rom": "sinmun",
    "uz": "gazeta",
    "en": "newspaper",
    "page": "72",
    "letter": "ㅅ",
    "g": "1a-2"
  },
  {
    "kr": "안경",
    "rom": "angyeong",
    "uz": "koʻzoynak",
    "en": "glasses",
    "page": "72",
    "letter": "ㅇ",
    "g": "1a-2"
  },
  {
    "kr": "연필",
    "rom": "yeonpil",
    "uz": "qalam",
    "en": "pencil",
    "page": "72",
    "letter": "ㅇ",
    "g": "1a-2"
  },
  {
    "kr": "우산",
    "rom": "usan",
    "uz": "soyabon",
    "en": "umbrella",
    "page": "72",
    "letter": "ㅇ",
    "g": "1a-2",
    "ex": "비가 와서 우산이 필요해요.",
    "exUz": "Yomg‘ir yog‘gani uchun soyabon kerak."
  },
  {
    "kr": "의자",
    "rom": "uija",
    "uz": "stul",
    "en": "chair",
    "page": "72",
    "letter": "ㅇ",
    "g": "1a-2"
  },
  {
    "kr": "지우개",
    "rom": "jiugae",
    "uz": "oʻchirgʻich",
    "en": "eraser",
    "page": "72",
    "letter": "ㅈ",
    "g": "1a-2"
  },
  {
    "kr": "책",
    "rom": "chaek",
    "uz": "kitob",
    "en": "book",
    "page": "72",
    "letter": "ㅊ",
    "g": "1a-2",
    "ex": "책상 위에 책이 있어요.",
    "exUz": "Parta ustida kitob bor."
  },
  {
    "kr": "책상",
    "rom": "chaeksang",
    "uz": "yozuv stoli / parta",
    "en": "desk",
    "page": "72",
    "letter": "ㅊ",
    "g": "1a-2"
  },
  {
    "kr": "카메라",
    "rom": "kamera",
    "uz": "kamera / fotoapparat",
    "en": "camera",
    "page": "72",
    "letter": "ㅋ",
    "g": "1a-2"
  },
  {
    "kr": "휴대폰",
    "rom": "hyudaepon",
    "uz": "mobil telefon",
    "en": "cellular phone",
    "page": "72",
    "letter": "ㅎ",
    "g": "1a-2"
  },
  {
    "kr": "남자 친구",
    "rom": "namja chingu",
    "uz": "yigit / oʻgʻil doʻst",
    "en": "boyfriend",
    "page": "73",
    "letter": "ㄴ",
    "g": "1a-2"
  },
  {
    "kr": "동전",
    "rom": "dongjeon",
    "uz": "tanga",
    "en": "coin",
    "page": "73",
    "letter": "ㄷ",
    "g": "1a-2"
  },
  {
    "kr": "여자 친구",
    "rom": "yeoja chingu",
    "uz": "qiz oʻrtoq / sevgili qiz",
    "en": "girlfriend",
    "page": "73",
    "letter": "ㅇ",
    "g": "1a-2"
  },
  {
    "id": "차::1a-2",
    "kr": "차",
    "rom": "cha",
    "uz": "mashina",
    "en": "car",
    "page": "73",
    "letter": "ㅊ",
    "g": "1a-2"
  },
  {
    "kr": "친구",
    "rom": "chingu",
    "uz": "doʻst",
    "en": "friend",
    "page": "73",
    "letter": "ㅊ",
    "g": "1a-2",
    "ex": "민수는 제 한국 친구예요.",
    "exUz": "Minsu mening koreys do‘stim."
  },
  {
    "kr": "한국어",
    "rom": "hangugeo",
    "uz": "koreys tili",
    "en": "Korean",
    "page": "73",
    "letter": "ㅎ",
    "g": "1a-2",
    "ex": "한국어 공부가 재미있어요.",
    "exUz": "Koreys tilini o‘rganish qiziqarli."
  },
  {
    "kr": "뭐",
    "rom": "mwo",
    "uz": "nima",
    "en": "what",
    "page": "74",
    "letter": "ㅁ",
    "g": "1a-2"
  },
  {
    "kr": "지도",
    "rom": "jido",
    "uz": "xarita",
    "en": "map",
    "page": "74",
    "letter": "ㅈ",
    "g": "1a-2"
  },
  {
    "kr": "창문",
    "rom": "changmun",
    "uz": "deraza",
    "en": "window",
    "page": "74",
    "letter": "ㅊ",
    "g": "1a-2"
  },
  {
    "kr": "자",
    "rom": "ja",
    "uz": "chizgʻich",
    "en": "ruler",
    "page": "76",
    "letter": "ㅈ",
    "g": "1a-2"
  },
  {
    "kr": "잡지",
    "rom": "japji",
    "uz": "jurnal",
    "en": "magazine",
    "page": "76",
    "letter": "ㅈ",
    "g": "1a-2"
  },
  {
    "kr": "전자사전",
    "rom": "jeonjasajeon",
    "uz": "elektron lugʻat",
    "en": "electronic dictionary",
    "page": "76",
    "letter": "ㅈ",
    "g": "1a-2"
  },
  {
    "kr": "지갑",
    "rom": "jigap",
    "uz": "hamyon",
    "en": "wallet",
    "page": "76",
    "letter": "ㅈ",
    "g": "1a-2"
  },
  {
    "kr": "필통",
    "rom": "piltong",
    "uz": "penal (qalamdon)",
    "en": "pencil case",
    "page": "76",
    "letter": "ㅍ",
    "g": "1a-2"
  },
  {
    "kr": "한국어로",
    "rom": "hangugeoro",
    "uz": "koreys tilida",
    "en": "in Korean",
    "page": "76",
    "letter": "ㅎ",
    "g": "1a-2"
  },
  {
    "kr": "여기 있어요",
    "rom": "yeogi isseoyo",
    "uz": "mana, marhamat",
    "en": "here you are",
    "page": "77",
    "letter": "ㅇ",
    "g": "1a-2"
  },
  {
    "kr": "좀",
    "rom": "jom",
    "uz": "iltimos / biroz",
    "en": "please",
    "page": "77",
    "letter": "ㅈ",
    "g": "1a-2"
  },
  {
    "kr": "커피",
    "rom": "keopi",
    "uz": "qahva",
    "en": "coﬀee",
    "page": "77",
    "letter": "ㅋ",
    "g": "1a-2",
    "ex": "카페에서 아이스커피를 마셔요.",
    "exUz": "Kafeda muzli qahva ichaman."
  },
  {
    "kr": "교통카드",
    "rom": "gyotongkadeu",
    "uz": "transport kartasi",
    "en": "transportation card",
    "page": "78",
    "letter": "ㄱ",
    "g": "1a-2"
  },
  {
    "kr": "물",
    "rom": "mul",
    "uz": "suv",
    "en": "water",
    "page": "78",
    "letter": "ㅁ",
    "g": "1a-2",
    "ex": "시원한 물 좀 주세요.",
    "exUz": "Salqin suv bering, iltimos."
  },
  {
    "kr": "주스",
    "rom": "juseu",
    "uz": "sharbat",
    "en": "juice",
    "page": "78",
    "letter": "ㅈ",
    "g": "1a-2"
  },
  {
    "kr": "콜라",
    "rom": "kolra",
    "uz": "kola",
    "en": "cola",
    "page": "78",
    "letter": "ㅋ",
    "g": "1a-2"
  },
  {
    "kr": "휴지",
    "rom": "hyuji",
    "uz": "salfetka / qogʻoz sochiq",
    "en": "tissue",
    "page": "78",
    "letter": "ㅎ",
    "g": "1a-2"
  },
  {
    "kr": "딸기",
    "rom": "ttalgi",
    "uz": "qulupnay",
    "en": "strawberry",
    "page": "79, 146",
    "letter": "ㄷ",
    "g": "1a-2"
  },
  {
    "kr": "바나나",
    "rom": "banana",
    "uz": "banan",
    "en": "banana",
    "page": "79",
    "letter": "ㅂ",
    "g": "1a-2"
  },
  {
    "kr": "사과",
    "rom": "sagwa",
    "uz": "olma",
    "en": "apple",
    "page": "79, 146",
    "letter": "ㅅ",
    "g": "1a-2",
    "ex": "사과 한 개에 얼마예요?",
    "exUz": "Bitta olma necha pul?"
  },
  {
    "kr": "어서 오세요",
    "rom": "eoseo oseyo",
    "uz": "xush kelibsiz / kiring",
    "en": "come in",
    "page": "79",
    "letter": "ㅇ",
    "g": "1a-2"
  },
  {
    "kr": "영화",
    "rom": "yeonghwa",
    "uz": "kino / ﬁlm",
    "en": "movie",
    "page": "79",
    "letter": "ㅇ",
    "g": "1a-2"
  },
  {
    "kr": "오렌지",
    "rom": "orenji",
    "uz": "apelsin",
    "en": "orange",
    "page": "79",
    "letter": "ㅇ",
    "g": "1a-2"
  },
  {
    "kr": "우유",
    "rom": "uyu",
    "uz": "sut",
    "en": "milk",
    "page": "79",
    "letter": "ㅇ",
    "g": "1a-2"
  },
  {
    "kr": "컴퓨터",
    "rom": "keompyuteo",
    "uz": "kompyuter",
    "en": "computer",
    "page": "79",
    "letter": "ㅋ",
    "g": "1a-2"
  },
  {
    "kr": "텔레비전",
    "rom": "telrebijeon",
    "uz": "televizor",
    "en": "television",
    "page": "80",
    "letter": "ㅌ",
    "g": "1a-2"
  },
  {
    "kr": "냉장고",
    "rom": "naengjanggo",
    "uz": "muzlatkich",
    "en": "refrigerator",
    "page": "83",
    "letter": "ㄴ",
    "g": "1a-2"
  },
  {
    "kr": "룸메이트",
    "rom": "rummeiteu",
    "uz": "xonadosh",
    "en": "roommate",
    "page": "83",
    "letter": "ㄹ",
    "g": "1a-2"
  },
  {
    "kr": "방",
    "rom": "bang",
    "uz": "xona",
    "en": "room",
    "page": "83",
    "letter": "ㅂ",
    "g": "1a-2"
  },
  {
    "kr": "서울대학교",
    "rom": "seouldaehakgyo",
    "uz": "Seul Milliy Universiteti",
    "en": "Seoul National University",
    "page": "83",
    "letter": "ㅅ",
    "g": "1a-2"
  },
  {
    "kr": "제",
    "rom": "je",
    "uz": "mening (kamtarona)",
    "en": "my",
    "page": "83",
    "letter": "ㅈ",
    "g": "1a-2"
  },
  {
    "kr": "침대",
    "rom": "chimdae",
    "uz": "karavot",
    "en": "bed",
    "page": "83",
    "letter": "ㅊ",
    "g": "1a-2"
  },
  {
    "kr": "에어컨",
    "rom": "eeokeon",
    "uz": "konditsioner",
    "en": "air conditioner",
    "page": "84",
    "letter": "ㅇ",
    "g": "1a-2"
  },
  {
    "kr": "우리",
    "rom": "uri",
    "uz": "biz",
    "en": "we",
    "page": "85",
    "letter": "ㅇ",
    "g": "1a-2"
  },
  {
    "kr": "공부하다",
    "rom": "gongbuhada",
    "uz": "oʻqimoq / dars qilmoq",
    "en": "to study",
    "page": "92",
    "letter": "ㄱ",
    "g": "1a-3",
    "ex": "도서관에서 한국어를 공부해요.",
    "exUz": "Kutubxonada koreys tilini o‘qiyman."
  },
  {
    "kr": "공원",
    "rom": "gongwon",
    "uz": "bogʻ / park",
    "en": "park",
    "page": "92",
    "letter": "ㄱ",
    "g": "1a-3",
    "ex": "주말에 공원에서 산책해요.",
    "exUz": "Dam olish kuni bog‘da sayr qilaman."
  },
  {
    "kr": "극장",
    "rom": "geukjang",
    "uz": "teatr / kinoteatr",
    "en": "theater",
    "page": "92",
    "letter": "ㄱ",
    "g": "1a-3"
  },
  {
    "kr": "도서관",
    "rom": "doseogwan",
    "uz": "kutubxona",
    "en": "library",
    "page": "92",
    "letter": "ㄷ",
    "g": "1a-3",
    "ex": "도서관이 조용하고 깨끗해요.",
    "exUz": "Kutubxona tinch va toza."
  },
  {
    "kr": "밥을 먹다",
    "rom": "babeul meokda",
    "uz": "ovqatlanmoq",
    "en": "to have a meal",
    "page": "92",
    "letter": "ㅂ",
    "g": "1a-3"
  },
  {
    "kr": "백화점",
    "rom": "baekhwajeom",
    "uz": "univermag / savdo markazi",
    "en": "department store",
    "page": "92",
    "letter": "ㅂ",
    "g": "1a-3"
  },
  {
    "kr": "숙제를 하다",
    "rom": "sukjereul hada",
    "uz": "uy vazifasini bajarmoq",
    "en": "to do homework",
    "page": "92",
    "letter": "ㅅ",
    "g": "1a-3"
  },
  {
    "kr": "시장",
    "rom": "sijang",
    "uz": "bozor",
    "en": "market",
    "page": "92",
    "letter": "ㅅ",
    "g": "1a-3"
  },
  {
    "kr": "식당",
    "rom": "sikdang",
    "uz": "oshxona / restoran",
    "en": "restaurant",
    "page": "92",
    "letter": "ㅅ",
    "g": "1a-3",
    "ex": "학생 식당에서 점심을 먹어요.",
    "exUz": "Talabalar oshxonasida tushlik qilaman."
  },
  {
    "kr": "영화를 보다",
    "rom": "yeonghwareul boda",
    "uz": "kino koʻrmoq",
    "en": "to watch a movie",
    "page": "92",
    "letter": "ㅇ",
    "g": "1a-3"
  },
  {
    "kr": "옷을 사다",
    "rom": "oseul sada",
    "uz": "kiyim sotib olmoq",
    "en": "to buy clothes",
    "page": "92",
    "letter": "ㅇ",
    "g": "1a-3"
  },
  {
    "kr": "운동하다",
    "rom": "undonghada",
    "uz": "sport bilan shugʻullanmoq",
    "en": "to exercise",
    "page": "92",
    "letter": "ㅇ",
    "g": "1a-3",
    "ex": "아침마다 공원에서 운동해요.",
    "exUz": "Har tong bog‘da sport qilaman."
  },
  {
    "kr": "일하다",
    "rom": "ilhada",
    "uz": "ishlamoq",
    "en": "to work",
    "page": "92",
    "letter": "ㅇ",
    "g": "1a-3"
  },
  {
    "kr": "자다",
    "rom": "jada",
    "uz": "uxlamoq",
    "en": "to sleep",
    "page": "92",
    "letter": "ㅈ",
    "g": "1a-3",
    "ex": "밤 열한 시에 자요.",
    "exUz": "Kechasi soat 11 da uxlayman."
  },
  {
    "kr": "집",
    "rom": "jip",
    "uz": "uy",
    "en": "house",
    "page": "92",
    "letter": "ㅈ",
    "g": "1a-3",
    "ex": "수업 후에 바로 집에 가요.",
    "exUz": "Darsdan keyin darhol uyga boraman."
  },
  {
    "kr": "책을 읽다",
    "rom": "chaegeul ikda",
    "uz": "kitob oʻqimoq",
    "en": "to read a book",
    "page": "92",
    "letter": "ㅊ",
    "g": "1a-3"
  },
  {
    "kr": "친구를 만나다",
    "rom": "chingureul mannada",
    "uz": "doʻst bilan uchrashmoq",
    "en": "to meet a friend",
    "page": "92",
    "letter": "ㅊ",
    "g": "1a-3"
  },
  {
    "kr": "커피를 마시다",
    "rom": "keopireul masida",
    "uz": "qahva ichmoq",
    "en": "to drink coﬀee",
    "page": "92",
    "letter": "ㅋ",
    "g": "1a-3"
  },
  {
    "kr": "커피숍",
    "rom": "keopisyop",
    "uz": "qahvaxona",
    "en": "coﬀee shop",
    "page": "92",
    "letter": "ㅋ",
    "g": "1a-3"
  },
  {
    "kr": "태권도를 배우다",
    "rom": "taegwondoreul baeuda",
    "uz": "taekvondo oʻrganmoq",
    "en": "to learn Taekwondo",
    "page": "92",
    "letter": "ㅌ",
    "g": "1a-3"
  },
  {
    "kr": "학교",
    "rom": "hakgyo",
    "uz": "maktab",
    "en": "school",
    "page": "92",
    "letter": "ㅎ",
    "g": "1a-3",
    "ex": "우리 학교는 서울에 있어요.",
    "exUz": "Maktabimiz Seulda joylashgan."
  },
  {
    "kr": "회사",
    "rom": "hoesa",
    "uz": "kompaniya / ﬁrma",
    "en": "company",
    "page": "92",
    "letter": "ㅎ",
    "g": "1a-3"
  },
  {
    "kr": "쉬다",
    "rom": "swida",
    "uz": "dam olmoq",
    "en": "to take a rest",
    "page": "93",
    "letter": "ㅅ",
    "g": "1a-3"
  },
  {
    "kr": "지금",
    "rom": "jigeum",
    "uz": "hozir",
    "en": "now",
    "page": "93",
    "letter": "ㅈ",
    "g": "1a-3"
  },
  {
    "kr": "하다",
    "rom": "hada",
    "uz": "qilmoq",
    "en": "to do",
    "page": "93",
    "letter": "ㅎ",
    "g": "1a-3"
  },
  {
    "kr": "마시다",
    "rom": "masida",
    "uz": "ichmoq",
    "en": "to drink",
    "page": "94",
    "letter": "ㅁ",
    "g": "1a-3",
    "ex": "아침에 따뜻한 차를 마셔요.",
    "exUz": "Ertalab issiq choy ichaman."
  },
  {
    "kr": "먹다",
    "rom": "meokda",
    "uz": "yemoq",
    "en": "to eat",
    "page": "94",
    "letter": "ㅁ",
    "g": "1a-3",
    "ex": "식당에서 비빔밥을 먹어요.",
    "exUz": "Oshxonada pibimbap yeyman."
  },
  {
    "kr": "배우다",
    "rom": "baeuda",
    "uz": "oʻrganmoq",
    "en": "to learn",
    "page": "94",
    "letter": "ㅂ",
    "g": "1a-3"
  },
  {
    "kr": "보다",
    "rom": "boda",
    "uz": "koʻrmoq / tomosha qilmoq",
    "en": "to see / to watch",
    "page": "94",
    "letter": "ㅂ",
    "g": "1a-3",
    "ex": "주말에 극장에서 영화를 봐요.",
    "exUz": "Dam olish kuni kinoteatrda kino ko‘raman."
  },
  {
    "kr": "사다",
    "rom": "sada",
    "uz": "sotib olmoq",
    "en": "to buy",
    "page": "94",
    "letter": "ㅅ",
    "g": "1a-3",
    "ex": "서점에서 한국어 책을 샀어요.",
    "exUz": "Kitob do‘konidan koreys tili kitobi oldim."
  },
  {
    "kr": "읽다",
    "rom": "ikda",
    "uz": "oʻqimoq",
    "en": "to read",
    "page": "94",
    "letter": "ㅇ",
    "g": "1a-3"
  },
  {
    "kr": "피자",
    "rom": "pija",
    "uz": "pitsa",
    "en": "pizza",
    "page": "94, 146",
    "letter": "ㅍ",
    "g": "1a-3"
  },
  {
    "kr": "그리고",
    "rom": "geurigo",
    "uz": "va / hamda",
    "en": "and",
    "page": "95",
    "letter": "ㄱ",
    "g": "1a-3"
  },
  {
    "kr": "만나다",
    "rom": "mannada",
    "uz": "uchrashmoq",
    "en": "to meet",
    "page": "95",
    "letter": "ㅁ",
    "g": "1a-3",
    "ex": "오후에 친구를 만나요.",
    "exUz": "Tushdan keyin do‘stim bilan uchrashaman."
  },
  {
    "kr": "아르바이트하다",
    "rom": "areubaiteuhada",
    "uz": "yarim stavkada ishlamoq",
    "en": "to work part-time",
    "page": "95",
    "letter": "ㅇ",
    "g": "1a-3"
  },
  {
    "kr": "오늘",
    "rom": "oneul",
    "uz": "bugun",
    "en": "today",
    "page": "95",
    "letter": "ㅇ",
    "g": "1a-3",
    "ex": "오늘은 금요일이에요.",
    "exUz": "Bugun juma."
  },
  {
    "kr": "요리",
    "rom": "yori",
    "uz": "oshpazlik / taom tayyorlash",
    "en": "cooking",
    "page": "95",
    "letter": "ㅇ",
    "g": "1a-3"
  },
  {
    "kr": "일본어",
    "rom": "ilboneo",
    "uz": "yapon tili",
    "en": "Japanese",
    "page": "95",
    "letter": "ㅇ",
    "g": "1a-3"
  },
  {
    "kr": "어디",
    "rom": "eodi",
    "uz": "qayer",
    "en": "where",
    "page": "96",
    "letter": "ㅇ",
    "g": "1a-3"
  },
  {
    "kr": "고기",
    "rom": "gogi",
    "uz": "goʻsht",
    "en": "meat",
    "page": "97",
    "letter": "ㄱ",
    "g": "1a-3"
  },
  {
    "kr": "드라마",
    "rom": "deurama",
    "uz": "serial / drama",
    "en": "TV drama",
    "page": "97",
    "letter": "ㄷ",
    "g": "1a-3"
  },
  {
    "kr": "프랑스어",
    "rom": "peurangseueo",
    "uz": "fransuz tili",
    "en": "French",
    "page": "97",
    "letter": "ㅍ",
    "g": "1a-3"
  },
  {
    "kr": "그럼",
    "rom": "geureom",
    "uz": "unda / u holda",
    "en": "then",
    "page": "98",
    "letter": "ㄱ",
    "g": "1a-3"
  },
  {
    "kr": "스포츠 센터",
    "rom": "seupocheu senteo",
    "uz": "sport markazi",
    "en": "sports center",
    "page": "98",
    "letter": "ㅅ",
    "g": "1a-3"
  },
  {
    "id": "차::1a-3",
    "kr": "차",
    "rom": "cha",
    "uz": "choy",
    "en": "tea",
    "page": "98",
    "letter": "ㅊ",
    "g": "1a-3"
  },
  {
    "kr": "가르치다",
    "rom": "gareuchida",
    "uz": "oʻqitmoq / oʻrgatmoq",
    "en": "to teach",
    "page": "100",
    "letter": "ㄱ",
    "g": "1a-3"
  },
  {
    "kr": "불고기",
    "rom": "bulgogi",
    "uz": "pulgogi (ziravorlangan qovurilgan mol goʻshti)",
    "en": "(sliced and seasoned) barbequed beef",
    "page": "101, 146",
    "letter": "ㅂ",
    "g": "1a-3"
  },
  {
    "kr": "언어교육원",
    "rom": "eoneogyoyugwon",
    "uz": "Til taʼlimi instituti",
    "en": "Language Education Institute",
    "page": "101",
    "letter": "ㅇ",
    "g": "1a-3"
  },
  {
    "kr": "노래방",
    "rom": "noraebang",
    "uz": "karaoke xonasi",
    "en": "Korean singing room",
    "page": "104",
    "letter": "ㄴ",
    "g": "1a-3"
  },
  {
    "kr": "가게",
    "rom": "gage",
    "uz": "doʻkon",
    "en": "store",
    "page": "110",
    "letter": "ㄱ",
    "g": "1a-4",
    "ex": "집 앞에 작은 가게가 있어요.",
    "exUz": "Uy oldida kichik do‘kon bor."
  },
  {
    "kr": "공항",
    "rom": "gonghang",
    "uz": "aeroport",
    "en": "airport",
    "page": "110",
    "letter": "ㄱ",
    "g": "1a-4"
  },
  {
    "kr": "대사관",
    "rom": "daesagwan",
    "uz": "elchixona",
    "en": "embassy",
    "page": "110",
    "letter": "ㄷ",
    "g": "1a-4"
  },
  {
    "kr": "뒤",
    "rom": "dwi",
    "uz": "orqa",
    "en": "back",
    "page": "110",
    "letter": "ㄷ",
    "g": "1a-4"
  },
  {
    "kr": "미용실",
    "rom": "miyongsil",
    "uz": "goʻzallik saloni / sartaroshxona",
    "en": "hair salon",
    "page": "110",
    "letter": "ㅁ",
    "g": "1a-4"
  },
  {
    "kr": "밑",
    "rom": "mit",
    "uz": "ost / tag",
    "en": "bottom",
    "page": "110",
    "letter": "ㅁ",
    "g": "1a-4"
  },
  {
    "kr": "병원",
    "rom": "byeongwon",
    "uz": "kasalxona",
    "en": "hospital",
    "page": "110",
    "letter": "ㅂ",
    "g": "1a-4",
    "ex": "어제 친구와 병원에 갔어요.",
    "exUz": "Kecha do‘stim bilan shifoxonaga bordim."
  },
  {
    "kr": "아래",
    "rom": "arae",
    "uz": "past / ost",
    "en": "under",
    "page": "110",
    "letter": "ㅇ",
    "g": "1a-4"
  },
  {
    "kr": "안",
    "rom": "an",
    "uz": "ich / ichkarida",
    "en": "inside",
    "page": "110",
    "letter": "ㅇ",
    "g": "1a-4"
  },
  {
    "kr": "앞",
    "rom": "ap",
    "uz": "old",
    "en": "front",
    "page": "110",
    "letter": "ㅇ",
    "g": "1a-4"
  },
  {
    "kr": "약국",
    "rom": "yakguk",
    "uz": "dorixona",
    "en": "pharmacy",
    "page": "110",
    "letter": "ㅇ",
    "g": "1a-4"
  },
  {
    "kr": "옆",
    "rom": "yeop",
    "uz": "yon",
    "en": "side",
    "page": "110",
    "letter": "ㅇ",
    "g": "1a-4"
  },
  {
    "kr": "우체국",
    "rom": "ucheguk",
    "uz": "pochta",
    "en": "post oﬃce",
    "page": "110",
    "letter": "ㅇ",
    "g": "1a-4"
  },
  {
    "kr": "위",
    "rom": "wi",
    "uz": "ust / tepa",
    "en": "top",
    "page": "110",
    "letter": "ㅇ",
    "g": "1a-4"
  },
  {
    "kr": "은행",
    "rom": "eunhaeng",
    "uz": "bank",
    "en": "bank",
    "page": "110",
    "letter": "ㅇ",
    "g": "1a-4"
  },
  {
    "kr": "남산",
    "rom": "namsan",
    "uz": "Namsan (Seuldagi togʻ)",
    "en": "a mountain in Seoul",
    "page": "111",
    "letter": "ㄴ",
    "g": "1a-4"
  },
  {
    "kr": "대학로",
    "rom": "daehakro",
    "uz": "Tehangno (Seuldagi madaniy hudud)",
    "en": "an attraction in Seoul",
    "page": "111",
    "letter": "ㄷ",
    "g": "1a-4"
  },
  {
    "kr": "명동",
    "rom": "myeongdong",
    "uz": "Myongdong (Seuldagi tuman)",
    "en": "a district in Seoul",
    "page": "111",
    "letter": "ㅁ",
    "g": "1a-4"
  },
  {
    "kr": "인사동",
    "rom": "insadong",
    "uz": "Insadong (Seuldagi tuman)",
    "en": "a district in Seoul",
    "page": "111",
    "letter": "ㅇ",
    "g": "1a-4"
  },
  {
    "kr": "청계천",
    "rom": "cheonggyecheon",
    "uz": "Chonggyechon (Seuldagi soy)",
    "en": "an attraction in Seoul",
    "page": "111",
    "letter": "ㅊ",
    "g": "1a-4"
  },
  {
    "kr": "N서울타워",
    "rom": "N-seoultower",
    "uz": "N Seul minorasi",
    "en": "a tower in Seoul",
    "page": "111",
    "letter": "N",
    "g": "1a-4"
  },
  {
    "kr": "교실",
    "rom": "gyosil",
    "uz": "sinf xonasi",
    "en": "classroom",
    "page": "112",
    "letter": "ㄱ",
    "g": "1a-4"
  },
  {
    "kr": "구경하다",
    "rom": "gugyeonghada",
    "uz": "tomosha qilmoq",
    "en": "to sightsee",
    "page": "113",
    "letter": "ㄱ",
    "g": "1a-4"
  },
  {
    "kr": "서울",
    "rom": "seoul",
    "uz": "Seul (Janubiy Koreya poytaxti)",
    "en": "the capital of South Korea",
    "page": "113",
    "letter": "ㅅ",
    "g": "1a-4"
  },
  {
    "kr": "쇼핑하다",
    "rom": "syopinghada",
    "uz": "xarid qilmoq",
    "en": "to shop",
    "page": "113",
    "letter": "ㅅ",
    "g": "1a-4",
    "ex": "명동에서 옷을 쇼핑해요.",
    "exUz": "Myongdongda kiyim xarid qilaman."
  },
  {
    "kr": "시내",
    "rom": "sinae",
    "uz": "shahar markazi",
    "en": "downtown",
    "page": "113",
    "letter": "ㅅ",
    "g": "1a-4"
  },
  {
    "kr": "연극",
    "rom": "yeongeuk",
    "uz": "teatr spektakli",
    "en": "theater play",
    "page": "113",
    "letter": "ㅇ",
    "g": "1a-4"
  },
  {
    "kr": "찻집",
    "rom": "chatjip",
    "uz": "choyxona",
    "en": "teahouse",
    "page": "113",
    "letter": "ㅊ",
    "g": "1a-4"
  },
  {
    "kr": "알다",
    "rom": "alda",
    "uz": "bilmoq",
    "en": "to know",
    "page": "116",
    "letter": "ㅇ",
    "g": "1a-4"
  },
  {
    "kr": "그",
    "rom": "geu",
    "uz": "u / oʻsha",
    "en": "that",
    "page": "119",
    "letter": "ㄱ",
    "g": "1a-4"
  },
  {
    "kr": "기숙사",
    "rom": "gisuksa",
    "uz": "yotoqxona",
    "en": "dormitory",
    "page": "119",
    "letter": "ㄱ",
    "g": "1a-4"
  },
  {
    "kr": "매일",
    "rom": "maeil",
    "uz": "har kuni",
    "en": "every day",
    "page": "119",
    "letter": "ㅁ",
    "g": "1a-4"
  },
  {
    "kr": "반",
    "rom": "ban",
    "uz": "sinf / guruh",
    "en": "class",
    "page": "119",
    "letter": "ㅂ",
    "g": "1a-4"
  },
  {
    "kr": "사랑하다",
    "rom": "saranghada",
    "uz": "sevmoq / yaxshi koʻrmoq",
    "en": "to love",
    "page": "119",
    "letter": "ㅅ",
    "g": "1a-4"
  },
  {
    "kr": "사진",
    "rom": "sajin",
    "uz": "fotosurat",
    "en": "photo",
    "page": "119",
    "letter": "ㅅ",
    "g": "1a-4"
  },
  {
    "kr": "아버지",
    "rom": "abeoji",
    "uz": "ota",
    "en": "father",
    "page": "119",
    "letter": "ㅇ",
    "g": "1a-4"
  },
  {
    "kr": "어머니",
    "rom": "eomeoni",
    "uz": "ona",
    "en": "mother",
    "page": "119",
    "letter": "ㅇ",
    "g": "1a-4"
  },
  {
    "kr": "잘 지내다",
    "rom": "jal jinaeda",
    "uz": "yaxshi yurmoq / ahvoli yaxshi boʻlmoq",
    "en": "to be doing well",
    "page": "119",
    "letter": "ㅈ",
    "g": "1a-4"
  },
  {
    "kr": "빵집",
    "rom": "ppangjip",
    "uz": "nonvoyxona / qandolat doʻkoni",
    "en": "bakery",
    "page": "121",
    "letter": "ㅂ",
    "g": "1a-4"
  },
  {
    "kr": "서점",
    "rom": "seojeom",
    "uz": "kitob doʻkoni",
    "en": "bookstore",
    "page": "121",
    "letter": "ㅅ",
    "g": "1a-4"
  },
  {
    "kr": "화장실",
    "rom": "hwajangsil",
    "uz": "hojatxona",
    "en": "restroom",
    "page": "121",
    "letter": "ㅎ",
    "g": "1a-4",
    "ex": "실례지만, 화장실이 어디에 있어요?",
    "exUz": "Kechirasiz, hojatxona qayerda?"
  },
  {
    "kr": "그림",
    "rom": "geurim",
    "uz": "rasm / surat",
    "en": "picture / painting",
    "page": "122",
    "letter": "ㄱ",
    "g": "1a-4"
  },
  {
    "kr": "기념품",
    "rom": "ginyeompum",
    "uz": "esdalik sovgʻa / suvenir",
    "en": "souvenir",
    "page": "122",
    "letter": "ㄱ",
    "g": "1a-4"
  },
  {
    "kr": "음식",
    "rom": "eumsik",
    "uz": "ovqat / taom",
    "en": "food",
    "page": "122",
    "letter": "ㅇ",
    "g": "1a-4"
  },
  {
    "kr": "구",
    "rom": "gu",
    "uz": "toʻqqiz",
    "en": "nine",
    "page": "128",
    "letter": "ㄱ",
    "g": "1a-5"
  },
  {
    "kr": "금요일",
    "rom": "geumyoil",
    "uz": "juma",
    "en": "Friday",
    "page": "128",
    "letter": "ㄱ",
    "g": "1a-5"
  },
  {
    "kr": "목요일",
    "rom": "mogyoil",
    "uz": "payshanba",
    "en": "Thursday",
    "page": "128",
    "letter": "ㅁ",
    "g": "1a-5"
  },
  {
    "kr": "사",
    "rom": "sa",
    "uz": "toʻrt",
    "en": "four",
    "page": "128",
    "letter": "ㅅ",
    "g": "1a-5"
  },
  {
    "kr": "삼",
    "rom": "sam",
    "uz": "uch",
    "en": "three",
    "page": "128",
    "letter": "ㅅ",
    "g": "1a-5"
  },
  {
    "kr": "수요일",
    "rom": "suyoil",
    "uz": "chorshanba",
    "en": "Wednesday",
    "page": "128",
    "letter": "ㅅ",
    "g": "1a-5"
  },
  {
    "kr": "십",
    "rom": "sip",
    "uz": "oʻn",
    "en": "ten",
    "page": "128",
    "letter": "ㅅ",
    "g": "1a-5"
  },
  {
    "kr": "오",
    "rom": "o",
    "uz": "besh",
    "en": "ﬁve",
    "page": "128",
    "letter": "ㅇ",
    "g": "1a-5"
  },
  {
    "kr": "월요일",
    "rom": "woryoil",
    "uz": "dushanba",
    "en": "Monday",
    "page": "128",
    "letter": "ㅇ",
    "g": "1a-5"
  },
  {
    "kr": "육",
    "rom": "yuk",
    "uz": "olti",
    "en": "six",
    "page": "128",
    "letter": "ㅇ",
    "g": "1a-5"
  },
  {
    "kr": "이",
    "rom": "i",
    "uz": "ikki",
    "en": "two",
    "page": "128",
    "letter": "ㅇ",
    "g": "1a-5"
  },
  {
    "kr": "일",
    "rom": "il",
    "uz": "bir",
    "en": "one",
    "page": "128",
    "letter": "ㅇ",
    "g": "1a-5"
  },
  {
    "kr": "일요일",
    "rom": "iryoil",
    "uz": "yakshanba",
    "en": "Sunday",
    "page": "128",
    "letter": "ㅇ",
    "g": "1a-5"
  },
  {
    "kr": "주말",
    "rom": "jumal",
    "uz": "dam olish kunlari / hafta oxiri",
    "en": "weekend",
    "page": "128",
    "letter": "ㅈ",
    "g": "1a-5"
  },
  {
    "kr": "칠",
    "rom": "chil",
    "uz": "yetti",
    "en": "seven",
    "page": "128",
    "letter": "ㅊ",
    "g": "1a-5"
  },
  {
    "kr": "토요일",
    "rom": "toyoil",
    "uz": "shanba",
    "en": "Saturday",
    "page": "128",
    "letter": "ㅌ",
    "g": "1a-5"
  },
  {
    "kr": "팔",
    "rom": "pal",
    "uz": "sakkiz",
    "en": "eight",
    "page": "128",
    "letter": "ㅍ",
    "g": "1a-5"
  },
  {
    "kr": "화요일",
    "rom": "hwayoil",
    "uz": "seshanba",
    "en": "Tuesday",
    "page": "128",
    "letter": "ㅎ",
    "g": "1a-5"
  },
  {
    "kr": "며칠",
    "rom": "myeochil",
    "uz": "nechanchi sana / qaysi kun",
    "en": "what date",
    "page": "129",
    "letter": "ㅁ",
    "g": "1a-5"
  },
  {
    "kr": "무슨",
    "rom": "museun",
    "uz": "qanday / qaysi",
    "en": "what",
    "page": "129",
    "letter": "ㅁ",
    "g": "1a-5"
  },
  {
    "kr": "생일",
    "rom": "saengil",
    "uz": "tugʻilgan kun",
    "en": "birthday",
    "page": "129",
    "letter": "ㅅ",
    "g": "1a-5"
  },
  {
    "kr": "시험",
    "rom": "siheom",
    "uz": "imtihon / test",
    "en": "test",
    "page": "129",
    "letter": "ㅅ",
    "g": "1a-5"
  },
  {
    "kr": "언제",
    "rom": "eonje",
    "uz": "qachon",
    "en": "when",
    "page": "129",
    "letter": "ㅇ",
    "g": "1a-5"
  },
  {
    "kr": "크리스마스",
    "rom": "keuriseumaseu",
    "uz": "Rojdestvo",
    "en": "Christmas",
    "page": "130",
    "letter": "ㅋ",
    "g": "1a-5"
  },
  {
    "kr": "파티",
    "rom": "pati",
    "uz": "ziyofat / kecha",
    "en": "party",
    "page": "130",
    "letter": "ㅍ",
    "g": "1a-5"
  },
  {
    "kr": "하고",
    "rom": "hago",
    "uz": "bilan / va",
    "en": "with",
    "page": "130",
    "letter": "ㅎ",
    "g": "1a-5"
  },
  {
    "kr": "같이",
    "rom": "gachi",
    "uz": "birga",
    "en": "together",
    "page": "131",
    "letter": "ㄱ",
    "g": "1a-5"
  },
  {
    "kr": "미안하다",
    "rom": "mianhada",
    "uz": "uzr soʻramoq / afsuslanmoq",
    "en": "to be sorry",
    "page": "131",
    "letter": "ㅁ",
    "g": "1a-5"
  },
  {
    "kr": "시간",
    "rom": "sigan",
    "uz": "vaqt / soat",
    "en": "time",
    "page": "131",
    "letter": "ㅅ",
    "g": "1a-5"
  },
  {
    "kr": "약속",
    "rom": "yaksok",
    "uz": "vaʼda / uchrashuv",
    "en": "appointment",
    "page": "131",
    "letter": "ㅇ",
    "g": "1a-5",
    "ex": "토요일에 친구와 약속이 있어요.",
    "exUz": "Shanba kuni do‘stim bilan uchrashuvim bor."
  },
  {
    "kr": "어제",
    "rom": "eoje",
    "uz": "kecha",
    "en": "yesterday",
    "page": "132",
    "letter": "ㅇ",
    "g": "1a-5",
    "ex": "어제 집에서 쉬었어요.",
    "exUz": "Kecha uyda dam oldim."
  },
  {
    "kr": "코엑스몰",
    "rom": "koekseumol",
    "uz": "COEX Mall (Seuldagi savdo markazi)",
    "en": "a shopping mall in Seoul",
    "page": "132",
    "letter": "ㅋ",
    "g": "1a-5"
  },
  {
    "kr": "선물",
    "rom": "seonmul",
    "uz": "sovgʻa",
    "en": "gift",
    "page": "133",
    "letter": "ㅅ",
    "g": "1a-5"
  },
  {
    "kr": "세수하다",
    "rom": "sesuhada",
    "uz": "yuz-qoʻlini yuvmoq",
    "en": "to wash one's face",
    "page": "133",
    "letter": "ㅅ",
    "g": "1a-5"
  },
  {
    "kr": "이를 닦다",
    "rom": "ireul dakda",
    "uz": "tish yuvmoq",
    "en": "to brush one's teeth",
    "page": "133",
    "letter": "ㅇ",
    "g": "1a-5"
  },
  {
    "kr": "카드",
    "rom": "kadeu",
    "uz": "karta",
    "en": "card",
    "page": "133",
    "letter": "ㅋ",
    "g": "1a-5"
  },
  {
    "kr": "거기",
    "rom": "geogi",
    "uz": "u yer",
    "en": "there",
    "page": "134",
    "letter": "ㄱ",
    "g": "1a-5"
  },
  {
    "kr": "누구",
    "rom": "nugu",
    "uz": "kim",
    "en": "who",
    "page": "134",
    "letter": "ㄴ",
    "g": "1a-5"
  },
  {
    "kr": "사진을 찍다",
    "rom": "sajineul jjikda",
    "uz": "suratga tushmoq / rasmga olmoq",
    "en": "to take a photo",
    "page": "134",
    "letter": "ㅅ",
    "g": "1a-5"
  },
  {
    "kr": "산책(을) 하다",
    "rom": "sanchaegeul hada",
    "uz": "sayr qilmoq",
    "en": "to stroll",
    "page": "134, 188",
    "letter": "ㅅ",
    "g": "1a-5"
  },
  {
    "kr": "혼자",
    "rom": "honja",
    "uz": "yolgʻiz / bir oʻzi",
    "en": "alone",
    "page": "134",
    "letter": "ㅎ",
    "g": "1a-5"
  },
  {
    "kr": "끝나다",
    "rom": "kkeutnada",
    "uz": "tugamoq",
    "en": "to be ﬁnished",
    "page": "136",
    "letter": "ㄱ",
    "g": "1a-5"
  },
  {
    "kr": "그래서",
    "rom": "geuraeseo",
    "uz": "shuning uchun",
    "en": "so / therefore",
    "page": "137",
    "letter": "ㄱ",
    "g": "1a-5"
  },
  {
    "kr": "내일",
    "rom": "naeil",
    "uz": "ertaga",
    "en": "tomorrow",
    "page": "137",
    "letter": "ㄴ",
    "g": "1a-5",
    "ex": "내일 같이 도서관에 가요.",
    "exUz": "Ertaga birga kutubxonaga boramiz."
  },
  {
    "kr": "스케줄",
    "rom": "seukejul",
    "uz": "jadval / kun tartibi",
    "en": "schedule",
    "page": "139",
    "letter": "ㅅ",
    "g": "1a-5"
  },
  {
    "kr": "지난주",
    "rom": "jinanju",
    "uz": "oʻtgan hafta",
    "en": "last week",
    "page": "139",
    "letter": "ㅈ",
    "g": "1a-5"
  },
  {
    "kr": "떡국",
    "rom": "tteokguk",
    "uz": "guruchli non shoʻrvasi (ttokguk)",
    "en": "rice-cake soup",
    "page": "140",
    "letter": "ㄷ",
    "g": "1a-5"
  },
  {
    "kr": "설날",
    "rom": "seollal",
    "uz": "Yangi yil bayrami (Oy taqvimi boʻyicha)",
    "en": "New Year's day",
    "page": "140",
    "letter": "ㅅ",
    "g": "1a-5"
  },
  {
    "kr": "세배를 하다",
    "rom": "sebaereul hada",
    "uz": "Yangi yilda kattalarga taʼzim qilmoq",
    "en": "to bow on New Year's day",
    "page": "140",
    "letter": "ㅅ",
    "g": "1a-5"
  },
  {
    "kr": "송편",
    "rom": "songpyeon",
    "uz": "songpyon (yarim oy shaklidagi guruch shirinligi)",
    "en": "half-moon-shaped rice cake",
    "page": "140",
    "letter": "ㅅ",
    "g": "1a-5"
  },
  {
    "kr": "양력",
    "rom": "yangryeok",
    "uz": "quyosh taqvimi (milodiy)",
    "en": "solar calendar",
    "page": "140",
    "letter": "ㅇ",
    "g": "1a-5"
  },
  {
    "kr": "음력",
    "rom": "eumnyeok",
    "uz": "oy taqvimi",
    "en": "lunar calendar",
    "page": "140",
    "letter": "ㅇ",
    "g": "1a-5"
  },
  {
    "kr": "차례를 지내다",
    "rom": "charyereul jinaeda",
    "uz": "ajdodlar xotirasiga marosim oʻtkazmoq",
    "en": "to perform ancestral rites",
    "page": "140",
    "letter": "ㅊ",
    "g": "1a-5"
  },
  {
    "kr": "추석",
    "rom": "chuseok",
    "uz": "Chusok (Koreys hosil bayrami)",
    "en": "Korean Thanksgiving Day",
    "page": "140",
    "letter": "ㅊ",
    "g": "1a-5"
  },
  {
    "kr": "갈비탕",
    "rom": "galbitang",
    "uz": "kalbitang (mol qovurgʻasi shoʻrvasi)",
    "en": "beef-rib soup",
    "page": "146",
    "letter": "ㄱ",
    "g": "1a-6"
  },
  {
    "kr": "귤",
    "rom": "gyul",
    "uz": "mandarin",
    "en": "mandarin orange",
    "page": "146",
    "letter": "ㄱ",
    "g": "1a-6"
  },
  {
    "kr": "김밥",
    "rom": "gimbap",
    "uz": "kimbap (dengiz oʻtiga oʻralgan guruch)",
    "en": "seaweed-wrapped roll",
    "page": "146",
    "letter": "ㄱ",
    "g": "1a-6"
  },
  {
    "kr": "김치",
    "rom": "gimchi",
    "uz": "kimchi",
    "en": "kimchi",
    "page": "146",
    "letter": "ㄱ",
    "g": "1a-6"
  },
  {
    "kr": "김치찌개",
    "rom": "gimchijjigae",
    "uz": "kimchi shoʻrvasi",
    "en": "kimchi stew",
    "page": "146",
    "letter": "ㄱ",
    "g": "1a-6",
    "ex": "오늘 점심에 김치찌개를 먹었어요.",
    "exUz": "Bugun tushlikda kimchi sho‘rva yedim."
  },
  {
    "kr": "냉면",
    "rom": "naengmyeon",
    "uz": "sovuq lagʻmon (nengmyon)",
    "en": "cold noodles",
    "page": "146",
    "letter": "ㄴ",
    "g": "1a-6"
  },
  {
    "kr": "넷",
    "rom": "net",
    "uz": "toʻrt",
    "en": "four",
    "page": "146",
    "letter": "ㄴ",
    "g": "1a-6"
  },
  {
    "kr": "다섯",
    "rom": "daseot",
    "uz": "besh",
    "en": "ﬁve",
    "page": "146",
    "letter": "ㄷ",
    "g": "1a-6"
  },
  {
    "kr": "둘",
    "rom": "dul",
    "uz": "ikki",
    "en": "two",
    "page": "146",
    "letter": "ㄷ",
    "g": "1a-6"
  },
  {
    "kr": "라면",
    "rom": "ramyeon",
    "uz": "ramyon / tezpishar lagʻmon",
    "en": "ramen / instant noodles",
    "page": "146",
    "letter": "ㄹ",
    "g": "1a-6"
  },
  {
    "kr": "만 원",
    "rom": "manwon",
    "uz": "10 000 von",
    "en": "10,000 won",
    "page": "146",
    "letter": "ㅁ",
    "g": "1a-6"
  },
  {
    "kr": "백 원",
    "rom": "baegwon",
    "uz": "100 von",
    "en": "100 won",
    "page": "146",
    "letter": "ㅂ",
    "g": "1a-6"
  },
  {
    "kr": "비빔밥",
    "rom": "bibimbap",
    "uz": "pibimbap (sabzavot va goʻshtli guruch)",
    "en": "cooked rice with vegetables and meat",
    "page": "146",
    "letter": "ㅂ",
    "g": "1a-6"
  },
  {
    "kr": "샌드위치",
    "rom": "saendeuwichi",
    "uz": "sendvich",
    "en": "sandwich",
    "page": "146",
    "letter": "ㅅ",
    "g": "1a-6"
  },
  {
    "kr": "셋",
    "rom": "set",
    "uz": "uch",
    "en": "three",
    "page": "146",
    "letter": "ㅅ",
    "g": "1a-6"
  },
  {
    "kr": "수박",
    "rom": "subak",
    "uz": "tarvuz",
    "en": "watermelon",
    "page": "146",
    "letter": "ㅅ",
    "g": "1a-6"
  },
  {
    "kr": "스파게티",
    "rom": "seupageti",
    "uz": "spagetti",
    "en": "spaghetti",
    "page": "146",
    "letter": "ㅅ",
    "g": "1a-6"
  },
  {
    "kr": "십 원",
    "rom": "sibwon",
    "uz": "10 von",
    "en": "10 won",
    "page": "146",
    "letter": "ㅅ",
    "g": "1a-6"
  },
  {
    "kr": "아홉",
    "rom": "ahop",
    "uz": "toʻqqiz",
    "en": "nine",
    "page": "146",
    "letter": "ㅇ",
    "g": "1a-6"
  },
  {
    "kr": "얼마",
    "rom": "eolma",
    "uz": "qancha / necha pul",
    "en": "how much",
    "page": "146",
    "letter": "ㅇ",
    "g": "1a-6"
  },
  {
    "kr": "여덟",
    "rom": "yeodeol",
    "uz": "sakkiz",
    "en": "eight",
    "page": "146",
    "letter": "ㅇ",
    "g": "1a-6"
  },
  {
    "kr": "여섯",
    "rom": "yeoseot",
    "uz": "olti",
    "en": "six",
    "page": "146",
    "letter": "ㅇ",
    "g": "1a-6"
  },
  {
    "kr": "열",
    "rom": "yeol",
    "uz": "oʻn",
    "en": "ten",
    "page": "146",
    "letter": "ㅇ",
    "g": "1a-6"
  },
  {
    "kr": "오만 원",
    "rom": "omanwon",
    "uz": "50 000 von",
    "en": "50,000 won",
    "page": "146",
    "letter": "ㅇ",
    "g": "1a-6"
  },
  {
    "kr": "오백 원",
    "rom": "obaegwon",
    "uz": "500 von",
    "en": "500 won",
    "page": "146",
    "letter": "ㅇ",
    "g": "1a-6"
  },
  {
    "kr": "오십 원",
    "rom": "osibwon",
    "uz": "50 von",
    "en": "50 won",
    "page": "146",
    "letter": "ㅇ",
    "g": "1a-6"
  },
  {
    "kr": "오천 원",
    "rom": "ocheonwon",
    "uz": "5 000 von",
    "en": "5,000 won",
    "page": "146",
    "letter": "ㅇ",
    "g": "1a-6"
  },
  {
    "kr": "일곱",
    "rom": "ilgop",
    "uz": "yetti",
    "en": "seven",
    "page": "146",
    "letter": "ㅇ",
    "g": "1a-6"
  },
  {
    "kr": "천 원",
    "rom": "cheonwon",
    "uz": "1 000 von",
    "en": "1,000 won",
    "page": "146",
    "letter": "ㅊ",
    "g": "1a-6"
  },
  {
    "kr": "하나",
    "rom": "hana",
    "uz": "bir",
    "en": "one",
    "page": "146",
    "letter": "ㅎ",
    "g": "1a-6"
  },
  {
    "kr": "햄버거",
    "rom": "haembeogeo",
    "uz": "gamburger",
    "en": "hamburger",
    "page": "146",
    "letter": "ㅎ",
    "g": "1a-6"
  },
  {
    "kr": "앉다",
    "rom": "anta",
    "uz": "oʻtirmoq",
    "en": "to sit down",
    "page": "147",
    "letter": "ㅇ",
    "g": "1a-6"
  },
  {
    "kr": "기다리다",
    "rom": "gidarida",
    "uz": "kutmoq",
    "en": "to wait",
    "page": "148",
    "letter": "ㄱ",
    "g": "1a-6"
  },
  {
    "kr": "몇",
    "rom": "myeot",
    "uz": "nechta / qancha",
    "en": "how many",
    "page": "148",
    "letter": "ㅁ",
    "g": "1a-6"
  },
  {
    "kr": "빵",
    "rom": "ppang",
    "uz": "non",
    "en": "bread",
    "page": "148",
    "letter": "ㅂ",
    "g": "1a-6"
  },
  {
    "kr": "아이스크림",
    "rom": "aiseukeurim",
    "uz": "muzqaymoq",
    "en": "ice cream",
    "page": "148",
    "letter": "ㅇ",
    "g": "1a-6"
  },
  {
    "kr": "잠깐만",
    "rom": "jamkkanman",
    "uz": "bir daqiqa / biroz",
    "en": "for a moment",
    "page": "148",
    "letter": "ㅈ",
    "g": "1a-6"
  },
  {
    "kr": "주다",
    "rom": "juda",
    "uz": "bermoq",
    "en": "to give",
    "page": "148",
    "letter": "ㅈ",
    "g": "1a-6"
  },
  {
    "kr": "맥주",
    "rom": "maekju",
    "uz": "pivo",
    "en": "beer",
    "page": "149",
    "letter": "ㅁ",
    "g": "1a-6"
  },
  {
    "kr": "메뉴",
    "rom": "menyu",
    "uz": "menyu",
    "en": "menu",
    "page": "149",
    "letter": "ㅁ",
    "g": "1a-6"
  },
  {
    "kr": "우동",
    "rom": "udong",
    "uz": "udon (yoʻgʻon lagʻmon)",
    "en": "udon",
    "page": "149",
    "letter": "ㅇ",
    "g": "1a-6"
  },
  {
    "kr": "좋아하다",
    "rom": "joahada",
    "uz": "yoqtirmoq",
    "en": "to like",
    "page": "149",
    "letter": "ㅈ",
    "g": "1a-6"
  },
  {
    "kr": "그래요?",
    "rom": "geuraeyo",
    "uz": "rostdanmi?",
    "en": "really?",
    "page": "150",
    "letter": "ㄱ",
    "g": "1a-6"
  },
  {
    "kr": "여기요",
    "rom": "yeogiyo",
    "uz": "kechirasiz / hoy (chaqirganda)",
    "en": "excuse me (when calling attention)",
    "page": "150",
    "letter": "ㅇ",
    "g": "1a-6"
  },
  {
    "kr": "길",
    "rom": "gil",
    "uz": "yoʻl / koʻcha",
    "en": "road",
    "page": "151",
    "letter": "ㄱ",
    "g": "1a-6"
  },
  {
    "kr": "노래",
    "rom": "norae",
    "uz": "qoʻshiq",
    "en": "song",
    "page": "151",
    "letter": "ㄴ",
    "g": "1a-6"
  },
  {
    "kr": "맛있다",
    "rom": "masitda",
    "uz": "mazali boʻlmoq",
    "en": "to be delicious",
    "page": "151",
    "letter": "ㅁ",
    "g": "1a-6",
    "ex": "이 식당 불고기가 아주 맛있어요.",
    "exUz": "Bu restoran pulgogisi juda mazali."
  },
  {
    "kr": "복잡하다",
    "rom": "bokjaphada",
    "uz": "gavjum / tirband boʻlmoq",
    "en": "to be crowded",
    "page": "151",
    "letter": "ㅂ",
    "g": "1a-6"
  },
  {
    "kr": "싸다",
    "rom": "ssada",
    "uz": "arzon boʻlmoq",
    "en": "to be cheap",
    "page": "151",
    "letter": "ㅅ",
    "g": "1a-6"
  },
  {
    "kr": "아리랑",
    "rom": "arirang",
    "uz": "Arirang (Koreys xalq qoʻshigʻi)",
    "en": "Korean folksong",
    "page": "151",
    "letter": "ㅇ",
    "g": "1a-6"
  },
  {
    "kr": "좋다",
    "rom": "jota",
    "uz": "yaxshi boʻlmoq",
    "en": "to be good",
    "page": "151",
    "letter": "ㅈ",
    "g": "1a-6"
  },
  {
    "kr": "바지",
    "rom": "baji",
    "uz": "shim",
    "en": "pants",
    "page": "152",
    "letter": "ㅂ",
    "g": "1a-6"
  },
  {
    "kr": "운동화",
    "rom": "undonghwa",
    "uz": "krossovka / sport poyabzali",
    "en": "sneakers",
    "page": "152",
    "letter": "ㅇ",
    "g": "1a-6"
  },
  {
    "kr": "또",
    "rom": "tto",
    "uz": "yana",
    "en": "again",
    "page": "153",
    "letter": "ㄷ",
    "g": "1a-6"
  },
  {
    "kr": "멜론",
    "rom": "melron",
    "uz": "qovun",
    "en": "melon",
    "page": "153",
    "letter": "ㅁ",
    "g": "1a-6"
  },
  {
    "kr": "모두",
    "rom": "modu",
    "uz": "hammasi / barchasi",
    "en": "all",
    "page": "153",
    "letter": "ㅁ",
    "g": "1a-6"
  },
  {
    "kr": "박스",
    "rom": "bakseu",
    "uz": "quti",
    "en": "box",
    "page": "153",
    "letter": "ㅂ",
    "g": "1a-6"
  },
  {
    "kr": "배",
    "rom": "bae",
    "uz": "nok",
    "en": "pear",
    "page": "153",
    "letter": "ㅂ",
    "g": "1a-6"
  },
  {
    "kr": "아저씨",
    "rom": "ajeossi",
    "uz": "amaki / oʻrta yoshli erkak",
    "en": "middle-aged man",
    "page": "153",
    "letter": "ㅇ",
    "g": "1a-6"
  },
  {
    "kr": "에",
    "rom": "e",
    "uz": "-da / -ga (narx yoki oʻlchovda)",
    "en": "per",
    "page": "153",
    "letter": "ㅇ",
    "g": "1a-6"
  },
  {
    "kr": "키위",
    "rom": "kiwi",
    "uz": "kivi",
    "en": "kiwi",
    "page": "153",
    "letter": "ㅋ",
    "g": "1a-6"
  },
  {
    "kr": "파인애플",
    "rom": "painaepeul",
    "uz": "ananas",
    "en": "pineapple",
    "page": "153",
    "letter": "ㅍ",
    "g": "1a-6"
  },
  {
    "kr": "과자",
    "rom": "gwaja",
    "uz": "pishiriq / yegulik",
    "en": "snack food",
    "page": "154",
    "letter": "ㄱ",
    "g": "1a-6"
  },
  {
    "kr": "달걀",
    "rom": "dalgyal",
    "uz": "tuxum",
    "en": "egg",
    "page": "154",
    "letter": "ㄷ",
    "g": "1a-6"
  },
  {
    "kr": "아이스커피",
    "rom": "aiseukeopi",
    "uz": "muzli qahva",
    "en": "iced coﬀee",
    "page": "155",
    "letter": "ㅇ",
    "g": "1a-6"
  },
  {
    "kr": "에스프레소",
    "rom": "eseupeureso",
    "uz": "espresso",
    "en": "espresso",
    "page": "155",
    "letter": "ㅇ",
    "g": "1a-6"
  },
  {
    "kr": "케이크",
    "rom": "keikeu",
    "uz": "tort / pirojniy",
    "en": "cake",
    "page": "155",
    "letter": "ㅋ",
    "g": "1a-6"
  },
  {
    "kr": "돈가스",
    "rom": "dongaseu",
    "uz": "tonkatsu (qovurilgan goʻsht)",
    "en": "pork cutlet",
    "page": "156",
    "letter": "ㄷ",
    "g": "1a-6"
  },
  {
    "kr": "점심",
    "rom": "jeomsim",
    "uz": "tushlik",
    "en": "lunch",
    "page": "156",
    "letter": "ㅈ",
    "g": "1a-6"
  },
  {
    "kr": "권",
    "rom": "gwon",
    "uz": "jild / dona (kitoblar uchun sanoq soʻz)",
    "en": "unit noun for books",
    "page": "158",
    "letter": "ㄱ",
    "g": "1a-6"
  },
  {
    "kr": "급",
    "rom": "geup",
    "uz": "daraja / bosqich",
    "en": "level",
    "page": "158",
    "letter": "ㄱ",
    "g": "1a-6"
  },
  {
    "kr": "깨끗하다",
    "rom": "kkaekkeuthada",
    "uz": "toza boʻlmoq",
    "en": "to be clean",
    "page": "158",
    "letter": "ㄱ",
    "g": "1a-6"
  },
  {
    "kr": "리모컨",
    "rom": "rimokeon",
    "uz": "pult (masofadan boshqaruv)",
    "en": "remote control",
    "page": "158",
    "letter": "ㄹ",
    "g": "1a-6"
  },
  {
    "kr": "많이",
    "rom": "mani",
    "uz": "koʻp",
    "en": "a lot",
    "page": "158",
    "letter": "ㅁ",
    "g": "1a-6"
  },
  {
    "kr": "물건",
    "rom": "mulgeon",
    "uz": "narsa / buyum",
    "en": "thing",
    "page": "158",
    "letter": "ㅁ",
    "g": "1a-6"
  },
  {
    "kr": "아주",
    "rom": "aju",
    "uz": "juda",
    "en": "very",
    "page": "158",
    "letter": "ㅇ",
    "g": "1a-6"
  },
  {
    "kr": "인치",
    "rom": "inchi",
    "uz": "dyuym",
    "en": "inch",
    "page": "158",
    "letter": "ㅇ",
    "g": "1a-6"
  },
  {
    "kr": "전화하다",
    "rom": "jeonhwahada",
    "uz": "qoʻngʻiroq qilmoq",
    "en": "to call",
    "page": "158",
    "letter": "ㅈ",
    "g": "1a-6",
    "ex": "저녁에 집으로 전화할게요.",
    "exUz": "Kechqurun uyga qo‘ng‘iroq qilaman."
  },
  {
    "kr": "팔다",
    "rom": "palda",
    "uz": "sotmoq",
    "en": "to sell",
    "page": "158",
    "letter": "ㅍ",
    "g": "1a-6"
  },
  {
    "kr": "깎아 주다",
    "rom": "kkaka juda",
    "uz": "narxini tushirib bermoq / chegirma qilmoq",
    "en": "to give discounts",
    "page": "160",
    "letter": "ㄱ",
    "g": "1a-6"
  },
  {
    "kr": "비싸다",
    "rom": "bissada",
    "uz": "qimmat boʻlmoq",
    "en": "to be expensive",
    "page": "160",
    "letter": "ㅂ",
    "g": "1a-6"
  },
  {
    "kr": "김치볶음밥",
    "rom": "gimchibokeumbap",
    "uz": "kimchili qovurilgan guruch",
    "en": "kimchi fried rice",
    "page": "161",
    "letter": "ㄱ",
    "g": "1a-6"
  },
  {
    "kr": "김치전",
    "rom": "gimchijeon",
    "uz": "kimchili quymoq",
    "en": "kimchi pancake",
    "page": "161",
    "letter": "ㄱ",
    "g": "1a-6"
  },
  {
    "kr": "깍두기",
    "rom": "kkakdugi",
    "uz": "toʻgʻralgan turp kimchisi",
    "en": "sliced radish kimchi",
    "page": "161",
    "letter": "ㄱ",
    "g": "1a-6"
  },
  {
    "kr": "물김치",
    "rom": "mulgimchi",
    "uz": "suyuq kimchi",
    "en": "water kimchi",
    "page": "161",
    "letter": "ㅁ",
    "g": "1a-6"
  },
  {
    "kr": "백김치",
    "rom": "baekgimchi",
    "uz": "oq kimchi",
    "en": "white kimchi",
    "page": "161",
    "letter": "ㅂ",
    "g": "1a-6"
  },
  {
    "kr": "오이김치",
    "rom": "oigimchi",
    "uz": "bodring kimchisi",
    "en": "cucumber kimchi",
    "page": "161",
    "letter": "ㅇ",
    "g": "1a-6"
  },
  {
    "kr": "이런",
    "rom": "ireon",
    "uz": "bunday / shunday",
    "en": "such / like this",
    "page": "161",
    "letter": "ㅇ",
    "g": "1a-6"
  },
  {
    "kr": "가볍다",
    "rom": "gabyeopda",
    "uz": "yengil boʻlmoq",
    "en": "to be light",
    "page": "168",
    "letter": "ㄱ",
    "g": "1a-7"
  },
  {
    "kr": "가을",
    "rom": "gaeul",
    "uz": "kuz",
    "en": "autumn",
    "page": "168",
    "letter": "ㄱ",
    "g": "1a-7"
  },
  {
    "kr": "겨울",
    "rom": "gyeoul",
    "uz": "qish",
    "en": "winter",
    "page": "168",
    "letter": "ㄱ",
    "g": "1a-7"
  },
  {
    "kr": "계절",
    "rom": "gyejeol",
    "uz": "fasl",
    "en": "season",
    "page": "168",
    "letter": "ㄱ",
    "g": "1a-7"
  },
  {
    "kr": "눈이 오다",
    "rom": "nuni oda",
    "uz": "qor yogʻmoq",
    "en": "to snow",
    "page": "168",
    "letter": "ㄴ",
    "g": "1a-7"
  },
  {
    "kr": "덥다",
    "rom": "deopda",
    "uz": "issiq boʻlmoq",
    "en": "to be hot",
    "page": "168",
    "letter": "ㄷ",
    "g": "1a-7"
  },
  {
    "kr": "따뜻하다",
    "rom": "ttatteuthada",
    "uz": "iliq boʻlmoq",
    "en": "to be warm",
    "page": "168",
    "letter": "ㄷ",
    "g": "1a-7"
  },
  {
    "kr": "맑다",
    "rom": "makda",
    "uz": "ochiq / musaﬀo boʻlmoq",
    "en": "to be clear",
    "page": "168",
    "letter": "ㅁ",
    "g": "1a-7"
  },
  {
    "kr": "맵다",
    "rom": "maepda",
    "uz": "achchiq boʻlmoq",
    "en": "to be spicy",
    "page": "168",
    "letter": "ㅁ",
    "g": "1a-7"
  },
  {
    "kr": "무겁다",
    "rom": "mugeopda",
    "uz": "ogʻir boʻlmoq",
    "en": "to be heavy",
    "page": "168",
    "letter": "ㅁ",
    "g": "1a-7"
  },
  {
    "kr": "봄",
    "rom": "bom",
    "uz": "bahor",
    "en": "spring",
    "page": "168",
    "letter": "ㅂ",
    "g": "1a-7"
  },
  {
    "kr": "비가 오다",
    "rom": "biga oda",
    "uz": "yomgʻir yogʻmoq",
    "en": "to rain",
    "page": "168",
    "letter": "ㅂ",
    "g": "1a-7"
  },
  {
    "kr": "쉽다",
    "rom": "swipda",
    "uz": "oson boʻlmoq",
    "en": "to be easy",
    "page": "168",
    "letter": "ㅅ",
    "g": "1a-7"
  },
  {
    "kr": "시원하다",
    "rom": "siwonhada",
    "uz": "salqin / rohatbaxsh boʻlmoq",
    "en": "to be refreshing",
    "page": "168",
    "letter": "ㅅ",
    "g": "1a-7"
  },
  {
    "kr": "어렵다",
    "rom": "eoryeopda",
    "uz": "qiyin boʻlmoq",
    "en": "to be diﬃcult",
    "page": "168",
    "letter": "ㅇ",
    "g": "1a-7"
  },
  {
    "kr": "여름",
    "rom": "yeoreum",
    "uz": "yoz",
    "en": "summer",
    "page": "168",
    "letter": "ㅇ",
    "g": "1a-7",
    "ex": "여름에는 날씨가 아주 더워요.",
    "exUz": "Yozda havo juda issiq bo‘ladi."
  },
  {
    "kr": "춥다",
    "rom": "chupda",
    "uz": "sovuq boʻlmoq",
    "en": "to be cold",
    "page": "168",
    "letter": "ㅊ",
    "g": "1a-7",
    "ex": "겨울에는 날씨가 아주 추워요.",
    "exUz": "Qishda havo juda sovuq bo‘ladi."
  },
  {
    "kr": "흐리다",
    "rom": "heurida",
    "uz": "bulutli boʻlmoq",
    "en": "to be cloudy",
    "page": "168",
    "letter": "ㅎ",
    "g": "1a-7"
  },
  {
    "kr": "날씨",
    "rom": "nalssi",
    "uz": "ob-havo",
    "en": "weather",
    "page": "169",
    "letter": "ㄴ",
    "g": "1a-7",
    "ex": "오늘 날씨가 정말 좋아요.",
    "exUz": "Bugun ob-havo juda yaxshi."
  },
  {
    "kr": "어때요?",
    "rom": "eottaeyo",
    "uz": "qanday ekan?",
    "en": "how is it?",
    "page": "169",
    "letter": "ㅇ",
    "g": "1a-7"
  },
  {
    "kr": "동생",
    "rom": "dongsaeng",
    "uz": "uka / singil",
    "en": "younger sibling",
    "page": "170",
    "letter": "ㄷ",
    "g": "1a-7"
  },
  {
    "kr": "떡볶이",
    "rom": "tteokboki",
    "uz": "achchiq sousli guruch tayoqchalari",
    "en": "rice cakes in hot sauce",
    "page": "170",
    "letter": "ㄷ",
    "g": "1a-7"
  },
  {
    "kr": "재미없다",
    "rom": "jaemieopda",
    "uz": "zerikarli / qiziqarsiz boʻlmoq",
    "en": "to be boring / uninteresting",
    "page": "170",
    "letter": "ㅈ",
    "g": "1a-7"
  },
  {
    "kr": "재미있다",
    "rom": "jaemiitda",
    "uz": "qiziqarli / maroqli boʻlmoq",
    "en": "to be fun / interesting",
    "page": "170",
    "letter": "ㅈ",
    "g": "1a-7",
    "ex": "한국어 수업이 아주 재미있어요.",
    "exUz": "Koreys tili darsi juda qiziqarli."
  },
  {
    "kr": "도쿄",
    "rom": "dokyo",
    "uz": "Tokio",
    "en": "Tokyo",
    "page": "171",
    "letter": "ㄷ",
    "g": "1a-7"
  },
  {
    "kr": "런던",
    "rom": "reondeon",
    "uz": "London",
    "en": "London",
    "page": "171",
    "letter": "ㄹ",
    "g": "1a-7"
  },
  {
    "kr": "모스크바",
    "rom": "moseukeuba",
    "uz": "Moskva",
    "en": "Moscow",
    "page": "171",
    "letter": "ㅁ",
    "g": "1a-7"
  },
  {
    "kr": "싱가포르",
    "rom": "singgaporeu",
    "uz": "Singapur",
    "en": "Singapore",
    "page": "171",
    "letter": "ㅅ",
    "g": "1a-7"
  },
  {
    "kr": "조심해서 오세요",
    "rom": "josimhaeseo oseyo",
    "uz": "ehtiyot boʻlib keling",
    "en": "be careful on your way here",
    "page": "171",
    "letter": "ㅈ",
    "g": "1a-7"
  },
  {
    "kr": "어떻다",
    "rom": "eotteota",
    "uz": "qanday boʻlmoq",
    "en": "to be how",
    "page": "173",
    "letter": "ㅇ",
    "g": "1a-7"
  },
  {
    "kr": "쉬는 시간",
    "rom": "swineun sigan",
    "uz": "tanaﬀus vaqti",
    "en": "break time",
    "page": "174",
    "letter": "ㅅ",
    "g": "1a-7"
  },
  {
    "kr": "요즘",
    "rom": "yojeum",
    "uz": "shu kunlarda / hozirgi paytda",
    "en": "these days",
    "page": "174",
    "letter": "ㅇ",
    "g": "1a-7"
  },
  {
    "kr": "이야기하다",
    "rom": "iyagihada",
    "uz": "suhbatlashmoq / gaplashmoq",
    "en": "to talk",
    "page": "174",
    "letter": "ㅇ",
    "g": "1a-7"
  },
  {
    "kr": "파리",
    "rom": "pari",
    "uz": "Parij",
    "en": "Paris",
    "page": "174",
    "letter": "ㅍ",
    "g": "1a-7"
  },
  {
    "kr": "고향",
    "rom": "gohyang",
    "uz": "vatan / tugʻilgan joy",
    "en": "hometown",
    "page": "175",
    "letter": "ㄱ",
    "g": "1a-7"
  },
  {
    "kr": "꽃",
    "rom": "kkot",
    "uz": "gul",
    "en": "ﬂower",
    "page": "175",
    "letter": "ㄱ",
    "g": "1a-7"
  },
  {
    "kr": "뉴욕",
    "rom": "nyuyok",
    "uz": "Nyu-York",
    "en": "New York",
    "page": "175",
    "letter": "ㄴ",
    "g": "1a-7"
  },
  {
    "kr": "단풍",
    "rom": "danpung",
    "uz": "kuzgi yaproqlar",
    "en": "autumn foliage",
    "page": "175",
    "letter": "ㄷ",
    "g": "1a-7"
  },
  {
    "kr": "베이징",
    "rom": "beijing",
    "uz": "Pekin",
    "en": "Beijing",
    "page": "175",
    "letter": "ㅂ",
    "g": "1a-7"
  },
  {
    "kr": "수영장",
    "rom": "suyeongjang",
    "uz": "basseyn / suzish havzasi",
    "en": "swimming pool",
    "page": "175",
    "letter": "ㅅ",
    "g": "1a-7"
  },
  {
    "kr": "스키장",
    "rom": "seukijang",
    "uz": "changʻi kurorti",
    "en": "ski resort",
    "page": "175",
    "letter": "ㅅ",
    "g": "1a-7"
  },
  {
    "kr": "바다",
    "rom": "bada",
    "uz": "dengiz",
    "en": "sea",
    "page": "177",
    "letter": "ㅂ",
    "g": "1a-7"
  },
  {
    "kr": "부산",
    "rom": "busan",
    "uz": "Pusan (Koreyadagi shahar)",
    "en": "a city in Korea",
    "page": "177",
    "letter": "ㅂ",
    "g": "1a-7"
  },
  {
    "kr": "생선",
    "rom": "saengseon",
    "uz": "baliq",
    "en": "ﬁsh",
    "page": "177",
    "letter": "ㅅ",
    "g": "1a-7"
  },
  {
    "kr": "눈사람",
    "rom": "nunsaram",
    "uz": "qorbobo",
    "en": "snowman",
    "page": "178",
    "letter": "ㄴ",
    "g": "1a-7"
  },
  {
    "kr": "만들다",
    "rom": "mandeulda",
    "uz": "yasamoq / tayyorlamoq",
    "en": "to make",
    "page": "178",
    "letter": "ㅁ",
    "g": "1a-7"
  },
  {
    "kr": "브라질",
    "rom": "beurajil",
    "uz": "Braziliya",
    "en": "Brazil",
    "page": "178",
    "letter": "ㅂ",
    "g": "1a-7"
  },
  {
    "kr": "브라질리아",
    "rom": "beurajilria",
    "uz": "Braziliya (shahar)",
    "en": "Brazilia",
    "page": "178",
    "letter": "ㅂ",
    "g": "1a-7"
  },
  {
    "kr": "에서",
    "rom": "eseo",
    "uz": "-dan",
    "en": "from",
    "page": "178",
    "letter": "ㅇ",
    "g": "1a-7"
  },
  {
    "kr": "작년",
    "rom": "jangnyeon",
    "uz": "oʻtgan yil",
    "en": "last year",
    "page": "178",
    "letter": "ㅈ",
    "g": "1a-7"
  },
  {
    "kr": "처음",
    "rom": "cheoeum",
    "uz": "birinchi marta",
    "en": "for the ﬁrst time",
    "page": "178",
    "letter": "ㅊ",
    "g": "1a-7"
  },
  {
    "kr": "하늘",
    "rom": "haneul",
    "uz": "osmon",
    "en": "sky",
    "page": "178",
    "letter": "ㅎ",
    "g": "1a-7"
  },
  {
    "kr": "항상",
    "rom": "hangsang",
    "uz": "doim / har doim",
    "en": "always",
    "page": "178",
    "letter": "ㅎ",
    "g": "1a-7"
  },
  {
    "kr": "망고",
    "rom": "manggo",
    "uz": "mango",
    "en": "mango",
    "page": "180",
    "letter": "ㅁ",
    "g": "1a-7"
  },
  {
    "kr": "부채",
    "rom": "buchae",
    "uz": "yelpigʻich",
    "en": "fan",
    "page": "180",
    "letter": "ㅂ",
    "g": "1a-7"
  },
  {
    "kr": "선글라스",
    "rom": "seongeulraseu",
    "uz": "quyoshdan saqlaydigan koʻzoynak",
    "en": "sunglasses",
    "page": "180",
    "letter": "ㅅ",
    "g": "1a-7"
  },
  {
    "kr": "수영하다",
    "rom": "suyeonghada",
    "uz": "suzmoq",
    "en": "to swim",
    "page": "180",
    "letter": "ㅅ",
    "g": "1a-7",
    "ex": "여름에 수영장에서 수영해요.",
    "exUz": "Yozda basseynda suzaman."
  },
  {
    "kr": "슬리퍼",
    "rom": "seulripeo",
    "uz": "shippak",
    "en": "slippers",
    "page": "180",
    "letter": "ㅅ",
    "g": "1a-7"
  },
  {
    "kr": "태국",
    "rom": "taeguk",
    "uz": "Tailand",
    "en": "Thailand",
    "page": "180",
    "letter": "ㅌ",
    "g": "1a-7"
  },
  {
    "kr": "들",
    "rom": "deul",
    "uz": "-lar (koʻplik qoʻshimchasi)",
    "en": "pluralizing suﬃx",
    "page": "181",
    "letter": "ㄷ",
    "g": "1a-7"
  },
  {
    "kr": "삼계탕",
    "rom": "samgyetang",
    "uz": "samgyetang (jenshenli tovuq shoʻrvasi)",
    "en": "chicken soup with ginseng and other ingredients",
    "page": "181",
    "letter": "ㅅ",
    "g": "1a-7"
  },
  {
    "kr": "게임을 하다",
    "rom": "geimeul hada",
    "uz": "oʻyin oʻynamoq",
    "en": "to play a game",
    "page": "188",
    "letter": "ㄱ",
    "g": "1a-8"
  },
  {
    "kr": "골프를 치다",
    "rom": "golpeureul chida",
    "uz": "golf oʻynamoq",
    "en": "to play golf",
    "page": "188",
    "letter": "ㄱ",
    "g": "1a-8"
  },
  {
    "kr": "기타를 치다",
    "rom": "gitareul chida",
    "uz": "gitara chalmoq",
    "en": "to play the guitar",
    "page": "188",
    "letter": "ㄱ",
    "g": "1a-8"
  },
  {
    "kr": "낮잠을 자다",
    "rom": "natjameul jada",
    "uz": "kunduzi uxlamoq / mizgʻimoq",
    "en": "to take a nap",
    "page": "188",
    "letter": "ㄴ",
    "g": "1a-8"
  },
  {
    "kr": "노래방에 가다",
    "rom": "noraebange gada",
    "uz": "karaokega bormoq",
    "en": "to go to a singing room",
    "page": "188",
    "letter": "ㄴ",
    "g": "1a-8"
  },
  {
    "kr": "농구를 하다",
    "rom": "nonggureul hada",
    "uz": "basketbol oʻynamoq",
    "en": "to play basketball",
    "page": "188",
    "letter": "ㄴ",
    "g": "1a-8"
  },
  {
    "kr": "당구를 치다",
    "rom": "danggureul chida",
    "uz": "bilyard oʻynamoq",
    "en": "to play billiards",
    "page": "188",
    "letter": "ㄷ",
    "g": "1a-8"
  },
  {
    "kr": "등산(을) 하다",
    "rom": "deungsaneul hada",
    "uz": "togʻga chiqmoq",
    "en": "to climb a mountain",
    "page": "188",
    "letter": "ㄷ",
    "g": "1a-8"
  },
  {
    "kr": "스케이트를 타다",
    "rom": "seukeiteureul tada",
    "uz": "konki uchmoq",
    "en": "to skate",
    "page": "188",
    "letter": "ㅅ",
    "g": "1a-8"
  },
  {
    "kr": "스키를 타다",
    "rom": "seukireul tada",
    "uz": "changʻi uchmoq",
    "en": "to ski",
    "page": "188",
    "letter": "ㅅ",
    "g": "1a-8"
  },
  {
    "kr": "여행(을) 하다",
    "rom": "yeohaengeul hada",
    "uz": "sayohat qilmoq",
    "en": "to travel",
    "page": "188",
    "letter": "ㅇ",
    "g": "1a-8"
  },
  {
    "kr": "자전거를 타다",
    "rom": "jajeongeoreul tada",
    "uz": "velosiped haydamoq",
    "en": "to ride a bicycle",
    "page": "188",
    "letter": "ㅈ",
    "g": "1a-8"
  },
  {
    "kr": "찜질방에 가다",
    "rom": "jjimjilbange gada",
    "uz": "koreys hammomiga (chimjilbang) bormoq",
    "en": "to go to a Korean sauna",
    "page": "188",
    "letter": "ㅈ",
    "g": "1a-8"
  },
  {
    "kr": "축구를 하다",
    "rom": "chukgureul hada",
    "uz": "futbol oʻynamoq",
    "en": "to play soccer",
    "page": "188",
    "letter": "ㅊ",
    "g": "1a-8"
  },
  {
    "kr": "테니스를 치다",
    "rom": "teniseureul chida",
    "uz": "tennis oʻynamoq",
    "en": "to play tennis",
    "page": "188",
    "letter": "ㅌ",
    "g": "1a-8"
  },
  {
    "kr": "피아노를 치다",
    "rom": "pianoreul chida",
    "uz": "pianino chalmoq",
    "en": "to play the piano",
    "page": "188",
    "letter": "ㅍ",
    "g": "1a-8"
  },
  {
    "kr": "걷다",
    "rom": "geotda",
    "uz": "piyoda yurmoq",
    "en": "to walk",
    "page": "190",
    "letter": "ㄱ",
    "g": "1a-8"
  },
  {
    "kr": "걸어서 가다",
    "rom": "georeoseo gada",
    "uz": "piyoda bormoq",
    "en": "to go on foot",
    "page": "190",
    "letter": "ㄱ",
    "g": "1a-8"
  },
  {
    "kr": "뉴스",
    "rom": "nyuseu",
    "uz": "yangiliklar",
    "en": "news",
    "page": "190",
    "letter": "ㄴ",
    "g": "1a-8"
  },
  {
    "kr": "듣다",
    "rom": "deutda",
    "uz": "eshitmoq / tinglamoq",
    "en": "to listen",
    "page": "190",
    "letter": "ㄷ",
    "g": "1a-8"
  },
  {
    "kr": "라디오",
    "rom": "radio",
    "uz": "radio",
    "en": "radio",
    "page": "190",
    "letter": "ㄹ",
    "g": "1a-8"
  },
  {
    "kr": "버스",
    "rom": "beoseu",
    "uz": "avtobus",
    "en": "bus",
    "page": "190",
    "letter": "ㅂ",
    "g": "1a-8"
  },
  {
    "kr": "음악",
    "rom": "eumak",
    "uz": "musiqa",
    "en": "music",
    "page": "190",
    "letter": "ㅇ",
    "g": "1a-8"
  },
  {
    "kr": "잘",
    "rom": "jal",
    "uz": "yaxshi",
    "en": "well",
    "page": "190",
    "letter": "ㅈ",
    "g": "1a-8"
  },
  {
    "kr": "타다",
    "rom": "tada",
    "uz": "minmoq (transportga)",
    "en": "to ride",
    "page": "190",
    "letter": "ㅌ",
    "g": "1a-8",
    "ex": "학교에 버스를 타고 가요.",
    "exUz": "Maktabga avtobusda boraman."
  },
  {
    "kr": "가깝다",
    "rom": "gakkapda",
    "uz": "yaqin boʻlmoq",
    "en": "to be close",
    "page": "191",
    "letter": "ㄱ",
    "g": "1a-8",
    "ex": "집에서 학교가 아주 가까워요.",
    "exUz": "Uydan maktab juda yaqin."
  },
  {
    "kr": "관악산",
    "rom": "gwanaksan",
    "uz": "Kvanak togʻi (Seuldagi togʻ)",
    "en": "a mountain in Seoul",
    "page": "191",
    "letter": "ㄱ",
    "g": "1a-8"
  },
  {
    "kr": "그런데",
    "rom": "geureonde",
    "uz": "darvoqe / aytgancha",
    "en": "by the way",
    "page": "191",
    "letter": "ㄱ",
    "g": "1a-8"
  },
  {
    "kr": "생활",
    "rom": "saenghwal",
    "uz": "hayot / turmush",
    "en": "life",
    "page": "191",
    "letter": "ㅅ",
    "g": "1a-8"
  },
  {
    "kr": "시청",
    "rom": "sicheong",
    "uz": "shahar hokimiyati",
    "en": "city hall",
    "page": "191",
    "letter": "ㅅ",
    "g": "1a-8"
  },
  {
    "kr": "심심하다",
    "rom": "simsimhada",
    "uz": "zerikmoq",
    "en": "to be bored",
    "page": "191",
    "letter": "ㅅ",
    "g": "1a-8"
  },
  {
    "kr": "어떻게",
    "rom": "eotteotge",
    "uz": "qanday qilib",
    "en": "how",
    "page": "191",
    "letter": "ㅇ",
    "g": "1a-8"
  },
  {
    "kr": "조금",
    "rom": "jogeum",
    "uz": "biroz / ozgina",
    "en": "a little",
    "page": "191",
    "letter": "ㅈ",
    "g": "1a-8"
  },
  {
    "kr": "한강",
    "rom": "hangang",
    "uz": "Han daryosi (Seuldagi daryo)",
    "en": "a river in Seoul",
    "page": "191",
    "letter": "ㅎ",
    "g": "1a-8"
  },
  {
    "kr": "많다",
    "rom": "manta",
    "uz": "koʻp boʻlmoq",
    "en": "to be a lot",
    "page": "193",
    "letter": "ㅁ",
    "g": "1a-8"
  },
  {
    "kr": "정말",
    "rom": "jeongmal",
    "uz": "haqiqatan / rostdan",
    "en": "really",
    "page": "193",
    "letter": "ㅈ",
    "g": "1a-8"
  },
  {
    "kr": "그래요",
    "rom": "geuraeyo",
    "uz": "yaxshi / mayli",
    "en": "okay",
    "page": "194",
    "letter": "ㄱ",
    "g": "1a-8"
  },
  {
    "kr": "다음",
    "rom": "daeum",
    "uz": "keyingi",
    "en": "next",
    "page": "194",
    "letter": "ㄷ",
    "g": "1a-8"
  },
  {
    "kr": "식혜",
    "rom": "sikhye",
    "uz": "shikhye (shirin guruchli ichimlik)",
    "en": "sweet rice drink",
    "page": "194",
    "letter": "ㅅ",
    "g": "1a-8"
  },
  {
    "kr": "자주",
    "rom": "jaju",
    "uz": "tez-tez",
    "en": "often",
    "page": "194",
    "letter": "ㅈ",
    "g": "1a-8"
  },
  {
    "kr": "크다",
    "rom": "keuda",
    "uz": "katta boʻlmoq",
    "en": "to be big",
    "page": "194",
    "letter": "ㅋ",
    "g": "1a-8"
  },
  {
    "kr": "피곤하다",
    "rom": "pigonhada",
    "uz": "charchamoq",
    "en": "to be tired",
    "page": "194",
    "letter": "ㅍ",
    "g": "1a-8",
    "ex": "오늘 일이 많아서 피곤해요.",
    "exUz": "Bugun ish ko‘p bo‘lgani uchun charchadim."
  },
  {
    "kr": "저기",
    "rom": "jeogi",
    "uz": "anavi yer",
    "en": "there",
    "page": "195",
    "letter": "ㅈ",
    "g": "1a-8"
  },
  {
    "kr": "수업",
    "rom": "sueop",
    "uz": "dars",
    "en": "class",
    "page": "197",
    "letter": "ㅅ",
    "g": "1a-8"
  },
  {
    "kr": "오후",
    "rom": "ohu",
    "uz": "tushdan keyin",
    "en": "afternoon",
    "page": "197",
    "letter": "ㅇ",
    "g": "1a-8"
  },
  {
    "kr": "운동장",
    "rom": "undongjang",
    "uz": "sport maydoni / stadion",
    "en": "athletic ﬁeld",
    "page": "198",
    "letter": "ㅇ",
    "g": "1a-8"
  },
  {
    "kr": "번",
    "rom": "beon",
    "uz": "raqam / marta",
    "en": "number",
    "page": "200",
    "letter": "ㅂ",
    "g": "1a-8"
  },
  {
    "kr": "미팅",
    "rom": "miting",
    "uz": "doʻstlar davrasida tanishuv uchrashuvi",
    "en": "blind date with a group of friends",
    "page": "201",
    "letter": "ㅁ",
    "g": "1a-8"
  },
  {
    "kr": "보통",
    "rom": "botong",
    "uz": "odatda",
    "en": "usually",
    "page": "201",
    "letter": "ㅂ",
    "g": "1a-8"
  },
  {
    "kr": "선을 보다",
    "rom": "seoneul boda",
    "uz": "sovchilik uchrashuviga chiqmoq",
    "en": "to have a blind date arranged by someone senior for the purpose of marriage",
    "page": "201",
    "letter": "ㅅ",
    "g": "1a-8"
  },
  {
    "kr": "소개팅",
    "rom": "sogaeting",
    "uz": "tanishtiruv uchrashuvi",
    "en": "blind date",
    "page": "201",
    "letter": "ㅅ",
    "g": "1a-8"
  },
  {
    "kr": "소개하다",
    "rom": "sogaehada",
    "uz": "tanishtirmoq",
    "en": "to introduce",
    "page": "201",
    "letter": "ㅅ",
    "g": "1a-8"
  },
  {
    "kr": "웃어른",
    "rom": "useoreun",
    "uz": "kattalar / yoshi ulugʻ kishi",
    "en": "senior",
    "page": "201",
    "letter": "ㅇ",
    "g": "1a-8"
  }
];
