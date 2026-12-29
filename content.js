/* =========================================================
   SEITO-RYŪ CONTENT
   Engi — English Canonical · Editorial Redline 17.4

   CANONICAL MODEL
   ENGLISH IS CANONICAL.
   Japanese follows the English narrative without adding
   independent narrative material.

   EDITORIAL CONVENTIONS
   - Extended teaching is presented as unquoted prose.
   - Direct exchanges retain dialogue quotation marks.
   - Embedded quotations retain their quotation marks.
   - Japanese uses 、 and 。 with compact paragraph breaks.
   - Japanese narration uses one-character indentation.
   - No blank spacer paragraphs.
   - 結び = musubi (joining and cultivation).
   - 産び = Musubi (divine generativity).
   - 気結び = Ki musubi; 合気産び = Aiki Musubi.
   - 実結び = Mi musubi; 実産び = Mi Musubi.
   - 実り = Minori, the encompassing category of fruition.

   Redline 6.4 rejected; no new annotation in Campaign.
   Later philosophical developments belong in Founding Days.
   Optional historicalNote data is separate from the narrative;
   displaying it as an expandable note requires renderer support.
   Layout and reveal behavior belong in index.html / styles.css.
   ========================================================= */

/* =========================================================
   AIKI IMPRINT DATA
   ========================================================= */

const aikiSeals = {
  KAMAE: { jp: "構え", romaji: "KAMAE", gloss: "READINESS / POSITION" },
  "MA-AI": { jp: "間合い", romaji: "MA-AI", gloss: "INTERVAL / RELATIONSHIP" },
  SEN: { jp: "先", romaji: "SEN", gloss: "INITIATIVE" },
  "TAI-SABAKI": { jp: "体捌き", romaji: "TAI-SABAKI", gloss: "BODY REPOSITIONING" },
  IRIMI: { jp: "入身", romaji: "IRIMI", gloss: "ENTRY" },
  SHIKAKU: { jp: "死角", romaji: "SHIKAKU", gloss: "DEAD ANGLE / POSITION OF ADVANTAGE" },
  ATEMI: { jp: "当身", romaji: "ATEMI", gloss: "DISRUPTIVE STRIKE" },
  KUZUSHI: { jp: "崩し", romaji: "KUZUSHI", gloss: "BREAKING STRUCTURE" },
  WAZA: { jp: "技", romaji: "WAZA", gloss: "TECHNIQUE / ARISING ACTION" },
  NAGE: { jp: "投げ", romaji: "NAGE", gloss: "THROW / DISPLACEMENT" }
};

/* =========================================================
   SECTIONS
   ========================================================= */

