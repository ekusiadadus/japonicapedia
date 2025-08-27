export interface Prefecture {
  id: number
  name: string
  nameEn: string
  region: string
  capital: string
  feature: string
  description: string
  color: string
}

export const prefecturesData: Prefecture[] = [
  {
    id: 1,
    name: "北海道",
    nameEn: "Hokkaido",
    region: "北海道",
    capital: "札幌市",
    feature: "雪まつり、海鮮、ラベンダー",
    description: "日本最北端の広大な大地。新鮮な海の幸と雄大な自然が魅力。札幌雪まつりやラベンダー畑が有名。",
    color: "#E6E6FA"
  },
  {
    id: 2,
    name: "青森県",
    nameEn: "Aomori",
    region: "東北",
    capital: "青森市",
    feature: "ねぶた祭り、りんご",
    description: "本州最北端の県。ねぶた祭りの迫力ある山車とりんごの生産量日本一で知られる。",
    color: "#FFB6C1"
  },
  {
    id: 3,
    name: "岩手県",
    nameEn: "Iwate",
    region: "東北",
    capital: "盛岡市",
    feature: "わんこそば、平泉",
    description: "東北地方で最も広い県。世界遺産平泉と独特の食文化わんこそばが有名。",
    color: "#DDA0DD"
  },
  {
    id: 4,
    name: "宮城県",
    nameEn: "Miyagi",
    region: "東北",
    capital: "仙台市",
    feature: "牛タン、伊達政宗",
    description: "東北の中心都市仙台を擁する県。牛タンと戦国武将伊達政宗ゆかりの地。",
    color: "#87CEEB"
  },
  {
    id: 5,
    name: "秋田県",
    nameEn: "Akita",
    region: "東北",
    capital: "秋田市",
    feature: "きりたんぽ、なまはげ",
    description: "美人の産地として有名。きりたんぽ鍋となまはげの伝統文化が特徴的。",
    color: "#98FB98"
  },
  {
    id: 6,
    name: "山形県",
    nameEn: "Yamagata",
    region: "東北",
    capital: "山形市",
    feature: "さくらんぼ、蔵王",
    description: "さくらんぼの生産量日本一。蔵王の樹氷と温泉が人気の観光地。",
    color: "#FFE4B5"
  },
  {
    id: 7,
    name: "福島県",
    nameEn: "Fukushima",
    region: "東北",
    capital: "福島市",
    feature: "会津若松、桃",
    description: "会津藩の歴史と白虎隊の悲劇で知られる。桃の生産も盛ん。",
    color: "#FFDAB9"
  },
  {
    id: 8,
    name: "茨城県",
    nameEn: "Ibaraki",
    region: "関東",
    capital: "水戸市",
    feature: "納豆、偕楽園",
    description: "水戸納豆で有名。日本三名園の一つ偕楽園がある。",
    color: "#F0E68C"
  },
  {
    id: 9,
    name: "栃木県",
    nameEn: "Tochigi",
    region: "関東",
    capital: "宇都宮市",
    feature: "日光東照宮、餃子",
    description: "世界遺産日光東照宮と宇都宮餃子で知られる内陸県。",
    color: "#BDB76B"
  },
  {
    id: 10,
    name: "群馬県",
    nameEn: "Gunma",
    region: "関東",
    capital: "前橋市",
    feature: "温泉、こんにゃく",
    description: "草津温泉など多くの名湯がある。こんにゃくの生産量日本一。",
    color: "#D3D3D3"
  },
  {
    id: 11,
    name: "埼玉県",
    nameEn: "Saitama",
    region: "関東",
    capital: "さいたま市",
    feature: "川越、さいたまスーパーアリーナ",
    description: "東京のベッドタウン。小江戸川越の街並みが人気。",
    color: "#FFB6C1"
  },
  {
    id: 12,
    name: "千葉県",
    nameEn: "Chiba",
    region: "関東",
    capital: "千葉市",
    feature: "ディズニーランド、落花生",
    description: "東京ディズニーリゾートがある。落花生の生産量日本一。",
    color: "#87CEFA"
  },
  {
    id: 13,
    name: "東京都",
    nameEn: "Tokyo",
    region: "関東",
    capital: "新宿区",
    feature: "首都、東京タワー",
    description: "日本の首都。政治・経済・文化の中心地。",
    color: "#FF6B6B"
  },
  {
    id: 14,
    name: "神奈川県",
    nameEn: "Kanagawa",
    region: "関東",
    capital: "横浜市",
    feature: "横浜、鎌倉",
    description: "横浜の港町と古都鎌倉が魅力。湘南ビーチも人気。",
    color: "#4ECDC4"
  },
  {
    id: 15,
    name: "新潟県",
    nameEn: "Niigata",
    region: "中部",
    capital: "新潟市",
    feature: "米、日本酒",
    description: "コシヒカリの産地。日本酒の名産地としても有名。",
    color: "#95E1D3"
  },
  {
    id: 16,
    name: "富山県",
    nameEn: "Toyama",
    region: "中部",
    capital: "富山市",
    feature: "立山黒部アルペンルート、ホタルイカ",
    description: "雄大な立山連峰と富山湾の海の幸が自慢。",
    color: "#C7CEEA"
  },
  {
    id: 17,
    name: "石川県",
    nameEn: "Ishikawa",
    region: "中部",
    capital: "金沢市",
    feature: "兼六園、金箔",
    description: "加賀百万石の城下町金沢。日本三名園の兼六園がある。",
    color: "#FFDAA5"
  },
  {
    id: 18,
    name: "福井県",
    nameEn: "Fukui",
    region: "中部",
    capital: "福井市",
    feature: "恐竜、越前ガニ",
    description: "恐竜王国として知られ、越前ガニも有名。",
    color: "#FFB5B5"
  },
  {
    id: 19,
    name: "山梨県",
    nameEn: "Yamanashi",
    region: "中部",
    capital: "甲府市",
    feature: "富士山、ぶどう",
    description: "富士山の麓に位置し、ぶどうとワインの産地。",
    color: "#DDA0DD"
  },
  {
    id: 20,
    name: "長野県",
    nameEn: "Nagano",
    region: "中部",
    capital: "長野市",
    feature: "アルプス、そば",
    description: "日本アルプスに囲まれた山岳県。信州そばが有名。",
    color: "#98D8C8"
  },
  {
    id: 21,
    name: "岐阜県",
    nameEn: "Gifu",
    region: "中部",
    capital: "岐阜市",
    feature: "白川郷、飛騨牛",
    description: "世界遺産白川郷の合掌造りと飛騨牛が有名。",
    color: "#F7DC6F"
  },
  {
    id: 22,
    name: "静岡県",
    nameEn: "Shizuoka",
    region: "中部",
    capital: "静岡市",
    feature: "富士山、お茶",
    description: "富士山と茶畑の景色が美しい。お茶の生産量日本一。",
    color: "#ABEBC6"
  },
  {
    id: 23,
    name: "愛知県",
    nameEn: "Aichi",
    region: "中部",
    capital: "名古屋市",
    feature: "名古屋城、味噌カツ",
    description: "日本の製造業の中心地。独特の食文化も魅力。",
    color: "#F8B195"
  },
  {
    id: 24,
    name: "三重県",
    nameEn: "Mie",
    region: "近畿",
    capital: "津市",
    feature: "伊勢神宮、松阪牛",
    description: "日本人の心のふるさと伊勢神宮がある。松阪牛も有名。",
    color: "#C06C84"
  },
  {
    id: 25,
    name: "滋賀県",
    nameEn: "Shiga",
    region: "近畿",
    capital: "大津市",
    feature: "琵琶湖、彦根城",
    description: "日本最大の湖琵琶湖を擁する。国宝彦根城も見どころ。",
    color: "#6C5B7B"
  },
  {
    id: 26,
    name: "京都府",
    nameEn: "Kyoto",
    region: "近畿",
    capital: "京都市",
    feature: "古都、寺社仏閣",
    description: "千年の都。数多くの世界遺産と伝統文化の宝庫。",
    color: "#C06C84"
  },
  {
    id: 27,
    name: "大阪府",
    nameEn: "Osaka",
    region: "近畿",
    capital: "大阪市",
    feature: "大阪城、たこ焼き",
    description: "商人の街。食い倒れの街として知られる。",
    color: "#F67280"
  },
  {
    id: 28,
    name: "兵庫県",
    nameEn: "Hyogo",
    region: "近畿",
    capital: "神戸市",
    feature: "神戸港、姫路城",
    description: "国際都市神戸と世界遺産姫路城がある。",
    color: "#355C7D"
  },
  {
    id: 29,
    name: "奈良県",
    nameEn: "Nara",
    region: "近畿",
    capital: "奈良市",
    feature: "大仏、鹿",
    description: "日本最古の都。東大寺の大仏と鹿が有名。",
    color: "#6C5B7B"
  },
  {
    id: 30,
    name: "和歌山県",
    nameEn: "Wakayama",
    region: "近畿",
    capital: "和歌山市",
    feature: "高野山、みかん",
    description: "世界遺産高野山と熊野古道。みかんの産地。",
    color: "#F8B195"
  },
  {
    id: 31,
    name: "鳥取県",
    nameEn: "Tottori",
    region: "中国",
    capital: "鳥取市",
    feature: "鳥取砂丘、二十世紀梨",
    description: "日本最大の砂丘と梨の産地として有名。",
    color: "#F7DC6F"
  },
  {
    id: 32,
    name: "島根県",
    nameEn: "Shimane",
    region: "中国",
    capital: "松江市",
    feature: "出雲大社、石見銀山",
    description: "神話の国。出雲大社と世界遺産石見銀山がある。",
    color: "#ABEBC6"
  },
  {
    id: 33,
    name: "岡山県",
    nameEn: "Okayama",
    region: "中国",
    capital: "岡山市",
    feature: "倉敷美観地区、桃太郎",
    description: "晴れの国おかやま。白壁の街倉敷と桃太郎伝説。",
    color: "#AED6F1"
  },
  {
    id: 34,
    name: "広島県",
    nameEn: "Hiroshima",
    region: "中国",
    capital: "広島市",
    feature: "原爆ドーム、宮島",
    description: "平和都市。世界遺産の原爆ドームと厳島神社。",
    color: "#F8B195"
  },
  {
    id: 35,
    name: "山口県",
    nameEn: "Yamaguchi",
    region: "中国",
    capital: "山口市",
    feature: "萩、ふぐ",
    description: "明治維新の地。城下町萩とふぐ料理が有名。",
    color: "#C06C84"
  },
  {
    id: 36,
    name: "徳島県",
    nameEn: "Tokushima",
    region: "四国",
    capital: "徳島市",
    feature: "阿波踊り、鳴門の渦潮",
    description: "阿波踊りと鳴門海峡の渦潮が有名。",
    color: "#6C5B7B"
  },
  {
    id: 37,
    name: "香川県",
    nameEn: "Kagawa",
    region: "四国",
    capital: "高松市",
    feature: "讃岐うどん、栗林公園",
    description: "うどん県。讃岐うどんと日本庭園栗林公園。",
    color: "#355C7D"
  },
  {
    id: 38,
    name: "愛媛県",
    nameEn: "Ehime",
    region: "四国",
    capital: "松山市",
    feature: "道後温泉、みかん",
    description: "日本最古の温泉道後温泉。みかんの産地。",
    color: "#F67280"
  },
  {
    id: 39,
    name: "高知県",
    nameEn: "Kochi",
    region: "四国",
    capital: "高知市",
    feature: "坂本龍馬、カツオ",
    description: "坂本龍馬の故郷。カツオのたたきが名物。",
    color: "#6C5B7B"
  },
  {
    id: 40,
    name: "福岡県",
    nameEn: "Fukuoka",
    region: "九州",
    capital: "福岡市",
    feature: "博多ラーメン、太宰府天満宮",
    description: "九州の玄関口。博多ラーメンと明太子が有名。",
    color: "#F8B195"
  },
  {
    id: 41,
    name: "佐賀県",
    nameEn: "Saga",
    region: "九州",
    capital: "佐賀市",
    feature: "有田焼、吉野ヶ里遺跡",
    description: "陶磁器の里。有田焼と弥生時代の吉野ヶ里遺跡。",
    color: "#F7DC6F"
  },
  {
    id: 42,
    name: "長崎県",
    nameEn: "Nagasaki",
    region: "九州",
    capital: "長崎市",
    feature: "出島、ちゃんぽん",
    description: "異国情緒あふれる港町。出島とちゃんぽんが有名。",
    color: "#ABEBC6"
  },
  {
    id: 43,
    name: "熊本県",
    nameEn: "Kumamoto",
    region: "九州",
    capital: "熊本市",
    feature: "熊本城、阿蘇山",
    description: "火の国。熊本城と世界最大級のカルデラ阿蘇山。",
    color: "#AED6F1"
  },
  {
    id: 44,
    name: "大分県",
    nameEn: "Oita",
    region: "九州",
    capital: "大分市",
    feature: "別府温泉、湯布院",
    description: "おんせん県。別府と湯布院の温泉リゾート。",
    color: "#F8B195"
  },
  {
    id: 45,
    name: "宮崎県",
    nameEn: "Miyazaki",
    region: "九州",
    capital: "宮崎市",
    feature: "高千穂峡、マンゴー",
    description: "神話のふるさと。高千穂峡とマンゴーが有名。",
    color: "#C06C84"
  },
  {
    id: 46,
    name: "鹿児島県",
    nameEn: "Kagoshima",
    region: "九州",
    capital: "鹿児島市",
    feature: "桜島、さつまいも",
    description: "活火山桜島と薩摩の歴史。さつまいも焼酎も名産。",
    color: "#6C5B7B"
  },
  {
    id: 47,
    name: "沖縄県",
    nameEn: "Okinawa",
    region: "沖縄",
    capital: "那覇市",
    feature: "美ら海、琉球文化",
    description: "日本最南端の楽園。美しい海と独自の琉球文化。",
    color: "#355C7D"
  }
]