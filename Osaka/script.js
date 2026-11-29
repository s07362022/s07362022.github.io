/* 2026-27 跨年日本：關西機場進出・難波 APA 基地・京都／奈良／USJ
   航班：GK050 TPE→KIX、IT213 KIX→TPE。名古屋已取消。
   住宿：APA 難波駅前タワー 12/31–1/5，兩人一間雙床，官網查價 ¥107,200。
   標記：confirmed / verified / needs / tbd / planned / optional */

const mapUrl = (query) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

const calendarReminders = [
  { id: "tpe-early", title: "12/30 22:30（台灣）前到桃園 T1 辦 GK050", start: "20261230T233000", end: "20261231T013000", location: "桃園國際機場 T1", description: "捷星 GK050 台灣 02:30 起飛；建議 12/30 深夜到機場。", alarms: [120, 30] },
  { id: "gk050", title: "GK050 TPE→KIX 起飛（台灣 02:30）", start: "20261231T033000", end: "20261231T060000", location: "桃園 T1 → 關西 T1", description: "日本時間 03:30 起飛、06:00 抵達 KIX T1。", alarms: [60] },
  { id: "apa-checkin", title: "APA 難波駅前タワー 15:15 左右入住", start: "20261231T151500", end: "20261231T160000", location: "大阪市浪速区湊町1-2-13", description: "規劃 12/31 入住，1/5 退房，兩人一間雙床。", alarms: [0] },
  { id: "kyoto-day", title: "1/1 京都日歸（伏見本殿・祇園・清水寺・嵐山）", start: "20270101T080000", end: "20270101T093000", location: "難波出發", description: "08:00 出門。京阪觀光一日券；先伏見本殿、祇園、清水寺，下午去嵐山。", alarms: [30] },
  { id: "nara-day", title: "1/2 奈良日帰り", start: "20270102T083000", end: "20270102T093000", location: "近鐵難波／大阪難波", description: "近鐵奈良線；東大寺・奈良公園・春日大社。", alarms: [30] },
  { id: "harukas-presale", title: "1/2 晚上買 Harukas 300 網路預售", start: "20270102T200000", end: "20270102T203000", location: "線上", description: "WEB 前賣 ¥1,980；供 1/3 使用。", alarms: [0] },
  { id: "pass-start", title: "1/3 啟用 Osaka Amazing Pass", start: "20270103T093000", end: "20270103T100000", location: "大阪", description: "1/3 出發搭第一班地鐵前啟用，以 QR 進出站。", alarms: [15] },
  { id: "harukas-visit", title: "1/3 HARUKAS 300 傍晚景色", start: "20270103T153000", end: "20270103T170000", location: "あべのハルカス 300", description: "日落約 16:59；無置物櫃。", alarms: [30] },
  { id: "usj-go", title: "1/4 09:00 難波出發 USJ", start: "20270104T090000", end: "20270104T093000", location: "大阪難波", description: "阪神→西九条→JR 夢咲線；Express Pass 視需要加購。", alarms: [30] },
  { id: "bag-deadline", title: "1/5 14:55 Tigerair 託運行李購買截止", start: "20270105T145500", end: "20270105T150000", location: "線上", description: "起飛前 4 小時；建議訂票時一併購買。", alarms: [60, 15] },
  { id: "rapit", title: "1/5 15:05 南海 Rapi:t 難波→關西機場", start: "20270105T150500", end: "20270105T154100", location: "南海難波站", description: "α27 約 15:41 抵 KIX；備案 15:35 β51。時刻出發前再查。", alarms: [30] },
  { id: "it213-counter", title: "1/5 16:25 Tigerair 櫃檯開始（KIX T1 4F）", start: "20270105T162500", end: "20270105T181000", location: "關西機場 T1 4F", description: "建議 16:30–17:00 到櫃檯。", alarms: [0] },
  { id: "it213", title: "IT213 KIX→TPE 18:55 起飛（台灣 21:20）", start: "20270105T185500", end: "20270105T222000", location: "關西機場 T1", description: "1/5 指定班次顯示 21:20 到桃園，依訂位確認單。", alarms: [60] }
];

const IMG = (name) => `images/${name}.jpg`;

