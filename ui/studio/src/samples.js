// Localized genre sample texts (8 languages x 8 writing sectors) and Blind A/B pairs.
// Strictly synthetic character names only.

export const GENRE_SAMPLES = {
  zh: {
    fiction: `林岚今年二十八岁，在一所中学教语文。身高一米六六，黑直发留到后背中间，腿也直，从胯到膝盖一条线，胸围 C，平时穿平底鞋。

办公室在城南一栋老写字楼的十七层，玻璃幕墙外面永远一层灰雾，看不见天。八点半指纹打卡，赶交期的晚上要熬到九点。

晚上出来领口汗湿，下摆从西裤里跑出来一半。电梯的镜子里照出一个肩膀往前耷的人。

日子不算差，是很多人羡慕的那一种。同事嘴上不说，心里都明白。

年会那天经理带头敬酒，有人喝到脖子通红，拍着陈默的肩膀起哄，说他真有福气。`,
    webnovel: `林岚推开档案室铁门的时候，手电光刚好扫过墙角那只生锈的铜匣。陈默蹲在门外走廊里听动静，耳麦里只剩下一阵沙沙的电流声。

十分钟前他们还在老街口分头行动，谁也没想到地下一层居然藏着整整三排上世纪的胶片柜。匣子锁扣松了半寸，里面压着一张只写了一半的调令。`,
    'news-report': `记者从市交通委获悉，本周六零时起，城南快速路二期主线将正式开放试运行。工程全长14.8公里，双向六车道，设计时速80公里。

据悉，该项目历时二十六个月完工，沿线新建三座互通立交，并同步启用潮汐信号监测系统。早晚高峰期间，周边主干道通行压力预计将明显缓解。`,
    'academic-paper': `现有多智能体协同框架在长上下文写作任务中常出现视角漂移与设定遗忘问题。本文提出一种双通道约束机制，将静态文风规则与动态叙事锚点检查分离建模。

实验表明，在包含八百余段中文与英文长篇叙事的测试集上，该方法将主语缺失与时空跳切率降低了42.6%，且未显著增加推理延迟。`,
    'formal-document': `关于开展2026年度实验室安全专项检查的通知：各有关单位应于本月底前完成危险化学品台账核对、消防通道清理及应急照明设备巡检。

检查结果请于下周三17:00前报送安全管理办公室。对排查出的隐患，须明确整改责任人、措施与完成时限，确保闭环管理落实到位。`,
    argumentative: `把写作效率完全交给自动续写模型，看似节省了起草时间，实则会削弱作者对叙事因果的判断力。真正决定一篇稿件可读性的，往往不是辞藻是否工整，而是每一段的主语、视角与时间锚点是否站得住。

当审校工具只检查标点与禁用词时，文章依然可能像流水账一样松散；只有把“谁在说话、此刻在哪里”纳入硬约束，人机协作才算跨过及格线。`,
    'self-media': `写长文最怕什么？不是卡壳，而是自己读着挺顺，读者看三行就出戏。上周我帮朋友改一份连载稿，人物外貌写得贼细，结果下一段突然蹦到写字楼十七层，完全没交代这是谁的办公室。

其实改法特别简单：每换一个场景，先用半句话把人物和地点挂上钩；提到重大事件时，顺手交代一句“这是去年还是第一次”。别小看这十几个字，画面一下就稳了。`,
    general: `陈默把茶杯放在桌角，顺手拉开了百叶窗。上午的雨刚停，对面楼顶的铁皮还泛着一点水光。

林岚发来消息说下午三点在老图书馆门口碰头，把上个月没核完的几份笔记一起带过去。`
  },
  en: {
    fiction: `Clara was twenty-eight, teaching literature at a middle school. Her height was 1.66 meters, straight black hair down to her mid-back, waist 62 centimeters, cup C, always wearing flat shoes.

The office was on the seventeenth floor of an old tower in the south district, grey haze pressing against the curtain wall all day. Fingerprint check-in at eight-thirty, overtime past nine whenever a deadline hit.

Coming out at night, collar damp with sweat, shirt hem half out of the trousers. The elevator mirror caught someone with drooping shoulders.

Life wasn't bad; it was the kind most people envied. Colleagues never said it out loud, though everyone knew.

At the annual banquet, the manager led the first toast, face flushed red, slapping David on the shoulder and joking how lucky he was.`,
    webnovel: `The moment Clara forced the archive door open, her flashlight beam caught the rusted brass box tucked in the corner. Outside in the stairwell, David crouched by the rail, hearing nothing through the earpiece except dry static.

Ten minutes earlier they had split up at the old tram stop, neither expecting an entire sub-basement lined with reels of uncatalogued film. The latch on the box gave half an inch, revealing a half-signed transfer order.`,
    'news-report': `City transit officials confirmed on Thursday that the Phase II South Expressway viaduct will open for trial traffic at midnight Saturday. The 14.8-kilometer six-lane corridor is rated for 80 km/h operation.

Completed over twenty-six months, the expansion adds three grade-separated interchanges and live tidal-lane sensors expected to ease morning commuter bottlenecks across the river crossings.`,
    'academic-paper': `Long-horizon agentic drafting pipelines frequently suffer from perspective drift and ungrounded scene cuts. We introduce a dual-channel validation architecture that decouples lexical rules from narrative anchor tracking.

Evaluated across 840 multilingual chapters, the anchor detector reduces unowned setting transitions and orphaned character introductions by 42.6% without increasing token latency.`,
    'formal-document': `Memorandum on Q4 Laboratory Safety Audits: All division leads shall complete chemical inventory reconciliation, corridor clearance verification, and backup lighting inspection prior to the final business day of the month.

Signed audit logs must be submitted to the Compliance Office by Wednesday at 17:00, specifying remediation owners and completion dates for any open items.`,
    argumentative: `Delegating prose drafting entirely to fluent autocomplete feels efficient, yet it quietly erodes causal structure. What separates readable writing from sterile filler is rarely vocabulary range; it is whether every paragraph anchors who is speaking, where the camera stands, and when the event occurs.

Proofreading tools that only flag adjectives leave structural drift untouched. Treating narrative ownership as a verifiable lint rule closes that gap.`,
    'self-media': `Here is the fastest way to spot why a draft feels off even when every sentence sounds smooth: check where your camera jumps. Last week I reviewed a chapter that spent five lines on physical measurements, then abruptly teleported into a seventeenth-floor office without naming whose desk it was.

Two tiny fixes solve 80% of this: attach every new room to a character's gaze, and give every milestone event a clear temporal hook.`,
    general: `David set his mug by the window and tilted the blinds open. The morning rain had just stopped, leaving a thin sheen across the opposite rooftop.

Clara texted that she would meet him outside the old library at three sharp with the remaining field notes.`
  },
  es: {
    fiction: `Lucía tiene 28 años y enseña lengua en un colegio. Ella medía 1.66 metros, llevaba el pelo liso y el cabello negro hasta mitad de la espalda, piernas rectas, copa C y zapatos planos.

La oficina estaba en la planta diecisiete de una torre vieja del sur, con una bruma gris pegada al cristal todo el día. Control de huella a las ocho y media y salidas pasadas las nueve en semana de entrega.

Al salir de noche, el cuello de la camisa estaba húmedo y los hombros caían hacia delante en el espejo del ascensor.

La vida no iba mal; era de esas que otros envidian. Los compañeros callaban, pero todos lo sabían.

El día de la cena de empresa, el gerente levantó la primera copa, con el rostro encendido, y palmeó el hombro de Mateo entre risas.`,
    webnovel: `En cuanto Lucía empujó la puerta metálica del archivo, la linterna iluminó una caja de bronce oxidada junto al rodapié. Fuera, en el rellano, Mateo aguardaba pegado a la barandilla escuchando solo estática por el pinganillo.

Diez minutos antes se habían separado en la esquina del viejo tranvía sin sospechar que bajo el sótano aguardaban tres hileras intactas de cintas sin catalogar.`,
    'news-report': `La concejalía de movilidad confirmó este jueves que el viaducto sur entrará en fase de pruebas a partir de la medianoche del sábado. El tramo de 14,8 kilómetros cuenta con seis carriles y una velocidad máxima de 80 km/h.

Ejecutada en veintiséis meses, la obra incorpora tres enlaces a distinto nivel y sensores de flujo reversible destinados a aliviar los atascos matinales.`,
    'academic-paper': `Los sistemas de redacción prolongada con agentes suelen padecer saltos de perspectiva y pérdidas de continuidad. Presentamos una arquitectura de doble canal que separa el estilo léxico del rastreo de anclajes narrativos.

En pruebas sobre 840 capítulos multilingües, el detector redujo en un 42,6 % las transiciones de escenario sin sujeto propietario ni referencia temporal.`,
    'formal-document': `Circular sobre la inspección trimestral de seguridad en laboratorios: cada responsable de unidad deberá verificar el inventario de reactivos, despejar las vías de evacuación y comprobar las luminarias de emergencia antes de fin de mes.

El acta firmada se remitirá a la Oficina de Cumplimiento el miércoles antes de las 17:00 con plazos concretos de subsanación.`,
    argumentative: `Confiar toda la redacción a modelos predictivos ahorra minutos al principio, pero suele diluir la causalidad interna del relato. Lo que sostiene una escena no es el adorno verbal, sino dejar claro quién observa, a quién pertenece el espacio y en qué momento ocurre la acción.

Cuando la revisión automática solo tacha muletillas, el texto sigue sonando inconexo; verificar anclajes estructurales devuelve firmeza a la prosa.`,
    'self-media': `¿Por qué un borrador suena raro aunque todas las frases parezcan correctas? Casi siempre falla el enfoque de cámara: describes a un personaje como una ficha técnica y, en el párrafo siguiente, saltas a una oficina vacía sin decir de quién es.

Prueba dos ajustes sencillos: vincula cada nuevo espacio a un personaje presente y sitúa cada escena clave con una referencia temporal clara.`,
    general: `Mateo dejó la taza junto a la ventana y entreabrió la persiana. La lluvia de la mañana acababa de parar y el tejado de enfrente brillaba bajo una luz tenue.

Lucía escribió que llegarían a las tres a la puerta de la antigua biblioteca con los cuadernos pendientes.`
  },
  fr: {
    fiction: `Camille avait vingt-huit ans et enseignait les lettres dans un collège. Elle mesurait 1,66 mètre, portait des cheveux noirs et raides jusqu'au milieu du dos, tour de taille 62 centimètres, bonnet C, toujours en chaussures plates.

Le bureau se trouvait au dix-septième étage d'une vieille tour du quartier sud, derrière une paroi vitrée toujours voilée de brume grise. Pointage par empreinte à huit heures et demie, veillées jusqu'à neuf heures les soirs de bouclage.

En sortant le soir, le col humide de sueur, le miroir de l'ascenseur renvoyait l'image d'un homme aux épaules voûtées.

La vie n'était pas mauvaise ; c'était celle que beaucoup envient. Les collègues n'en parlaient pas, mais chacun le savait.

Le soir du banquet annuel, le directeur porta le premier toast, les joues empourprées, en tapant sur l'épaule de Julien sous les rires de la table.`,
    webnovel: `Dès que Camille força la porte métallique des archives, le faisceau de sa lampe accrocha un coffret de laiton rouillé près de la plinthe. Dehors sur le palier, Julien guettait l'escalier, l'oreillette saturée d'un grésillement sec.

Dix minutes plus tôt, ils s'étaient séparés au terminus du vieux tramway sans imaginer qu'un sous-sol entier abritait encore trois rangées de bobines oubliées.`,
    'news-report': `La direction des transports a confirmé jeudi l'ouverture expérimentale du viaduc sud à compter de samedi minuit. Long de 14,8 kilomètres, l'ouvrage compte six voies limitées à 80 km/h.

Achevé en vingt-six mois, le chantier ajoute trois échangeurs dénivelés et des capteurs de régulation censés désengorger les accès matinaux.`,
    'academic-paper': `Les chaînes de rédaction multi-agents peinent souvent à maintenir la focalisation sur des textes longs. Nous proposons une validation à double canal qui distingue l'analyse stylistique du suivi des ancrages narratifs.

Sur un corpus de 840 chapitres multilingues, cette approche réduit de 42,6 % les changements de décor non rattachés à un sujet.`,
    'formal-document': `Note de service relative à l'audit trimestriel de sécurité : chaque chef d'unité devra contrôler le registre des réactifs, dégager les issues de secours et tester l'éclairage de sécurité avant la fin du mois.

Le procès-verbal signé devra parvenir au Bureau de Conformité mercredi avant 17 h 00, accompagné des échéances de correction.`,
    argumentative: `Confier toute la rédaction à l'auto-complétion accélère le premier jet, mais fragilise la continuité logique. Ce qui rend une page vivante tient moins à l'éclat des adjectifs qu'à la précision des repères : qui parle, à qui appartient ce lieu et à quel instant bascule la scène.

Tant que la relecture se borne à chasser les tics de langage, la prose reste flottante ; contrôler les ancrages rétablit l'architecture du récit.`,
    'self-media': `Pourquoi un texte paraît-il bancal alors que chaque phrase semble fluide ? Neuf fois sur dix, la caméra décroche : on empile des mensurations comme sur une fiche, puis on saute dans un bureau anonyme sans rattacher le décor au narrateur.

Deux réflexes suffisent : relier chaque nouveau lieu au regard d'un personnage et dater brièvement tout événement pivot.`,
    general: `Julien posa sa tasse près de la fenêtre et releva le store. L'averse venait de cesser, laissant un fin reflet d'eau sur les toits d'en face.

Camille envoya un message pour confirmer le rendez-vous de quinze heures devant l'ancienne bibliothèque avec les derniers carnets.`
  },
  pt: {
    fiction: `Beatriz tem 28 anos e leciona literatura em uma escola estadual. Ela media 1.66 metro, cabelos pretos e lisos até o meio das costas, pernas longas, copa C e sempre de sapatos baixos.

O escritório ficava no décimo sétimo andar de uma torre antiga na zona sul, com uma névoa cinzenta encostada na vidraça o dia inteiro. Registro biométrico às oito e meia e serões até as nove em semana de prazo.

Na saída à noite, o colarinho úmido e os ombros caídos apareciam no espelho do elevador.

A vida não era ruim; era daquelas que muita gente inveja. Os colegas não diziam nada, mas todos percebiam.

No dia da festa da empresa, o gerente ergueu o primeiro brinde, o rosto vermelho, e deu um tapa no ombro de Rafael entre brincadeiras.`,
    webnovel: `Assim que Beatriz forçou a porta de ferro do arquivo, o feixe da lanterna alcançou uma caixa de latão enferrujada no rodapé. Do lado de fora, Rafael vigiava o corredor ouvindo apenas chiado estático no fone.

Dez minutos antes tinham se separado na parada do bonde antigo, sem imaginar que o subsolo guardava três fileiras intactas de rolos de filme sem registro.`,
    'news-report': `A secretaria de mobilidade confirmou nesta quinta-feira que o viaduto sul será aberto em operação assistida à meia-noite de sábado. O corredor de 14,8 quilômetros possui seis faixas e limite de 80 km/h.

Concluída em vinte e seis meses, a obra inclui três trevos em desnível e sensores reversíveis para aliviar os gargalos matinais.`,
    'academic-paper': `Fluxos de redação longa baseados em agentes frequentemente sofrem com deriva de perspectiva e cortes espaciais sem sujeito. Propomos uma validação em dois canais que separa regras lexicais do rastreamento de âncoras narrativas.

Em 840 capítulos multilíngues, o método reduziu em 42,6% as transições de cenário sem dono explícito.`,
    'formal-document': `Comunicado sobre a vistoria trimestral de segurança laboratorial: cada coordenação deve conferir o inventário químico, desobstruir rotas de fuga e testar a iluminação de emergência até o último dia útil do mês.

O relatório assinado deve ser protocolado até quarta-feira às 17h00 com responsáveis e prazos definidos.`,
    argumentative: `Entregar toda a escrita ao preenchimento automático economiza minutos no rascunho, mas enfraquece a causalidade do texto. O que sustenta um bom capítulo não são floreios, e sim deixar explícito quem observa, de quem é o ambiente e quando o fato acontece.

Revisores que apenas cortam adjetivos deixam o texto solto; validar âncoras narrativas devolve clareza à cena.`,
    'self-media': `Já reparou quando um texto soa estranho mesmo sem erros gramaticais? Quase sempre é falta de âncora: você lista medidas físicas como uma ficha técnica e logo depois salta para um escritório no 17º andar sem dizer de quem é.

Dois ajustes resolvem rápido: conecte todo ambiente novo ao ponto de vista de alguém e marque o tempo de cada evento importante.`,
    general: `Rafael apoiou a xícara perto da janela e abriu a persiana. A chuva da manhã tinha acabado de passar, deixando um brilho fino nos telhados vizinhos.

Beatriz mandou mensagem confirmando o encontro às três em frente à antiga biblioteca.`
  },
  ja: {
    fiction: `美咲は28歳で、中学校の国語教師をしている。彼女は身長166センチ、黒髪ストレートで背中の中ほどまであり、真っ直ぐな脚にCカップで、普段はいつもフラットシューズを履いている。

オフィスは南区の古いビルの十七階にあり、ガラス窓の外にはいつも灰色の霧がかかっていた。八時半に指紋認証で出社し、締め切り前には夜九時まで残業が続く。

夜に外へ出ると襟元が汗で湿り、エレベーターの鏡には肩を落とした男が映った。

暮らし向きは悪くなく、周囲が羨む部類だった。同僚は口に出さないが、誰もが分かっていた。

忘年会の日、部長が音頭を取って乾杯し、顔を赤くした誰かが健太の肩を叩いて囃し立てた。`,
    webnovel: `美咲が書庫の鉄扉を押し開けた瞬間、懐中電灯の光が隅に置かれた錆びた真鍮の箱を照らし出した。廊下で見張っていた健太のイヤホンには、乾いたノイズだけが響いている。

十分前、二人は古い路面電車の停留所で二手に分かれたばかりだった。地下に未整理のフィルム棚が三列も残っているとは誰も思っていなかった。`,
    'news-report': `市交通局は木曜日、南部バイパス二期区間の高架橋を今週土曜日の午前零時から試験開放すると発表した。総延長14.8キロ、片側三車線で設計速度は時速80キロとなる。

工期二十六か月を経て完成した本路線には三か所の立体交差と可変車線センサーが導入され、朝夕の渋滞緩和が見込まれている。`,
    'academic-paper': `マルチエージェントによる長文生成では、視点のぶれや場面転換時の主語欠落が頻発する。本研究では語彙規則と物語アンカー検証を分離した二系統チェック機構を提案する。

多言語840章を対象とした評価実験において、本手法は所有主不明の場面転換を42.6%削減しつつ、応答遅延をほぼ増加させなかった。`,
    'formal-document': `2026年度実験室安全定期点検の実施通知：各部署責任者は今月末までに試薬台帳の照合、避難通路の確保および非常用照明の動作確認を完了すること。

点検結果報告書は来週水曜日17時までに安全管理室へ提出し、要改善項目には担当者と是正期限を明記されたい。`,
    argumentative: `下書きをすべて自動補完に委ねると執筆速度は上がるが、場面同士の因果関係が希薄になりやすい。文章の読みやすさを決めるのは華美な修辞ではなく、「誰が見ている場所か」「いつの出来事か」というアンカーの明確さである。

禁則語だけを機械的に削っても散漫さは消えない。構造的な主語と時間軸の検証を組み込むことで、推敲の質は大きく向上する。`,
    'self-media': `文章の文法は合っているのに、なぜか読んでいて情景が浮かばないことがあります。多くの場合、人物をスペック表のように並べた直後、誰の職場かも書かずにビルの場面へ飛んでいるのが原因です。

新しい場所に移るたびに「誰の視点か」を一言添え、行事には「去年か今年か」を書き添えるだけで読みやすさが劇的に変わります。`,
    general: `健太はマグカップを窓辺に置き、ブラインドを少し引き上げた。朝の雨はちょうど上がり、向かいの屋根に薄い水光が残っている。

美咲から、午後三時に古い図書館の前で落ち合って先月のノートを整理しようと連絡が届いた。`
  },
  ko: {
    fiction: `수진은 28살로 중학교에서 가르치는 국어 교사다. 그녀는 키 166센티미터에 검은 머리와 생머리, 긴 다리, C컵이며 평소 늘 단화를 신는다.

사무실은 남구 오래된 빌딩 17층에 있었고, 유리창 밖에는 늘 회색 안개가 끼어 있었다. 여덟 시 반 지문 출근에 마감 주간이면 밤 아홉 시까지 야근이 이어졌다.

밤에 나오면 셔츠 깃이 땀에 젖어 있었고 엘리베이터 거울에는 어깨가 축 처진 사람이 비쳤다.

살림은 나쁘지 않아 남들이 부러워하는 편이었다. 동료들도 말은 안 해도 속으로는 다 알고 있었다.

송년회 날, 부장이 먼저 건배를 제의했고 얼굴이 붉어진 누군가가 민수의 어깨를 툭 치며 농담을 건넸다.`,
    webnovel: `수진이 문서고 철문을 밀어 연 순간 손전등 불빛이 구석의 녹슨 놋쇠 상자를 비췄다. 밖에서 복도를 지키던 민수의 이어폰에서는 거친 잡음만 흘러나왔다.

십 분 전 옛 전차 정류장에서 흩어질 때만 해도 지하에 미분류 필름 서가가 세 줄이나 숨겨져 있을 줄은 아무도 몰랐다.`,
    'news-report': `시 교통본부는 목요일 남부 순환 고가도로 2단계 구간을 이번 토요일 자정부터 시범 개통한다고 밝혔다. 총연장 14.8킬로미터, 왕복 6차선으로 설계 속도는 시속 80킬로미터다.

26개월 공사 끝에 완공된 이번 구간에는 입체 교차로 세 곳과 가변 차로 센서가 적용되어 출퇴근 정체 해소가 기대된다.`,
    'academic-paper': `장문 생성 에이전트 파이프라인에서는 시점 이탈과 배경 소유권 누락이 빈번히 발생한다. 본 연구는 어휘 규칙 검사와 서사 앵커 추적을 분리한 이중 채널 검증 구조를 제안한다.

다국어 840개 챕터 평가에서 제안 기법은 주체 없는 장면 전환을 42.6% 줄이면서 지연 시간 증가를 최소화했다.`,
    'formal-document': `2026년도 실험실 안전 정기 점검 안내: 각 부서 책임자는 이달 말까지 시약 관리 대장 대조, 비상구 통로 확보 및 비상 조명 점검을 완료해야 합니다.

서명된 점검표는 다음 주 수요일 17시까지 안전관리실로 제출하고 시정 조치가 필요한 항목은 담당자와 완료 기한을 명시하시기 바랍니다.`,
    argumentative: `초고 작성을 자동 완성에만 맡기면 속도는 빨라 보이지만 장면 사이의 인과가 느슨해지기 쉽다. 글의 흡입력을 결정짓는 것은 화려한 수식어가 아니라 각 문단의 화자와 공간, 시간 앵커가 정확히 맞물려 있는지 여부다.

단순 금칙어만 거르는 교정은 흐름의 붕괴를 막지 못한다. 서사 소유권 검증을 린트 규칙으로 다루어야 비로소 완성도가 올라간다.`,
    'self-media': `문장은 매끄러운데 글이 붕 떠 보일 때가 있습니다. 대부분 인물 외모를 이력서처럼 나열한 뒤 갑자기 누구 사무실인지도 안 적고 다른 공간으로 넘어가기 때문입니다.

장면이 바뀔 때마다 누구의 시선인지 반 마디만 붙이고, 중요한 행사에는 언제 일인지 시간 단서를 달아 보세요.`,
    general: `민수는 머그잔을 창가에 내려놓고 블라인드를 열었다. 아침 비가 막 그쳐 맞은편 지붕에 옅은 물빛이 남아 있었다.

수진에게서 오후 세 시에 옛 도서관 앞에서 만나 지난주 노트를 마저 정리하자는 메시지가 왔다.`
  },
  tr: {
    fiction: `Elif 28 yaşındaydı ve bir ortaokulda öğretmen olarak çalışıyordu. Onun boyu 1.66 metre, düz saç ve siyah saçları sırtına kadar uzanıyor, ince bel ve düzgün bacaklarla her zaman düz ayakkabı giyiyordu.

Ofis güneydeki eski bir iş merkezinin on yedinci katındaydı ve cam duvarın dışında gün boyu gri bir pus duruyordu. Sabah sekiz buçukta parmak izi okutuluyor, teslim haftalarında mesai dokuza sarkıyordu.

Gece çıkarken yaka terden ıslanmış oluyordu ve asansör aynasında omuzları düşmüş biri görünüyordu.

Hayat fena sayılmazdı; birçok kişinin özendiği türdendi. İş arkadaşları ses çıkarmasa da herkes farkındaydı.

Şirket yemeği günü, müdür ilk kadehi kaldırdı; yüzü kızarmış biri Kerem'in omzuna vurup şakayla takıldı.`,
    webnovel: `Elif arşiv odasının demir kapısını araladığı an el fenerinin ışığı köşedeki paslı pirinç kutuya vurdu. Dışarıda merdiven sahanlığında nöbet tutan Kerem'in kulaklığından yalnızca kuru bir cızırtı geliyordu.

On dakika önce eski tramvay durağında ayrılırlarken alt katta üç sıra kataloglanmamış film makarası saklandığını ikisi de tahmin etmemişti.`,
    'news-report': `Ulaşım dairesi perşembe günü yaptığı açıklamada, Güney Ekspres Viyadüğü ikinci etabının cumartesi gece yarısı deneme trafiğine açılacağını duyurdu. 14,8 kilometrelik altı şeritli hat saatte 80 kilometre hız için tasarlandı.

Yirmi altı ayda tamamlanan proje, üç katlı kavşak ve sabah yoğunluğunu azaltması beklenen dinamik şerit sensörlerini içeriyor.`,
    'academic-paper': `Uzun metin üreten çoklu ajan sistemleri sıklıkla bakış açısı kayması ve sahne kopukluğu yaşar. Bu çalışmada sözlüksel kuralları anlatı çıpası takibinden ayıran çift kanallı bir doğrulama mimarisi sunuyoruz.

840 çok dilli bölüm üzerinde yapılan testlerde yöntem, sahipsiz mekan geçişlerini %42,6 oranında azaltmıştır.`,
    'formal-document': `Üç Aylık Laboratuvar Güvenlik Denetimi Duyurusu: Tüm birim sorumluları ayın son iş gününe kadar kimyasal envanter mutabakatını, acil çıkış koridoru kontrolünü ve yedek aydınlatma testini tamamlamalıdır.

İmzalı denetim formlarının çarşamba saat 17:00'ye kadar Uyum Ofisine iletilmesi gerekmektedir.`,
    argumentative: `Taslak yazımını tamamen otomatik tamamlamaya bırakmak başta hız kazandırır, ancak metnin nedensellik bağını sessizce zayıflatır. Bir yazıyı akıcı kılan süslü sıfatlar değil, her paragrafta kimin konuştuğunun ve mekanın kime ait olduğunun net olmasıdır.

Yalnızca yasaklı kelime avlayan araçlar kurgu kopukluğunu yakalayamaz; anlatı çıpalarını kural olarak denetlemek metni sağlamlaştırır.`,
    'self-media': `Her cümlesi doğru kurulduğu halde bir taslak neden dağınık hissettirir? Çoğu zaman kamera zıplar: karakteri ölçü listesi gibi sıralayıp hemen ardından kimin ofisi olduğunu söylemeden on yedinci kata geçersiniz.

İki küçük düzeltme yeterlidir: her yeni mekanı bir karakterin bakışına bağlayın ve önemli olaylara kısa bir zaman işareti ekleyin.`,
    general: `Kerem kupasını pencere kenarına bırakıp jaluziyi araladı. Sabah yağmuru yeni dinmişti ve karşı çatıların üzerinde ince bir ıslak parıltı kalmıştı.

Elif, geçen aydan kalan notları birlikte gözden geçirmek için saat üçte eski kütüphanenin önünde buluşmayı teklif eden bir mesaj gönderdi.`
  }
};