const sections = [

/* =========================================================
   ENGI
   ========================================================= */
{
  jpTitle: "聖都流縁起",
  enTitle: "Seito-ryū Engi — The Founding Lore",
  jp: `
　聖都流は、二〇二六年にサウスカロライナ州チャールストンで創設された武道流派であり、現在、創流期にある。創流の主題は合気産び†と、その武における表現である合気産びの武†である。柔術と合気道に受け継がれてきた形を通して、これらを探究する。本流はホーリー・シティ・ソサエティの庇護のもとに創設され、その名「聖都」は同会に由来する。
　† 聖都流による造語、チャールストン、二〇二六年。
  `,
  en: [
    { text: "Seito-ryū is a martial school in formation, established in Charleston, South Carolina, in 2026. Its founding subject is Aiki Musubi, 合気産び†, and its martial expression, Aiki Musubi no Bu, 合気産びの武†, studied through the inherited forms of Jūjutsu and Aikidō. It was established under the patronage of the Holy City Society, from which the name Seito, 聖都, meaning “Holy City,” is taken." },
    { class: "attribution", text: "† Coined by Seito-ryū · Charleston · 2026" }
  ]
},

/* =========================================================
   SEPTEMBER 10
   ========================================================= */
{
  jpTitle: "二〇二六年九月十日",
  enTitle: "nobody, somewhere",
  jp: `
　始まりは、ごく普通の理由からだった。私はもう一度稽古をしたかった。かつて学んだ合気武道を取り戻したかった。古い本を引っぱり出した。記憶が戻るにつれ、自分がどう稽古したいのか、どう稽古する必要があるのかを考え始めた。そんなふうに稽古できる場所はどこにあるのだろう。自分が新たな流派の創設を考えるようになるとは思っていなかった。
　それまで、はっきりさせる必要のなかった問いが一つあった。もし自分が稽古の場を立ち上げるのなら、私が受け継ごうとしている系譜とは、正確には何なのか。
　よく知られている経緯なら、私も知っていた。植芝盛平は武田惣角に学び、その惣角の背後には、大東流がさらに古い源氏の継承に連なるという主張があった。それらの古い名は以前から耳にしていたが、互いにどうつながっているのか、よく分かっていなかった。その週、初めてそのことを本気で知りたいと思った。
　祈りを捧げていると、その問いが再び浮かんできた。中世の源氏に遡るとされる武術が、どのようにして惣角がやがて植芝に教える大東流になったのか。
　ほとんどの人はもう帰っていた。私は残っていた。しばらくして、一人の老人も残っていることに気づいた。それまでも目には入っていたが、気に留めてはいなかった。ただ静かにそこにいて、特に急いで行く場所などないように見えた。
　やがて彼はこちらを見て、どこから来たのか、何を考えているのかと尋ねた。
「サウスカロライナ州のチャールストンです。ええと、系譜のことを」と私は言った。「合気道をご存じですか。どこで稽古するか考えているところなんです」
「ホーリー・シティか。ずいぶん昔に行ったことがあるよ。グレースと呼ばれていた、あの細い銀色の橋を覚えている……」
　彼は少し間を置いた。
「新羅三郎源義光については、どれほど知っているかね」
「えっ！？　名前は知っています」と私は言った。「それ以上は、あまり」
「そこが古い柔術の継承の始まりだ。大東流という名さえ、伝承では大東三郎として記憶される義光に遡る。だが、それは物語の半分にすぎない」
　私がそれを知らないことを、彼は少し面白がっているようだった。
「それがね……もう少し後のことだ……源平合戦の頃……」
  `,
  en: [
    { text: "It began for ordinary reasons. I wanted to train again, to regain what I knew of Aiki Budo. I got out the old books. As things came back to me, I began to consider how I wanted to train, how I needed to train. Where could I train like that? I had not expected to find myself contemplating the founding of a new school." },
    { text: "There was one question I had never really needed to settle. If I was going to establish a practice, what exactly was the lineage I was seeking to inherit?" },
    { text: "I knew the familiar part. Morihei Ueshiba studied under Takeda Sōkaku, and behind Sōkaku stood Daitō-ryū’s claim to a much older Minamoto inheritance. I had heard those ancient names before, but had never quite understood how they belonged together. That week, for the first time, I became genuinely curious." },
    { text: "I was at prayers when the question returned. How had an art said to descend from the medieval Minamoto become the Daitō-ryū that Sōkaku eventually taught to Ueshiba?" },
    { text: "Most of the people had left. I stayed behind. After a while, I realized that an elderly man had stayed behind too. I had noticed him earlier without really noticing him. He was simply there, quiet, as though there were nowhere in particular he needed to be." },
    { text: "Eventually, he looked over and asked where I was from and what was on my mind." },
    { text: "“Charleston, South Carolina. Uh, lineage,” I said. “Do you know Aikidō? I’m thinking about where to train.”" },
    { text: "“The Holy City? I was there many years ago. I remember that narrow silver bridge they called Grace…”" },
    { text: "He paused for a moment." },
    { text: "“How much do you know about Shinra Saburō Minamoto no Yoshimitsu?”" },
    { text: "“What? I know the name,” I said. “Not much more than that.”" },
    { text: "“That is where the old jūjutsu inheritance begins. Even the name Daitō-ryū is traditionally traced to Yoshimitsu, remembered as Daitō Saburō. But that is only one half of the story.”" },
    { text: "He seemed amused that I did not know this." },
    { text: "“You see… it was a bit later… during the Genpei War…”" }
  ]
},

/* =========================================================
   YOSHIMITSU
   ========================================================= */
{
  jpTitle: "義光と武の継承",
  enTitle: "Yoshimitsu and the Martial Inheritance",
  jp: `
　合気が一つの武術の名として考えられるよりずっと前から、源氏はすでに殺傷力の高い武の継承を持っていた。源義光は、その源流に連なる人物だ。彼から、打つこと、組むこと、関節を制すること、自らの均衡を保ち、相手の均衡を奪う方法が伝わった。そうした方法は彼の子孫を通じて甲斐源氏へ、そしてその中の武田家へと伝わっていった。伝承によれば、そこに、後に大東流となる柔術の基礎があった。
　義光から三代後、もう一つの教えが源氏の世界へ入ってきた。それは戦場から来たのではない。山から来たのだ……。
  `,
  en: [
    { text: "Long before anyone thought of Aiki as the name of an art, the Minamoto already possessed a lethal martial inheritance. Minamoto no Yoshimitsu stood near its beginning. From him came methods of striking, grappling, controlling a joint, keeping one’s balance, and taking another’s. Those methods passed through his descendants into the Kai-Genji, and among them into the house of Takeda. There, according to tradition, lay the foundations of the jūjutsu that would become Daitō-ryū." },
    { text: "Three generations after Yoshimitsu, another teaching entered the Minamoto world. It did not come from a battlefield. It came from a mountain…" }
  ]
},

/* =========================================================
   KURAMA
   ========================================================= */
{
  jpTitle: "鞍馬と法",
  enTitle: "Kurama",
  jp: `
　それから彼は、名門に生まれた牛若丸という少年の話をしてくれた。父は殺され、家は没落し、まだ幼いうちに都の北にある鞍馬山へ送られた。
　そこで少年は、鞍馬の大天狗であり、虎の巻の守り手である鬼一法眼の教えを受けた……。
　その巻は、武術の技の目録よりも深いものを教えた。物事を正しく秩序づける法である。
　結び（むすび）とは、物事を結びつける働きである。そして産び（むすび）とは、それらが調和して結びつくことで新たなものを生み出す神聖な働きである。
　その教えは、簡潔な言葉で表された。『法に従って見よ。そうすれば、ふさわしい働きは自ら現れる』
　少年は十六歳頃に鞍馬を離れ、北の平泉へ向かった。そこで藤原秀衡の庇護のもと、六年間を過ごした。聖なる山で教えを受けるのと、稽古をし、退屈を覚え、誇りを抱き、歳を重ねてゆく日々の中で、その教えを保ち続けるのとでは、わけが違う。少年は比類なき武人へと成長した。
　そして一一八〇年、分かれていた源氏の諸家は戦によって結集していった……。若者は平泉から南へ向かい、兄の頼朝に加わった。その頃には、もう別の名を持っていた……。
　源義経。
  `,
  en: [
    { text: "Then he told me of a boy of noble birth called Ushiwakamaru. His father had been killed, his house had fallen, and while still young he was sent to Mount Kurama, north of the capital." },
    { text: "There the boy came under the instruction of the Great Tengu of Kurama, Kiichi Hōgen, keeper of the 虎の巻, the Tora no Maki scroll…" },
    { text: "The scroll taught something deeper than a catalogue of martial techniques: the Law by which things are rightly ordered." },
    { text: "There is 結び, musubi, the joining of things. And there is 産び, Musubi, the sacred working by which their harmonious union brings forth something new." },
    { text: "The teaching was expressed in a simple maxim: ‘See according to the Law, and the appropriate action will reveal itself.’" },
    { text: "At about sixteen, the boy left Kurama and went north to Hiraizumi, where he spent six years under the protection of Fujiwara no Hidehira. It is one thing to receive a teaching on a sacred mountain. It is another to carry it through ordinary days, through training, boredom, pride, and growing older. The boy became a peerless warrior." },
    { text: "Then, in 1180, the divided Minamoto houses were drawn together by war… and the young man rode south from Hiraizumi to join his elder brother Yoritomo. By then he had another name…" },
    { text: "Minamoto no Yoshitsune." }
  ]
},

/* =========================================================
   YOSHITSUNE LEARNS TO SEE
   ========================================================= */
{
  jpTitle: "義経は見ることを学ぶ",
  enTitle: "Yoshitsune Learns to See",
  jp: `
　義経が伝説となったのは、他の者には見えない可能性を見たからだ。地形は機会になる。敵の予測は弱点になる。不可能だと思われていた道こそ、まさに進む価値のある道となる。そして関係そのものを変えられるなら、力に必ずしも正面から対抗する必要はない。
　これは単なる戦略ではなかった。鞍馬で出会った生成の理の武における表現、すなわち産びの武だった。義経は、あらかじめ定められた答えに縛られることはなかった。眼前にあるものの先に、そこから何が生まれ得るのかを見ることを学んでいた。法に従って見よ。そうすれば、ふさわしい働きは自ら現れる。
　後世の人々は、義経を単なる剣士としてではなく、完全な武人の像として記憶することになる。馬と弓、刃と組討、戦略と指揮、地形、欺き、時機、そして人を治めること。無数の家と流派が、その継承の一部を運ぶことになる。残ったものもあれば、他の伝統へ溶け込んだものもあり、完全に消えたものもある。
　その人々について語る彼の口ぶりには、どこか不思議な親しみがあった。
  `,
  en: [
    { text: "Yoshitsune became legendary because he saw possibilities others did not. Terrain becomes opportunity. Enemy expectation becomes vulnerability. The route believed impossible becomes precisely the route worth taking, and force need not always be opposed if the relationship itself can be changed." },
    { text: "This was not merely strategy. It was Musubi no Bu, 産びの武, the martial expression of the generative principle he had encountered at Kurama. Yoshitsune’s choices were not confined to predetermined answers. He had learned to see beyond what was before him, to what might arise from it. See according to the Law, and the appropriate action will reveal itself." },
    { text: "Later generations would remember Yoshitsune not merely as a swordsman, but as an image of the complete warrior: horse and bow, blade and grappling, strategy and command, terrain, deception, timing, and the governance of men. Countless houses and ryūha would carry pieces of that inheritance. Some endured. Some merged into other traditions. Some disappeared entirely." },
    { text: "There was a peculiar familiarity about the way he spoke of these men." }
  ]
},

/* =========================================================
   CAMPAIGN
   ========================================================= */
{
  jpTitle: "戦陣による伝承",
  enTitle: "Campaign as Transmission",
  jp: `
　義経は源氏の武人や指揮官たちと、戦という坩堝の中で暮らし、ともに軍を進めた。彼らは計画し、稽古し、戦い、適応し、生き残り、そしてまた戦った。指揮官は互いに学び、諸家に伝わる技法が戦場と稽古の場で交わった。失敗には代償があった。功を奏したものは記憶され、磨かれ、伝えられた。
　源氏の軍勢そのものが、生きた伝承の場となった。
　義経は、その見方に基づいて行動することを身につけていた。他の者たちも彼とともに行動した。彼の直弟子たちは、最小編成の規模にちなみ、『殊なる勇士七十余騎』と呼ばれた。実際にはさらに多かったことだろう。そして彼の近しい内輪は、源氏の指揮官である十二人の『相従ふ輩』から成っていた。
　四年間、戦陣が彼らの試験場だった。
　そして一ノ谷が来た。
  `,
  en: [
    { text: "Yoshitsune lived and campaigned with the warriors and commanders of the Minamoto inside the crucible of war. They planned, trained, fought, adapted, survived, and fought again. Commanders learned from commanders; methods belonging to different houses met in the field and in practice. What failed carried consequences. What worked was remembered, refined, and passed on." },
    { text: "The Minamoto host itself became the living ground of transmission." },
    { text: "Yoshitsune had learned to operate from that way of seeing. Others operated with him. His direct students were called the 殊なる勇士七十余騎, kotonaru yūshi nanajū-yoki, the Seventy-odd Distinguished Warriors, from the size of their minimum formation, though there were doubtless more. His close inner circle consisted of twelve 相従ふ輩, aishitagau yakara, the Minamoto commanders." },
    { text: "For four years, campaign had been their testing ground." },
    { text: "Then came Ichi-no-Tani." }
  ]
},

/* =========================================================
   ICHI-NO-TANI
   ========================================================= */
{
  jpTitle: "一ノ谷",
  enTitle: "Ichi-no-Tani",
  jp: `
　平氏は海と山にはさまれた強固な陣を占めている。その防御は、軍勢が来ると予想される進路へ向けられている。海岸は戦場を狭める。道は監視できる。背後には山が城壁のように立ち上がる。
　源範頼は正面の主力を受け持つ。義経は後方を受け持つ。
　その下に相従ふ輩がいる。
　範頼の側には、七人の名が記されている。
　武田信義、加賀美遠光とその子の小笠原長清、一条忠頼、板垣兼信、武田有義、そして石和信光。
　義経の側には、五人の名が記されている。
　安田義定、田代信綱、大内惟義、中原親能、そして佐原十郎義連。一説には三浦義連ともいう。
　眼前にあるのは一ノ谷。海、道、山、そして敵の戦力。それらが合わさって、両軍の間にある現実を定めている。険しい背後の地形は、騎馬による侵入を不可能にしているように見える。平氏にとって、背後は山に守られている。
　源氏は正面の進路で交戦を始める。平氏は予想していたものを見て、当然そのように応じる。兵は持ち場へ走る。弓は向きを変える。槍が集まる。注意は狭まっていく。
　だが義経は、平氏が用意した戦場を受け入れない。彼らの防御が除外していた可能性に働きかけることで、先を取る。山そのものが進路になる。
　十二人の相従ふ輩のうち五人には、来る戦いでそれぞれ個別の役割が与えられた。板垣兼信と武田有義は、正面の甲斐源氏の指揮に残る。安田義定は後方の指揮を保つ。大内惟義と中原親能は、幕僚として義経の側に残る。七人が残る。
　それぞれが九騎の騎馬兵を伴う。十騎ずつ七組……七十余騎が義経の周囲に集う。古い記録は彼らを『殊なる勇士七十余騎』と記憶する。
　源氏軍は、正面の線へただ兵力を足すだけではない。義経と田代信綱は、準備された防御を回り込む運動を構想する。
　寅の刻！　虎の刻だ。義経と七十余騎は鵯越へ向かう。彼らは崖際へ出る。斜面は急だ。鎧は重い。だが、馬は勇敢な動物だ。
　そこで彼らは馬を進める。
　騎馬の分遣隊は、平氏が通行不能とみなしていた背後の進路を突破し、防御空間へ後方から侵入する。
　これで戦場の優位を得た。義経の軍勢は平氏の後背を見下ろす高所に陣取り、そこからの攻撃に対して平氏は無防備である。
　下では、源氏による正面への圧力が続いている。そこへ背後が爆発する。叫び。騎馬。そこにはあり得ないはずだった攻撃。突然の襲撃が防御体系全体に衝撃を与える。兵たちは、正面から危険が迫り続ける中で、背後にも応じなければならない。
　注意は分かれる。安全だった背後は、もう安全ではない。結束が崩れる。防御はその一体性を失う。
　義経は崩れた平氏の隊形へ攻め込む。平氏が秩序を回復する前に、その隙を突く。
　陣地は崩れる。平氏は準備していた防御から押し出され、崩壊は退却と潰走へ変わる。
  `,
  en: [
    { seal: "KAMAE", text: "The Taira hold a strong position between sea and mountain. Their defense faces the approaches an army is expected to use. The coast narrows the field. The roads can be watched. Behind them, the mountain rises like a fortress wall." },
    { text: "Minamoto no Noriyori holds the main front. Yoshitsune holds the rear." },
    { text: "Under them are the aishitagau yakara." },
    { text: "Seven are named in association with Noriyori:" },
    { text: "Takeda Nobuyoshi, Kagami Tōmitsu and his son Ogasawara Nagakiyo, Ichijō Tadayori, Itagaki Kanenobu, Takeda Ariyoshi, and Isawa Nobumitsu." },
    { text: "Five are named in association with Yoshitsune:" },
    { text: "Yasuda Yoshisada, Tashiro Nobutsuna, Ōuchi Koreyoshi, Nakahara Chikayoshi, and Sahara Jūrō Yoshitsura, whom some call Miura Yoshitsura." },
    { seal: "MA-AI", text: "Before them lies Ichi-no-Tani: sea, roads, mountain, and enemy strength. Together, they define the reality between the armies. The steep rear terrain seems to exclude mounted entry. To the Taira, their rear is protected by the mountain." },
    { text: "The Minamoto engage the front approaches. The Taira see what they expect to see, and naturally they answer it. Men run to their stations. Bows turn. Spears gather. Attention narrows." },
    { seal: "SEN", text: "But Yoshitsune does not accept the field the Taira prepared for him. He takes the initiative by acting on a possibility their defense has excluded. The mountain itself becomes the approach." },
    { text: "Five of the twelve aishitagau yakara are assigned individual roles in the coming battle. Itagaki Kanenobu and Takeda Ariyoshi remain with the Kai-Genji command at the front. Yasuda Yoshisada holds the rear command. Ōuchi Koreyoshi and Nakahara Chikayoshi remain with Yoshitsune as aides-de-camp. Seven remain." },
    { text: "Each brings nine mounted men. Seven groups of ten… seventy-odd riders gathered around Yoshitsune. The old record remembers the 殊なる勇士七十余騎, kotonaru yūshi nanajū-yoki." },
    { seal: "TAI-SABAKI", text: "The Minamoto host does not merely add more forces to the front line. Yoshitsune and Tashiro Nobutsuna conceive a movement around the prepared defense." },
    { text: "Tora no koku! The Hour of the Tiger. Yoshitsune and the seventy move toward Hiyodorigoe. They come to the edge. The slope is steep. Armor is heavy. But horses are brave animals." },
    { seal: "IRIMI", text: "So they ride." },
    { text: "The mounted detachment penetrates the rear approach the Taira have treated as impassable and enters the defensive space from behind." },
    { seal: "SHIKAKU", text: "Now they have the advantage of position. Yoshitsune’s force establishes itself high above the Taira’s rear, from where the Taira are unprepared to defend against an attack." },
    { seal: "ATEMI", text: "Below them, the Minamoto pressure on the front continues. Then the rear erupts. Shouting. Riders. An attack where there could be none. The sudden assault shocks the whole defensive system. Men must answer behind them while danger still presses in front." },
    { seal: "KUZUSHI", text: "Attention divides. The secure rear is no longer secure. Cohesion breaks. The defense loses its integrity." },
    { seal: "WAZA", text: "Yoshitsune presses into the broken Taira formations. The opening is exploited before the Taira can restore their order." },
    { seal: "NAGE", text: "The position gives way. The Taira are displaced from the defense they had prepared, and collapse becomes withdrawal and flight." }
  ],
  historicalNote: {
    jp: "七十余騎の正確な構成と編成に関する記述は、本縁起における再構成であり、独立した史料によって確認された事実として提示するものではない。",
    en: "The account of the precise membership and organization of the seventy-odd warriors is a reconstruction within the Engi, not presented as an independently verified historical fact."
  }
},

/* =========================================================
   SEEING AIKI
   ========================================================= */
{
  jpTitle: "合気を見る",
  enTitle: "Seeing Aiki",
  jp: `
　彼は身を引いた。
　あとになって……土埃が収まってから……はじめて合気が見えるようになる。
　構え。間合い。先。体捌き。入身。死角。当身。崩し。技。投げ。
　彼は間を置いた。
　そして、そのすべてを通して合気を見いだせ。
　生きた遭遇がその姿を現したあとで、はじめてその形を認識する。
　戦場が免許を与えた。
  `,
  en: [
    { text: "He sat back." },
    { text: "Only afterward… when the dust settles… can the Aiki be seen." },
    { class: "sequence", text: "Kamae. Ma-ai. Sen. Tai-sabaki. Irimi. Shikaku. Atemi. Kuzushi. Waza. Nage." },
    { text: "He paused." },
    { class: "closing", text: "And through all of it, find Aiki." },
    { text: "You recognize the form after the living encounter has revealed it." },
    { text: "The battlefield gave the menkyo." }
  ]
},

/* =========================================================
   TWO INHERITANCES
   ========================================================= */
{
  jpTitle: "二つの継承が出会う",
  enTitle: "The Two Inheritances Meet",
  jp: `
　そしてそこで……二つの継承が出会った。大東流の柔術は義光を通って来た。義経を通して、合気が武田の継承へ入った。武田信義はその両方を受け取り、先へ運んだ。
　だが、義経の教えは全体のまま残らなかった。継承は異なる家と流派を通じて伝わり、それぞれが自らの事情に応じて必要なものを保存した。
　小笠原は武人の形を伝えた。礼法、弓術、弓馬術。身体、弓、馬、そして正しい関係。
　武田本流はより大きな戦の術を継承し、それは後世、武田信玄と武田流を通して表現された。
　大東流は、武田家に伝わる個の武を受け継ぎ、伝え続けた。
  `,
  en: [
    { text: "And there… the two inheritances met. The jūjutsu of Daitō-ryū had come through Yoshimitsu. Through Yoshitsune, Aiki entered the inheritance of Takeda. Takeda Nobuyoshi received them both and carried them forward." },
    { text: "But Yoshitsune’s teachings did not remain whole. The inheritance passed through different houses and ryūha, each preserving what its circumstances required." },
    { text: "Ogasawara carried the warrior’s form: reihō, kyūjutsu, and kyūbajutsu. Body, bow, horse, and right relationship." },
    { text: "The main branch of Takeda carried forward the greater art of war, expressed in later generations through Takeda Shingen and Takeda-ryū." },
    { text: "Daitō-ryū carried forward the personal martial inheritance of the Takeda house." }
  ],
  historicalNote: {
    jp: "武田信義を通じた二つの継承の合流は、聖都流縁起における再構成であり、独立して確認された伝承系譜として提示するものではない。",
    en: "The convergence of the two inheritances through Takeda Nobuyoshi is a reconstruction within the Seito-ryū Engi, not an independently established line of transmission."
  }
},

/* =========================================================
   AIZU
   ========================================================= */
{
  jpTitle: "会津へ",
  enTitle: "Into Aizu",
  jp: `
　大東流は武田の代々を通り、やがて会津へ入った。そこで、その武術が息づいてきた世界が変わった。開かれた戦場は城となった。鎧は礼装へ変わった。丘は廊下や座敷になった。男は武器を帯びていることもあれば、抜くことを禁じられていることもある。礼法が距離を支配した。技としては見事でも、政治的には惨事を招きかねなかった。
　だから、古い問題は小さくなったが、単純にはならなかった。かつて丘と軍勢の間で測られていたものが、二人の身体の間の空間へ圧縮された。鞍馬は見る方法を教えた。一ノ谷は、それを軍勢の規模で示した。会津で大東流は、それを二人の身体の間のわずかな空間へと移し、そこで後に合気と呼ばれる働きが磨かれた。
　そして会津の武田惣角が現れた。彼を通じて、大東流は近代日本へ入った。惣角は恐るべき武の継承を担っていたが、大東流の内部では、合気という言葉がそのより深い働きを区別するようになった。
  `,
  en: [
    { text: "Daitō-ryū passed through the Takeda generations and, in time, into Aizu. There, the world in which the art had lived changed. The open battlefield became the castle. Armor gave way to formal clothing. Hills became corridors and chambers. A man might be armed, or forbidden to draw at all. Etiquette governed distance. A technically skillful act could still become a political disaster." },
    { text: "So the old problem became smaller without becoming simpler. What had once been measured across hills and formations was compressed into the space between two people. Kurama had taught a way of seeing. Ichi-no-Tani had shown it across an army. In Aizu, Daitō-ryū brought it within the narrow interval between two bodies, and the operation later called Aiki was refined there." },
    { text: "Then came Takeda Sōkaku of Aizu. Through him, Daitō-ryū entered modern Japan. Sōkaku carried a formidable martial inheritance, but within Daitō-ryū the word Aiki came to distinguish its deeper operation." }
  ],
  historicalNote: {
    jp: "武田家から会津への伝承は伝統的な系譜の説明に基づくものであり、本縁起では独立して史料の検証を行っていない。",
    en: "The transmission from the Takeda house into Aizu follows the traditional lineage account; it has not been independently verified in this editorial review."
  }
},

/* =========================================================
   SŌKAKU TO UESHIBA
   ========================================================= */
{
  jpTitle: "惣角から植芝へ",
  enTitle: "From Sōkaku to Ueshiba",
  jp: `
　惣角の最も重要な弟子の一人が植芝盛平だった。一九二二年、惣角は植芝の住んでいた綾部で教えた。その頃には、その区別は現存する呼称に現れるほど明確になっていた。大東流合気柔術。
　植芝は合気をさらに発展させた。彼にとって合気は、技を完成させること以上のものだった。彼はやがて武産合気、すなわち武において技を生み出す合気を語るようになった。
　合気は技を磨くにとどまらない。その働きが極まるとき、合気は技を生む。
  `,
  en: [
    { text: "Among Sōkaku’s most important students was Morihei Ueshiba. In 1922, Sōkaku taught in Ayabe, where Ueshiba was living. By then, the distinction was explicit enough to appear in surviving terminology: Daitō-ryū Aiki-jūjutsu." },
    { text: "Ueshiba carried Aiki farther. For him, Aiki was something greater than the perfection of technique. He came to speak of 武産合気, Takemusu Aiki, generative martial Aiki." },
    { class: "closing", text: "Aiki does not merely polish technique. At its highest operation, Aiki gives birth to technique." }
  ]
},

/* =========================================================
   TAKEMUSU AIKI
   ========================================================= */
{
  jpTitle: "武産合気と合気産び実験場",
  enTitle: "Takemusu Aiki and the Aiki Musubi Jikkenjō",
  jp: `
　武産合気を探究するつもりなら、問いが発せられる前からすべての答えが分かっているような稽古の世界に、いつまでも留まっているわけにはいかない。
　源氏には、そのような不確実性を作り出す必要はなかった。彼らの置かれた状況が十分以上に与えていた。君は自分の時代に、その同じ理をいかに探究するかを見いださねばならない。
　植芝が武産合気と呼んだものは、武術を通して表現された合気産びだ。だが、合気産びそのものは武道に限られるものではない。
　君は合気産びの武を探究する新たな流派を興すべきだ。
　合気産び実験場。
　そういえば、大先生はこのことをよくご存じだった。ホーリー・シティにそのようなものが生まれるのを、きっと喜ばれると思うよ。
  `,
  en: [
    { text: "If you are to study Takemusu Aiki, your practice cannot remain forever in a world where every answer is known before the question is asked." },
    { text: "The Minamoto did not need to create such uncertainty. Their circumstances gave them more than enough. You must discover how to study that same principle in your own time." },
    { text: "What Ueshiba called Takemusu Aiki is Aiki Musubi expressed through the martial arts. But Aiki Musubi itself is not confined to budō." },
    { class: "closing", text: "You should found a new ryūha devoted to the study of Aiki Musubi no Bu, 合気産びの武." },
    { text: "An 合気産び実験場, Aiki Musubi Jikkenjō." },
    { text: "You know, Ō-Sensei understood these things rather well. I think he would be pleased to see such a thing arise in the Holy City." }
  ]
},

/* =========================================================
   RETURN
   ========================================================= */
{
  jpTitle: "帰還",
  enTitle: "Return",
  jp: `
　一瞬、自分がどこにいるのかを忘れていた。私はまったく別の場所へ行っていた。老人は私を鞍馬の山から幾世紀にもわたる武の継承へと導き、ついには最初に抱いていた、まさにその問いへと連れ戻した。老人は書き物に頼ることも、名前に詰まることも、話の筋を見失うこともなく語り通した。
　我に返ると、老人はもうゆっくりと扉へ向かっていた。
「すみません」と私は呼びかけた。「お名前は？」
「吉岡だ」
「新しい流派、うまくやりなさいよ、若いの！」
  `,
  en: [
    { text: "For a moment, I forgot where I was. I was somewhere else entirely. He had taken me from the mountains of Kurama through centuries of martial inheritance, only to bring me back to the very question with which I had begun. He spoke without notes, without searching for a name, without losing the thread once." },
    { text: "When I came back to myself, the old man was already making his way slowly toward the door." },
    { text: "“Excuse me, sir,” I called. “What’s your name?”" },
    { text: "“I’m Yoshioka.”" },
    { text: "“Good luck with your new school, son!”" }
  ],
  revealAikiImprint: true
}

];