const itinerary = [
  {
    "id": "d1",
    "date": "12/31（四）",
    "title": "大阪第一天｜黑門市場、難波古著、心齋橋、梅田藍天大樓",
    "summary": "寄行李後先吃黑門早餐，逛 STOPY 和美國村的女裝古著，心齋橋午餐後直達梅田藍天大樓，再回 APA 入住、走道頓堀跨年。",
    "stats": [
      "黑門 → 古著 → 梅田",
      "住宿 ¥40,800",
      "御堂筋點燈到翌日 01:00"
    ],
    "stops": [
      {
        "time": "06:00",
        "title": "GK050 抵關西 T1 → 南海難波",
        "category": "transport",
        "status": "planned",
        "description": "T1 國際抵達在 1F。過海關後搭電梯或手扶梯上 2F，沿「鐵道／Railways」走連通橋到關西空港站，選南海電鐵 NANKAI 閘口。 看電子看板，搭「空港急行 なんば行」直達南海難波終點。下車由 3F 北改札出站，搭電梯至地面，往 JR 難波／OCAT 方向步行到 APA。",
        "route": "KIX T1 1F → 2F 連通橋 → 南海關西空港站 → 南海難波 → APA",
        "eta": "急行約 45 分；Rapi:t 最快 34 分；南海難波到 APA 約 10–15 分",
        "price": "急行 ¥970；Rapi:t 數位 ¥1,410／一般 ¥1,670／人",
        "transit": "急行每人各刷一張 Suica／ICOCA，也可到南海售票機買 ¥970 紙票。Rapi:t 全車指定席，買含車資的南海數位票，選車次與座位後進出都掃 QR。",
        "booking": "首日建議出關後搭空港急行，彈性最高。Rapi:t 可用本頁票券區的南海購票入口。",
        "note": "南海、JR 閘口相鄰。看 NANKAI 標誌；目的地是南海難波，飯店則靠 JR 難波。入境、取行李和候車都要留時間。",
        "place": "南海電鉄 関西空港駅"
      },
      {
        "time": "08:30",
        "title": "APA 寄放行李",
        "category": "transport",
        "status": "planned",
        "description": "到一樓櫃檯出示訂房姓名並寄放行李，輕裝步行去黑門市場。",
        "route": "南海難波 3F 北改札 → 高島屋前 → JR 難波／OCAT → APA 櫃檯",
        "eta": "南海難波到 APA 約 10–15 分；飯店到黑門約 15–20 分",
        "price": "寄放依各館規則",
        "transit": "步行，拖行李可搭站內電梯。",
        "place": "アパホテル＆リゾート〈大阪なんば駅前タワー〉",
        "booking": "—",
        "note": "APA 官方提供入住前寄放。若櫃檯無法收件，可問 JR 難波／OCAT 的置物櫃。"
      },
      {
        "time": "09:00",
        "title": "黑門市場｜大阪早餐",
        "category": "food",
        "status": "planned",
        "description": "先看黑門三平的明碼標價握壽司或熟食，兩人分一兩款市場小吃。逛到約 09:45，再走去難波古著店。",
        "route": "APA → 黑門市場 → STOPY 難波店",
        "eta": "市場約 45–50 分；到 STOPY 步行約 12–16 分",
        "price": "早餐估 ¥2,000–4,000／兩人",
        "transit": "從 APA 往千日前通東側步行，依日本橋／黑門市場地圖前往市場。",
        "place": "黒門市場 黒門三平",
        "booking": "—",
        "note": "黑門三平平日 08:00 起營業。12/31 各攤各自調整開店時間，出發前看店家公告。"
      },
      {
        "time": "10:00",
        "title": "STOPY 難波｜24 小時無人古著",
        "category": "shopping",
        "status": "planned",
        "description": "先逛 JAM 經營的無人古著店，挑便宜的日常上衣、小外套。抓 20–30 分，再走往三角公園。",
        "route": "黑門市場 → STOPY 難波 → 美國村三角公園",
        "eta": "STOPY 到三角公園步行約 10–15 分",
        "price": "JAM 官網介紹約 ¥1,000–3,000／件，依現場標價",
        "transit": "步行。",
        "place": "無人古着屋 STOPY なんば店",
        "note": "店家官網列 24 小時、全年營業。",
        "booking": "—"
      },
      {
        "time": "11:00",
        "title": "美國村｜TREFAC STYLE 1F 女裝",
        "category": "shopping",
        "status": "planned",
        "description": "三角公園旁就是店。先看 1F 日系休閒女裝或百貨品牌二手款，有 SNIDEL、ANDMARY 等品牌；有時間再看 2F 復古古著。",
        "route": "STOPY 難波 → 三角公園 → TREFAC STYLE 美國村店",
        "eta": "三角公園步行約 1 分，店內約 20–25 分",
        "price": "依現場標價，先找 1F 日常款",
        "transit": "步行。",
        "place": "トレファクスタイル アメリカ村店",
        "note": "官網列 11:00–20:00、休まず営業，但目前未見 2026/12/31 特別時段。想優先試女裝，時間緊可略過這站直奔 Ruby’s。",
        "booking": "—"
      },
      {
        "time": "11:30",
        "title": "西海岸 Ruby’s 美國村｜女裝古著",
        "category": "shopping",
        "status": "planned",
        "description": "這段的首選。以女裝古著為主，找針織、裙裝、日常好搭的單品。逛到 12:00 左右，直接往 PARCO 吃午餐。",
        "route": "TREFAC STYLE → 西海岸 Ruby’s 美國村 → 心齋橋 PARCO",
        "eta": "兩家古著店步行約 3–6 分；店內約 25–30 分",
        "price": "依現場標價，可用 ¥3,000／件當挑選上限",
        "transit": "步行。",
        "place": "西海岸 Ruby’s アメリカ村店",
        "booking": "—",
        "note": "官網列 11:00–20:00、只休元旦，按公開規則 12/31 有營業，尚未另見當天縮時公告。店址西心斎橋 1-8-10 1F；電話 06-4708-7736。"
      },
      {
        "time": "12:10",
        "title": "心齋橋 PARCO｜霓虹食堂街午餐",
        "category": "shopping",
        "status": "planned",
        "description": "從 Ruby’s 步行到 PARCO B2F，吃咖哩或其他簡餐。時間夠再看 1F 香氛或 4F 美妝雜貨。",
        "route": "Ruby’s → 心齋橋 PARCO B2F → 心齋橋站",
        "eta": "Ruby’s 到 PARCO 約 5–8 分；午餐抓 35–45 分",
        "price": "午餐估 ¥1,500–2,500／兩人",
        "transit": "步行。",
        "place": "心斎橋PARCO",
        "note": "12/31 官方公告全館 10:00–18:00、B2F 餐飲 11:00–18:00。12:55 前往月台；若古著店臨時休息可提早到這裡。",
        "booking": "—"
      },
      {
        "time": "13:00",
        "title": "心齋橋 → 梅田藍天大樓",
        "category": "transport",
        "status": "planned",
        "description": "搭御堂筋線直達梅田，出站沿 JR 大阪站北側指標走往藍天大樓。",
        "route": "心齋橋 M19 → 梅田 M16 → 梅田藍天大樓",
        "eta": "地鐵約 7 分；加候車、找出口與步行留 25–35 分",
        "price": "¥240／人",
        "transit": "大阪 Metro 御堂筋線。",
        "place": "梅田スカイビル",
        "note": "—",
        "booking": "—"
      },
      {
        "time": "13:35",
        "title": "梅田藍天大樓｜空中庭園展望台",
        "category": "heritage",
        "status": "planned",
        "description": "搭透明手扶梯上展望台，看白天的淀川和大阪市景。抓 45–60 分，約 14:40 離開。若能見度差或排隊很長，改逛梅北公園或 LUCUA。",
        "route": "梅田藍天大樓 → 梅田站 → 難波 APA",
        "eta": "官網估梅田站步行 9 分；回 APA 約 30–45 分",
        "price": "成人 ¥2,000／人，兩人 ¥4,000；回程地鐵 ¥240／人",
        "transit": "御堂筋線來回，依實際候車調整。",
        "place": "梅田スカイビル 空中庭園展望台",
        "note": "常態 09:30–22:30，最晚 22:00 入場。周遊卡官網列全年開館；12/31 特別時段仍以館方公告為準。",
        "booking": "可看天氣現場單買。展望台與兩段地鐵共 ¥2,480／人。"
      },
      {
        "time": "15:15",
        "title": "APA 入住・晚餐",
        "category": "food",
        "status": "planned",
        "description": "從藍天大樓步行回御堂筋線梅田站，搭天王寺／なかもず方向到なんば。出閘依 JR 難波／OCAT 指標，走往 30 號出口方向回 APA，17:00 左右再步行去道頓堀吃大阪燒。",
        "route": "梅田 → なんば → APA",
        "eta": "地鐵約 9 分；從藍天大樓含候車與步行約 30–45 分",
        "price": "兩人標準雙床房 ¥40,800（官網查價）",
        "transit": "御堂筋線＋步行。",
        "booking": "12/31 入住、1/5 退房，2 位成人、1 間、2 張單人床。",
        "note": "晚餐估 ¥2,000–3,500／兩人。若店家提早收單，可改吃難波仍有營業的烏龍麵或大阪燒。",
        "place": "アパホテル＆リゾート〈大阪なんば駅前タワー〉"
      },
      {
        "time": "20:30",
        "title": "道頓堀 → 心齋橋 → 御堂筋跨年夜景",
        "category": "night",
        "status": "planned",
        "description": "從戎橋沿道頓堀河岸拍照，逛心齋橋一段，再沿御堂筋往難波。御堂筋官方燈飾亮到翌日 01:00，接近午夜在難波一帶走逛後步行回 APA。",
        "route": "APA → 戎橋 → 心齋橋 → 御堂筋 → APA",
        "eta": "飯店→戎橋約 12–15 分；戎橋↔心齋橋各約 10–15 分；跨年人流另留",
        "price": "燈飾免費，晚餐另計",
        "transit": "從 APA 步行到戎橋，走心齋橋筋至心齋橋，再沿御堂筋南行回難波。",
        "place": "戎橋",
        "booking": "—",
        "note": "目前查到的是燈飾活動。道頓堀的官方倒數與實體煙火尚無公告。南海主辦的 Namba Parks 光旅在 12/31 休館。",
        "image": "images/dotonbori.jpg"
      }
    ]
  },
  {
    "id": "d2",
    "date": "1/1（五）",
    "title": "京都日歸｜伏見本殿 → 祇園 → 清水寺 → 嵐山",
    "summary": "08:00 從難波出門。伏見只拜本殿，東山逛到中午，下午跨到嵐山。京阪京都・大阪觀光一日券 ¥1,650／人；大阪地鐵、JR 和京都巴士另付。",
    "stats": [
      "08:00 出門",
      "住宿 ¥24,400",
      "14:00 左右離開清水寺一帶"
    ],
    "stops": [
      {
        "time": "08:00",
        "title": "難波 → 淀屋橋 → 伏見稻荷",
        "category": "transport",
        "status": "planned",
        "description": "御堂筋線到淀屋橋。持京阪一日券搭特急往京都，在丹波橋轉停靠伏見稻荷的普通或準急，出站再步行到神社。",
        "route": "大阪 Metro 難波 → 淀屋橋／京阪 → 丹波橋 → 伏見稻荷",
        "eta": "京阪兩段約 45–55 分；從飯店含接駁約 75–95 分",
        "price": "地鐵 ¥190／人刷 Suica；京阪一日券 ¥1,650／成人",
        "transit": "APA 步行往 Osaka Metro なんば M20，搭御堂筋線往梅田方向到淀屋橋 M17。跟京阪標誌轉往京阪 KH01，掃一日券 QR；普通車廂的特急到丹波橋再轉普通或準急往出町柳。",
        "place": "京阪 伏見稲荷駅",
        "booking": "—",
        "note": "—"
      },
      {
        "time": "09:30",
        "title": "伏見稻荷，只拜本殿",
        "category": "heritage",
        "status": "planned",
        "description": "由表參道進出。正常抓到 10:45，元旦隊伍較慢時最遲約 11:00 離開。午餐前可買稻荷壽司。",
        "route": "京阪伏見稻荷站 → 伏見稻荷大社本殿",
        "eta": "一般步行約 5–10 分；初詣排隊另計",
        "price": "本殿參拜免費",
        "transit": "由京阪伏見稻荷站沿參道指標，經稻荷站附近走到大社樓門與本殿；參拜後循原路回京阪站。",
        "place": "伏見稲荷大社 本殿",
        "booking": "—",
        "note": "—",
        "image": "images/fushimi.jpg"
      },
      {
        "time": "11:15",
        "title": "祇園、花見小路與八坂神社",
        "category": "heritage",
        "status": "planned",
        "description": "從伏見稻荷搭京阪到祇園四條。走花見小路公共路段，再經八坂神社或寧寧之道往清水寺。午餐選湯葉丼、蕎麥麵或簡餐。",
        "route": "伏見稻荷 → 祇園四條 → 花見小路 → 東山",
        "eta": "京阪約 9–10 分；東山街區步行約 25–40 分",
        "price": "京阪券涵蓋車程",
        "transit": "回京阪伏見稻荷 KH34，搭停靠兩站的普通或準急往出町柳，祇園四條 KH39 下車，沿四條通往東步行。",
        "place": "祇園 花見小路",
        "booking": "—",
        "note": "—"
      },
      {
        "time": "12:30",
        "title": "清水寺、三年坂與二年坂",
        "category": "heritage",
        "status": "planned",
        "description": "目標 12:30–13:00 到寺口，留約 60–75 分看清水舞台。拍完下山，盡量於 14:00 左右往京都站。買抹茶點心可外帶，免佔候位時間。",
        "route": "花見小路／八坂神社 → 寧寧之道 → 二年坂 → 三年坂 → 清水寺",
        "eta": "祇園步行到寺口約 25–35 分，年節人潮另留",
        "price": "成人 ¥500／人",
        "transit": "全段步行，最後是石板坡道。",
        "place": "音羽山 清水寺",
        "booking": "清水寺現場買成人拝觀券 ¥500。",
        "note": "伏見若排到 11:00 後，縮短祇園停留與午餐候位。若 14:30 還沒離開清水寺一帶，就留在東山，取消嵐山。"
      },
      {
        "time": "14:00",
        "title": "清水寺 → 京都站 → 嵯峨嵐山",
        "category": "transport",
        "status": "planned",
        "description": "由五條坂搭市巴士到京都站，再換 JR 嵯峨野線。巴士太擠可直接步行往京都站約 35–45 分。",
        "route": "五條坂 → 京都站 → JR 嵯峨嵐山",
        "eta": "含接駁步行約 60–85 分；JR 車程約 15–20 分",
        "price": "206 ¥230、JR ¥240／人，兩段均可刷 Suica",
        "transit": "由清水寺門口循五條坂下坡，搭市巴士 206 京都駅方面至京都駅前，到 JR 京都站依嵯峨野線指標搭普通或快速往嵯峨嵐山。市巴士 206 後門上、前門下車刷 Suica；JR 進出閘各刷一次。",
        "place": "JR 嵯峨嵐山駅",
        "booking": "—",
        "note": "京都站通常 32／33 號月台搭普通、快速，依站內看板。14:30 還在清水寺一帶則不去嵐山，步行約 20–25 分至京阪清水五條站，搭往大阪方向列車，依班次在丹波橋轉特急。"
      },
      {
        "time": "15:15",
        "title": "嵐山竹林與渡月橋",
        "category": "heritage",
        "status": "planned",
        "description": "理想到站 15:15–15:45，步行約 10–15 分到竹林，經長辻通往渡月橋。若 16:00 後才到站，優先渡月橋，依天色決定竹林。",
        "route": "嵯峨嵐山站 → 竹林小徑 → 渡月橋",
        "eta": "一般停留約 75–95 分；步行約每段 10–15 分",
        "price": "公共步道免費",
        "transit": "嵯峨嵐山站南口出站後朝天龍寺／竹林指標走。逛完沿長辻通向南到渡月橋。",
        "place": "嵐山 渡月橋",
        "booking": "—",
        "note": "—"
      },
      {
        "time": "17:15",
        "title": "搭京阪返回大阪",
        "category": "transport",
        "status": "planned",
        "description": "JR 嵯峨嵐山回京都站，走約 15–20 分到京阪七條，搭京阪特急去淀屋橋，轉御堂筋線回難波。想少換車可改由阪急嵐山經桂到大阪梅田，需另外付費。晚餐留到大阪。",
        "route": "嵯峨嵐山 → 京都站 → 步行至七條 → 淀屋橋 → 難波",
        "eta": "含步行與等待約 100–125 分",
        "price": "JR ¥240、地鐵 ¥190／人刷 Suica；京阪用一日券",
        "transit": "渡月橋走回 JR 嵯峨嵐山站約 15–20 分，刷 Suica 搭回京都站；京都站出站步行約 15–20 分到京阪七條，掃京阪券 QR 搭淀屋橋行特急，淀屋橋轉御堂筋線往天王寺方向到難波。",
        "place": "京阪 七条駅",
        "booking": "—",
        "note": "—"
      }
    ]
  },
  {
    "id": "d3",
    "date": "1/2（六）",
    "title": "奈良一日遊｜難波夜遊",
    "summary": "近鐵直達奈良。東大寺、奈良公園、春日大社，約 16:15 搭車回難波先看道頓堀船位，額滿去 Namba Parks 看燈。",
    "stats": [
      "奈良日歸",
      "住宿 ¥15,600",
      "近鐵往返 ¥2,720／兩人"
    ],
    "stops": [
      {
        "time": "08:30",
        "title": "大阪難波 → 近鐵奈良",
        "category": "transport",
        "status": "planned",
        "description": "APA 到大阪難波站約 5–10 分。到近鐵奈良後從 2 號出口往登大路／東大寺方向，再徒步進奈良公園。",
        "route": "大阪難波 → 近鐵奈良",
        "eta": "純車程約 35–45 分",
        "price": "單程 ¥680／人",
        "transit": "APA 步行到大阪難波站（近鐵／阪神共站），刷 Suica，找「近鉄奈良行」快速急行或急行直達。",
        "booking": "—",
        "note": "—",
        "place": "近鉄奈良駅"
      },
      {
        "time": "09:45",
        "title": "東大寺大佛殿",
        "category": "heritage",
        "status": "verified",
        "description": "由南大門進東大寺，參觀大佛殿，留 75–100 分鐘。",
        "route": "近鐵奈良 2 號出口 → 登大路 → 大佛殿交差點 → 南大門 → 大佛殿",
        "eta": "步行約 20–25 分",
        "price": "成人 ¥800／人",
        "transit": "出站後沿登大路向東，經奈良公園往南大門再入大佛殿。",
        "booking": "大佛殿現場購票。",
        "note": "—",
        "place": "東大寺 大仏殿"
      },
      {
        "time": "11:15",
        "title": "奈良公園・午餐",
        "category": "food",
        "status": "planned",
        "description": "沿公園散步拍鹿，再吃柿葉壽司、茶粥或三輪素麵。",
        "route": "東大寺 → 奈良公園",
        "eta": "步行約 5–15 分",
        "price": "餐飲全日估 ¥5,500–9,500／兩人",
        "transit": "大佛殿出來沿南大門方向回奈良公園；想吃飯可往夢風廣場或公園外側找店。",
        "booking": "—",
        "note": "—",
        "place": "奈良公園"
      },
      {
        "time": "13:15",
        "title": "春日大社",
        "category": "heritage",
        "status": "planned",
        "description": "循表參道往春日大社，看石燈籠、參拜。初詣人多時留排隊時間，若隊伍延長就把奈良町縮短。",
        "route": "奈良公園 → 春日大社",
        "eta": "步行約 15–25 分",
        "price": "一般參拜免費；特別參拜另計",
        "transit": "從奈良公園轉上春日大社表參道，循石燈籠步行至本社。",
        "booking": "—",
        "note": "—",
        "place": "春日大社"
      },
      {
        "time": "15:15",
        "title": "奈良町・近鐵返難波",
        "category": "shopping",
        "status": "planned",
        "description": "有時間就逛奈良町、買麻糬。想搭道頓堀遊船，約 16:15 從近鐵奈良搭車，先保住回難波的時間。",
        "route": "春日大社 → 奈良町 → 近鐵奈良 → 大阪難波",
        "eta": "春日大社→奈良町約 35–50 分；奈良町→車站約 15–20 分；列車 35–45 分",
        "price": "回程 ¥680／人",
        "transit": "往奈良町可沿表參道退回公園西側，走猿澤池方向；去近鐵奈良站沿東向商店街至登大路，搭往大阪難波／阪神直通且經大阪難波的急行或快速急行。刷 Suica。",
        "booking": "—",
        "note": "—",
        "place": "ならまち"
      },
      {
        "time": "17:10",
        "title": "道頓堀夜船｜先到太左衛門橋問船位",
        "category": "night",
        "status": "optional",
        "description": "大阪難波出站後直接到太左衛門橋碼頭，目標 18:00–19:30 有位班次。一般從 11:00 到 21:00，每半小時一班，傍晚容易額滿。",
        "route": "大阪難波 → 太左衛門橋船着場",
        "eta": "步行約 10–15 分；航程約 20 分",
        "price": "¥2,000／人，兩人 ¥4,000",
        "transit": "大阪難波站循難波 Walk／日本橋方向步行，穿至道頓堀通，走到唐吉訶德道頓堀店旁太左衛門橋碼頭。",
        "place": "とんぼりリバークルーズ 太左衛門橋船着場",
        "booking": "現場發售當日票；營運方亦開放部分班次線上預訂。從票券區開官方入口。",
        "note": "大阪周遊卡排在 1/3。1/2 搭船需另買。"
      },
      {
        "time": "18:30",
        "title": "難波晚餐・Namba Parks 光旅",
        "category": "food",
        "status": "planned",
        "description": "沒有船位或想看節慶夜景，就走法善寺橫丁吃晚餐，再到 Namba Parks 走戶外花園看「光之瀑布」。",
        "route": "太左衛門橋 → 道頓堀通 → 法善寺橫丁 → 南海難波 → Namba Parks",
        "eta": "約 12–18 分鐘步行；燈飾留 30–45 分",
        "price": "燈飾免費，17:00–24:00",
        "transit": "碼頭走到法善寺約 5–8 分，再往南海難波與 Namba Parks 約 12–18 分；搭船時晚餐按船班前後調整。",
        "place": "なんばパークス なんば光旅",
        "booking": "—",
        "note": "—"
      }
    ]
  },
  {
    "id": "d4",
    "date": "1/3（日）",
    "title": "大阪周遊卡｜城、摩天輪、HARUKAS、新世界",
    "summary": "09:30 難波出門，照大阪城天守與豐臣石垣館、HEP FIVE 摩天輪、HARUKAS 300、新世界通天閣走。梅北森林是順路加碼，晚餐吃八重勝。",
    "stats": [
      "09:30 出門",
      "住宿 ¥13,200"
    ],
    "stops": [
      {
        "time": "09:30",
        "title": "大阪城天守與豐臣石垣館",
        "category": "heritage",
        "status": "planned",
        "description": "大阪城先走。從 APA 到地鐵なんば，搭御堂筋線到本町，轉中央線往長田方向到谷町四丁目，從 9 號出口沿大手門、櫻門走到天守。",
        "route": "APA → なんば M20 → 本町 M18／C16 → 谷町四丁目 C18 → 大手門 → 天守閣",
        "eta": "含地鐵和步行約 35–50 分，到城後留約 80–95 分",
        "price": "周遊卡兩人 ¥7,000；天守＋石垣館單買 ¥1,200／人",
        "transit": "進第一站前啟用大阪周遊卡。地鐵進出掃票券 QR；天守與豐臣石垣館憑同日周遊卡，現場依指示驗票。",
        "booking": "—",
        "note": "—",
        "place": "大阪城天守閣",
        "image": "images/osaka_castle.jpg"
      },
      {
        "time": "11:55",
        "title": "大阪城 → 梅田｜牛筋蔥燒午餐",
        "category": "food",
        "status": "planned",
        "description": "大阪城看完搭谷町線到東梅田，午餐吃やまもと牛筋蔥燒；候位太長就吃附近簡餐。",
        "route": "谷町四丁目 → 東梅田 → HEP FIVE",
        "eta": "電車約 7 分；含步行約 30–40 分",
        "price": "車資含周遊卡；全日餐飲抓 ¥6,500–9,000／兩人",
        "transit": "由櫻門、大手門回谷町四丁目 T23，搭谷町線往大日方向，東梅田 T20 下車。午餐後步行到 HEP FIVE。",
        "booking": "—",
        "note": "約 13:15 進 HEP FIVE，候位較久可先吃簡餐。",
        "place": "HEP FIVE",
        "image": "images/umeda.jpg"
      },
      {
        "time": "13:15",
        "title": "HEP FIVE｜紅色摩天輪",
        "category": "heritage",
        "status": "planned",
        "description": "搭商場電梯或手扶梯到 7F 摩天輪櫃檯，出示大阪周遊卡。一圈約 15 分，候位另計。",
        "route": "東梅田 → HEP FIVE 7F 摩天輪",
        "eta": "東梅田站步行約 8–12 分；搭乘約 15 分",
        "price": "周遊卡涵蓋；單買 ¥1,000／人",
        "transit": "步行，7F 櫃檯驗周遊卡。",
        "place": "HEP FIVE 観覧車",
        "note": "遇停駛就走梅北公園；1/3 年節營業看場館公告。",
        "booking": "—"
      },
      {
        "time": "14:25",
        "title": "Grand Green Osaka｜梅北森林（有空加碼）",
        "category": "heritage",
        "status": "optional",
        "description": "摩天輪搭完若還早，可經 JR 大阪站北側、Grand Front Osaka 往梅北森林拍照。15:00 左右從公園折返地鐵梅田站。",
        "route": "HEP FIVE → JR 大阪站北側 → 梅北公園",
        "eta": "單程步行約 10–15 分；停留約 15–25 分",
        "price": "免費",
        "transit": "步行。",
        "place": "うめきたの森 グラングリーン大阪",
        "booking": "—",
        "note": "梅北公園戶外區 24 小時開放；摩天輪候位較久時，直接從梅田搭地鐵前往天王寺。"
      },
      {
        "time": "15:20",
        "title": "梅田 → 天王寺・HARUKAS 300",
        "category": "night",
        "status": "planned",
        "description": "御堂筋線搭到天王寺，預計約 16:00 到展望台入口，留 60–90 分鐘看傍晚景色。",
        "route": "梅田 → 天王寺 → HARUKAS 300",
        "eta": "車程約 15 分；含步行 25–40 分",
        "price": "網路前售 ¥1,980／人，兩人 ¥3,960",
        "transit": "大阪 Metro 梅田 M16 搭御堂筋線往天王寺／なかもず，在天王寺 M23 下車。依「あべのハルカス」指標走往近鐵百貨 B1F，搭展望台專用動線至 16F 售票／入口，再上展望台。",
        "booking": "前一天於官網購買 ¥1,980；同日原價 ¥2,200（票價頁可確認其他優惠）。",
        "note": "—",
        "place": "あべのハルカス 300",
        "image": "images/harukas.jpg"
      },
      {
        "time": "17:30",
        "title": "新世界・通天閣一般展望台",
        "category": "night",
        "status": "planned",
        "description": "從 HARUKAS 步行到新世界、拍通天閣招牌街。用周遊卡到現場換一般展望台時段票。等候時逛ジャンジャン橫丁，時段太晚可保留外觀拍照。",
        "route": "天王寺 → 新世界 → 通天閣",
        "eta": "步行約 15–20 分；街區與展望台留約 60–90 分",
        "price": "一般展望台周遊卡涵蓋；1/3 現金票 ¥1,800／人",
        "transit": "從 HARUKAS 下到天王寺站一帶，循天王寺公園「てんしば」與新世界方向步行，經動物園前／ジャンジャン橫丁到通天閣。",
        "place": "通天閣",
        "booking": "現場換指定時段。",
        "note": "先拿通天閣時段票；若時段會擠壓八重勝用餐，換近一點的時段或保留外觀拍照。",
        "image": "images/tsutenkaku.jpg"
      },
      {
        "time": "18:30",
        "title": "新世界晚餐｜八重勝串炸 → 回難波",
        "category": "food",
        "status": "planned",
        "description": "在ジャンジャン橫丁現場候位，點牛串、どて焼與當日炸物。候位超過約 40 分、或遇年節休店，就改同一條巷子的串炸達摩。",
        "route": "通天閣 → 八重勝 → 動物園前 → 難波",
        "eta": "通天閣步行約 5–8 分；餐後回難波含步行約 20–30 分",
        "price": "餐費估 ¥4,000–6,000／兩人；回程地鐵含周遊卡",
        "transit": "從通天閣走ジャンジャン橫丁到八重勝；飯後步行至動物園前 M22，搭御堂筋線往梅田方向到なんば M20，使用周遊卡 QR。",
        "place": "八重勝",
        "booking": "現場候位，1/3 年始時間待店家確認（06-6643-6332）。",
        "note": "1/2 若沒搭到道頓堀夜船，今晚吃完回難波後有船位再用周遊卡加碼。"
      }
    ]
  },
  {
    "id": "d5",
    "date": "1/4（一）",
    "title": "環球影城全日",
    "summary": "09:00 難波出發。現地基本預算含一日門票與餐飲，Express Pass 視需要加購。",
    "stats": [
      "09:00 出門",
      "住宿 ¥13,200"
    ],
    "stops": [
      {
        "time": "09:00",
        "title": "難波 → USJ",
        "category": "transport",
        "status": "verified",
        "description": "APA 步行約 5–10 分到大阪難波站，走阪神なんば線閘口，搭往尼崎／神戶方向且停西九条的列車。西九条出阪神閘口，循 JR 指標到 JR 西九条站，另刷入站，搭夢咲線往桜島。",
        "route": "APA → 阪神大阪難波 HS41 → 西九条 HS45／JR-P14 → Universal City JR-P16 → USJ",
        "eta": "兩段車程各約 8–10／5 分；含步行、轉乘和候車約 35–50 分",
        "price": "約 ¥400／人單程，兩人來回 ¥1,600",
        "transit": "同一張 Suica 刷阪神進、出，再刷 JR 進、出。Universal City 出站走 CityWalk 到園區入口約 5–7 分。",
        "booking": "—",
        "note": "1/4 開園時間出發前以 USJ 官網為準。",
        "place": "ユニバーサル・シティ駅"
      },
      {
        "time": "09:40",
        "title": "USJ 入園與任天堂區",
        "category": "heritage",
        "status": "needs",
        "description": "先用官方 App 查任天堂園區入場。安排瑪利歐賽車、咚奇剛或哈利波特。中午可吃奇諾比奧咖啡店或三根掃帚。",
        "route": "Universal City 出口 → CityWalk → USJ 正門 → 任天堂園區／哈利波特區",
        "eta": "全日",
        "price": "門票兩人估 ¥20,000–22,000；Express Pass 另計",
        "transit": "驗 Studio Pass 的 QR 進園。任天堂園區依官方 App 顯示拿時段整理券，或用有包含指定入場的 Express Pass。",
        "booking": "先買指定 1/4 的 Studio Pass。官方已停止入口售票；需加速或想確保指定園區時，再另外買 Express Pass。",
        "note": "官網 1/4 日曆列 C 級，價格可隨需求調整，以選定日期的購票頁為準。",
        "place": "ユニバーサル・スタジオ・ジャパン",
        "tags": [
          "日期指定票",
          "任天堂入場"
        ]
      },
      {
        "time": "20:30",
        "title": "回難波宵夜",
        "category": "food",
        "status": "planned",
        "description": "約 21:00 前後回 APA 一帶。",
        "route": "USJ → 難波",
        "eta": "含步行轉乘約 35–50 分",
        "price": "交通 ¥400；宵夜自估",
        "transit": "Universal City 搭 JR 夢咲線往西九条，出 JR 閘後換阪神電車指標，刷入阪神，搭往大阪難波／奈良方向的車到大阪難波。",
        "booking": "—",
        "note": "確認 1/5 託運已買。",
        "place": "道頓堀",
        "image": "images/dotonbori.jpg"
      }
    ]
  },
  {
    "id": "d6",
    "date": "1/5（二）",
    "title": "難波八阪・電電城・道具屋筋・關空",
    "summary": "退房後三站全用步行，午餐吃燒肉，14:00 前回 APA 取行李。南海 15:05 出發，虎航 18:55。",
    "stats": [
      "APA 退房",
      "難波步行 3 站",
      "IT213"
    ],
    "stops": [
      {
        "time": "09:30",
        "title": "APA 退房・寄行李",
        "category": "transport",
        "status": "confirmed",
        "description": "Checkout 10:00；確認可寄放到下午。",
        "route": "APA",
        "eta": "—",
        "price": "寄放依飯店規則",
        "transit": "於 APA 前台辦退房並確認能否寄放至下午。",
        "booking": "規劃 1/5 退房，依訂單為準。",
        "note": "早出晚取。",
        "place": "アパホテル＆リゾート 大阪なんば駅前タワー"
      },
      {
        "time": "10:00",
        "title": "難波八阪神社｜獅子殿",
        "category": "heritage",
        "status": "planned",
        "description": "先逛市區的獅子舞台，保留約 20–30 分拍照。",
        "route": "APA → 難波八阪神社",
        "eta": "步行約 10–15 分",
        "price": "免費",
        "transit": "APA 往浪速區元町二丁目步行，從難波八阪神社正門進入。",
        "place": "難波八阪神社",
        "booking": "—",
        "note": "—"
      },
      {
        "time": "10:45",
        "title": "日本橋電電城",
        "category": "shopping",
        "status": "planned",
        "description": "逛模型、遊戲與中古公仔店，挑有興趣的店進去，部分商家約 11:00 才開。",
        "route": "八阪神社 → 日本橋電電城",
        "eta": "步行約 12–18 分；停留 35–50 分",
        "price": "街區免費，購物另計",
        "transit": "從神社向東經難波中一帶，往日本橋筋／電電城方向步行。",
        "place": "日本橋でんでんタウン",
        "booking": "—",
        "note": "—"
      },
      {
        "time": "11:45",
        "title": "千日前道具屋筋",
        "category": "shopping",
        "status": "planned",
        "description": "看日本食器、廚具和食品模型。",
        "route": "電電城 → 千日前道具屋筋",
        "eta": "步行約 5–10 分；逛約 25–35 分",
        "price": "街區免費，購物另計",
        "transit": "電電城沿日本橋筋北行，到難波千日前後轉入有拱廊的千日前道具屋筋。",
        "place": "千日前道具屋筋商店街",
        "booking": "—",
        "note": "—"
      },
      {
        "time": "12:30",
        "title": "樂洛亭本店燒肉午餐 → APA 取行李",
        "category": "food",
        "status": "planned",
        "description": "推薦 160g 燒肉 A 套餐。若提早售完或休店，改難波附近的燒肉 Like 或其他營業簡餐。14:00 前回 APA 取行李。",
        "route": "道具屋筋 → 楽洛亭本店 → APA",
        "eta": "各段步行約 5–12 分",
        "price": "A 套餐 ¥1,430／人，兩人 ¥2,860；全日餐費估 ¥3,180–6,500",
        "transit": "道具屋筋往難波站西側步行到楽洛亭本店；飯後沿千日前通往西，回 APA 取行李。",
        "place": "楽洛亭 本店",
        "booking": "—",
        "note": "常態午餐 11:00–14:00，售完提早結束；年節先電詢 06-6643-6045。"
      },
      {
        "time": "15:05",
        "title": "Rapi:t → KIX",
        "category": "transport",
        "status": "needs",
        "description": "14:00 取行李，約 14:35–14:45 到南海難波站 3F 北改札。主選班次 15:05 α27 → 15:41，備案 15:35 β51，購票時確認當天看板及班次。",
        "route": "APA → 南海難波 3F 北改札 → 南海關西空港站 2F → T1",
        "eta": "APA 到南海難波約 10–15 分；Rapi:t 車程約 36–37 分",
        "price": "¥1,410–1,670/人",
        "transit": "Rapi:t 數位票先指定車次座位，進出站掃 QR。備案搭空港急行刷 Suica，車程約 45 分。從站外循連通橋進 T1，再上 4F 國際出發。",
        "booking": "數位票可先買。",
        "note": "時刻表出發前查南海官網。",
        "place": "南海なんば駅"
      },
      {
        "time": "16:25",
        "title": "Tigerair IT213 報到",
        "category": "transport",
        "status": "needs",
        "description": "櫃檯 16:25–18:10；閘門起飛前 10 分關。託運須 14:55 前已購買。",
        "route": "KIX T1 4F",
        "eta": "約 1.5 小時",
        "price": "託運另計",
        "transit": "從 T1 2F 搭電梯或手扶梯到 4F，按出發看板找 IT213 櫃檯；託運後依指標進安檢、出境並往登機門。",
        "booking": "線上報到起飛前 1–48 小時。",
        "note": "1/5 指定班次查價顯示 21:20 抵達桃園；以訂位確認單為準。",
        "place": "関西国際空港 第1ターミナル"
      },
      {
        "time": "18:55",
        "title": "IT213 起飛 → TPE 21:20",
        "category": "transport",
        "status": "confirmed",
        "description": "台灣虎航；1/5 指定班次查價顯示飛行約 3 小時 25 分。",
        "route": "KIX → TPE T1",
        "eta": "約 3h25m",
        "price": "依訂單",
        "transit": "抵桃園 T1 後按入境、行李轉盤指標領行李。",
        "booking": "—",
        "note": "—",
        "place": "Taiwan Taoyuan Airport Terminal 1"
      }
    ]
  }
]