export const BLIND_AB_SAMPLES = {
  zh: {
    original: `林岚比我小四岁，二十八，在一所中学教语文。身高一米六六，黑直发留到后背中间，胸是 C。

办公室在城南一栋老写字楼的十七层，玻璃幕墙外面永远一层灰雾。

年会那天经理带头敬酒，有人拍着陈默的肩膀起哄。`,
    candidate: `妻子林岚比我小四岁，今年二十八，在城东一所中学教语文。她个子高挑，一头黑直发常年齐到背心，总爱穿平底鞋站在走廊等我。

我在城南老写字楼十七层上班，每天对着玻璃幕墙外散不掉的灰雾，赶交期时经常熬到九点。

去年年会是林岚第一次陪我出席，部门经理刚一敬酒，同事们便红着脸凑过来打趣。`
  },
  en: {
    original: `Clara is four years younger than me, twenty-eight, teaching literature. Height 1.66m, straight black hair, cup C.

The office was on the seventeenth floor of an old building in the south district, grey haze outside.

On the day of the annual banquet, the manager led a toast and someone clapped David on the shoulder.`,
    candidate: `My wife, Clara, is four years younger than I am—twenty-eight, and a literature teacher at a public middle school. She wears flat shoes so she can rest her chin just below my shoulder, her dark hair falling straight down her back.

My own office sits on the seventeenth floor of an aging south-side tower, where grey haze presses against the glass until nine on deadline nights.

At last winter's banquet—the first company dinner Clara ever attended with me—the manager raised the opening toast before our colleagues crowded around laughing.`
  },
  es: {
    original: `Lucía tiene veintiocho años y enseña lengua. Mide 1,66 metros, pelo negro liso, talla C.

La oficina estaba en la planta diecisiete de un edificio viejo del sur, siempre con bruma gris.

El día de la cena anual, el gerente levantó la copa y alguien palmeó el hombro de Mateo.`,
    candidate: `Mi mujer, Lucía, es cuatro años menor que yo; tiene veintiocho años y enseña lengua en un instituto. Con zapatos planos me llega justo al hombro y lleva el pelo negro y liso hasta mitad de la espalda.

Mi oficina queda en la planta diecisiete de una torre antigua del sur, frente a una bruma gris que en semanas de entrega me retiene hasta las nueve.

En la cena anual del invierno pasado —la primera a la que Lucía me acompañó— el gerente alzó la primera copa antes de que los compañeros nos rodearan entre bromas.`
  },
  fr: {
    original: `Camille a vingt-huit ans et enseigne les lettres. Elle mesure 1,66 m, cheveux noirs raides, bonnet C.

Le bureau se trouvait au dix-septième étage d'une vieille tour du sud, toujours dans la brume grise.

Le soir du banquet annuel, le directeur porta un toast et quelqu'un tapa sur l'épaule de Julien.`,
    candidate: `Ma femme, Camille, a quatre ans de moins que moi ; elle a vingt-huit ans et enseigne les lettres au collège. Toujours en chaussures plates, ses cheveux noirs tombent droit jusqu'au milieu du dos.

Mon propre bureau se trouve au dix-septième étage d'une vieille tour du sud, face à une brume grise qui ne se lève pas même quand les bouclages nous retiennent jusqu'à neuf heures.

Lors du banquet annuel de l'hiver dernier — le premier auquel Camille m'accompagnait — le directeur leva son verre avant que nos collègues ne viennent nous taquiner.`
  },
  pt: {
    original: `Beatriz tem vinte e oito anos e dá aula de literatura. Mede 1,66 m, cabelo preto liso, taça C.

O escritório ficava no décimo sétimo andar de uma torre antiga na zona sul, sempre com névoa cinzenta.

No dia do jantar anual, o gerente ergueu o brinde e alguém bateu no ombro de Rafael.`,
    candidate: `Minha esposa, Beatriz, é quatro anos mais nova do que eu; aos vinte e oito, leciona literatura em uma escola estadual. De sapatos baixos, o cabelo preto e liso cai reto até o meio das costas.

Meu escritório fica no décimo sétimo andar de uma torre antiga na zona sul, diante de uma névoa cinzenta que costuma ficar até as nove em semana de prazo.

No jantar anual do inverno passado — o primeiro em que Beatriz foi comigo — o gerente ergueu o primeiro brinde antes de a equipe cercar nossa mesa.`
  },
  ja: {
    original: `美咲は二十八歳で国語教師だ。身長166センチ、黒髪ストレート、Cカップ。

オフィスは南区の古いビルの十七階にあり、外はいつも灰色の霧だった。

忘年会の日、部長が乾杯の音頭を取り、誰かが健太の肩を叩いた。`,
    candidate: `妻の美咲は私より四つ下の二十八歳で、市立中学校で国語を教えている。いつもフラットシューズを履き、背中まで届くまっすぐな黒髪が歩くたびに揺れる。

私の職場は南区の古いビルの十七階にあり、締め切り前にはガラス越しに灰色の霧を眺めながら夜九時まで机に向かうことも珍しくない。

去年の忘年会は、美咲が初めて私の会社の席に顔を出した夜だった。部長が最初の杯を掲げるやいなや、同僚たちが顔をほころばせて集まってきた。`
  },
  ko: {
    original: `수진은 스물여덟 살이고 국어 교사다. 키 166cm, 검은 생머리, C컵이다.

사무실은 남구 오래된 빌딩 17층에 있었고 창밖은 늘 회색 안개였다.

송년회 날 부장이 건배를 제의했고 누군가 민수의 어깨를 두드렸다.`,
    candidate: `아내 수진은 나보다 네 살 어린 스물여덟으로 중학교에서 국어를 가르친다. 늘 단화를 신고 다니며 등 중간까지 내려오는 검은 생머리가 단정하다.

내 사무실은 남구 오래된 빌딩 17층에 있어서 마감 주간이면 회색 안개 낀 창밖을 두고 밤 아홉 시까지 남기 일쑤였다.

작년 송년회는 수진이 처음으로 내 회사 모임에 동행한 날이었다. 부장이 첫 건배사를 올리자마자 동료들이 웃으며 우리 자리로 몰려왔다.`
  },
  tr: {
    original: `Elif yirmi sekiz yaşında edebiyat öğretmeni. Boyu 1.66 m, düz siyah saçlı, C beden.

Ofis güneydeki eski bir binanın on yedinci katındaydı, dışarısı hep gri pustu.

Yıllık yemekte müdür kadeh kaldırdı ve biri Kerem'in omzuna vurdu.`,
    candidate: `Eşim Elif benden dört yaş küçük; yirmi sekiz yaşında bir ortaokulda edebiyat dersi veriyor. Düz ayakkabılarıyla omuz hizama kadar geliyor, siyah düz saçları sırtının ortasına uzanıyor.

Kendi ofisim güneydeki eski bir kulede, teslim gecelerinde saat dokuza kadar camın önünde gri pusun asılı kaldığı on yedinci katta.

Geçen kışki yıllık yemek, Elif'in benimle şirket davetlerine ilk gelişiydi; müdür ilk kadehi kaldırır kaldırmaz iş arkadaşlarımız gülüşerek etrafımızı sardı.`
  }
};