const routeCards = [
  {
    "title": "12/31｜關西機場 T1 → 南海難波 → APA",
    "price": "空港急行 ¥970／人；Rapi:t 數位 ¥1,410／人",
    "route": "T1 國際抵達在 1F。過海關後搭電梯或手扶梯上 2F，沿「鐵道／Railways」走連通橋到關西空港站，選南海電鐵 NANKAI 閘口。 搭空港急行 なんば行到終點。",
    "eta": "急行約 45 分，Rapi:t 最快 34 分。",
    "note": "南海難波由 3F 北改札出站，往 JR 難波／OCAT 步行約 10–15 分。",
    "link": "關西機場鐵路站圖",
    "url": "https://www.kansai-airport.or.jp/en/access/to-airport/train"
  },
  {
    "title": "西瓜卡 Suica／ICOCA 怎麼用",
    "price": "每人各一張卡或一個手機錢包",
    "route": "南海空港急行、Osaka Metro、近鐵、阪神、JR 西日本、京阪一般票價，以及京都市巴士 206 可用。",
    "eta": "鐵路刷進出。京都市巴士 206 均一運賃後門上、前門下車刷。",
    "note": "有 Suica 就直接用；沒有可在 KIX T1 2F 外的南海／JR 車站買 ICOCA。購買的 QR 票（南海、京阪券、周遊卡）用 QR 進出，避免重複扣款。",
    "link": "JR 西日本 IC 適用區",
    "url": "https://www.westjr.co.jp/global/en/howto/icoca/area/"
  },
  {
    "title": "12/31｜心齋橋 ↔ 梅田／難波",
    "price": "御堂筋線每段 ¥240／人",
    "route": "心齋橋 M19→梅田 M16→步行 9 分到藍天大樓。回程梅田→なんば M20。",
    "eta": "含候車及走到大樓約 25–35 分；回 APA 約 30–45 分。",
    "note": "這天自付展望台＋兩段車資約 ¥2,480／人。"
  },
  {
    "title": "1/1｜京都來回與嵐山",
    "price": "京阪 ¥1,650；大阪地鐵 ¥190／段；JR ¥240／段；206 ¥230／段／人",
    "route": "なんば→淀屋橋→丹波橋→伏見稻荷，東山走路。五條坂搭 206 到京都站，轉 JR 嵯峨野線；回程 JR 到京都站，步行到京阪七條。",
    "eta": "APA 到伏見約 75–95 分；清水寺到嵐山約 60–85 分。",
    "note": "大阪／JR／京都市巴士刷 Suica，京阪掃一日券。",
    "link": "五條坂往京都站 206",
    "url": "https://www2.city.kyoto.lg.jp/kotsu/busdia/hyperdia/12430005.htm"
  },
  {
    "title": "1/2｜大阪難波 ↔ 近鐵奈良",
    "price": "¥680／人單程，兩人來回 ¥2,720",
    "route": "大阪難波搭近鐵奈良線快速急行或急行，選「近鉄奈良行」。奈良步行各景點，回程刷同張卡。",
    "eta": "純車程約 35–45 分；近鐵奈良到東大寺約 20–25 分步行。",
    "note": "一般快速急行與急行不用特急券。"
  },
  {
    "title": "1/3｜大阪城 → 梅田 → 天王寺 → 難波",
    "price": "當日 Osaka Metro 車資含周遊卡",
    "route": "往大阪城搭御堂筋線、中央線；谷町四丁目搭谷町線到東梅田；梅田搭御堂筋線到天王寺，回程動物園前到難波。",
    "eta": "各地鐵站的出口與景點步行時間寫在 1/3 的時間表。",
    "note": "憑周遊卡掃 QR。HARUKAS 另買票。",
    "link": "查周遊卡景點",
    "url": "https://osaka-amazing-pass.com/en/service_free.html"
  },
  {
    "title": "1/4｜難波 ↔ USJ",
    "price": "約 ¥400／人單程，兩人來回 ¥1,600",
    "route": "阪神大阪難波→西九条，出阪神閘口；走到 JR 西九条，另刷入站搭夢咲線往桜島，在 Universal City 下車。",
    "eta": "飯店至 USJ 約 35–50 分，含步行和候車。",
    "note": "兩家鐵路各刷進出，Suica 可通用。"
  },
  {
    "title": "1/5｜APA → 南海難波 → KIX T1",
    "price": "數位 Rapi:t ¥1,410／人；空港急行 ¥970／人",
    "route": "步行到南海難波 3F 北改札，Rapi:t 掃 QR；抵關西空港站走 2F 連通橋到 T1，再上 4F 出發。",
    "eta": "Rapi:t 約 36–37 分；空港急行約 45 分。",
    "note": "14:00 前取行李，15:05 目標班次、15:35 備案，購票時核對當日班表。",
    "link": "南海難波站構內圖",
    "url": "https://www.nankai.co.jp/traffic/station/namba.html"
  }
]

const ticketCards = [
  {
    "label": "12/31｜車站刷卡",
    "title": "南海空港急行",
    "price": "¥970／人，兩人 ¥1,940",
    "body": "KIX T1 2F 過連通橋，到南海閘口刷 Suica／ICOCA，或在南海售票機買紙票。搭「空港急行 なんば行」。",
    "link": "查南海班次",
    "url": "https://www.nankai.co.jp/en_railway/access-timetable"
  },
  {
    "label": "12/31 或 1/5｜指定席",
    "title": "南海 Rapi:t",
    "price": "數位 ¥1,410／人；一般 ¥1,670／人",
    "body": "官網數位票為含基本車資的整張票。購票後必須選日期、車次、座位，出入用 QR。搭已買數位套票的那一程毋須再刷 Suica。若單買指定席券，基本車資可另刷 Suica。",
    "link": "買南海數位票",
    "url": "https://www.nankai.co.jp/en_railway/ticket/rapit"
  },
  {
    "label": "12/31｜可現場單買",
    "title": "梅田藍天大樓空中庭園",
    "price": "¥2,000／成人，兩人 ¥4,000",
    "body": "13:35 左右到。可依天氣當日去售票處或從官網買票。",
    "link": "展望台官網與購票",
    "url": "https://www.skybldg.co.jp/observatory/information/"
  },
  {
    "label": "1/1｜電子 QR",
    "title": "京都・大阪觀光一日券",
    "price": "¥1,650／成人，兩人 ¥3,300",
    "body": "選京阪版一日券，於 1/1 03:00 後、進淀屋橋京阪閘口前啟用並掃 QR。大阪 Metro、JR、京都市巴士另刷 Suica。",
    "link": "買京阪一日券",
    "url": "https://ars-keihan.triplabo.jp/activity/zt/LINKTIVITY-IUWW7"
  },
  {
    "label": "1/1 和 1/2｜現場",
    "title": "清水寺、東大寺大佛殿",
    "price": "清水寺 ¥500；東大寺 ¥800／成人",
    "body": "各自在寺方售票處買票。可靠起見帶日圓現金。",
    "link": "東大寺官網",
    "url": "https://www.todaiji.or.jp/en/information/haikan/"
  },
  {
    "label": "1/2｜可選",
    "title": "道頓堀水上觀光船",
    "price": "¥2,000／成人，兩人 ¥4,000",
    "body": "太左衛門橋碼頭發當日票，部分班次可從營運方官網線上預訂。1/2 沒啟用周遊卡，搭船另付。",
    "link": "船公司與可預約班次",
    "url": "https://www.ipponmatsu.co.jp/cruise/tombori.html"
  },
  {
    "label": "1/3｜電子 QR",
    "title": "大阪周遊卡一日券",
    "price": "¥3,500／成人，兩人 ¥7,000",
    "body": "從 SURUTTO QRtto 購買。1/3 進第一個地鐵閘口前啟用並掃 QR；含大阪城天守與石垣館、HEP FIVE 摩天輪、通天閣一般展望台。通天閣到現場先換入場時段。",
    "link": "買大阪周遊卡",
    "url": "https://app.surutto-qrtto.com/tabs/home/merchandises?affiliate-id=HP1&keyword=OSAKA+AMAZING+PASS"
  },
  {
    "label": "1/3｜前一天網路預售",
    "title": "HARUKAS 300",
    "price": "預售 ¥1,980／成人，兩人 ¥3,960",
    "body": "最晚 1/2 從展望台票價頁的 WEB 前售入口買。一般當日票 ¥2,200。",
    "link": "HARUKAS 官方票價與購票",
    "url": "https://www.abenoharukas-300.jp/observatory/price.html"
  },
  {
    "label": "1/4｜先購指定日期",
    "title": "USJ 一日入園券",
    "price": "規劃預留 ¥10,000–11,000／成人",
    "body": "選 1/4 Studio Pass，入口售票處已停止售票。Express Pass 另購，核對有無任天堂園區指定入場。",
    "link": "USJ 官方購票入口",
    "url": "https://www.usj.co.jp/web/en/us/tickets"
  },
  {
    "label": "需要加購才操作",
    "title": "航空託運",
    "price": "按訂單與航段報價",
    "body": "需要一件 20 公斤時，在各航段訂單核對後加購。1/5 虎航 18:55 起飛，20 公斤網路加購最晚日本時間 14:55。",
    "link": "台灣虎航託運費用",
    "url": "https://www.tigerairtw.com/zh-TW/ready-to-go/fees"
  }
]

const lodgingCards = [
  {
    "label": "五晚同飯店",
    "title": "APA 大阪難波駅前タワー",
    "body": "12/31 入住、1/5 退房；大阪市浪速区湊町1-2-13。通常 15:00 入住、10:00 退房。"
  },
  {
    "label": "房型",
    "title": "2 位成人・1 間標準雙床房",
    "body": "全室禁菸、無景觀，兩張 110 公分單人床。按 2026/11/30 APA 官網的 55 週年不含早餐方案查價。"
  },
  {
    "label": "官網查價",
    "title": "五晚 ¥107,200／整間房",
    "body": "12/31 ¥40,800；1/1 ¥24,400；1/2 ¥15,600；1/3 ¥13,200；1/4 ¥13,200。訂房頁標示税込。是否另收住宿稅與最後價格看訂單。"
  },
  {
    "label": "舊 Booking",
    "title": "原頁記載 1/1–1/5、兩間房",
    "body": "這份查價是五晚一間雙床的新方案。若已有訂單，先確認可改房型或取消條件；分單可向 APA 詢問同房連住。"
  },
  {
    "label": "交通",
    "title": "JR 難波約 1 分",
    "body": "Metro なんば 30 號出口約 2 分；南海難波約 7–10 分；OCAT 約 1 分。"
  }
];

// Two adults. Keep the selected transport and admission separate from food.
const budgetDays = [
  { date: "12/31", place: "大阪", transit: 2900, entry: [4000, 4000], food: [5500, 10000], detail: "南海空港急行 ¥1,940＋地鐵 ¥960。梅田藍天大樓 ¥4,000。" },
  { date: "1/1", place: "京都", transit: 5480, entry: [1000, 1000], food: [6000, 10000], detail: "京阪券 ¥3,300＋大阪地鐵 ¥760＋JR ¥960＋市巴士 ¥460。清水寺 ¥1,000。" },
  { date: "1/2", place: "奈良", transit: 2720, entry: [1600, 1600], food: [5500, 9500], detail: "近鐵來回 ¥2,720。東大寺大佛殿 ¥1,600。" },
  { date: "1/3", place: "大阪周遊卡", transit: 0, entry: [10960, 10960], food: [6500, 9000], detail: "周遊卡 ¥7,000 含地鐵、大阪城、HEP FIVE 和通天閣一般展望台，另買 HARUKAS 前售 ¥3,960。" },
  { date: "1/4", place: "環球影城", transit: 1600, entry: [20000, 22000], food: [6500, 10000], detail: "阪神＋JR 來回 ¥1,600。USJ 一日票先預留，依 1/4 結帳價。" },
  { date: "1/5", place: "難波・關西機場", transit: 2820, entry: [0, 0], food: [3180, 6500], detail: "Rapi:t 數位票 ¥2,820，上午三站步行、免費入場。" }
];

const tripCosts = {
  lodging: 107200,
  // Google Flights quote and baggage estimate from Nov 30.
  airfare: 23230,
  yenToTwd: 0.2089
};

const yen = (value) => `¥${value.toLocaleString("en-US")}`;
const twd = (value) => `NT$${value.toLocaleString("en-US")}`;
const priceRange = ([low, high], format = yen) => low === high ? format(low) : `${format(low)}–${high.toLocaleString("en-US")}`;
const budgetRange = (field) => [0, 1].map((i) => budgetDays.reduce((sum, day) => sum + day[field][i], 0));

const nightList = [
  {
    "title": "12/31｜道頓堀、心齋橋與御堂筋",
    "type": "跨年主線",
    "hours": "御堂筋約 17:00–翌日 01:00",
    "price": "免費",
    "route": "APA ↔ 戎橋／道頓堀",
    "note": "靠步行回飯店；燈飾已公告，這一帶的正式倒數與實體煙火尚無公告。",
    "source": "https://www.pref.osaka.lg.jp/documents/140089/tenpusiryou1.pdf"
  },
  {
    "title": "1/2｜道頓堀夜船",
    "type": "奈良回程後",
    "hours": "目標 18:00–19:30，平常末班 21:00",
    "price": "兩人 ¥4,000",
    "route": "大阪難波 → 太左衛門橋",
    "note": "先看當天船位，航程約 20 分。營運方可能調整班次。",
    "source": "https://www.ipponmatsu.co.jp/cruise/tombori.html"
  },
  {
    "title": "1/2｜Namba Parks 冬季燈飾",
    "type": "夜景備案",
    "hours": "17:00–24:00",
    "price": "免費",
    "route": "法善寺橫丁 → 南海難波 → Namba Parks",
    "note": "回市區吃晚餐，接著看屋頂花園的光之瀑布。",
    "source": "https://www.nankai.co.jp/news/261030.html"
  },
  {
    "title": "1/3｜通天閣與新世界",
    "type": "周遊卡",
    "hours": "17:30 左右到場",
    "price": "一般展望台周遊卡涵蓋",
    "route": "HARUKAS 300 → 新世界",
    "note": "到場換時段票，逛新世界和ジャンジャン橫丁。",
    "source": "https://www.tsutenkaku.co.jp/annai/index.html"
  }
];

const foodList = [
  {
  "title": "12/31｜黑門三平・美國村／心齋橋午餐",
  "note": "黑門早餐兩人估 ¥2,000–4,000，挑明碼標價的握壽司或熟食。午餐吃章魚燒、咖哩，或到 PARCO B2F 霓虹食堂街，兩人估 ¥1,500–2,500。",
  "place": "黒門三平 黒門市場店"
},
  {
    "title": "12/31｜ぼてぢゅう本店 道頓堀",
    "note": "大阪燒或摩登燒，兩人估 ¥2,000–3,500。跨年晚餐抓 17:00 左右，先核對年末收單。",
    "place": "ぼてぢゅう本店 道頓堀"
  },
  {
    "title": "1/1｜稻荷壽司／湯豆腐",
    "note": "東山午餐，晚餐可回大阪，元旦核對各店營業。",
    "place": "祇園"
  },
  {
    "title": "1/2｜奈良柿葉壽司／茶粥",
    "note": "午餐選奈良公園或近鐵奈良周邊。",
    "place": "近鉄奈良駅"
  },
  {
    "title": "1/3｜八重勝串炸",
    "note": "點牛串、どて焼和當季炸物。兩人估 ¥4,000–6,000，現場候位；1/3 營業待確認。同巷串炸達摩ジャンジャン店可備用。",
    "place": "八重勝"
  },
  {
    "title": "燒肉吃到飽｜力丸 なんば湊町店",
    "note": "APA 附近，90 分標準 ¥3,718／人、含牛舌的高級方案 ¥4,378／人，每人另點一杯。店家列 12/31–1/2 休息，可選 1/3 當備選晚餐，與八重勝擇一。",
    "place": "焼肉力丸 なんば湊町店"
  },
  {
    "title": "1/5｜樂洛亭本店 160g 燒肉午餐",
    "note": "A 套餐 ¥1,430／人（肉 160g、飯、湯、配菜）。兩人 ¥2,860。午餐到 14:00 或售完；年始營業先電話確認。",
    "place": "楽洛亭 本店"
  }
];

const checklistItems = [
  {
    "id": "chk-gk050",
    "title": "核對兩段機票與託運",
    "detail": "12/30 深夜到桃園 T1；需要 20 公斤時兩段各自加購，虎航回程網路截止日本時間 1/5 14:55。"
  },
  {
    "id": "chk-apa-twin",
    "title": "確認 APA 五晚一間雙床",
    "detail": "12/31–1/5，核對兩張單人床與訂單金額。"
  },
  {
    "id": "chk-countdown",
    "title": "買 1/1 京阪券、1/3 大阪周遊卡",
    "detail": "用電子 QR；各自在使用日上車前啟用。"
  },
  {
    "id": "chk-harukas",
    "title": "買 1/3 HARUKAS 300 前售",
    "detail": "最晚 1/2 網路購買。"
  },
  {
    "id": "chk-usj",
    "title": "先買 1/4 USJ 入園券",
    "detail": "園區入口不售票，Express 視需求加購。"
  },
  {
    "id": "chk-rapit",
    "title": "預訂 1/5 Rapi:t（如搭特急）",
    "detail": "買數位整張票後選車次和座位；乘車日一個月前開賣。"
  }
]

const researchSources = [
{
  "type": "查價",
  "title": "12/31 捷星 GK050｜Google Flights",
  "takeaways": [
    "兩成人，02:30 班次",
    "NT$9,566 含稅票價參考"
  ],
  "url": "https://www.google.com/travel/flights?tfs=GhwSCjIwMjYtMTItMzEoAGoFEgNUUEVyBRIDS0lYQgIBAUgBmAEC&curr=TWD&hl=zh-TW&gl=TW"
},
{
  "type": "查價",
  "title": "1/5 台灣虎航 IT213｜Google Flights",
  "takeaways": [
    "兩成人，18:55 班次",
    "NT$11,679 含稅票價參考"
  ],
  "url": "https://www.google.com/travel/flights?tfs=GhwSCjIwMjctMDEtMDUoAGoFEgNLSVhyBRIDVFBFQgIBAUgBmAEC&curr=TWD&hl=zh-TW&gl=TW"
},
{
  "type": "官方",
  "title": "台灣虎航日本出發託運行李",
  "takeaways": [
    "選「日本出發」與 2026/10/25–2027/3/27",
    "訂票時加 20 kg ¥5,000"
  ],
  "url": "https://www.tigerairtw.com/zh-TW/ready-to-go/fees"
},
{
  "type": "官方",
  "title": "捷星託運行李說明",
  "takeaways": [
    "按預訂畫面收費，20 kg 掛在一位成人名下"
  ],
  "url": "https://www.jetstar.com/tw/zh/flights/baggage/checked-baggage"
},
{
  "type": "估價參考",
  "title": "捷星桃園－關西近日期行李費",
  "takeaways": [
    "近日期同航線 20 kg 約 NT$940，供預算試算"
  ],
  "url": "https://soar.com.tw/alerts/tpe-kix-gk-270101-4"
},
{
  "type": "官方",
  "title": "臺灣銀行日圓歷史匯率",
  "takeaways": [
    "2026/11/27 日圓即期賣出 0.2089，供預算換算"
  ],
  "url": "https://rate.bot.com.tw/xrt/quote/ltm/JPY"
},
{
  "type": "官方",
  "title": "關西機場 T1 鐵路站",
  "takeaways": [
    "T1 2F 連通橋、南海／JR 位置"
  ],
  "url": "https://www.kansai-airport.or.jp/en/access/to-airport/train"
},
{
  "type": "官方",
  "title": "南海機場路線",
  "takeaways": [
    "空港急行與 Rapi:t 車程、時刻"
  ],
  "url": "https://www.nankai.co.jp/en_railway/access-timetable"
},
{
  "type": "官方",
  "title": "南海 Rapi:t 數位票",
  "takeaways": [
    "¥1,410，購買後選車次與座位，QR 進出"
  ],
  "url": "https://www.nankai.co.jp/en_railway/ticket/rapit"
},
{
  "type": "官方",
  "title": "JR 西日本 IC 互通",
  "takeaways": [
    "Suica／ICOCA，全國相互利用區"
  ],
  "url": "https://www.westjr.co.jp/global/en/howto/icoca/area/"
},
{
  "type": "官方",
  "title": "京都市巴士 IC",
  "takeaways": [
    "206 均一運賃區可用 Suica"
  ],
  "url": "https://www.city.kyoto.lg.jp/kotsu/page/0000204851.html"
},
{
  "type": "官方",
  "title": "大阪周遊卡買法",
  "takeaways": [
    "QRtto 與啟用、地鐵驗票"
  ],
  "url": "https://osaka-amazing-pass.com/en/howto_guide.html"
},
{
  "type": "官方",
  "title": "USJ 入園票價日曆",
  "takeaways": [
    "1/4 C 級、選日期看實價"
  ],
  "url": "https://www.usj.co.jp/web/ja/jp/tickets/buy/price-calendar"
},
{
  "type": "官方",
  "title": "HEP FIVE 摩天輪",
  "takeaways": [
    "7F 櫃檯、當日運轉資訊"
  ],
  "url": "https://www.hepfive.jp/ferriswheel"
},
{
  "type": "官方",
  "title": "西海岸 Ruby’s 美國村｜女裝古著",
  "takeaways": [
    "店家列 11:00–20:00，只休元旦",
    "2026/12/31 縮時另以店家公告為準"
  ],
  "url": "https://nisikaigan.com/shop/"
},
{
  "type": "官方",
  "title": "TREFAC STYLE 美國村｜店鋪與樓層",
  "takeaways": [
    "官網列 11:00–20:00、休まず営業",
    "1F 女裝休閒與日系品牌，年末特別時間待查"
  ],
  "url": "https://www.tf-style.com/shop/541/"
},
{
  "type": "官方",
  "title": "STOPY 價格帶",
  "takeaways": [
    "JAM 介紹常見約 ¥1,000–3,000",
    "當天商品以現場標價為準"
  ],
  "url": "https://jamtrading.jp/blogs/?p=12037606"
},
{
  "type": "官方",
  "title": "梅田藍天大樓門票及營業時間",
  "takeaways": [
    "成人 ¥2,000",
    "常態 09:30–22:30"
  ],
  "url": "https://www.skybldg.co.jp/observatory/information/"
},
{
  "type": "官方",
  "title": "梅田藍天大樓交通",
  "takeaways": [
    "大阪 Metro 梅田站步行約 9 分"
  ],
  "url": "https://www.skybldg.co.jp/access/"
},
{
  "type": "官方",
  "title": "周遊卡｜梅田藍天大樓",
  "takeaways": [
    "展望台全年開館",
    "15:00 前憑卡入場，15:00 後九折"
  ],
  "url": "https://osaka-amazing-pass.com/en/service_free.html"
},
{
  "type": "官方",
  "title": "心齋橋 PARCO 年末年始",
  "takeaways": [
    "2026/12/31 全館 10:00–18:00",
    "B2F 11:00–18:00"
  ],
  "url": "https://shinsaibashi.parco.jp/pnews/detail/?id=35200"
},
{
  "type": "官方",
  "title": "STOPY 難波無人古著",
  "takeaways": [
    "24 小時、全年營業",
    "JR 難波站步行約 4 分"
  ],
  "url": "https://jamtrading.jp/f/shop-list/shop-29"
},
{
  "type": "官方",
  "title": "美國村商店會",
  "takeaways": [
    "三角公園、BIGSTEP 與街頭店"
  ],
  "url": "https://www.americamura.jp/member.html"
},
{
  "type": "官方",
  "title": "古着屋キャバレー",
  "takeaways": [
    "美國村復古女裝",
    "年末時段看店家公告"
  ],
  "url": "https://cabaret06.thebase.in/about"
},
{
  "type": "官方",
  "title": "南堀江 PALSTOCK",
  "takeaways": [
    "12/31 與 1/1 店休"
  ],
  "url": "https://palstock.jp/access/"
},
{
  "type": "資料",
  "title": "大阪觀光局 2026 關西機場出口調查",
  "takeaways": [
    "訪問率排名見第 57 頁",
    "道頓堀 68.1%、大阪城 59.0%、日本橋 37.0%"
  ],
  "url": "https://s3.ap-northeast-1.amazonaws.com/content.osaka-info.jp/downloads/2026/kixcyuukancyousa_2026.pdf#page=57"
},
{
  "type": "資料",
  "title": "APA 寄放行李",
  "takeaways": [
    "入住前可寄放",
    "個別規則依飯店"
  ],
  "url": "https://www.apahotel.com/articles/checkin-out/"
},
{
  "type": "資料",
  "title": "黑門三平 黑門市場店",
  "takeaways": [
    "常態 08:00 開門",
    "年末特別時間以分店為準"
  ],
  "url": "https://kuromon-sanpei.co.jp/company-2/business/shop/kuromonichibamise/"
},
{
  "type": "資料",
  "title": "大阪 Metro 運賃",
  "takeaways": [
    "心齋橋到梅田 ¥240／人",
    "梅田回難波 ¥240／人"
  ],
  "url": "https://subway.osakametro.co.jp/guide/libray/kusuuhyou/kusuuhyou20260401.pdf"
},
{
  "type": "資料",
  "title": "Grand Green Osaka 開園公告",
  "takeaways": [
    "2026/11/20 梅北森林開園",
    "1/3 梅田段有空可加"
  ],
  "url": "https://www.orix.co.jp/grp/company/newsroom/newsrelease/grp_pdf/261120_ORIXGJ.pdf"
},
{
  "type": "資料",
  "title": "八重勝 店家資訊",
  "takeaways": [
    "ジャンジャン橫丁",
    "06-6643-6332，年始前核對營業"
  ],
  "url": "https://www.mapple.net/spot/27000217/"
},
{
  "type": "資料",
  "title": "燒肉力丸官方菜單",
  "takeaways": [
    "90 分 ¥3,718／¥4,378",
    "另點一杯飲料"
  ],
  "url": "https://handafood.jp/menu/"
},
{
  "type": "資料",
  "title": "燒肉力丸 なんば湊町店",
  "takeaways": [
    "APA 附近",
    "12/31–1/2 店休"
  ],
  "url": "https://handafood.jp/store/"
},
{
  "type": "資料",
  "title": "樂洛亭本店店家午餐菜單",
  "takeaways": [
    "A 套餐 160g ¥1,430",
    "11:00–14:00 或售完"
  ],
  "url": "https://tabelog.com/osaka/A2701/A270202/27004130/dtlmenu/lunch/"
},
{
  "type": "資料",
  "title": "道具屋筋商店街",
  "takeaways": [
    "難波八阪神社獅子殿",
    "千日前採買"
  ],
  "url": "https://www.doguyasuji.or.jp/how-to-enjoy/"
},
{
  "type": "資料",
  "title": "大阪觀光局 日本橋電電城",
  "takeaways": [
    "模型、遊戲與電器店",
    "回程日步行"
  ],
  "url": "https://osaka-info.jp/experience/ja/osaka/spot/229"
},
{
  "type": "官方",
  "title": "京阪京都・大阪觀光一日券",
  "takeaways": [
    "¥1,650／人",
    "大阪地鐵及 JR 另付"
  ],
  "url": "https://www.keihan.co.jp/travel/tw/trains/passes-for-visitors-to-japan/kyoto-osaka.html"
},
{
  "type": "官方",
  "title": "京阪票券比較",
  "takeaways": [
    "含 Osaka Metro 版 ¥2,160"
  ],
  "url": "https://www.keihan.co.jp/travel/tw/trains/passes-for-visitors-to-japan/pass-comparison.html"
},
{
  "type": "官方",
  "title": "御堂筋跨年燈飾",
  "takeaways": [
    "12/31 點燈到翌日 01:00"
  ],
  "url": "https://www.pref.osaka.lg.jp/documents/140089/tenpusiryou1.pdf"
},
{
  "type": "官方",
  "title": "道頓堀遊船",
  "takeaways": [
    "成人 ¥2,000",
    "一般 11:00–21:00"
  ],
  "url": "https://www.ipponmatsu.co.jp/cruise/tombori.html"
},
{
  "type": "官方",
  "title": "道頓堀 PIRATES",
  "takeaways": [
    "同區遊船選項",
    "確認日期及訂位方式"
  ],
  "url": "https://pirates-of-osaka.com/plan/dotonboricruise/"
},
{
  "type": "官方",
  "title": "南海難波光旅",
  "takeaways": [
    "Namba Parks 燈飾與日期"
  ],
  "url": "https://www.nankai.co.jp/news/261030.html"
},
{
  "type": "官方",
  "title": "通天閣",
  "takeaways": [
    "元旦期間現金票與入場"
  ],
  "url": "https://www.tsutenkaku.co.jp/annai/index.html"
},
{
  "type": "官方",
  "title": "大阪周遊卡適用設施",
  "takeaways": [
    "大阪城、HEP FIVE、通天閣",
    "大阪今昔生活館暫停與御座船年假"
  ],
  "url": "https://osaka-amazing-pass.com/cht/service_free.html"
},
{
  "type": "官方",
  "title": "APA 標準雙床房",
  "takeaways": [
    "兩張單人床",
    "確認房型照片與設備"
  ],
  "url": "https://www.apahotel.com/resort/osaka-namba-ekimae-tower/guestroom/"
},
{
  "type": "官方",
  "title": "近鐵奈良線",
  "takeaways": [
    "大阪難波至近鐵奈良單程 ¥680"
  ],
  "url": "https://www.kintetsu.co.jp/railway/Dia/pdf/price_limited_express_e.pdf"
},
{
  "type": "官方",
  "title": "東大寺大佛殿",
  "takeaways": [
    "成人 ¥800"
  ],
  "url": "https://www.todaiji.or.jp/information/haikan/"
},
{
  "type": "官方",
  "title": "京都伏見稻荷交通",
  "takeaways": [
    "JR 稻荷站",
    "京阪伏見稻荷至祇園四條"
  ],
  "url": "https://ja.kyoto.travel/feature/traffic/access.php?id=8"
},
{
  "type": "官方",
  "title": "京都嵐山交通",
  "takeaways": [
    "嵯峨野線",
    "竹林和渡月橋"
  ],
  "url": "https://ja.kyoto.travel/feature/traffic/access.php?id=4"
},
{
  "type": "官方",
  "title": "清水寺",
  "takeaways": [
    "東山步行與拜觀資訊"
  ],
  "url": "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=267"
},
  { type: "航班", title: "台灣虎航冬季班表", takeaways: ["回程 IT213 關西 → 桃園"], url: "https://www.tigerairtw.com/ready-to-go/timetable" },
  { type: "住宿", title: "APA 難波駅前タワー", takeaways: ["湊町1-2-13", "15:00/10:00", "兩人一間雙床、五晚 ¥107,200（11/30 查價）"], url: "https://www.apahotel.com/resort/osaka-namba-ekimae-tower/calendar/" },
  { type: "官方", title: "Osaka Amazing Pass", takeaways: ["1 日 ¥3,500"], url: "https://osaka-amazing-pass.com/cht/info.html" },
  { type: "官方", title: "Harukas 300", takeaways: ["WEB ¥1,980／窗口 ¥2,200"], url: "https://www.abenoharukas-300.jp/observatory/ticket/" },
  { type: "官方", title: "南海電鐵", takeaways: ["Rapi:t／空港急行"], url: "https://www.nankai.co.jp/" },
  { type: "官方", title: "USJ", takeaways: ["票價日曆以官網為準"], url: "https://www.usj.co.jp/web/ja/jp" },
  { type: "參考", title: "使用者 Excel《大阪行》", takeaways: ["周遊卡動線", "黑門／大阪城／通天閣／Harukas", "京都京阪", "USJ"] },
  { type: "圖片", title: "Wikimedia Commons", takeaways: ["見 images/credits.json"], url: "https://commons.wikimedia.org/" }
];


const state = { activeDay: itinerary[0].id, activeFilter: "all", activeStopKey: null };

const $ = (selector) => document.querySelector(selector);
const elements = {
  dayTabs: $("#dayTabs"), daySummary: $("#daySummary"), timeline: $("#timeline"),
  detailTitle: $("#detailTitle"), detailMeta: $("#detailMeta"), detailTransit: $("#detailTransit"),
  detailBooking: $("#detailBooking"), detailNote: $("#detailNote"), detailActions: $("#detailActions"),
  sourceGrid: $("#sourceGrid"), checklist: $("#checklist"), tripNotes: $("#tripNotes"),
  downloadCalendar: $("#downloadCalendar"),
  routeGrid: $("#routeGrid"), ticketGrid: $("#ticketGrid"), lodgingGrid: $("#lodgingGrid"),
  budgetGrid: $("#budgetGrid"), foodGrid: $("#foodGrid"),
  nightGrid: $("#nightGrid")
};

function escapeHtml(value) {
  return String(value ?? "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}

function getActiveDay() { return itinerary.find((day) => day.id === state.activeDay) || itinerary[0]; }
function stopKey(dayId, index) { return `${dayId}-${index}`; }
function statusLabel(status) {
  return { confirmed: "已確定", verified: "已查資訊", needs: "需預約", tbd: "待訂", optional: "彈性", planned: "自估時間" }[status] || status;
}
function statusClass(status) {
  if (status === "confirmed" || status === "verified") return "booked";
  if (status === "needs" || status === "tbd") return "needs";
  return "risk";
}

function renderTabs() {
  elements.dayTabs.innerHTML = itinerary.map((day) => `
    <button class="day-tab ${day.id === state.activeDay ? "active" : ""}" type="button" role="tab" data-day="${day.id}">
      <strong>${day.date}</strong><small>${day.title.split("：")[0]}</small>
    </button>`).join("");
}

function renderTimeline() {
  const day = getActiveDay();
  const dailyBudget = budgetDays[itinerary.indexOf(day)];
  const filtered = day.stops.filter((stop) => state.activeFilter === "all" || stop.category === state.activeFilter);
  elements.daySummary.innerHTML = `
    <div><h3>${day.title}</h3><p>${day.summary}</p></div>
    <div class="day-stats">
      ${day.stats.map((s) => `<span class="stat-pill">${s}</span>`).join("")}
      <span class="stat-pill">車資 ${dailyBudget.transit ? yen(dailyBudget.transit) : "含周遊卡"}／兩人</span>
      <span class="stat-pill">門票 ${priceRange(dailyBudget.entry)}／兩人</span>
      <span class="stat-pill">餐費估 ${priceRange(dailyBudget.food)}／兩人</span>
    </div>`;
  if (!filtered.length) {
    elements.timeline.innerHTML = `<p class="empty-state">這一天沒有符合此分類的行程點。</p>`;
    return;
  }
  elements.timeline.innerHTML = filtered.map((stop) => {
    const idx = day.stops.indexOf(stop);
    const key = stopKey(day.id, idx);
    return `
      <article class="timeline-item">
        <div class="time-block">${stop.time}</div>
        <button class="stop-card ${state.activeStopKey === key ? "active" : ""}" type="button" data-stop="${key}">
          ${stop.image ? `<img class="stop-thumb" src="${stop.image}" alt="${escapeHtml(stop.title)}" loading="lazy" onerror="this.remove()" />` : ""}
          <h4>${stop.title}</h4>
          <p>${stop.description}</p>
          <div class="meta-grid">
            <span>路線：${stop.route}</span><span>估時：${stop.eta}</span><span>價格：${stop.price}</span>
          </div>
          ${stop.transit && stop.transit !== "—" ? `<p class="stop-transit"><strong>怎麼走</strong> ${escapeHtml(stop.transit)}</p>` : ""}
          <div class="tag-row">
            <span class="tag ${statusClass(stop.status)}">${statusLabel(stop.status)}</span>
            ${(stop.tags || []).map((t) => `<span class="tag">${t}</span>`).join("")}
          </div>
        </button>
      </article>`;
  }).join("");
  if (!state.activeStopKey || !document.querySelector(`[data-stop="${state.activeStopKey}"]`)) {
    state.activeStopKey = stopKey(day.id, day.stops.indexOf(filtered[0]));
  }
}

function renderInspector() {
  const day = getActiveDay();
  const [, indexText] = (state.activeStopKey || stopKey(day.id, 0)).split("-");
  const stop = day.stops[Number(indexText)] || day.stops[0];
  if (!stop) return;
  elements.detailTitle.textContent = stop.title;
  elements.detailMeta.textContent = `${day.date} ${stop.time} · ${statusLabel(stop.status)} · ${stop.eta} · ${stop.price}`;
  elements.detailTransit.textContent = stop.transit;
  elements.detailBooking.textContent = stop.booking;
  elements.detailNote.textContent = stop.note;
  const href = stop.mapUrl || mapUrl(stop.place || stop.title);
  elements.detailActions.innerHTML = `
    <a class="button primary" href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer">Google 地圖</a>
    <a class="button" href="#tickets">票券與預約</a>`;
}

function renderCardGrid(target, items, template) {
  if (!target) return;
  target.innerHTML = items.map(template).join("");
}

function renderSources() {
  renderCardGrid(elements.sourceGrid, researchSources, (s) => `
    <article class="source-card">
      <span class="source-type">${s.type}</span>
      <h3>${s.title}</h3>
      <ul>${s.takeaways.map((t) => `<li>${t}</li>`).join("")}</ul>
      ${s.url ? `<a href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer">開啟來源</a>` : ""}
    </article>`);
}

function escapeIcsText(value) {
  return String(value).replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/,/g, "\\,").replace(/;/g, "\\;");
}
function foldIcsLine(line) {
  const chunks = [];
  let rest = line;
  while (rest.length > 72) { chunks.push(rest.slice(0, 72)); rest = ` ${rest.slice(72)}`; }
  chunks.push(rest);
  return chunks.join("\r\n");
}
function formatIcsTimestamp(date = new Date()) {
  return date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
}
function buildCalendarFile() {
  const stamp = formatIcsTimestamp();
  const lines = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//AIBO2//Japan 2026-27 Pack//ZH-TW",
    "CALSCALE:GREGORIAN", "METHOD:PUBLISH", "X-WR-CALNAME:日本跨年 6 日提醒", "X-WR-TIMEZONE:Asia/Tokyo"
  ];
  calendarReminders.forEach((ev) => {
    lines.push(
      "BEGIN:VEVENT", `UID:${ev.id}@aibo2-japan-2026-27`, `DTSTAMP:${stamp}`,
      `DTSTART;TZID=Asia/Tokyo:${ev.start}`, `DTEND;TZID=Asia/Tokyo:${ev.end}`,
      `SUMMARY:${escapeIcsText(ev.title)}`, `LOCATION:${escapeIcsText(ev.location)}`,
      `DESCRIPTION:${escapeIcsText(ev.description)}`
    );
    ev.alarms.forEach((m) => lines.push("BEGIN:VALARM", "ACTION:DISPLAY", `DESCRIPTION:${escapeIcsText(ev.title)}`, `TRIGGER:-PT${m}M`, "END:VALARM"));
    lines.push("END:VEVENT");
  });
  lines.push("END:VCALENDAR");
  return `${lines.map(foldIcsLine).join("\r\n")}\r\n`;
}

function downloadCalendar() {
  const blob = new Blob([buildCalendarFile()], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "japan-2026-27-pack.ics";
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function renderRouteGrid() {
  renderCardGrid(elements.routeGrid, routeCards, (item) => `
    <article class="info-card">
      <h3>${item.title}</h3>
      <p><strong>${item.price}</strong></p>
      <p>${item.route}</p>
      <p>${item.eta}</p>
      <small>${item.note}</small>
      ${item.url ? `<div class="card-actions"><a class="button" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(item.link)}</a></div>` : ""}
    </article>`);
}

function renderTicketGrid() {
  renderCardGrid(elements.ticketGrid, ticketCards, (item) => `
    <article class="info-card">
      <span class="source-type">${item.label}</span>
      <h3>${item.title}</h3>
      <p><strong>${item.price}</strong></p>
      <p>${item.body}</p>
      ${item.url ? `<div class="card-actions"><a class="button" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(item.link)}</a></div>` : ""}
    </article>`);
}

function renderLodgingGrid() {
  renderCardGrid(elements.lodgingGrid, lodgingCards, (item) => `
    <article class="info-card">
      <span class="source-type">${item.label}</span>
      <h3>${item.title}</h3>
      <p>${item.body}</p>
    </article>`);
}

function renderBudgetGrid() {
  const transit = budgetDays.reduce((sum, day) => sum + day.transit, 0);
  const entries = budgetRange("entry");
  const meals = budgetRange("food");
  const toTwd = (amount) => Math.round(amount * tripCosts.yenToTwd);
  const withoutMeals = entries.map((entry) => transit + entry + tripCosts.lodging);
  const excludingMeals = withoutMeals.map((amount) => toTwd(amount) + tripCosts.airfare);
  const total = withoutMeals.map((amount, i) => toTwd(amount + meals[i]) + tripCosts.airfare);

  const card = (title, cost, detail, featured = false) => `
    <article class="info-card${featured ? " dark" : ""}">
      <h3>${title}</h3>
      <div class="money-line"><strong>${cost}</strong></div>
      <p>${detail}</p>
    </article>`;

  elements.budgetGrid.innerHTML = `
    <h3 class="budget-heading">交通、門票、機票與住宿</h3>
    <div class="budget-grid">
      ${card("車票", yen(transit), "按主選路線。1/3 地鐵已含在大阪周遊卡。")}
      ${card("門票與大阪周遊卡", priceRange(entries), "含 1/3 周遊卡 ¥7,000。USJ 入園票保留購票前的估價區間。")}
      ${card("機票與託運", twd(tripCosts.airfare), "11/30 查價估算。去程 GK050 約 NT$10,506、回程 IT213 約 NT$12,724，兩段各一件 20 kg。兩人含稅票價共 NT$21,245，捷星行李暫列 NT$940，虎航官網預購為 ¥5,000。")}
      ${card("APA 五晚雙床房", yen(tripCosts.lodging), "11/30 官網查價，依住宿訂單與住宿稅為準。")}
      ${card("不含餐費小計", priceRange(excludingMeals, twd), `含上述四項。日本當地部分為 ${priceRange(withoutMeals)}，再加機票與託運。`)}
    </div>
    <h3 class="budget-heading">餐費與全程合計</h3>
    <div class="budget-grid">
      ${card("餐費估算", priceRange(meals), `六天兩人約 ${priceRange(meals.map(toTwd), twd)}，可依實際用餐調整。`)}
      ${card("含餐費全程合計", priceRange(total, twd), "換算以 1 JPY＝0.2089 TWD（臺灣銀行 11/27 日圓即期賣出）。刷卡匯差、可能另收的住宿稅、夜船、快速通關與購物另計。", true)}
    </div>
    <h3 class="budget-heading">每日明細（日圓，兩人）</h3>
    <div class="budget-grid budget-day-grid">
      ${budgetDays.map((day) => `
        <article class="info-card">
          <h4>${day.date}｜${day.place}</h4>
          <dl class="budget-day-lines">
            <div><dt>車票</dt><dd>${day.transit ? yen(day.transit) : "含周遊卡"}</dd></div>
            <div><dt>門票</dt><dd>${priceRange(day.entry)}</dd></div>
            <div><dt>餐費估算</dt><dd>${priceRange(day.food)}</dd></div>
          </dl>
          <p>${day.detail}</p>
        </article>`).join("")}
    </div>
    <p class="budget-options">改搭車的差額（兩人） 12/31 改 Rapi:t 數位票加 ¥880、買一般票加 ¥1,400。1/5 改一般 Rapi:t 加 ¥520、改空港急行省 ¥880。道頓堀夜船自費加 ¥4,000。</p>`;
}

function renderFoodGrid() {
  renderCardGrid(elements.foodGrid, foodList, (item) => `
    <article class="info-card">
      <h3>${item.title}</h3>
      <p>${item.note}</p>
      ${item.place ? `<div class="card-actions"><a href="${escapeHtml(mapUrl(item.place))}" target="_blank" rel="noopener noreferrer">Google 地圖</a></div>` : ""}
    </article>`);
}

function renderNightGrid() {
  renderCardGrid(elements.nightGrid, nightList, (item) => `
    <article class="info-card dark">
      <h3>${item.title}</h3>
      <p>${item.type} · ${item.hours}</p>
      <p><strong>${item.price}</strong></p>
      <span>${item.route}</span>
      <small>${item.note}</small>
    </article>`);
}

const LS = { check: "japan2627Checklist", notes: "japan2627TripNotes" };

function renderChecklist() {
  const saved = JSON.parse(localStorage.getItem(LS.check) || "{}");
  elements.checklist.innerHTML = checklistItems.map((item) => `
    <label class="check-item">
      <input type="checkbox" data-check="${item.id}" ${saved[item.id] ? "checked" : ""} />
      <span><strong>${item.title}</strong><span>${item.detail}</span></span>
    </label>`).join("");
}

function saveChecklist(event) {
  const cb = event.target.closest("[data-check]");
  if (!cb) return;
  const saved = JSON.parse(localStorage.getItem(LS.check) || "{}");
  saved[cb.dataset.check] = cb.checked;
  localStorage.setItem(LS.check, JSON.stringify(saved));
}

function hydrateNotes() {
  elements.tripNotes.value = localStorage.getItem(LS.notes) || "";
  elements.tripNotes.addEventListener("input", () => localStorage.setItem(LS.notes, elements.tripNotes.value));
}

function revealInspector() {
  if (!window.matchMedia("(max-width: 680px)").matches) return;
  document.querySelector(".inspector")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function bindEvents() {
  elements.dayTabs.addEventListener("click", (event) => {
    const button = event.target.closest("[data-day]");
    if (!button) return;
    state.activeDay = button.dataset.day;
    state.activeStopKey = null;
    render();
  });
  document.querySelectorAll("[data-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll("[data-filter]").forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      state.activeFilter = button.dataset.filter;
      state.activeStopKey = null;
      renderTimeline();
      renderInspector();
    });
  });
  elements.timeline.addEventListener("click", (event) => {
    const button = event.target.closest("[data-stop]");
    if (!button) return;
    state.activeStopKey = button.dataset.stop;
    renderTimeline();
    renderInspector();
    revealInspector();
  });
  elements.checklist.addEventListener("change", saveChecklist);
  elements.downloadCalendar.addEventListener("click", downloadCalendar);
}

function initFoldSections() {
  const folds = [...document.querySelectorAll(".fold-section")];
  const desktop = window.matchMedia("(min-width: 681px)");
  const applyDefault = () => folds.forEach((el) => {
    if (el.dataset.alwaysOpen === "true") { el.open = true; return; }
    el.open = desktop.matches && el.dataset.mobileOnly !== "true";
  });
  applyDefault();
  desktop.addEventListener("change", applyDefault);
  document.getElementById("expandAllFolds")?.addEventListener("click", () => folds.forEach((el) => { el.open = true; }));
  document.getElementById("collapseAllFolds")?.addEventListener("click", () => folds.forEach((el) => {
    if (el.dataset.alwaysOpen !== "true") el.open = false;
  }));
}

function initNavHighlight() {
  const ids = ["overview", "prep-briefing", "itinerary", "tickets", "routes", "lodging", "budget", "food", "night", "sources"];
  const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);
  const navLinks = [...document.querySelectorAll(".nav-links a, .mobile-quick-nav a")];
  const setActive = () => {
    let current = ids[0];
    const offset = window.innerWidth <= 680 ? 120 : 80;
    sections.forEach((s) => { if (window.scrollY >= s.offsetTop - offset) current = s.id; });
    navLinks.forEach((link) => link.classList.toggle("is-active", link.getAttribute("href")?.slice(1) === current));
  };
  window.addEventListener("scroll", setActive, { passive: true });
  setActive();
}

function render() {
  renderTabs();
  renderTimeline();
  renderInspector();
}

function boot() {
  renderChecklist();
  hydrateNotes();
  renderRouteGrid();
  renderTicketGrid();
  renderLodgingGrid();
  renderBudgetGrid();
  renderFoodGrid();
  renderNightGrid();
  renderSources();
  bindEvents();
  initFoldSections();
  initNavHighlight();
  render();
}

boot();
