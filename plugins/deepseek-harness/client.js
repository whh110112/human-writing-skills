/* Auto-generated DSH browser plugin bundle from ui/studio/src/dsh-client.js */
window.__ModuleLoader__.load({
  id: 'dsh-advanced-human-writing',
  factory(require) {
    const module = { exports: {} };
    const exports = module.exports;
var xe=Object.create;var K=Object.defineProperty;var Se=Object.getOwnPropertyDescriptor;var Ae=Object.getOwnPropertyNames;var Ne=Object.getPrototypeOf,Pe=Object.prototype.hasOwnProperty;var Le=(n,s)=>{for(var l in s)K(n,l,{get:s[l],enumerable:!0})},ce=(n,s,l,m)=>{if(s&&typeof s=="object"||typeof s=="function")for(let d of Ae(s))!Pe.call(n,d)&&d!==l&&K(n,d,{get:()=>s[d],enumerable:!(m=Se(s,d))||m.enumerable});return n};var Te=(n,s,l)=>(l=n!=null?xe(Ne(n)):{},ce(s||!n||!n.__esModule?K(l,"default",{value:n,enumerable:!0}):l,n)),_e=n=>ce(K({},"__esModule",{value:!0}),n);var Me={};Le(Me,{LOCALE_NS:()=>se,PANEL_ID:()=>X,StudioSidebarIcon:()=>pe,activate:()=>qe,apply:()=>ge,detectDshTheme:()=>oe,inject:()=>je,name:()=>De,resolveActiveSessionContext:()=>$,resolveDshRpcEndpoint:()=>me,resolveStudioLang:()=>G});module.exports=_e(Me);var L=Te(require("react"),1);var ee=[{code:"zh",label:"\u7B80\u4F53\u4E2D\u6587"},{code:"en",label:"English"},{code:"es",label:"Espa\xF1ol"},{code:"fr",label:"Fran\xE7ais"},{code:"pt",label:"Portugu\xEAs (BR)"},{code:"ja",label:"\u65E5\u672C\u8A9E"},{code:"ko",label:"\uD55C\uAD6D\uC5B4"},{code:"tr",label:"T\xFCrk\xE7e"}],V=["fiction","webnovel","news-report","academic-paper","formal-document","argumentative","self-media","general"],ae={zh:{fiction:{title:"\u4E25\u8083\u6587\u5B66 / \u5C0F\u8BF4",desc:"\u4EBA\u7269\u951A\u70B9\u3001\u7A7A\u95F4\u52A8\u7EBF\u4E0E\u514B\u5236\u7ED3\u5C3E"},webnovel:{title:"\u7F51\u6587\u8FDE\u8F7D",desc:"\u7AE0\u672B\u7559\u94A9\u3001\u723D\u70B9\u5151\u73B0\u4E0E\u53E3\u8BED\u8282\u594F"},"news-report":{title:"\u65B0\u95FB\u62A5\u9053",desc:"\u4FE1\u6E90\u5F52\u5C5E\u3001\u65F6\u95F4\u5730\u70B9\u4E0E\u96F6\u81C6\u6D4B"},"academic-paper":{title:"\u5B66\u672F\u8BBA\u6587",desc:"\u672F\u8BED\u7CBE\u786E\u3001\u8BBA\u8BC1\u8FB9\u754C\u4E0E\u4E0D\u786E\u5B9A\u6027"},"formal-document":{title:"\u516C\u6587 / \u62A5\u544A",desc:"\u6743\u8D23\u6E05\u6670\u3001\u7ED3\u8BBA\u524D\u7F6E\u4E0E\u6761\u7406\u683C\u5F0F"},argumentative:{title:"\u8BAE\u8BBA / \u8BC4\u8BBA",desc:"\u8BBA\u636E\u652F\u6491\u3001\u53BB\u7A7A\u8BDD\u4E0E\u514B\u5236\u5BF9\u6BD4"},"self-media":{title:"\u81EA\u5A92\u4F53\u4E13\u680F",desc:"\u8BFB\u8005\u89C6\u89D2\u3001\u4FE1\u606F\u5BC6\u5EA6\u4E0E\u771F\u5B9E\u4F53\u9A8C"},general:{title:"\u901A\u7528\u6DA6\u8272",desc:"\u53BB AI \u8154\u3001\u4FDD\u7559\u539F\u58F0\u4E0E\u81EA\u7136\u8282\u594F"}},en:{fiction:{title:"Literary Fiction",desc:"POV anchors, scene pressure & earned endings"},webnovel:{title:"Webnovel / Serial",desc:"Pacing hooks, banter & continuity ledgers"},"news-report":{title:"News Reporting",desc:"Strict attribution, timeline & zero speculation"},"academic-paper":{title:"Academic Paper",desc:"Scope discipline, hedges & citation fidelity"},"formal-document":{title:"Formal Brief / Memo",desc:"Executive clarity, owners & verifiable metrics"},argumentative:{title:"Essay & Op-Ed",desc:"Grounded claims without mechanical contrasts"},"self-media":{title:"Newsletter / Column",desc:"Reader utility, voice & real observations"},general:{title:"General Prose",desc:"De-AI cleanup preserving author voice"}},es:{fiction:{title:"Ficci\xF3n literaria",desc:"Anclaje de escena, ritmo y cierres ganados"},webnovel:{title:"Novela web",desc:"Ganchos por cap\xEDtulo, di\xE1logos y continuidad"},"news-report":{title:"Cr\xF3nica y noticias",desc:"Atribuci\xF3n rigurosa, hechos y cero conjeturas"},"academic-paper":{title:"Art\xEDculo acad\xE9mico",desc:"Alcance t\xE9cnico, citas y matices exactos"},"formal-document":{title:"Informe formal",desc:"Objetivos claros, m\xE9tricas y responsables"},argumentative:{title:"Ensayo y opini\xF3n",desc:"Tesis s\xF3lidas sin contrastes mec\xE1nicos"},"self-media":{title:"Bolet\xEDn y columna",desc:"Voz directa, casos reales y cero relleno"},general:{title:"Edici\xF3n general",desc:"Limpieza de tono IA conservando tu voz"}},fr:{fiction:{title:"Fiction litt\xE9raire",desc:"Ancrage de point de vue et fins m\xE9rit\xE9es"},webnovel:{title:"Roman feuilleton",desc:"Relances, dialogues vifs et coh\xE9rence"},"news-report":{title:"Journalisme",desc:"Sources sourc\xE9es, faits et z\xE9ro extrapolation"},"academic-paper":{title:"Article scientifique",desc:"Pr\xE9cision m\xE9thodologique et prudence"},"formal-document":{title:"Note & rapport",desc:"D\xE9cisions nettes, chiffres et \xE9ch\xE9ances"},argumentative:{title:"Essai & tribune",desc:"Arguments \xE9tay\xE9s sans sym\xE9trie artificielle"},"self-media":{title:"Chronique & billet",desc:"Ton incarn\xE9, utilit\xE9 directe et sobri\xE9t\xE9"},general:{title:"Style g\xE9n\xE9ral",desc:"Effacer le ton IA sans lisser la voix"}},pt:{fiction:{title:"Fic\xE7\xE3o liter\xE1ria",desc:"Ancoragem de cena, foco e desfechos reais"},webnovel:{title:"Webnovel / S\xE9rie",desc:"Ganchos de cap\xEDtulo, di\xE1logo e continuidade"},"news-report":{title:"Jornalismo",desc:"Fontes verificadas, fatos e zero suposi\xE7\xE3o"},"academic-paper":{title:"Artigo acad\xEAmico",desc:"Escopo claro, cita\xE7\xF5es e rigor cient\xEDfico"},"formal-document":{title:"Relat\xF3rio formal",desc:"Decis\xF5es objetivas, prazos e respons\xE1veis"},argumentative:{title:"Ensaio e opini\xE3o",desc:"Tese firme sem contrastes artificiais"},"self-media":{title:"Newsletter e coluna",desc:"Observa\xE7\xE3o real, ritmo e utilidade direta"},general:{title:"Revis\xE3o geral",desc:"Remover tra\xE7os de IA mantendo sua voz"}},ja:{fiction:{title:"\u7D14\u6587\u5B66\u30FB\u5C0F\u8AAC",desc:"\u8996\u70B9\u306E\u30A2\u30F3\u30AB\u30FC\u3001\u5834\u9762\u5727\u3068\u81EA\u7136\u306A\u7D50\u672B"},webnovel:{title:"Web\u5C0F\u8AAC\u30FB\u9023\u8F09",desc:"\u5F15\u304D\u306E\u8A2D\u8A08\u3001\u639B\u3051\u5408\u3044\u3068\u8A2D\u5B9A\u306E\u9023\u7D9A\u6027"},"news-report":{title:"\u5831\u9053\u30FB\u30CB\u30E5\u30FC\u30B9",desc:"\u53D6\u6750\u6E90\u306E\u660E\u793A\u3001\u6642\u7CFB\u5217\u3068\u63A8\u6E2C\u306E\u6392\u9664"},"academic-paper":{title:"\u5B66\u8853\u8AD6\u6587",desc:"\u7528\u8A9E\u306E\u4E00\u8CAB\u6027\u3001\u7559\u4FDD\u8868\u73FE\u3068\u5F15\u7528\u4FDD\u8B77"},"formal-document":{title:"\u516C\u6587\u66F8\u30FB\u5831\u544A\u66F8",desc:"\u7D50\u8AD6\u5148\u884C\u3001\u62C5\u5F53\u30FB\u6570\u5024\u3068\u7C21\u6F54\u306A\u69CB\u6210"},argumentative:{title:"\u8AD6\u8AAC\u30FB\u30B3\u30E9\u30E0",desc:"\u6839\u62E0\u306B\u57FA\u3065\u304F\u4E3B\u5F35\u3068\u6A5F\u68B0\u7684\u5BFE\u6BD4\u306E\u56DE\u907F"},"self-media":{title:"\u30D6\u30ED\u30B0\u30FBSNS\u8A18\u4E8B",desc:"\u8AAD\u8005\u8996\u70B9\u3001\u5177\u4F53\u4F8B\u3068\u88C5\u98FE\u306E\u524A\u6E1B"},general:{title:"\u6C4E\u7528\u63A8\u6572",desc:"AI\u81ED\u3055\u3092\u629C\u304D\u5143\u306E\u6587\u4F53\u3092\u7DAD\u6301"}},ko:{fiction:{title:"\uC21C\uC218\uBB38\uD559 \xB7 \uC18C\uC124",desc:"\uC2DC\uC810 \uACE0\uC815, \uC7A5\uBA74 \uC555\uB825\uACFC \uC808\uC81C\uB41C \uACB0\uB9D0"},webnovel:{title:"\uC6F9\uC18C\uC124 \xB7 \uC5F0\uC7AC",desc:"\uD68C\uCC28 \uD6C4\uD0B9, \uAD6C\uC5B4\uCCB4 \uB300\uC0AC\uC640 \uC124\uC815 \uC77C\uAD00\uC131"},"news-report":{title:"\uB274\uC2A4 \uBCF4\uB3C4",desc:"\uCDE8\uC7AC\uC6D0 \uBA85\uC2DC, \uC0AC\uC2E4 \uAC80\uC99D\uACFC \uCD94\uCE21 \uBC30\uC81C"},"academic-paper":{title:"\uD559\uC220 \uB17C\uBB38",desc:"\uB17C\uC99D \uBC94\uC704, \uC2E0\uC911\uD55C \uB2E8\uC815\uACFC \uC778\uC6A9 \uBCF4\uC874"},"formal-document":{title:"\uACF5\uBB38 \xB7 \uBCF4\uACE0\uC11C",desc:"\uACB0\uB860 \uC6B0\uC120, \uCC45\uC784 \uC8FC\uCCB4\uC640 \uC218\uCE58 \uAC80\uC99D"},argumentative:{title:"\uCE7C\uB7FC \xB7 \uB17C\uC124",desc:"\uADFC\uAC70 \uC911\uC2EC \uC804\uAC1C\uC640 \uAE30\uACC4\uC801 \uB300\uC870 \uC81C\uAC70"},"self-media":{title:"\uB274\uC2A4\uB808\uD130 \xB7 \uBE14\uB85C\uADF8",desc:"\uB3C5\uC790 \uD6A8\uC6A9, \uC2E4\uC81C \uACBD\uD5D8\uACFC \uAD70\uB354\uB354\uAE30 \uC0AD\uC81C"},general:{title:"\uC77C\uBC18 \uB2E4\uB4EC\uAE30",desc:"AI \uBB38\uCCB4\uB97C \uAC77\uC5B4\uB0B4\uACE0 \uC6D0\uB798 \uC5B4\uC870 \uC720\uC9C0"}},tr:{fiction:{title:"Edebi Kurgu",desc:"Bak\u0131\u015F a\xE7\u0131s\u0131 \xE7apas\u0131 ve hak edilmi\u015F finaller"},webnovel:{title:"Web Roman / Dizi",desc:"B\xF6l\xFCm kancalar\u0131, diyalog ve s\xFCreklilik"},"news-report":{title:"Haber & R\xF6portaj",desc:"Kaynak atf\u0131, kronoloji ve s\u0131f\u0131r tahmin"},"academic-paper":{title:"Akademik Makale",desc:"Terim tutarl\u0131l\u0131\u011F\u0131, s\u0131n\u0131r ve at\u0131f koruma"},"formal-document":{title:"Resmi Rapor",desc:"Net sorumluluk, \xF6l\xE7\xFCtler ve y\xF6netici \xF6zeti"},argumentative:{title:"Deneme & K\xF6\u015Fe",desc:"Kan\u0131tl\u0131 savunma ve yapay z\u0131tl\u0131k temizli\u011Fi"},"self-media":{title:"B\xFClten & Blog",desc:"Ger\xE7ek g\xF6zlem, ak\u0131c\u0131 ritim ve net fayda"},general:{title:"Genel D\xFCzenleme",desc:"\xD6zg\xFCn sesi koruyarak YZ tonunu temizleme"}}},F={zh:{brandTitle:"Human Writing Studio",modeMcp:"Antigravity MCP App",modeDsh:"DSH Web \u5DE5\u4F5C\u53F0",modeOpencode:"OpenCode \u73BB\u7483\u5DE5\u4F5C\u53F0",modeWeb:"Web Studio\uFF08\u73BB\u7483\u5DE5\u4F5C\u53F0\uFF09",themeLight:"\u6D45\u8272\u51B0\u971C",themeDark:"\u6DF1\u8272\u9ED1\u66DC\u77F3",refresh:"\u5237\u65B0\u5DE5\u4F5C\u533A",refreshing:"\u540C\u6B65\u4E2D\u2026",tabOverview:"\u5DE5\u4F5C\u533A\u914D\u7F6E",tabBoard:"\u957F\u7BC7\u534F\u4F5C\u770B\u677F",tabLint:"\u6587\u4F53\u5BA1\u67E5\u4E0E\u8854\u63A5\u8BCA\u65AD",tabLedger:"\u8BBE\u5B9A\u8D26\u672C\u4E0E\u76F2\u8BC4",sectorDeckTitle:"\u5199\u4F5C\u677F\u5757\u4E0E\u4F53\u88C1\u5207\u6362",loadSampleBtn:"\u8F7D\u5165\u672C\u677F\u5757\u8303\u6587",clearPasteBtn:"\u6E05\u7A7A\u5E76\u81EA\u884C\u7C98\u8D34",pasteHint:"\u53EF\u81EA\u7531\u7C98\u8D34\u4F60\u7684\u539F\u521B\u6587\u7A3F\uFF0C\u6216\u70B9\u51FB\u4E0A\u65B9\u4F53\u88C1\u5361\u7247\u4E00\u952E\u5207\u6362\u677F\u5757\u5E76\u91CD\u65B0\u8BCA\u65AD\u3002",overviewConfigTitle:"\u9879\u76EE\u9ED8\u8BA4\u914D\u7F6E\uFF08.humanwriting.json\uFF09",activeSessionLabel:"\u5F53\u524D\u7ED1\u5B9A\u7684 DSH \u4F1A\u8BDD",configActive:"\u5DF2\u542F\u7528",configUnset:"\u672A\u521B\u5EFA",defaultStyle:"\u9ED8\u8BA4\u4F53\u88C1\uFF08Style\uFF09",docType:"\u6587\u6863\u7C7B\u578B\uFF08Document Type\uFF09",contextPath:"\u6743\u5A01\u8BBE\u5B9A / \u8D26\u672C\u8DEF\u5F84\uFF08Context\uFF09",allowedRules:"\u5DF2\u653E\u884C\u89C4\u5219\uFF08Allowlist\uFF09",noAllowed:"\u6682\u65E0\u653E\u884C\u89C4\u5219\u3002",saveDefaults:"\u4FDD\u5B58\u9ED8\u8BA4\u914D\u7F6E",savedDefaults:"\u5DF2\u4FDD\u5B58 .humanwriting.json \u9ED8\u8BA4\u914D\u7F6E\u3002",runtimeTitle:"\u8FD0\u884C\u73AF\u5883\u4E0E\u957F\u7BC7\u4EFB\u52A1\u5305",filesCount:"\u6587\u672C\u6587\u4EF6",rulesCount:"\u786E\u5B9A\u6027\u89C4\u5219",skillsLabel:"\u5185\u7F6E 3 \u5957\u7CBE\u7B80 Skill \u4E0E\u515C\u5E95\u89C4\u5219",noPackages:"\u5DE5\u4F5C\u533A\u6682\u672A\u68C0\u6D4B\u5230\u957F\u7BC7\u5199\u4F5C\u6216\u5BA1\u8BA1\u4EFB\u52A1\u5305\u3002",inspectBoard:"\u8FDB\u5165\u770B\u677F",boardEmpty:"\u6682\u672A\u68C0\u6D4B\u5230\u957F\u7BC7\u5199\u4F5C\u6216\u5BA1\u8BA1\u5305\uFF0C\u53EF\u5148\u8C03\u7528 plan_long_form_writing \u6216 plan_long_form_audit \u751F\u6210\u4EFB\u52A1\u3002",boardTitle:"\u957F\u7BC7\u5206\u5757\u534F\u4F5C\u770B\u677F",packageDir:"\u4EFB\u52A1\u5305\u76EE\u5F55",gatePassed:"\u5DF2\u901A\u8FC7\u6C47\u603B\u95E8\u7981",gateOpen:"\u5BA1\u6838\u8FDB\u884C\u4E2D",lintInputTitle:"\u6587\u7A3F\u8F93\u5165\u4E0E\u4F53\u88C1\u914D\u7F6E",loadFile:"\u52A0\u8F7D\u5DE5\u4F5C\u533A\u6587\u7A3F",selectFilePlaceholder:"\u2014 \u9009\u62E9\u5DE5\u4F5C\u533A\u6587\u7A3F \u2014",styleLabel:"\u5F53\u524D\u677F\u5757",candidateLabel:"\u5F85\u5BA1\u8349\u7A3F / \u6539\u5199\u6587\u672C\uFF08\u652F\u6301\u81EA\u7531\u7C98\u8D34\u4EFB\u610F\u6587\u4F53\uFF09",candidatePlaceholder:"\u7C98\u8D34\u5F85\u5BA1\u6B63\u6587\u3001\u5C0F\u8BF4\u7247\u6BB5\u3001\u65B0\u95FB\u6216\u8BBA\u6587\u8349\u7A3F\u2026\u2026",origLabel:"\u5BF9\u7167\u539F\u6587\uFF08\u53EF\u9009\uFF0C\u540C\u6B65\u6821\u9A8C\u5B9E\u4F53/\u6570\u503C/\u8BED\u4E49\u4FDD\u771F\uFF09",origPlaceholder:"\u53EF\u9009\uFF1A\u7C98\u8D34\u6539\u5199\u524D\u539F\u6587\u4EE5\u6838\u5BF9\u4E0D\u53EF\u53D8\u4FE1\u606F\u4E0E\u6838\u5FC3\u610F\u601D\u2026\u2026",runCheck:"\u8FD0\u884C\u786E\u5B9A\u6027\u8BCA\u65AD\u4E0E\u951A\u70B9\u68C0\u67E5",highlightsTitle:"\u8BCA\u65AD\u7ED3\u679C\u4E0E\u6BB5\u843D\u8854\u63A5",viewInline:"\u539F\u6587\u9AD8\u4EAE",viewAnchors:"\u6BB5\u843D\u8854\u63A5\u8F68",viewVoice:"\u5BF9\u767D\u58F0\u7EBF\u8F68",voiceTurnPrefix:"\u7B2C",voiceTurnSuffix:"\u53E5\u5BF9\u767D",voiceEmpty:"\u6682\u672A\u68C0\u6D4B\u5230\u5F15\u53F7\u6216\u7834\u6298\u53F7\u5BF9\u767D\uFF08\u53EF\u76F4\u63A5\u7C98\u8D34\u5305\u542B\u4EBA\u7269\u5BF9\u8BDD\u7684\u5C0F\u8BF4\u7247\u6BB5\u518D\u8BCA\u65AD\uFF09\u3002",voiceMarkerYes:"\u542B\u8BED\u6C14/\u53E3\u8BED\u52A9\u8BCD",voiceMarkerNo:"\u96F6\u8BED\u6C14\u8BCD",voicePunctYes:"\u6709\u505C\u987F/\u60C5\u7EEA\u8D77\u4F0F",voicePunctNo:"\u7EAF\u5E73\u76F4\u9648\u8FF0",voiceLabels:{bookish_line:"\u4E66\u9762\u8154 / \u7FFB\u8BD1\u8154\u5BF9\u767D",stiff_pivot:"\u5BF9\u79F0\u786C\u5207\u5BF9\u767D",flat_turn:"\u8282\u5F8B\u5E73\u76F4\u7F3A\u60C5\u7EEA",lively_turn:"\u53E3\u8BED\u8282\u594F\u81EA\u7136"},noFindings:"\u672A\u547D\u4E2D\u786E\u5B9A\u6027\u89C4\u5219\u3002",runPromptHint:"\u70B9\u51FB\u5DE6\u4FA7\u201C\u8FD0\u884C\u786E\u5B9A\u6027\u8BCA\u65AD\u4E0E\u951A\u70B9\u68C0\u67E5\u201D\u6216\u5207\u6362\u677F\u5757\u8F7D\u5165\u8303\u6587\u67E5\u770B\u7ED3\u679C\u3002",allowBtn:"+ \u5FFD\u7565\u89C4\u5219",paraPrefix:"\u7B2C",paraSuffix:"\u6BB5",anchoredBadge:"\u8854\u63A5\u6B63\u5E38",flaggedBadge:"\u5F85\u4FEE\u951A\u70B9",timeLabel:"\u65F6\u95F4\u951A\u70B9",settingLabel:"\u573A\u666F\u951A\u70B9",timeUnmarked:"\u672A\u663E\u5F0F\u6807\u51FA",settingInherited:"\u627F\u63A5\u524D\u6BB5",anchorLabels:{bare_setting:"\u7F3A\u5931\u5F52\u5C5E\u4E3B\u8BED\uFF08\u88F8\u573A\u6240\u8D77\u7B14\uFF09",spec_sheet_intro:"\u5173\u7CFB\u540E\u7F6E / \u89C4\u683C\u5806\u780C",ungrounded_event:"\u7F3A\u5931\u4E8B\u4EF6\u65F6\u95F4\u4E0E\u5728\u573A\u524D\u63D0",anchored:"\u5DF2\u951A\u5B9A\uFF08\u542B\u660E\u786E\u4E3B\u8BED/\u5F52\u5C5E\uFF09",narrative_flow:"\u5E38\u89C4\u53D9\u8FF0\u63A8\u8FDB"},fixGuideTitle:"\u5EFA\u8BAE\u4F18\u5148\u4FEE\u590D\uFF1A",fixAdvice:{ANCHOR002:"\u4EBA\u7269\u51FA\u573A\u5148\u70B9\u660E\u4E0E\u201C\u6211\u201D\u7684\u5173\u7CFB\uFF08\u5982\u201C\u6211\u59BB\u5B50\u2026\u2026\u201D\uFF09\uFF0C\u907F\u514D\u9996\u6BB5\u96C6\u4E2D\u7F57\u5217\u5E74\u9F84/\u8EAB\u9AD8/\u5916\u8C8C\u89C4\u683C\u8868\u3002",ANCHOR001:"\u4ECE\u4ED6\u4EBA\u89C6\u89D2\u5207\u5165\u65B0\u573A\u6240\u65F6\u8865\u5168\u5F52\u5C5E\u4E0E\u4E3B\u8BED\uFF08\u5982\u201C\u6211\u516C\u53F8\u7684\u529E\u516C\u5BA4\u2026\u2026\u201D\uFF09\uFF0C\u907F\u514D\u88F8\u540D\u8BCD\u7A81\u5140\u5F00\u6BB5\u3002",ANCHOR003:"\u8FDB\u5165\u201C\u5E74\u4F1A\u90A3\u5929/\u805A\u9910\u90A3\u665A\u201D\u7B49\u4E8B\u4EF6\u524D\u5148\u4EA4\u4EE3\u65F6\u95F4\u5750\u6807\u4E0E\u5BB6\u5C5E/\u5173\u952E\u4EBA\u7269\u5728\u573A\u539F\u56E0\u3002",FLOW001:"\u5C06\u6563\u70B9\u5F0F\u901F\u5199\u6536\u62E2\u5230\u4E00\u6761\u8FDE\u8D2F\u56E0\u679C\u4E0E\u89C6\u89D2\u52A8\u7EBF\u4E2D\uFF0C\u5207\u5FCC\u56E0\u201C\u53BB AI \u5473\u201D\u800C\u5220\u5149\u4E3B\u8BED\u4E0E\u8FC7\u6E21\u3002",VOICE001:"\u5220\u6389\u53F0\u8BCD\u91CC\u7684\u201C\u5E76\u672A/\u7F3A\u4E4F\u6709\u6548\u6C9F\u901A/\u6050\u6015\u6CA1\u6709\u201D\u7B49\u4E66\u9762\u865A\u8BCD\uFF0C\u6309\u4EBA\u7269\u8EAB\u4EFD\u4E0E\u6025\u8E81/\u6577\u884D\u60C5\u7EEA\u6362\u6210\u6D3B\u4EBA\u8BF4\u8BDD\u7684\u8BED\u5E8F\u548C\u8BED\u6C14\u8BCD\u3002",VOICE002:"\u6BCF 3 \u8F6E\u5BF9\u767D\u81F3\u5C11\u53BB\u6389 1 \u4E2A\u201C\u8F7B\u58F0\u9053/\u6DE1\u6DE1\u5730\u8BF4/\u7F13\u7F13\u5F00\u53E3\u201D\u6A21\u677F\u6807\u7B7E\uFF0C\u6539\u7528\u5177\u4F53\u624B\u52BF\u52A8\u4F5C\u6216\u76F4\u63A5\u7559\u767D\u3002",VOICE003:"\u6E05\u7406\u201C\u67D0\u79CD/\u4E00\u4E1D/\u6CDB\u8D77/\u773C\u5E95\u95EA\u8FC7/\u7A7A\u6C14\u4EFF\u4F5B\u201D\u7B49\u62BD\u8C61\u5957\u58F3\uFF0C\u7528\u5177\u4F53\u52A8\u4F5C\u548C\u53EF\u611F\u7EC6\u8282\u66FF\u4EE3\u6C1B\u56F4\u5E9F\u8BDD\u3002",VOICE004:"\u591A\u8F6E\u8FDE\u7EED\u5BF9\u767D\u957F\u5EA6\u8FC7\u4E8E\u6574\u9F50\u4E14\u96F6\u60C5\u7EEA\u8D77\u4F0F\uFF1A\u52A0\u5165\u62A2\u8BDD\u3001\u53CD\u95EE\u3001\u72B9\u8C6B\u505C\u987F\uFF08\u2014\u2014/\u2026\u2026\uFF09\u6216\u4E00\u4E24\u6B21\u6001\u5EA6\u8F6C\u6298\u3002",DIAL001:"\u6253\u7834\u201C\u6211\u4E0D\u662FA\uFF0C\u6211\u53EA\u662FB\u201D\u5BF9\u79F0\u786C\u5207\uFF0C\u7528\u53E3\u8BED\u8FC7\u6E21\uFF08\u201C\u884C\u5457\u201D\u201C\u5012\u4E5F\u4E0D\u662F\u201D\u201C\u7B97\u4E86\u201D\uFF09\u8F6F\u5316\u6216\u5236\u9020\u78B0\u649E\u3002",DIAL002:"\u628A\u5BA2\u670D\u5F0F\u7406\u6027\u8154\u6539\u5199\u4E3A\u5F53\u524D\u573A\u666F\u4E0B\u6709\u79C1\u5FC3\u3001\u6709\u706B\u6C14\u6216\u6709\u987E\u5FCC\u7684\u771F\u5B9E\u56DE\u5E94\u3002",DIAL003:"\u957F\u6BB5\u8FDE\u7EED\u5BF9\u767D\u7F3A\u5C11\u201C\u554A/\u5427/\u5462/\u5457/\u7B97\u4E86\u201D\u7B49\u81EA\u7136\u8BED\u6C14\u8BCD\u548C\u63D0\u95EE\u505C\u987F\uFF0C\u8BFB\u51FA\u58F0\u505A\u4E8C\u904D\u53E3\u8BED\u7CBE\u4FEE\u3002"},ledgerTitle:"\u4EBA\u7269\u4E0E\u4E16\u754C\u89C2\u8FDE\u7EED\u6027\u8D26\u672C",confirmed:"\u5DF2\u786E\u8BA4",pending:"\u5F85\u5B9A\u60AC\u5FF5",conflicts:"\u51B2\u7A81",ledgerEmpty:"\u8BF7\u5728\u201C\u5DE5\u4F5C\u533A\u914D\u7F6E\u201D\u4E2D\u6307\u5B9A Context \u8DEF\u5F84\uFF08\u5982 ledger.md\uFF09\u4EE5\u5728\u6B64\u5B9E\u65F6\u9884\u89C8\u8FDE\u7EED\u6027\u8D26\u672C\u3002",abTitle:"\u53CC\u76F2 A/B \u5BA1\u6821\u5BF9\u7167",totalVotes:"\u603B\u7968\u6570",origWins:"\u539F\u6587\u80DC",candWins:"\u6539\u5199\u80DC",ties:"\u5E73\u5C40",abOriginal:"\u539F\u59CB\u6587\u672C\uFF08Original\uFF09",abCandidate:"\u4FEE\u8BA2\u6587\u672C\uFF08Candidate\uFF09",startBlind:"\u751F\u6210\u76F2\u8BC4 A/B \u7EC4\u5BF9",loadAbSampleBtn:"\u8F7D\u5165\u793A\u4F8B\u5BF9\u6BD4",versionA:"\u7248\u672C A\uFF08\u5DF2\u6253\u4E71\uFF09",versionB:"\u7248\u672C B\uFF08\u5DF2\u6253\u4E71\uFF09",preferA:"\u504F\u597D A",preferB:"\u504F\u597D B",tieBtn:"\u4E24\u8005\u76F8\u5F53",insufficientBtn:"\u4F9D\u636E\u4E0D\u8DB3",pasteNeedText:"\u8BF7\u5148\u8F7D\u5165\u8303\u6587\u3001\u6253\u5F00\u5DE5\u4F5C\u533A\u6587\u7A3F\u6216\u81EA\u884C\u7C98\u8D34\u5F85\u5BA1\u6587\u672C\u3002",pasteNeedPair:"\u8BF7\u540C\u65F6\u586B\u5199\u539F\u6587\u4E0E\u4FEE\u8BA2\u6587\u672C\u540E\u518D\u542F\u52A8\u76F2\u8BC4\u3002",statusReady:"\u72B6\u6001\u6B63\u5E38",statusRevise:"\u5F85\u4FEE\u8BA2",statusBlocked:"\u5DF2\u62E6\u622A",statusClaimed:"\u5904\u7406\u4E2D",statusSubmitted:"\u5DF2\u901A\u8FC7",statusPending:"\u6392\u961F\u4E2D",statusApproved:"\u5DF2\u6279\u51C6",statusPass:"\u901A\u8FC7",leasePrefix:"\u5269\u4F59 ",leaseMin:"\u5206",leaseSec:"\u79D2",scoreWord:"\u5206",literalsLabel:"\u4E0D\u53EF\u53D8\u5B57\u9762\u6821\u9A8C",fidelityLabel:"\u539F\u610F\u4FDD\u771F"},en:{brandTitle:"Human Writing Studio",modeMcp:"Antigravity MCP App",modeDsh:"DSH Web Studio",modeOpencode:"OpenCode Studio",modeWeb:"Web Studio",themeLight:"Light Frost",themeDark:"Dark Obsidian",refresh:"Refresh",refreshing:"Syncing...",tabOverview:"Workspace",tabBoard:"Long-Form Board",tabLint:"Lint & Anchors",tabLedger:"Ledger & Blind A/B",sectorDeckTitle:"Genre Sector Switcher",loadSampleBtn:"Load Sector Sample",clearPasteBtn:"Clear & Paste Your Own",pasteHint:"Freely paste your own draft above, or switch sector cards to run a different genre check.",overviewConfigTitle:"Workspace Defaults (.humanwriting.json)",activeSessionLabel:"Bound DSH Session",configActive:"Active",configUnset:"Not Created",defaultStyle:"Default Style",docType:"Document Type",contextPath:"Authoritative Context / Ledger Path",allowedRules:"Suppressed Lint Rules",noAllowed:"No suppressed rules.",saveDefaults:"Save Defaults",savedDefaults:"Saved .humanwriting.json defaults.",runtimeTitle:"Runtime & Active Packages",filesCount:"text files",rulesCount:"deterministic rules",skillsLabel:"3 Lean Skills + Built-in Fallback",noPackages:"No long-form writing or chunk-audit packages found in workspace.",inspectBoard:"Inspect Board",boardEmpty:"No long-form packages detected yet. Run plan_long_form_writing or plan_long_form_audit to start a project.",boardTitle:"Long-Form Task Board",packageDir:"Package Directory",gatePassed:"Gate Passed",gateOpen:"In Progress",lintInputTitle:"Draft Input & Genre Controls",loadFile:"Load Workspace File",selectFilePlaceholder:"-- Load workspace file --",styleLabel:"Active Sector",candidateLabel:"Candidate / Draft Prose (Paste Any Text Freely)",candidatePlaceholder:"Paste your own English draft, novel scene, article, paper, or memo to inspect...",origLabel:"Original Text (Optional \u2014 checks literals & fidelity)",origPlaceholder:"Optional: paste source text before rewriting to verify protected facts and meaning fidelity...",runCheck:"Run Lint & Anchor Check",highlightsTitle:"Diagnostics & Paragraph Anchors",viewInline:"Inline Highlights",viewAnchors:"Paragraph Anchor Map",viewVoice:"Dialogue Voice Track",voiceTurnPrefix:"Turn ",voiceTurnSuffix:"",voiceEmpty:"No quoted or em-dash dialogue lines detected yet. Paste a spoken scene to inspect cadence.",voiceMarkerYes:"Spoken marker",voiceMarkerNo:"No spoken marker",voicePunctYes:"Pitch / pause cue",voicePunctNo:"Flat declarative",voiceLabels:{bookish_line:"Bookish / Essay Line",stiff_pivot:"Stiff Binary Cut",flat_turn:"Flat Cadence",lively_turn:"Natural Speech"},noFindings:"No lint patterns matched.",runPromptHint:"Run a check, switch genre cards above, or paste your own text on the left.",allowBtn:"+ Allow",paraPrefix:"P",paraSuffix:"",anchoredBadge:"Anchored",flaggedBadge:"Needs Anchor",timeLabel:"Time cue",settingLabel:"Setting cue",timeUnmarked:"Unstated",settingInherited:"Carried from prior beat",anchorLabels:{bare_setting:"Missing Subject / Unowned Setting",spec_sheet_intro:"Delayed Relationship / Spec-Sheet Intro",ungrounded_event:"Missing Event Time & Attendance",anchored:"Anchored (Explicit Owner / Subject)",narrative_flow:"Sequential Narrative Flow"},fixGuideTitle:"Recommended Repairs:",fixAdvice:{ANCHOR002:'State the character relationship to the POV narrator upfront (e.g., "My wife Clara..."), rather than stacking age/height/body specs first.',ANCHOR001:`Name ownership when entering a new place right after another character (e.g., "My company's office...") instead of a bare setting noun.`,ANCHOR003:'Ground when the event happened ("Last December...") and why companions are present before jumping into party or dinner dialogue.',FLOW001:"Stitch fragmented opening cards into one continuous POV cause-and-effect chain instead of stripping subjects during de-AI pruning.",VOICE001:'Replace essay diction in speech ("I am unable to", "nevertheless", "effective communication") with contractions and spoken phrasing.',VOICE002:'Cut repetitive "said softly / quietly / calmly" tags at least once every three turns and use concrete action beats instead.',VOICE003:'Remove clustered abstract wrappers ("a hint of", "a flicker of", "air seemed to freeze") and replace with observable behavior.',VOICE004:"Break uniform multi-turn dialogue cadence with interruptions, questions, hesitations, and one emotional shift across 4+ turns.",DIAL001:'Break stiff "Not X, just Y" spoken symmetry with a natural opener, pushback, or unfinished thought.',DIAL002:"Rewrite customer-service phrasing to reflect what this character actually wants or hides in the moment.",DIAL003:"Long dialogue runs lack natural particles, contractions, or pitch variation; run a read-aloud second polish pass."},ledgerTitle:"Continuity Ledger Viewer",confirmed:"Confirmed",pending:"Pending",conflicts:"Conflicts",ledgerEmpty:'Set "context" in Workspace (.humanwriting.json) to preview your continuity ledger here.',abTitle:"Blind A/B Evaluation",totalVotes:"Total",origWins:"Orig",candWins:"Rev",ties:"Tie",abOriginal:"Original",abCandidate:"Candidate",startBlind:"Start Blind A/B Pair",loadAbSampleBtn:"Load Sample Pair",versionA:"Version A",versionB:"Version B",preferA:"Prefer A",preferB:"Prefer B",tieBtn:"Tie",insufficientBtn:"Insufficient Evidence",pasteNeedText:"Load a sample, select a file, or paste your own text first.",pasteNeedPair:"Provide both Original and Candidate texts.",statusReady:"ready",statusRevise:"revise",statusBlocked:"blocked",statusClaimed:"claimed",statusSubmitted:"approved",statusPending:"pending",statusApproved:"approved",statusPass:"pass",leasePrefix:"",leaseMin:"m ",leaseSec:"s left",scoreWord:"Score",literalsLabel:"Literals",fidelityLabel:"Fidelity"},es:{brandTitle:"Human Writing Studio",modeMcp:"Antigravity MCP App",modeDsh:"Panel Web DSH",modeOpencode:"OpenCode Studio",modeWeb:"Web Studio",themeLight:"Cristal Claro",themeDark:"Obsidiana Oscura",refresh:"Actualizar",refreshing:"Sincronizando\u2026",tabOverview:"Espacio de trabajo",tabBoard:"Tablero largo",tabLint:"Lint y Anclajes",tabLedger:"Registro y A/B",sectorDeckTitle:"Selector de g\xE9nero y m\xF3dulo",loadSampleBtn:"Cargar ejemplo del sector",clearPasteBtn:"Limpiar y pegar texto",pasteHint:"Editor limpio: pega tu propio borrador abajo y ejecuta el diagn\xF3stico.",overviewConfigTitle:"Preferencias (.humanwriting.json)",activeSessionLabel:"Sesi\xF3n DSH vinculada",configActive:"Activo",configUnset:"Sin crear",defaultStyle:"Estilo predeterminado",docType:"Tipo de documento",contextPath:"Ruta del registro / contexto",allowedRules:"Reglas permitidas",noAllowed:"Sin reglas excluidas.",saveDefaults:"Guardar ajustes",savedDefaults:"Ajustes guardados en .humanwriting.json.",runtimeTitle:"Entorno y paquetes activos",filesCount:"archivos",rulesCount:"reglas activas",skillsLabel:"3 Skills modulares + respaldo integrado",noPackages:"No se detectaron paquetes de redacci\xF3n o auditor\xEDa larga.",inspectBoard:"Ver tablero",boardEmpty:"No hay paquetes de manuscrito largo todav\xEDa. Ejecuta plan_long_form_writing primero.",boardTitle:"Tablero de colaboraci\xF3n por bloques",packageDir:"Directorio del paquete",gatePassed:"Compuerta superada",gateOpen:"En curso",lintInputTitle:"Entrada y control de g\xE9nero",loadFile:"Cargar archivo del proyecto",selectFilePlaceholder:"-- Cargar archivo --",styleLabel:"Sector activo",candidateLabel:"Borrador / Texto a revisar (pega libremente)",candidatePlaceholder:"Pega tu cap\xEDtulo, noticia, ensayo o informe en espa\xF1ol para analizarlo\u2026",origLabel:"Texto original (opcional: verifica cifras y sentido)",origPlaceholder:"Opcional: pega el texto original para verificar datos protegidos y fidelidad\u2026",runCheck:"Ejecutar Lint y Anclajes",highlightsTitle:"Diagn\xF3stico y Anclajes por p\xE1rrafo",viewInline:"Resaltado directo",viewAnchors:"Mapa de anclajes",viewVoice:"Pista de voz dialogada",voiceTurnPrefix:"Turno ",voiceTurnSuffix:"",voiceEmpty:"A\xFAn no se detectan di\xE1logos con comillas o raya. Pega una escena hablada para analizar el ritmo.",voiceMarkerYes:"Marcador oral",voiceMarkerNo:"Sin marcador oral",voicePunctYes:"Matiz / pausa",voicePunctNo:"Plano declarativo",voiceLabels:{bookish_line:"Tono libresco",stiff_pivot:"Corte binario r\xEDgido",flat_turn:"Ritmo plano",lively_turn:"Habla natural"},noFindings:"No se activaron patrones.",runPromptHint:"Ejecuta el an\xE1lisis o cambia de sector arriba para ver ejemplos y diagn\xF3sticos.",allowBtn:"+ Permitir",paraPrefix:"P",paraSuffix:"",anchoredBadge:"Anclado",flaggedBadge:"Falta ancla",timeLabel:"Tiempo",settingLabel:"Escenario",timeUnmarked:"Sin precisar",settingInherited:"Heredado del bloque previo",anchorLabels:{bare_setting:"Lugar sin due\xF1o ni sujeto",spec_sheet_intro:"Relaci\xF3n tard\xEDa / Ficha de rasgos",ungrounded_event:"Salto sin fecha ni motivo",anchored:"Anclado (sujeto claro)",narrative_flow:"Flujo narrativo continuo"},fixGuideTitle:"Reparaciones recomendadas:",fixAdvice:{ANCHOR002:"Indica la relaci\xF3n con el narrador desde la primera frase (\xABMi esposa Luc\xEDa\u2026\xBB) en lugar de apilar edad, altura y rasgos f\xEDsicos.",ANCHOR001:"Aclara a qui\xE9n pertenece el lugar al cambiar de p\xE1rrafo despu\xE9s de otro personaje (\xABLa oficina de mi empresa\u2026\xBB).",ANCHOR003:"Sit\xFAa cu\xE1ndo ocurri\xF3 el evento (\xABEl a\xF1o pasado\u2026\xBB) y por qu\xE9 asisti\xF3 tu acompa\xF1ante antes de entrar al brindis.",FLOW001:"Une los fragmentos iniciales en una l\xEDnea causal continua; evitar el tono IA no implica borrar sujetos.",VOICE001:"Sustituye el registro escrito (\xABno obstante\xBB, \xABcarecemos de comunicaci\xF3n\xBB) por giros orales reales (\xABoye\xBB, \xABpues\xBB, \xABmira\xBB).",VOICE002:"Reduce las muletillas \xABdijo suavemente / con calma\xBB al menos una vez cada tres turnos usando gestos concretos.",VOICE003:"Recorta acumulaciones abstractas (\xABun destello de\xBB, \xABel aire pareci\xF3 congelarse\xBB) y describe acciones visibles.",VOICE004:"Rompe la monoton\xEDa de longitud y puntos seguidos con preguntas, interrupciones o un cambio de tono emocional.",DIAL001:"Evita simetr\xEDas r\xEDgidas en di\xE1logo; introduce evasivas o transiciones orales espont\xE1neas.",DIAL002:"Cambia el tono de manual corporativo por la urgencia y el registro propio del personaje.",DIAL003:"Aplica una segunda lectura en voz alta para devolver matices orales a las r\xE9plicas planas."},ledgerTitle:"Libro de continuidad",confirmed:"Confirmados",pending:"Pendientes",conflicts:"Conflictos",ledgerEmpty:'Configura "context" (ej. ledger.md) para previsualizar el libro de continuidad aqu\xED.',abTitle:"Evaluaci\xF3n ciega A/B",totalVotes:"Total",origWins:"Original",candWins:"Revisado",ties:"Empate",abOriginal:"Original",abCandidate:"Candidato",startBlind:"Generar par A/B ciego",loadAbSampleBtn:"Cargar par de ejemplo",versionA:"Versi\xF3n A",versionB:"Versi\xF3n B",preferA:"Prefiero A",preferB:"Prefiero B",tieBtn:"Empate",insufficientBtn:"Evidencia insuficiente",pasteNeedText:"Carga un ejemplo, un archivo o pega tu propio texto primero.",pasteNeedPair:"Introduce tanto el texto original como el revisado.",statusReady:"listo",statusRevise:"revisar",statusBlocked:"bloqueado",statusClaimed:"en curso",statusSubmitted:"aprobado",statusPending:"pendiente",statusApproved:"aprobado",statusPass:"correcto",leasePrefix:"quedan ",leaseMin:"m ",leaseSec:"s",scoreWord:"Punt.",literalsLabel:"Datos protegidos",fidelityLabel:"Fidelidad"},fr:{brandTitle:"Human Writing Studio",modeMcp:"Antigravity MCP App",modeDsh:"Tableau Web DSH",modeOpencode:"OpenCode Studio",modeWeb:"Web Studio",themeLight:"Verre Givr\xE9",themeDark:"Obsidienne",refresh:"Actualiser",refreshing:"Synchro\u2026",tabOverview:"Espace de travail",tabBoard:"Suivi multi-blocs",tabLint:"Lint & Ancrages",tabLedger:"Registre & A/B",sectorDeckTitle:"S\xE9lecteur de genre & module",loadSampleBtn:"Charger un exemple",clearPasteBtn:"Vider et coller",pasteHint:"Zone pr\xEAte : collez votre propre texte en fran\xE7ais ci-dessous et lancez l\u2019analyse.",overviewConfigTitle:"Param\xE8tres (.humanwriting.json)",activeSessionLabel:"Session DSH li\xE9e",configActive:"Actif",configUnset:"Non cr\xE9\xE9",defaultStyle:"Style par d\xE9faut",docType:"Type de document",contextPath:"Chemin du registre / contexte",allowedRules:"R\xE8gles ignor\xE9es",noAllowed:"Aucune r\xE8gle ignor\xE9e.",saveDefaults:"Enregistrer",savedDefaults:"Param\xE8tres enregistr\xE9s dans .humanwriting.json.",runtimeTitle:"Moteur et paquets actifs",filesCount:"fichiers",rulesCount:"r\xE8gles d\xE9terministes",skillsLabel:"3 Skills cibl\xE9es + guide int\xE9gr\xE9",noPackages:"Aucun paquet de r\xE9daction longue d\xE9tect\xE9 dans l\u2019espace.",inspectBoard:"Ouvrir le suivi",boardEmpty:"Aucun paquet long d\xE9tect\xE9. Lancez plan_long_form_writing pour d\xE9marrer.",boardTitle:"Tableau de collaboration par blocs",packageDir:"R\xE9pertoire du paquet",gatePassed:"Validation atteinte",gateOpen:"En cours",lintInputTitle:"Saisie et choix du genre",loadFile:"Charger un fichier",selectFilePlaceholder:"-- Choisir un fichier --",styleLabel:"Secteur actif",candidateLabel:"Texte \xE0 analyser (collage libre)",candidatePlaceholder:"Collez votre chapitre, d\xE9p\xEAche, article scientifique ou note ici\u2026",origLabel:"Texte source (optionnel \u2014 v\xE9rifie chiffres et sens)",origPlaceholder:"Optionnel : collez la version d\u2019origine pour v\xE9rifier la fid\xE9lit\xE9\u2026",runCheck:"Lancer Lint & Ancrages",highlightsTitle:"Constats & Ancrages par paragraphe",viewInline:"Surlignage en ligne",viewAnchors:"Carte des ancrages",viewVoice:"Piste vocale & dialogues",voiceTurnPrefix:"R\xE9plique ",voiceTurnSuffix:"",voiceEmpty:"Aucune r\xE9plique entre guillemets ou tiret d\xE9tect\xE9e. Collez une sc\xE8ne dialogu\xE9e pour analyser la cadence.",voiceMarkerYes:"Marqueur oral",voiceMarkerNo:"Sans marqueur oral",voicePunctYes:"Inflexion / pause",voicePunctNo:"D\xE9claratif plat",voiceLabels:{bookish_line:"Registre \xE9crit / fig\xE9",stiff_pivot:"Pivot binaire rigide",flat_turn:"Cadence monotone",lively_turn:"Parole vivante"},noFindings:"Aucun motif d\xE9tect\xE9.",runPromptHint:"Lancez l\u2019analyse ou changez de carte genre ci-dessus.",allowBtn:"+ Ignorer",paraPrefix:"\xA7",paraSuffix:"",anchoredBadge:"Ancr\xE9",flaggedBadge:"\xC0 ancrer",timeLabel:"Rep\xE8re temps",settingLabel:"Lieu",timeUnmarked:"Non pr\xE9cis\xE9",settingInherited:"Repris du bloc pr\xE9c\xE9dent",anchorLabels:{bare_setting:"Lieu sans possesseur ni sujet",spec_sheet_intro:"Relation tardive / Fiche signal\xE9tique",ungrounded_event:"Saut sans date ni pr\xE9sence expliqu\xE9e",anchored:"Ancr\xE9 (sujet explicite)",narrative_flow:"Encha\xEEnement narratif suivi"},fixGuideTitle:"Corrections prioritaires :",fixAdvice:{ANCHOR002:"Pr\xE9cisez d\u2019embl\xE9e le lien avec le narrateur (\xAB Ma femme Camille\u2026 \xBB) au lieu d\u2019empiler \xE2ge, taille et physique d\xE8s la premi\xE8re phrase.",ANCHOR001:"Nommez le possesseur du lieu en changeant de paragraphe apr\xE8s un autre personnage (\xAB Le bureau de mon agence\u2026 \xBB).",ANCHOR003:"Ancrez la date (\xAB L\u2019hiver dernier\u2026 \xBB) et la pr\xE9sence des proches avant d\u2019entrer dans la sc\xE8ne du banquet.",FLOW001:"Reliez les vignettes d\u2019ouverture en une cha\xEEne causale claire sans supprimer les sujets grammaticaux.",VOICE001:"Remplacez la langue \xE9crite (\xAB n\xE9anmoins \xBB, \xAB nous manquons de communication \xBB) par de l\u2019oral vivant (\xAB \xE9coute \xBB, \xAB bon \xBB, \xAB attends \xBB).",VOICE002:"Supprimez les incises r\xE9p\xE9titives (\xAB dit-elle doucement \xBB) au moins un tour sur trois au profit d\u2019un geste pr\xE9cis.",VOICE003:"All\xE9gez les formules creuses (\xAB une lueur de \xBB, \xAB l\u2019air sembla se figer \xBB) au profit de faits observables.",VOICE004:"Cassez la r\xE9gularit\xE9 des phrases d\xE9claratives avec des coupes, h\xE9sitations, questions et un virage \xE9motionnel.",DIAL001:"\xC9vitez les oppositions sym\xE9triques fig\xE9es ; laissez la r\xE9plique glisser ou interrompre naturellement.",DIAL002:"Remplacez le ton de service client par le mobile et le registre r\xE9el du personnage.",DIAL003:"Relisez les dialogues \xE0 voix haute en seconde passe pour restaurer souffle et particules orales."},ledgerTitle:"Registre de continuit\xE9",confirmed:"Confirm\xE9s",pending:"En attente",conflicts:"Conflits",ledgerEmpty:'D\xE9finissez "context" (ex. ledger.md) pour afficher votre registre ici.',abTitle:"\xC9valuation en double aveugle A/B",totalVotes:"Total",origWins:"Original",candWins:"R\xE9vis\xE9",ties:"\xC9galit\xE9",abOriginal:"Original",abCandidate:"Candidat",startBlind:"Lancer une paire A/B",loadAbSampleBtn:"Charger exemple A/B",versionA:"Version A",versionB:"Version B",preferA:"Pr\xE9f\xE9rer A",preferB:"Pr\xE9f\xE9rer B",tieBtn:"\xC9galit\xE9",insufficientBtn:"Preuves insuffisantes",pasteNeedText:"Chargez un exemple ou collez votre texte d\u2019abord.",pasteNeedPair:"Fournissez les deux textes (Original et Candidat).",statusReady:"pr\xEAt",statusRevise:"\xE0 revoir",statusBlocked:"bloqu\xE9",statusClaimed:"en cours",statusSubmitted:"approuv\xE9",statusPending:"en attente",statusApproved:"approuv\xE9",statusPass:"valid\xE9",leasePrefix:"reste ",leaseMin:"m ",leaseSec:"s",scoreWord:"Score",literalsLabel:"Faits prot\xE9g\xE9s",fidelityLabel:"Fid\xE9lit\xE9"},pt:{brandTitle:"Human Writing Studio",modeMcp:"Antigravity MCP App",modeDsh:"Painel Web DSH",modeOpencode:"OpenCode Studio",modeWeb:"Web Studio",themeLight:"Vidro Claro",themeDark:"Obsidiana Escura",refresh:"Atualizar",refreshing:"Sincronizando\u2026",tabOverview:"Configura\xE7\xE3o",tabBoard:"Quadro Longo",tabLint:"Lint e \xC2ncoras",tabLedger:"Registro e A/B",sectorDeckTitle:"Seletor de g\xEAnero e m\xF3dulo",loadSampleBtn:"Carregar exemplo do setor",clearPasteBtn:"Limpar e colar texto",pasteHint:"Editor limpo \u2014 cole seu pr\xF3prio texto abaixo e execute o diagn\xF3stico.",overviewConfigTitle:"Padr\xF5es (.humanwriting.json)",activeSessionLabel:"Sess\xE3o DSH vinculada",configActive:"Ativo",configUnset:"N\xE3o criado",defaultStyle:"Estilo padr\xE3o",docType:"Tipo de documento",contextPath:"Caminho do registro / contexto",allowedRules:"Regras liberadas",noAllowed:"Nenhuma regra liberada.",saveDefaults:"Salvar padr\xF5es",savedDefaults:"Padr\xF5es salvos em .humanwriting.json.",runtimeTitle:"Ambiente e pacotes ativos",filesCount:"arquivos",rulesCount:"regras ativas",skillsLabel:"3 Skills enxutas + guia embutido",noPackages:"Nenhum pacote de escrita longa encontrado.",inspectBoard:"Abrir quadro",boardEmpty:"Nenhum pacote longo detectado ainda. Execute plan_long_form_writing para iniciar.",boardTitle:"Quadro de escrita em blocos",packageDir:"Pasta do pacote",gatePassed:"Portal aprovado",gateOpen:"Em andamento",lintInputTitle:"Texto e controle de g\xEAnero",loadFile:"Carregar arquivo",selectFilePlaceholder:"-- Carregar arquivo --",styleLabel:"Setor ativo",candidateLabel:"Texto / Rascunho (cole livremente)",candidatePlaceholder:"Cole seu cap\xEDtulo, reportagem, artigo ou relat\xF3rio para revisar\u2026",origLabel:"Texto original (opcional \u2014 checa dados e sentido)",origPlaceholder:"Opcional: cole o original antes da revis\xE3o para conferir fidelidade\u2026",runCheck:"Executar Lint e \xC2ncoras",highlightsTitle:"Achados e Mapa de \xC2ncoras",viewInline:"Destaques no texto",viewAnchors:"Trilha de \xE2ncoras",viewVoice:"Trilha de voz & di\xE1logos",voiceTurnPrefix:"Fala ",voiceTurnSuffix:"",voiceEmpty:"Nenhuma fala com aspas ou travess\xE3o detectada. Cole uma cena com di\xE1logo para avaliar o ritmo.",voiceMarkerYes:"Marca oral",voiceMarkerNo:"Sem marca oral",voicePunctYes:"Pausa / inflex\xE3o",voicePunctNo:"Declarativo plano",voiceLabels:{bookish_line:"Fala livresca",stiff_pivot:"Corte bin\xE1rio r\xEDgido",flat_turn:"Cad\xEAncia plana",lively_turn:"Fala natural"},noFindings:"Nenhum padr\xE3o acionado.",runPromptHint:"Execute a verifica\xE7\xE3o ou escolha outro cart\xE3o de g\xEAnero acima.",allowBtn:"+ Liberar",paraPrefix:"\xA7",paraSuffix:"",anchoredBadge:"Ancorado",flaggedBadge:"Falta \xE2ncora",timeLabel:"Tempo",settingLabel:"Cen\xE1rio",timeUnmarked:"N\xE3o informado",settingInherited:"Mantido do par\xE1grafo anterior",anchorLabels:{bare_setting:"Local sem dono ou sujeito",spec_sheet_intro:"V\xEDnculo tardio / Ficha de tra\xE7os",ungrounded_event:"Salto sem data ou motivo de presen\xE7a",anchored:"Ancorado (sujeito claro)",narrative_flow:"Fluxo narrativo cont\xEDnuo"},fixGuideTitle:"Corre\xE7\xF5es recomendadas:",fixAdvice:{ANCHOR002:"Apresente o v\xEDnculo com o narrador j\xE1 na primeira frase (\u201CMinha esposa Beatriz\u2026\u201D) em vez de empilhar ficha f\xEDsica.",ANCHOR001:"Indique de quem \xE9 o local ao mudar de par\xE1grafo ap\xF3s outro personagem (\u201CO escrit\xF3rio da minha empresa\u2026\u201D).",ANCHOR003:"Situe quando o evento aconteceu (\u201CEm dezembro passado\u2026\u201D) e por que o acompanhante estava presente.",FLOW001:"Conecte os blocos iniciais em uma linha causal cont\xEDnua sem cortar os sujeitos na revis\xE3o.",VOICE001:"Troque linguagem escrita (\u201Ctodavia\u201D, \u201Ccarecemos de comunica\xE7\xE3o\u201D) por oralidade real (\u201Colha\u201D, \u201Cpois \xE9\u201D, \u201Cpera\xED\u201D).",VOICE002:"Corte repeti\xE7\xF5es como \u201Cdisse suavemente / calmamente\u201D ao menos uma vez a cada tr\xEAs falas usando a\xE7\xF5es concretas.",VOICE003:"Elimine clich\xEAs abstratos (\u201Cum lampejo de\u201D, \u201Co ar pareceu congelar\u201D) e mostre gestos observ\xE1veis.",VOICE004:"Quebre a monotonia dos di\xE1logos com perguntas, cortes de fala, hesita\xE7\xF5es e uma virada emocional.",DIAL001:"Quebre contrastes sim\xE9tricos r\xEDgidos usando aberturas coloquiais ou evasivas naturais.",DIAL002:"Troque frases de atendimento padr\xE3o pela inten\xE7\xE3o real e registro do personagem.",DIAL003:"Fa\xE7a uma segunda revis\xE3o em voz alta para devolver ritmo e part\xEDculas naturais \xE0s falas."},ledgerTitle:"Registro de continuidade",confirmed:"Confirmados",pending:"Pendentes",conflicts:"Conflitos",ledgerEmpty:'Defina "context" (ex. ledger.md) para visualizar o registro aqui.',abTitle:"Avalia\xE7\xE3o cega A/B",totalVotes:"Total",origWins:"Original",candWins:"Revisado",ties:"Empate",abOriginal:"Original",abCandidate:"Candidato",startBlind:"Gerar par A/B cego",loadAbSampleBtn:"Carregar exemplo A/B",versionA:"Vers\xE3o A",versionB:"Vers\xE3o B",preferA:"Preferir A",preferB:"Preferir B",tieBtn:"Empate",insufficientBtn:"Evid\xEAncia insuficiente",pasteNeedText:"Carregue um exemplo ou cole seu texto primeiro.",pasteNeedPair:"Preencha Original e Candidato antes de iniciar.",statusReady:"pronto",statusRevise:"revisar",statusBlocked:"bloqueado",statusClaimed:"em uso",statusSubmitted:"aprovado",statusPending:"pendente",statusApproved:"aprovado",statusPass:"aprovado",leasePrefix:"faltam ",leaseMin:"m ",leaseSec:"s",scoreWord:"Nota",literalsLabel:"Literais",fidelityLabel:"Fidelidade"},ja:{brandTitle:"Human Writing Studio",modeMcp:"Antigravity MCP App",modeDsh:"DSH Web \u30B9\u30BF\u30B8\u30AA",modeOpencode:"OpenCode \u30B9\u30BF\u30B8\u30AA",modeWeb:"Web \u30B9\u30BF\u30B8\u30AA",themeLight:"\u30E9\u30A4\u30C8\u30AC\u30E9\u30B9",themeDark:"\u30C0\u30FC\u30AF\u30AC\u30E9\u30B9",refresh:"\u66F4\u65B0",refreshing:"\u540C\u671F\u4E2D\u2026",tabOverview:"\u30EF\u30FC\u30AF\u30B9\u30DA\u30FC\u30B9",tabBoard:"\u9577\u7DE8\u30DC\u30FC\u30C9",tabLint:"\u691C\u67FB\u3068\u30A2\u30F3\u30AB\u30FC",tabLedger:"\u53F0\u5E33\u3068\u76F2\u691C A/B",sectorDeckTitle:"\u30B8\u30E3\u30F3\u30EB\u30FB\u90E8\u9580\u30AB\u30FC\u30C9\u5207\u66FF",loadSampleBtn:"\u30B5\u30F3\u30D7\u30EB\u8AAD\u8FBC",clearPasteBtn:"\u30AF\u30EA\u30A2\u3057\u3066\u8CBC\u308A\u4ED8\u3051",pasteHint:"\u5165\u529B\u6B04\u3092\u7A7A\u306B\u3057\u307E\u3057\u305F\u3002\u3054\u81EA\u8EAB\u306E\u539F\u7A3F\u3092\u81EA\u7531\u306B\u8CBC\u308A\u4ED8\u3051\u3066\u8A3A\u65AD\u3092\u5B9F\u884C\u3057\u3066\u304F\u3060\u3055\u3044\u3002",overviewConfigTitle:"\u30D7\u30ED\u30B8\u30A7\u30AF\u30C8\u8A2D\u5B9A (.humanwriting.json)",activeSessionLabel:"\u63A5\u7D9A\u4E2D\u306E DSH \u30BB\u30C3\u30B7\u30E7\u30F3",configActive:"\u6709\u52B9",configUnset:"\u672A\u4F5C\u6210",defaultStyle:"\u65E2\u5B9A\u306E\u6587\u4F53",docType:"\u6587\u66F8\u7A2E\u5225",contextPath:"\u8A2D\u5B9A\u53F0\u5E33\u30FB\u30B3\u30F3\u30C6\u30AD\u30B9\u30C8\u30D1\u30B9",allowedRules:"\u9664\u5916\u30EB\u30FC\u30EB",noAllowed:"\u9664\u5916\u3055\u308C\u305F\u30EB\u30FC\u30EB\u306F\u3042\u308A\u307E\u305B\u3093\u3002",saveDefaults:"\u8A2D\u5B9A\u3092\u4FDD\u5B58",savedDefaults:".humanwriting.json \u3092\u4FDD\u5B58\u3057\u307E\u3057\u305F\u3002",runtimeTitle:"\u5B9F\u884C\u74B0\u5883\u3068\u9577\u7DE8\u30BF\u30B9\u30AF",filesCount:"\u30D5\u30A1\u30A4\u30EB",rulesCount:"\u691C\u51FA\u30EB\u30FC\u30EB",skillsLabel:"3\u3064\u306E\u6A19\u6E96 Skill + \u5185\u8535\u30AC\u30A4\u30C9",noPackages:"\u9577\u7DE8\u57F7\u7B46\u30FB\u76E3\u67FB\u30D1\u30C3\u30B1\u30FC\u30B8\u306F\u307E\u3060\u3042\u308A\u307E\u305B\u3093\u3002",inspectBoard:"\u30DC\u30FC\u30C9\u3092\u898B\u308B",boardEmpty:"\u9577\u7DE8\u30BF\u30B9\u30AF\u304C\u307E\u3060\u3042\u308A\u307E\u305B\u3093\u3002plan_long_form_writing \u3067\u8A08\u753B\u3092\u4F5C\u6210\u3057\u3066\u304F\u3060\u3055\u3044\u3002",boardTitle:"\u9577\u7DE8\u30C1\u30E3\u30F3\u30AF\u5354\u8ABF\u30DC\u30FC\u30C9",packageDir:"\u30D1\u30C3\u30B1\u30FC\u30B8",gatePassed:"\u30B2\u30FC\u30C8\u627F\u8A8D\u6E08\u307F",gateOpen:"\u9032\u884C\u4E2D",lintInputTitle:"\u539F\u7A3F\u5165\u529B\u3068\u6587\u4F53\u9078\u629E",loadFile:"\u30D5\u30A1\u30A4\u30EB\u304B\u3089\u8AAD\u8FBC",selectFilePlaceholder:"-- \u30D5\u30A1\u30A4\u30EB\u3092\u9078\u629E --",styleLabel:"\u9078\u629E\u4E2D\u306E\u90E8\u9580",candidateLabel:"\u5BFE\u8C61\u30C6\u30AD\u30B9\u30C8\uFF08\u81EA\u7531\u306B\u8CBC\u308A\u4ED8\u3051\u53EF\u80FD\uFF09",candidatePlaceholder:"\u5C0F\u8AAC\u30FBWeb\u5C0F\u8AAC\u30FB\u30CB\u30E5\u30FC\u30B9\u30FB\u8AD6\u6587\u30FB\u5831\u544A\u66F8\u306A\u3069\u306E\u539F\u7A3F\u3092\u8CBC\u308A\u4ED8\u3051\u3066\u304F\u3060\u3055\u3044\u2026",origLabel:"\u5143\u306E\u539F\u6587\uFF08\u4EFB\u610F\uFF1A\u6570\u5024\u30FB\u5F15\u7528\u30FB\u610F\u5473\u306E\u4FDD\u6301\u3092\u691C\u8A3C\uFF09",origPlaceholder:"\u4EFB\u610F\uFF1A\u6539\u7A3F\u524D\u306E\u539F\u6587\u3092\u8CBC\u308A\u4ED8\u3051\u308B\u3068\u4E8B\u5B9F\u3068\u610F\u5473\u306E\u4FDD\u6301\u3082\u691C\u8A3C\u3057\u307E\u3059\u2026",runCheck:"\u8A3A\u65AD\u3068\u30A2\u30F3\u30AB\u30FC\u691C\u67FB\u3092\u5B9F\u884C",highlightsTitle:"\u691C\u51FA\u7D50\u679C\u3068\u6BB5\u843D\u30A2\u30F3\u30AB\u30FC",viewInline:"\u672C\u6587\u30CF\u30A4\u30E9\u30A4\u30C8",viewAnchors:"\u6BB5\u843D\u30A2\u30F3\u30AB\u30FC\u8868",viewVoice:"\u4F1A\u8A71\u30DC\u30A4\u30B9\u8ECC\u8DE1",voiceTurnPrefix:"\u7B2C",voiceTurnSuffix:"\u767A\u8A71",voiceEmpty:"\u30AB\u30AE\u62EC\u5F27\u3084\u30C0\u30C3\u30B7\u30E5\u306E\u53F0\u8A5E\u304C\u307E\u3060\u3042\u308A\u307E\u305B\u3093\u3002\u4F1A\u8A71\u3092\u542B\u3080\u5C0F\u8AAC\u8349\u7A3F\u3092\u8CBC\u308A\u4ED8\u3051\u3066\u304F\u3060\u3055\u3044\u3002",voiceMarkerYes:"\u7D42\u52A9\u8A5E\u30FB\u53E3\u8A9E\u3042\u308A",voiceMarkerNo:"\u7D42\u52A9\u8A5E\u306A\u3057",voicePunctYes:"\u611F\u60C5\u30FB\u9593\u3042\u308A",voicePunctNo:"\u5E73\u677F\u306A\u8A00\u3044\u5207\u308A",voiceLabels:{bookish_line:"\u786C\u3044\u66F8\u304D\u8A00\u8449\u8ABF",stiff_pivot:"\u5BFE\u79F0\u7684\u306A\u786C\u76F4\u8FD4\u7B54",flat_turn:"\u6291\u63DA\u306E\u4E4F\u3057\u3044\u53F0\u8A5E",lively_turn:"\u81EA\u7136\u306A\u8A71\u3057\u8A00\u8449"},noFindings:"\u30EB\u30FC\u30EB\u9055\u53CD\u306F\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002",runPromptHint:"\u5DE6\u5074\u306E\u30DC\u30BF\u30F3\u3067\u8A3A\u65AD\u3092\u5B9F\u884C\u3059\u308B\u304B\u3001\u4E0A\u306E\u30B8\u30E3\u30F3\u30EB\u30AB\u30FC\u30C9\u3092\u5207\u308A\u66FF\u3048\u3066\u304F\u3060\u3055\u3044\u3002",allowBtn:"+ \u8A31\u53EF",paraPrefix:"\u7B2C",paraSuffix:"\u6BB5\u843D",anchoredBadge:"\u30A2\u30F3\u30AB\u30FC\u6E08",flaggedBadge:"\u8981\u4FEE\u6B63",timeLabel:"\u6642\u9593\u306E\u624B\u304C\u304B\u308A",settingLabel:"\u5834\u9762\u306E\u624B\u304C\u304B\u308A",timeUnmarked:"\u660E\u793A\u306A\u3057",settingInherited:"\u524D\u6BB5\u304B\u3089\u7D99\u7D9A",anchorLabels:{bare_setting:"\u4E3B\u8A9E\u30FB\u6240\u6709\u660E\u793A\u306A\u3057\uFF08\u5834\u6240\u306E\u5510\u7A81\u306A\u5207\u66FF\uFF09",spec_sheet_intro:"\u95A2\u4FC2\u6027\u306E\u5F8C\u56DE\u3057\u30FB\u30B9\u30DA\u30C3\u30AF\u7F85\u5217",ungrounded_event:"\u6642\u9593\u3068\u51FA\u5E2D\u7406\u7531\u306E\u306A\u3044\u30A4\u30D9\u30F3\u30C8\u9077\u79FB",anchored:"\u30A2\u30F3\u30AB\u30FC\u6E08\u307F\uFF08\u4E3B\u8A9E\u30FB\u95A2\u4FC2\u660E\u78BA\uFF09",narrative_flow:"\u901A\u5E38\u306E\u63CF\u5199\u9032\u884C"},fixGuideTitle:"\u512A\u5148\u4FEE\u6B63\u30DD\u30A4\u30F3\u30C8\uFF1A",fixAdvice:{ANCHOR002:"\u767B\u5834\u4EBA\u7269\u306F\u5192\u982D\u3067\u8996\u70B9\u4EBA\u7269\u3068\u306E\u95A2\u4FC2\uFF08\u300C\u59BB\u306E\u7F8E\u54B2\u306F\u2026\u300D\uFF09\u3092\u793A\u3057\u3001\u5E74\u9F62\u30FB\u8EAB\u9577\u30FB\u4F53\u578B\u306E\u7F85\u5217\u3092\u907F\u3051\u3066\u304F\u3060\u3055\u3044\u3002",ANCHOR001:"\u5225\u4EBA\u7269\u306E\u63CF\u5199\u304B\u3089\u5225\u306E\u5834\u6240\u3078\u79FB\u308B\u969B\u306F\u300C\u79C1\u306E\u4F1A\u793E\u306E\u30AA\u30D5\u30A3\u30B9\u306F\u2026\u300D\u306E\u3088\u3046\u306B\u6240\u6709\u4E3B\u8A9E\u3092\u88DC\u3063\u3066\u304F\u3060\u3055\u3044\u3002",ANCHOR003:"\u300C\u5FD8\u5E74\u4F1A\u306E\u65E5\u2026\u300D\u3078\u98DB\u3076\u524D\u306B\u3001\u3044\u3064\u306E\u8A71\u304B\u30FB\u306A\u305C\u540C\u4F34\u8005\u304C\u305D\u3053\u306B\u3044\u308B\u306E\u304B\u30921\u6587\u3067\u6DFB\u3048\u3066\u304F\u3060\u3055\u3044\u3002",FLOW001:"AI\u81ED\u3055\u3092\u6D88\u3059\u305F\u3081\u306B\u5FC5\u8981\u306A\u4E3B\u8A9E\u3084\u56E0\u679C\u306E\u3064\u306A\u304E\u307E\u3067\u524A\u308A\u3059\u304E\u306A\u3044\u3088\u3046\u30011\u672C\u306E\u8996\u70B9\u52D5\u7DDA\u306B\u6574\u3048\u3066\u304F\u3060\u3055\u3044\u3002",VOICE001:"\u53F0\u8A5E\u306E\u4E2D\u306E\u300C\u3057\u304B\u3057\u306A\u304C\u3089\u300D\u300C\u52B9\u679C\u7684\u306A\u30B3\u30DF\u30E5\u30CB\u30B1\u30FC\u30B7\u30E7\u30F3\u300D\u7B49\u306E\u786C\u3044\u6587\u8A9E\u3092\u524A\u308A\u3001\u611F\u60C5\u306B\u5408\u3063\u305F\u53E3\u8A9E\u306B\u76F4\u3057\u3066\u304F\u3060\u3055\u3044\u3002",VOICE002:"\u300C\u9759\u304B\u306B\u8A00\u3063\u305F\uFF0F\u6DE1\u3005\u3068\u7B54\u3048\u305F\u300D\u306E\u9023\u7D9A\u30923\u56DE\u306B1\u56DE\u306F\u5177\u4F53\u7684\u306A\u52D5\u4F5C\u3084\u30C8\u66F8\u304D\u629C\u304D\u306B\u7F6E\u304D\u63DB\u3048\u3066\u304F\u3060\u3055\u3044\u3002",VOICE003:"\u300C\u308F\u305A\u304B\u306A\u300D\u300C\u80F8\u306B\u8FBC\u307F\u4E0A\u3052\u300D\u300C\u7A7A\u6C17\u304C\u51CD\u308A\u3064\u3044\u305F\u300D\u7B49\u306E\u62BD\u8C61\u30C6\u30F3\u30D7\u30EC\u8868\u73FE\u3092\u524A\u308A\u3001\u76EE\u306B\u898B\u3048\u308B\u884C\u52D5\u3067\u63CF\u3044\u3066\u304F\u3060\u3055\u3044\u3002",VOICE004:"\u540C\u3058\u9577\u3055\u306E\u8A00\u3044\u5207\u308A\u304C\u9023\u7D9A\u3057\u3066\u6291\u63DA\u304C\u3042\u308A\u307E\u305B\u3093\u3002\u554F\u3044\u8FD4\u3057\u30FB\u906E\u308A\u30FB\u8A00\u3044\u6DC0\u307F\uFF08\u2026\u2026\uFF0F\u2015\u2015\uFF09\u3067\u611F\u60C5\u306E\u6CE2\u3092\u5165\u308C\u3066\u304F\u3060\u3055\u3044\u3002",DIAL001:"\u300C\u301C\u3067\u306F\u306A\u3044\u3002\u301C\u3060\u300D\u306E\u6A5F\u68B0\u7684\u306A\u5BFE\u6BD4\u3092\u5D29\u3057\u3001\u53E3\u8A9E\u306E\u524D\u7F6E\u304D\u3084\u611F\u60C5\u306E\u63FA\u308C\u3092\u52A0\u3048\u3066\u304F\u3060\u3055\u3044\u3002",DIAL002:"\u8AAC\u660E\u66F8\u30FB\u30B5\u30DD\u30FC\u30C8\u7A93\u53E3\u306E\u3088\u3046\u306A\u4E0D\u81EA\u7136\u306A\u53F0\u8A5E\u3092\u3001\u8A71\u8005\u306E\u672C\u97F3\u3068\u95A2\u4FC2\u6027\u306B\u6CBF\u3063\u305F\u8A00\u8449\u306B\u66F8\u304D\u63DB\u3048\u3066\u304F\u3060\u3055\u3044\u3002",DIAL003:"\u4F1A\u8A71\u306B\u7D42\u52A9\u8A5E\u3084\u9593\u306E\u5909\u5316\u304C\u4E4F\u3057\u3044\u305F\u3081\u3001\u97F3\u8AAD\u3057\u3066\u53E3\u8A9E\u30EA\u30BA\u30E0\u3092\u7B2C2\u30D1\u30B9\u3067\u6574\u3048\u3066\u304F\u3060\u3055\u3044\u3002"},ledgerTitle:"\u8A2D\u5B9A\u30FB\u9023\u7D9A\u6027\u53F0\u5E33\u30D3\u30E5\u30FC\u30A2",confirmed:"\u78BA\u5B9A",pending:"\u4FDD\u7559",conflicts:"\u77DB\u76FE",ledgerEmpty:"\u8A2D\u5B9A\u30BF\u30D6\u3067 context (ledger.md \u7B49) \u3092\u6307\u5B9A\u3059\u308B\u3068\u3053\u3053\u306B\u9023\u7D9A\u6027\u53F0\u5E33\u304C\u8868\u793A\u3055\u308C\u307E\u3059\u3002",abTitle:"\u30D6\u30E9\u30A4\u30F3\u30C9 A/B \u6BD4\u8F03\u8A55\u4FA1",totalVotes:"\u5408\u8A08",origWins:"\u539F\u6587\u512A\u4F4D",candWins:"\u6539\u7A3F\u512A\u4F4D",ties:"\u5F15\u304D\u5206\u3051",abOriginal:"\u539F\u6587 (Original)",abCandidate:"\u6539\u7A3F\u6848 (Candidate)",startBlind:"A/B \u6BD4\u8F03\u30DA\u30A2\u3092\u4F5C\u6210",loadAbSampleBtn:"\u6BD4\u8F03\u30B5\u30F3\u30D7\u30EB\u8AAD\u8FBC",versionA:"\u30D0\u30FC\u30B8\u30E7\u30F3 A",versionB:"\u30D0\u30FC\u30B8\u30E7\u30F3 B",preferA:"A \u3092\u9078\u629E",preferB:"B \u3092\u9078\u629E",tieBtn:"\u540C\u7B49",insufficientBtn:"\u5224\u65AD\u4E0D\u80FD",pasteNeedText:"\u30B5\u30F3\u30D7\u30EB\u3092\u8AAD\u307F\u8FBC\u3080\u304B\u3001\u30C6\u30AD\u30B9\u30C8\u3092\u8CBC\u308A\u4ED8\u3051\u3066\u304F\u3060\u3055\u3044\u3002",pasteNeedPair:"\u539F\u6587\u3068\u6539\u7A3F\u6848\u306E\u4E21\u65B9\u3092\u5165\u529B\u3057\u3066\u304F\u3060\u3055\u3044\u3002",statusReady:"\u6E96\u5099\u5B8C\u4E86",statusRevise:"\u8981\u4FEE\u6B63",statusBlocked:"\u30D6\u30ED\u30C3\u30AF",statusClaimed:"\u4F5C\u696D\u4E2D",statusSubmitted:"\u627F\u8A8D\u6E08",statusPending:"\u5F85\u6A5F\u4E2D",statusApproved:"\u627F\u8A8D\u6E08",statusPass:"\u5408\u683C",leasePrefix:"\u6B8B\u308A ",leaseMin:"\u5206",leaseSec:"\u79D2",scoreWord:"\u30B9\u30B3\u30A2",literalsLabel:"\u6570\u5024\u30FB\u56FA\u6709\u540D\u8A5E",fidelityLabel:"\u610F\u5473\u4FDD\u6301"},ko:{brandTitle:"Human Writing Studio",modeMcp:"Antigravity MCP App",modeDsh:"DSH \uC6F9 \uC2A4\uD29C\uB514\uC624",modeOpencode:"OpenCode \uC2A4\uD29C\uB514\uC624",modeWeb:"\uC6F9 \uC2A4\uD29C\uB514\uC624",themeLight:"\uB77C\uC774\uD2B8 \uAE00\uB798\uC2A4",themeDark:"\uB2E4\uD06C \uAE00\uB798\uC2A4",refresh:"\uC0C8\uB85C\uACE0\uCE68",refreshing:"\uB3D9\uAE30\uD654 \uC911\u2026",tabOverview:"\uC791\uC5C5\uC2E4 \uC124\uC815",tabBoard:"\uC7A5\uD3B8 \uD611\uC5C5 \uBCF4\uB4DC",tabLint:"\uBB38\uCCB4 \uC9C4\uB2E8 \xB7 \uC575\uCEE4",tabLedger:"\uC124\uC815 \uB300\uC7A5 \xB7 \uBE14\uB77C\uC778\uB4DC A/B",sectorDeckTitle:"\uC7A5\uB974 \xB7 \uBD80\uBB38 \uCE74\uB4DC \uC120\uD0DD",loadSampleBtn:"\uBD80\uBB38 \uC608\uBB38 \uBD88\uB7EC\uC624\uAE30",clearPasteBtn:"\uC9C0\uC6B0\uACE0 \uC9C1\uC811 \uBD99\uC5EC\uB123\uAE30",pasteHint:"\uC785\uB825\uC774 \uBE44\uC6CC\uC84C\uC2B5\uB2C8\uB2E4. \uC9C1\uC811 \uC6D0\uACE0\uB97C \uBD99\uC5EC\uB123\uACE0 \uC544\uB798 \uC9C4\uB2E8 \uBC84\uD2BC\uC744 \uB20C\uB7EC \uC8FC\uC138\uC694.",overviewConfigTitle:"\uAE30\uBCF8 \uC124\uC815 (.humanwriting.json)",activeSessionLabel:"\uC5F0\uACB0\uB41C DSH \uC138\uC158",configActive:"\uD65C\uC131",configUnset:"\uBBF8\uC0DD\uC131",defaultStyle:"\uAE30\uBCF8 \uBB38\uCCB4",docType:"\uBB38\uC11C \uC720\uD615",contextPath:"\uC124\uC815 \uB300\uC7A5 \uACBD\uB85C (Context)",allowedRules:"\uD5C8\uC6A9\uB41C \uADDC\uCE59",noAllowed:"\uC608\uC678 \uCC98\uB9AC\uB41C \uADDC\uCE59\uC774 \uC5C6\uC2B5\uB2C8\uB2E4.",saveDefaults:"\uC124\uC815 \uC800\uC7A5",savedDefaults:".humanwriting.json \uC124\uC815\uC744 \uC800\uC7A5\uD588\uC2B5\uB2C8\uB2E4.",runtimeTitle:"\uC2E4\uD589 \uD658\uACBD \uBC0F \uC7A5\uD3B8 \uD328\uD0A4\uC9C0",filesCount:"\uD30C\uC77C",rulesCount:"\uC9C4\uB2E8 \uADDC\uCE59",skillsLabel:"3\uAC1C \uD45C\uC900 Skill + \uB0B4\uC7A5 \uAC00\uC774\uB4DC",noPackages:"\uC7A5\uD3B8 \uC9D1\uD544 \uB610\uB294 \uAC10\uC0AC \uD328\uD0A4\uC9C0\uAC00 \uC544\uC9C1 \uC5C6\uC2B5\uB2C8\uB2E4.",inspectBoard:"\uBCF4\uB4DC \uC5F4\uAE30",boardEmpty:"\uC7A5\uD3B8 \uD328\uD0A4\uC9C0\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4. plan_long_form_writing \uB3C4\uAD6C\uB85C \uBA3C\uC800 \uC0DD\uC131\uD574 \uC8FC\uC138\uC694.",boardTitle:"\uC7A5\uD3B8 \uCCAD\uD06C \uD611\uC5C5 \uBCF4\uB4DC",packageDir:"\uD328\uD0A4\uC9C0 \uB514\uB809\uD130\uB9AC",gatePassed:"\uC2B9\uC778 \uAC8C\uC774\uD2B8 \uD1B5\uACFC",gateOpen:"\uC9C4\uD589 \uC911",lintInputTitle:"\uC6D0\uACE0 \uC785\uB825 \uBC0F \uBD80\uBB38 \uC120\uD0DD",loadFile:"\uD30C\uC77C \uBD88\uB7EC\uC624\uAE30",selectFilePlaceholder:"-- \uC791\uC5C5 \uD30C\uC77C \uC120\uD0DD --",styleLabel:"\uC120\uD0DD\uB41C \uBD80\uBB38",candidateLabel:"\uAC80\uD1A0\uD560 \uC6D0\uACE0 (\uC790\uC720 \uBD99\uC5EC\uB123\uAE30 \uC9C0\uC6D0)",candidatePlaceholder:"\uC18C\uC124, \uC6F9\uC18C\uC124, \uAE30\uC0AC, \uB17C\uBB38, \uBCF4\uACE0\uC11C \uB4F1 \uC6D0\uACE0\uB97C \uBD99\uC5EC\uB123\uC73C\uC138\uC694\u2026",origLabel:"\uC6D0\uBCF8 \uD14D\uC2A4\uD2B8 (\uC120\uD0DD: \uC22B\uC790\xB7\uC778\uC6A9\xB7\uC758\uBBF8 \uBCF4\uC874 \uAC80\uC0AC)",origPlaceholder:"\uC120\uD0DD \uC0AC\uD56D: \uC218\uC815 \uC804 \uC6D0\uBB38\uC744 \uB123\uC73C\uBA74 \uC218\uCE58\uC640 \uC6D0\uC758 \uBCF4\uC874 \uC5EC\uBD80\uB97C \uD568\uAED8 \uD655\uC778\uD569\uB2C8\uB2E4\u2026",runCheck:"\uBB38\uCCB4 \uC9C4\uB2E8 \uBC0F \uC575\uCEE4 \uAC80\uC0AC",highlightsTitle:"\uC9C4\uB2E8 \uACB0\uACFC \uBC0F \uBB38\uB2E8 \uC575\uCEE4",viewInline:"\uBCF8\uBB38 \uD558\uC774\uB77C\uC774\uD2B8",viewAnchors:"\uBB38\uB2E8 \uC575\uCEE4 \uB9F5",viewVoice:"\uB300\uD654 \uC5B4\uC870 \uD2B8\uB799",voiceTurnPrefix:"",voiceTurnSuffix:"\uBC88 \uB300\uC0AC",voiceEmpty:"\uB530\uC634\uD45C\uB098 \uB300\uC2DC\uB85C \uB41C \uB300\uC0AC\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4. \uB300\uD654\uAC00 \uB4E4\uC5B4\uAC04 \uC18C\uC124 \uCD08\uC548\uC744 \uBD99\uC5EC\uB123\uC5B4 \uC8FC\uC138\uC694.",voiceMarkerYes:"\uAD6C\uC5B4 \uD45C\uC9C0 \uC788\uC74C",voiceMarkerNo:"\uC5B4\uBBF8/\uC5B4\uC870 \uB2E8\uC870",voicePunctYes:"\uAC10\uC815/\uC27C\uD45C \uBCC0\uC8FC",voicePunctNo:"\uD3C9\uC774\uD55C \uC11C\uC220\uD615",voiceLabels:{bookish_line:"\uB531\uB531\uD55C \uBB38\uC5B4\uCCB4 \uB300\uC0AC",stiff_pivot:"\uAE30\uACC4\uC801 \uB300\uCE6D \uBC18\uBC15",flat_turn:"\uAC10\uC815\xB7\uB9AC\uB4EC \uD3C9\uC774",lively_turn:"\uC790\uC5F0\uC2A4\uB7EC\uC6B4 \uAD6C\uC5B4"},noFindings:"\uAC10\uC9C0\uB41C \uD328\uD134\uC774 \uC5C6\uC2B5\uB2C8\uB2E4.",runPromptHint:"\uC67C\uCABD \uBC84\uD2BC\uC744 \uB20C\uB7EC \uAC80\uC0AC\uD558\uAC70\uB098 \uC0C1\uB2E8 \uC7A5\uB974 \uCE74\uB4DC\uB97C \uC120\uD0DD\uD574 \uC608\uBB38\uC744 \uBD88\uB7EC\uC624\uC138\uC694.",allowBtn:"+ \uD5C8\uC6A9",paraPrefix:"\uC81C",paraSuffix:"\uBB38\uB2E8",anchoredBadge:"\uC575\uCEE4 \uC815\uC0C1",flaggedBadge:"\uBCF4\uC644 \uD544\uC694",timeLabel:"\uC2DC\uAC04 \uB2E8\uC11C",settingLabel:"\uACF5\uAC04 \uB2E8\uC11C",timeUnmarked:"\uBBF8\uD45C\uAE30",settingInherited:"\uC55E \uBB38\uB2E8 \uC2B9\uACC4",anchorLabels:{bare_setting:"\uC8FC\uC5B4\xB7\uC18C\uC720 \uB204\uB77D (\uBC30\uACBD \uAE09\uC804\uD658)",spec_sheet_intro:"\uAD00\uACC4 \uD6C4\uCE58 / \uD504\uB85C\uD544 \uB098\uC5F4",ungrounded_event:"\uC2DC\uAC04\xB7\uB3D9\uC11D \uBC30\uACBD \uC5C6\uB294 \uC0AC\uAC74 \uC810\uD504",anchored:"\uC575\uCEE4 \uC644\uB8CC (\uC8FC\uC5B4 \uBA85\uD655)",narrative_flow:"\uC77C\uBC18 \uC11C\uC0AC \uC804\uAC1C"},fixGuideTitle:"\uC6B0\uC120 \uAD8C\uC7A5 \uC218\uC815:",fixAdvice:{ANCHOR002:"\uCCAB \uBB38\uB2E8\uC5D0\uC11C \uD654\uC790\uC640\uC758 \uAD00\uACC4(\u201C\uB0B4 \uC544\uB0B4 \uC218\uC9C4\uC774\uB294\u2026\u201D)\uB97C \uBA3C\uC800 \uBC1D\uD788\uACE0 \uB098\uC774\xB7\uD0A4\xB7\uC678\uBAA8 \uC2A4\uD399 \uB098\uC5F4\uC744 \uC904\uC774\uC138\uC694.",ANCHOR001:"\uB2E4\uB978 \uC778\uBB3C \uBB18\uC0AC \uC9C1\uD6C4 \uC0C8 \uC7A5\uC18C\uAC00 \uB098\uC624\uBA74 \u201C\uB0B4 \uD68C\uC0AC \uC0AC\uBB34\uC2E4\uC740\u2026\u201D\uCC98\uB7FC \uC18C\uC720 \uC8FC\uC5B4\uB97C \uBA85\uC2DC\uD558\uC138\uC694.",ANCHOR003:"\u201C\uC1A1\uB144\uD68C \uB0A0\u2026\u201D\uB85C \uB118\uC5B4\uAC00\uAE30 \uC804\uC5D0 \uC5B8\uC81C \uC5F4\uB9B0 \uD589\uC0AC\uC774\uBA70 \uC65C \uAC00\uC871/\uB3D9\uD589\uC790\uAC00 \uD568\uAED8 \uAC14\uB294\uC9C0 \uBA3C\uC800 \uC9DA\uC5B4 \uC8FC\uC138\uC694.",FLOW001:"AI \uBB38\uCCB4\uB97C \uAC77\uC5B4\uB0B4\uB294 \uACFC\uC815\uC5D0\uC11C \uD544\uC694\uD55C \uC8FC\uC5B4\uC640 \uC778\uACFC \uC5F0\uACB0\uAE4C\uC9C0 \uC9C0\uC6B0\uC9C0 \uB9D0\uACE0 \uD55C \uD750\uB984\uC73C\uB85C \uBB36\uC5B4 \uC8FC\uC138\uC694.",VOICE001:"\uB300\uC0AC \uC18D \u201C\uADF8\uB7FC\uC5D0\uB3C4 \uBD88\uAD6C\uD558\uACE0/\uD6A8\uACFC\uC801\uC778 \uC18C\uD1B5\u201D \uAC19\uC740 \uBB38\uC5B4\uCCB4 \uD45C\uD604\uC744 \uC2E4\uC81C \uC778\uBB3C \uC131\uACA9\uC5D0 \uB9DE\uB294 \uC785\uB9D0\uB85C \uACE0\uCCD0 \uC8FC\uC138\uC694.",VOICE002:"3\uD134\uB9C8\uB2E4 \uCD5C\uC18C 1\uBC88\uC740 \u201C\uC870\uC6A9\uD788 \uB9D0\uD588\uB2E4/\uB2F4\uB2F4\uD558\uAC8C \uB9D0\uD588\uB2E4\u201D \uB300\uC2E0 \uAD6C\uCCB4\uC801 \uD589\uB3D9 \uBB18\uC0AC\uB098 \uD0DC\uADF8 \uC0DD\uB7B5\uC744 \uC0AC\uC6A9\uD558\uC138\uC694.",VOICE003:"\u201C\uC77C\uB9D0\uC758/\uACF5\uAE30\uAC00 \uC5BC\uC5B4\uBD99\uC740 \uB4EF/\uC800\uB3C4 \uBAA8\uB974\uAC8C\u201D \uAC19\uC740 \uCD94\uC0C1 \uC11C\uC220 \uAECD\uB370\uAE30\uB97C \uAD6C\uCCB4\uC801\uC778 \uB3D9\uC791\uACFC \uAC10\uAC01\uC73C\uB85C \uBC14\uAFB8\uC138\uC694.",VOICE004:"\uBB38\uC7A5 \uAE38\uC774\uC640 \uD3C9\uC11C\uBB38\uC774 \uB108\uBB34 \uADE0\uC77C\uD569\uB2C8\uB2E4. \uB9D0 \uB04A\uAE30, \uB418\uBB3B\uAE30, \uB9DD\uC124\uC784(\u2026\u2026/\u2014\u2014)\uC73C\uB85C \uAC10\uC815 \uAE30\uBCF5\uC744 \uB123\uC5B4 \uC8FC\uC138\uC694.",DIAL001:"\uB300\uCE6D\uC801\uC778 \uBD80\uC815-\uAE0D\uC815 \uB300\uC0AC\uB97C \uD480\uACE0 \uC790\uC5F0\uC2A4\uB7EC\uC6B4 \uCD94\uC784\uC0C8\uB098 \uD654\uC81C \uC804\uD658\uC744 \uB123\uC5B4 \uC8FC\uC138\uC694.",DIAL002:"\uC0C1\uB2F4\uC6D0 \uC751\uB300 \uAC19\uC740 \uB300\uC0AC\uB97C \uD604\uC7AC \uC7A5\uBA74\uC5D0\uC11C \uC778\uBB3C\uC774 \uC6D0\uD558\uB294 \uBC14\uC640 \uC228\uAE30\uB294 \uC18D\uB0B4\uC5D0 \uB9DE\uAC8C \uACE0\uCE58\uC138\uC694.",DIAL003:"\uB300\uD654 \uC804\uBC18\uC5D0 \uAD6C\uC5B4 \uC885\uACB0\uC5B4\uBBF8\uC640 \uD638\uD761 \uBCC0\uC8FC\uAC00 \uBD80\uC871\uD558\uBBC0\uB85C \uC18C\uB9AC \uB0B4\uC5B4 \uC77D\uB294 2\uCC28 \uD1F4\uACE0\uB97C \uC9C4\uD589\uD558\uC138\uC694."},ledgerTitle:"\uC5F0\uC18D\uC131 \uC124\uC815 \uB300\uC7A5 \uBDF0\uC5B4",confirmed:"\uD655\uC815",pending:"\uBCF4\uB958",conflicts:"\uCDA9\uB3CC",ledgerEmpty:"\uC124\uC815 \uD0ED\uC5D0\uC11C context (\uC608: ledger.md)\uB97C \uC9C0\uC815\uD558\uBA74 \uC5F0\uC18D\uC131 \uB300\uC7A5\uC744 \uBBF8\uB9AC \uBCFC \uC218 \uC788\uC2B5\uB2C8\uB2E4.",abTitle:"\uBE14\uB77C\uC778\uB4DC A/B \uBE44\uAD50 \uD3C9\uAC00",totalVotes:"\uCD1D \uD22C\uD45C",origWins:"\uC6D0\uBCF8 \uC6B0\uC138",candWins:"\uC218\uC815\uBCF8 \uC6B0\uC138",ties:"\uB3D9\uC810",abOriginal:"\uC6D0\uBCF8 (Original)",abCandidate:"\uC218\uC815\uBCF8 (Candidate)",startBlind:"\uBE14\uB77C\uC778\uB4DC A/B \uC0DD\uC131",loadAbSampleBtn:"\uBE44\uAD50 \uC608\uBB38 \uBD88\uB7EC\uC624\uAE30",versionA:"\uBC84\uC804 A",versionB:"\uBC84\uC804 B",preferA:"A \uC120\uD638",preferB:"B \uC120\uD638",tieBtn:"\uB3D9\uB4F1\uD568",insufficientBtn:"\uADFC\uAC70 \uBD80\uC871",pasteNeedText:"\uC608\uBB38\uC744 \uBD88\uB7EC\uC624\uAC70\uB098 \uC9C1\uC811 \uC6D0\uACE0\uB97C \uBD99\uC5EC\uB123\uC5B4 \uC8FC\uC138\uC694.",pasteNeedPair:"\uC6D0\uBCF8\uACFC \uC218\uC815\uBCF8\uC744 \uBAA8\uB450 \uC785\uB825\uD574 \uC8FC\uC138\uC694.",statusReady:"\uB300\uAE30 \uC644\uB8CC",statusRevise:"\uC218\uC815 \uC694\uCCAD",statusBlocked:"\uCC28\uB2E8\uB428",statusClaimed:"\uC9C4\uD589 \uC911",statusSubmitted:"\uC2B9\uC778\uB428",statusPending:"\uB300\uAE30 \uC911",statusApproved:"\uC2B9\uC778\uB428",statusPass:"\uD1B5\uACFC",leasePrefix:"\uB0A8\uC740 \uC2DC\uAC04 ",leaseMin:"\uBD84 ",leaseSec:"\uCD08",scoreWord:"\uC810\uC218",literalsLabel:"\uACE0\uC815 \uC815\uBCF4",fidelityLabel:"\uC6D0\uC758 \uBCF4\uC874"},tr:{brandTitle:"Human Writing Studio",modeMcp:"Antigravity MCP App",modeDsh:"DSH Web St\xFCdyosu",modeOpencode:"OpenCode St\xFCdyosu",modeWeb:"Web St\xFCdyosu",themeLight:"A\xE7\u0131k Buz Cam\u0131",themeDark:"Koyu Obsidyen",refresh:"Yenile",refreshing:"E\u015Fitleniyor\u2026",tabOverview:"\xC7al\u0131\u015Fma Alan\u0131",tabBoard:"Uzun Metin Panosu",tabLint:"Denetim & \xC7apalar",tabLedger:"Kay\u0131t & K\xF6r A/B",sectorDeckTitle:"T\xFCr ve Mod\xFCl Se\xE7ici",loadSampleBtn:"B\xF6l\xFCm \xD6rne\u011Fini Y\xFCkle",clearPasteBtn:"Temizle ve Metin Yap\u0131\u015Ft\u0131r",pasteHint:"Edit\xF6r temizlendi \u2014 kendi metninizi yap\u0131\u015Ft\u0131r\u0131p denetimi ba\u015Flatabilirsiniz.",overviewConfigTitle:"Varsay\u0131lanlar (.humanwriting.json)",activeSessionLabel:"Ba\u011Fl\u0131 DSH Oturumu",configActive:"Etkin",configUnset:"Olu\u015Fturulmad\u0131",defaultStyle:"Varsay\u0131lan T\xFCr",docType:"Belge Tipi",contextPath:"S\xFCreklilik Kayd\u0131 / Ba\u011Flam Yolu",allowedRules:"\u0130zin Verilen Kurallar",noAllowed:"Hari\xE7 tutulan kural yok.",saveDefaults:"Ayarlar\u0131 Kaydet",savedDefaults:".humanwriting.json kaydedildi.",runtimeTitle:"\xC7al\u0131\u015Fma Ortam\u0131 ve Paketler",filesCount:"dosya",rulesCount:"belirlenimci kural",skillsLabel:"3 Yal\u0131n Skill + Dahili K\u0131lavuz",noPackages:"Hen\xFCz uzun metin veya denetim paketi bulunamad\u0131.",inspectBoard:"Panoyu A\xE7",boardEmpty:"Uzun metin paketi yok. Ba\u015Flamak i\xE7in plan_long_form_writing \xE7al\u0131\u015Ft\u0131r\u0131n.",boardTitle:"B\xF6l\xFCml\xFC Uzun Metin Panosu",packageDir:"Paket Dizini",gatePassed:"Onay Kap\u0131s\u0131 Ge\xE7ildi",gateOpen:"Devam Ediyor",lintInputTitle:"Metin Giri\u015Fi ve T\xFCr Se\xE7imi",loadFile:"Dosya Y\xFCkle",selectFilePlaceholder:"-- \xC7al\u0131\u015Fma dosyas\u0131 se\xE7 --",styleLabel:"Etkin B\xF6l\xFCm",candidateLabel:"Taslak / \u0130ncelenecek Metin (Serbest Yap\u0131\u015Ft\u0131r\u0131n)",candidatePlaceholder:"Roman b\xF6l\xFCm\xFC, haber, akademik makale veya rapor tasla\u011F\u0131n\u0131z\u0131 yap\u0131\u015Ft\u0131r\u0131n\u2026",origLabel:"Orijinal Metin (\u0130ste\u011Fe ba\u011Fl\u0131 \u2014 veri ve anlam kontrol\xFC)",origPlaceholder:"\u0130ste\u011Fe ba\u011Fl\u0131: korunan say\u0131lar\u0131 ve anlam sadakatini do\u011Frulamak i\xE7in kaynak metni yap\u0131\u015Ft\u0131r\u0131n\u2026",runCheck:"Denetim ve \xC7apa Kontrol\xFC \xC7al\u0131\u015Ft\u0131r",highlightsTitle:"Bulgular ve Paragraf \xC7apalar\u0131",viewInline:"Sat\u0131r \u0130\xE7i Vurgu",viewAnchors:"Paragraf \xC7apa Haritas\u0131",viewVoice:"Diyalog Ses \u0130zi",voiceTurnPrefix:"Replik ",voiceTurnSuffix:"",voiceEmpty:"Hen\xFCz t\u0131rnakl\u0131 veya uzun \xE7izgili diyalog saptanmad\u0131. Ritim kontrol\xFC i\xE7in diyaloglu bir sahne yap\u0131\u015Ft\u0131r\u0131n.",voiceMarkerYes:"Konu\u015Fma belirteci",voiceMarkerNo:"Belirte\xE7 yok",voicePunctYes:"Ton / duraksama",voicePunctNo:"D\xFCz bildirim",voiceLabels:{bookish_line:"Kitabi / Resmi \xDCslup",stiff_pivot:"Sert \u0130kili Kesme",flat_turn:"D\xFCz Ritim",lively_turn:"Do\u011Fal Konu\u015Fma"},noFindings:"Kural ihlali bulunamad\u0131.",runPromptHint:"Yukar\u0131dan bir t\xFCr se\xE7in veya sol taraftan denetimi \xE7al\u0131\u015Ft\u0131r\u0131n.",allowBtn:"+ \u0130zin Ver",paraPrefix:"P",paraSuffix:"",anchoredBadge:"\xC7apal\u0131",flaggedBadge:"\xC7apa Gerekli",timeLabel:"Zaman ipucu",settingLabel:"Mekan ipucu",timeUnmarked:"Belirtilmemi\u015F",settingInherited:"\xD6nceki paragraftan devam",anchorLabels:{bare_setting:"\xD6zne Eksik (Sahipsiz Mekan Giri\u015Fi)",spec_sheet_intro:"Gecikmi\u015F \u0130li\u015Fki / \xD6zellik Y\u0131\u011F\u0131n\u0131",ungrounded_event:"Tarih ve Kat\u0131l\u0131m Nedeni Eksik Olay",anchored:"\xC7apalanm\u0131\u015F (A\xE7\u0131k \xD6zne)",narrative_flow:"Ak\u0131c\u0131 Anlat\u0131m"},fixGuideTitle:"\xD6nerilen D\xFCzeltmeler:",fixAdvice:{ANCHOR002:"Karakterin anlat\u0131c\u0131yla ba\u011F\u0131n\u0131 ilk c\xFCmlede belirtin (\u201CE\u015Fim Elif\u2026\u201D); ilk paragrafta ya\u015F/boy/fizik listesi y\u0131\u011Fmay\u0131n.",ANCHOR001:"Ba\u015Fka bir karakterden sonra yeni mekana ge\xE7erken kime ait oldu\u011Funu yaz\u0131n (\u201C\u015Eirketimin ofisi\u2026\u201D).",ANCHOR003:"\u201CY\u0131l sonu yeme\u011Fi ak\u015Fam\u0131\u2026\u201D gibi bir sahneye girmeden \xF6nce zaman\u0131 ve e\u015Flik edenlerin neden orada oldu\u011Funu kurun.",FLOW001:"YZ izlerini silerken gerekli \xF6zneleri ve nedensellik ba\u011Flar\u0131n\u0131 kesip kopuk par\xE7alara d\xF6n\xFC\u015Ft\xFCrmeyin.",VOICE001:"Diyalogdaki resmi ba\u011Fla\xE7lar\u0131 (\xABbununla birlikte\xBB, \xABetkili ileti\u015Fim\xBB) \xE7\u0131kar\u0131p g\xFCnl\xFCk konu\u015Fma s\xF6zc\xFCkleri koyun.",VOICE002:"Her \xFC\xE7 replikte en az bir kez \xAByava\u015F\xE7a dedi / sakin bir sesle s\xF6yledi\xBB yerine fiziksel bir hareket kullan\u0131n.",VOICE003:"\xABBir par\u0131lt\u0131 / hava donmu\u015F gibiydi / bir an sonra\xBB gibi soyut kal\u0131plar\u0131 somut davran\u0131\u015Fla de\u011Fi\u015Ftirin.",VOICE004:"Ayn\u0131 uzunluktaki d\xFCz c\xFCmleleri sorular, s\xF6z kesmeler ve duygusal ton de\u011Fi\u015Fimleriyle k\u0131r\u0131n.",DIAL001:"Sert simetrik reddiyeleri do\u011Fal konu\u015Fma ge\xE7i\u015Fleri veya yar\u0131m c\xFCmlelerle yumu\u015Fat\u0131n.",DIAL002:"M\xFC\u015Fteri temsilcisi \xFCslubunu karakterin o anki ger\xE7ek kayg\u0131s\u0131 ve gerilimiyle de\u011Fi\u015Ftirin.",DIAL003:"Diyaloglar tekd\xFCze kalm\u0131\u015F; sesli okuyarak ikinci bir do\u011Fal konu\u015Fma d\xFCzeltmesi yap\u0131n."},ledgerTitle:"S\xFCreklilik Kayd\u0131 G\xF6r\xFCnt\xFCleyici",confirmed:"Onayl\u0131",pending:"Bekleyen",conflicts:"\xC7ak\u0131\u015Fma",ledgerEmpty:'Burada g\xF6rmek i\xE7in "context" (\xF6rn. ledger.md) yolunu ayarlay\u0131n.',abTitle:"K\xF6r A/B De\u011Ferlendirmesi",totalVotes:"Toplam",origWins:"Orijinal",candWins:"Aday",ties:"Berabere",abOriginal:"Orijinal",abCandidate:"Aday Metin",startBlind:"K\xF6r A/B \xC7ifti Olu\u015Ftur",loadAbSampleBtn:"\xD6rnek \xC7ift Y\xFCkle",versionA:"S\xFCr\xFCm A",versionB:"S\xFCr\xFCm B",preferA:"A Tercih Et",preferB:"B Tercih Et",tieBtn:"E\u015Fit",insufficientBtn:"Yetersiz Kan\u0131t",pasteNeedText:"\xD6nce bir \xF6rnek y\xFCkleyin veya kendi metninizi yap\u0131\u015Ft\u0131r\u0131n.",pasteNeedPair:"Hem Orijinal hem Aday metni doldurun.",statusReady:"haz\u0131r",statusRevise:"d\xFCzelt",statusBlocked:"engelli",statusClaimed:"i\u015Flemde",statusSubmitted:"onayl\u0131",statusPending:"bekliyor",statusApproved:"onayl\u0131",statusPass:"ge\xE7ti",leasePrefix:"kalan ",leaseMin:"dk ",leaseSec:"sn",scoreWord:"Puan",literalsLabel:"Korunan Veri",fidelityLabel:"Anlam Sadakati"}};var te={zh:{fiction:`\u6797\u5C9A\u4ECA\u5E74\u4E8C\u5341\u516B\u5C81\uFF0C\u5728\u4E00\u6240\u4E2D\u5B66\u6559\u8BED\u6587\u3002\u8EAB\u9AD8\u4E00\u7C73\u516D\u516D\uFF0C\u9ED1\u76F4\u53D1\u7559\u5230\u540E\u80CC\u4E2D\u95F4\uFF0C\u817F\u4E5F\u76F4\uFF0C\u4ECE\u80EF\u5230\u819D\u76D6\u4E00\u6761\u7EBF\uFF0C\u80F8\u56F4 C\uFF0C\u5E73\u65F6\u7A7F\u5E73\u5E95\u978B\u3002

\u529E\u516C\u5BA4\u5728\u57CE\u5357\u4E00\u680B\u8001\u5199\u5B57\u697C\u7684\u5341\u4E03\u5C42\uFF0C\u73BB\u7483\u5E55\u5899\u5916\u9762\u6C38\u8FDC\u4E00\u5C42\u7070\u96FE\uFF0C\u770B\u4E0D\u89C1\u5929\u3002\u516B\u70B9\u534A\u6307\u7EB9\u6253\u5361\uFF0C\u8D76\u4EA4\u671F\u7684\u665A\u4E0A\u8981\u71AC\u5230\u4E5D\u70B9\u3002

\u665A\u4E0A\u51FA\u6765\u9886\u53E3\u6C57\u6E7F\uFF0C\u4E0B\u6446\u4ECE\u897F\u88E4\u91CC\u8DD1\u51FA\u6765\u4E00\u534A\u3002\u7535\u68AF\u7684\u955C\u5B50\u91CC\u7167\u51FA\u4E00\u4E2A\u80A9\u8180\u5F80\u524D\u8037\u7684\u4EBA\u3002

\u65E5\u5B50\u4E0D\u7B97\u5DEE\uFF0C\u662F\u5F88\u591A\u4EBA\u7FA1\u6155\u7684\u90A3\u4E00\u79CD\u3002\u540C\u4E8B\u5634\u4E0A\u4E0D\u8BF4\uFF0C\u5FC3\u91CC\u90FD\u660E\u767D\u3002

\u5E74\u4F1A\u90A3\u5929\u7ECF\u7406\u5E26\u5934\u656C\u9152\uFF0C\u6709\u4EBA\u559D\u5230\u8116\u5B50\u901A\u7EA2\uFF0C\u62CD\u7740\u9648\u9ED8\u7684\u80A9\u8180\u8D77\u54C4\uFF0C\u8BF4\u4ED6\u771F\u6709\u798F\u6C14\u3002`,webnovel:`\u6797\u5C9A\u63A8\u5F00\u6863\u6848\u5BA4\u94C1\u95E8\u7684\u65F6\u5019\uFF0C\u624B\u7535\u5149\u521A\u597D\u626B\u8FC7\u5899\u89D2\u90A3\u53EA\u751F\u9508\u7684\u94DC\u5323\u3002\u9648\u9ED8\u8E72\u5728\u95E8\u5916\u8D70\u5ECA\u91CC\u542C\u52A8\u9759\uFF0C\u8033\u9EA6\u91CC\u53EA\u5269\u4E0B\u4E00\u9635\u6C99\u6C99\u7684\u7535\u6D41\u58F0\u3002

\u5341\u5206\u949F\u524D\u4ED6\u4EEC\u8FD8\u5728\u8001\u8857\u53E3\u5206\u5934\u884C\u52A8\uFF0C\u8C01\u4E5F\u6CA1\u60F3\u5230\u5730\u4E0B\u4E00\u5C42\u5C45\u7136\u85CF\u7740\u6574\u6574\u4E09\u6392\u4E0A\u4E16\u7EAA\u7684\u80F6\u7247\u67DC\u3002\u5323\u5B50\u9501\u6263\u677E\u4E86\u534A\u5BF8\uFF0C\u91CC\u9762\u538B\u7740\u4E00\u5F20\u53EA\u5199\u4E86\u4E00\u534A\u7684\u8C03\u4EE4\u3002`,"news-report":`\u8BB0\u8005\u4ECE\u5E02\u4EA4\u901A\u59D4\u83B7\u6089\uFF0C\u672C\u5468\u516D\u96F6\u65F6\u8D77\uFF0C\u57CE\u5357\u5FEB\u901F\u8DEF\u4E8C\u671F\u4E3B\u7EBF\u5C06\u6B63\u5F0F\u5F00\u653E\u8BD5\u8FD0\u884C\u3002\u5DE5\u7A0B\u5168\u957F14.8\u516C\u91CC\uFF0C\u53CC\u5411\u516D\u8F66\u9053\uFF0C\u8BBE\u8BA1\u65F6\u901F80\u516C\u91CC\u3002

\u636E\u6089\uFF0C\u8BE5\u9879\u76EE\u5386\u65F6\u4E8C\u5341\u516D\u4E2A\u6708\u5B8C\u5DE5\uFF0C\u6CBF\u7EBF\u65B0\u5EFA\u4E09\u5EA7\u4E92\u901A\u7ACB\u4EA4\uFF0C\u5E76\u540C\u6B65\u542F\u7528\u6F6E\u6C50\u4FE1\u53F7\u76D1\u6D4B\u7CFB\u7EDF\u3002\u65E9\u665A\u9AD8\u5CF0\u671F\u95F4\uFF0C\u5468\u8FB9\u4E3B\u5E72\u9053\u901A\u884C\u538B\u529B\u9884\u8BA1\u5C06\u660E\u663E\u7F13\u89E3\u3002`,"academic-paper":`\u73B0\u6709\u591A\u667A\u80FD\u4F53\u534F\u540C\u6846\u67B6\u5728\u957F\u4E0A\u4E0B\u6587\u5199\u4F5C\u4EFB\u52A1\u4E2D\u5E38\u51FA\u73B0\u89C6\u89D2\u6F02\u79FB\u4E0E\u8BBE\u5B9A\u9057\u5FD8\u95EE\u9898\u3002\u672C\u6587\u63D0\u51FA\u4E00\u79CD\u53CC\u901A\u9053\u7EA6\u675F\u673A\u5236\uFF0C\u5C06\u9759\u6001\u6587\u98CE\u89C4\u5219\u4E0E\u52A8\u6001\u53D9\u4E8B\u951A\u70B9\u68C0\u67E5\u5206\u79BB\u5EFA\u6A21\u3002

\u5B9E\u9A8C\u8868\u660E\uFF0C\u5728\u5305\u542B\u516B\u767E\u4F59\u6BB5\u4E2D\u6587\u4E0E\u82F1\u6587\u957F\u7BC7\u53D9\u4E8B\u7684\u6D4B\u8BD5\u96C6\u4E0A\uFF0C\u8BE5\u65B9\u6CD5\u5C06\u4E3B\u8BED\u7F3A\u5931\u4E0E\u65F6\u7A7A\u8DF3\u5207\u7387\u964D\u4F4E\u4E8642.6%\uFF0C\u4E14\u672A\u663E\u8457\u589E\u52A0\u63A8\u7406\u5EF6\u8FDF\u3002`,"formal-document":`\u5173\u4E8E\u5F00\u5C552026\u5E74\u5EA6\u5B9E\u9A8C\u5BA4\u5B89\u5168\u4E13\u9879\u68C0\u67E5\u7684\u901A\u77E5\uFF1A\u5404\u6709\u5173\u5355\u4F4D\u5E94\u4E8E\u672C\u6708\u5E95\u524D\u5B8C\u6210\u5371\u9669\u5316\u5B66\u54C1\u53F0\u8D26\u6838\u5BF9\u3001\u6D88\u9632\u901A\u9053\u6E05\u7406\u53CA\u5E94\u6025\u7167\u660E\u8BBE\u5907\u5DE1\u68C0\u3002

\u68C0\u67E5\u7ED3\u679C\u8BF7\u4E8E\u4E0B\u5468\u4E0917:00\u524D\u62A5\u9001\u5B89\u5168\u7BA1\u7406\u529E\u516C\u5BA4\u3002\u5BF9\u6392\u67E5\u51FA\u7684\u9690\u60A3\uFF0C\u987B\u660E\u786E\u6574\u6539\u8D23\u4EFB\u4EBA\u3001\u63AA\u65BD\u4E0E\u5B8C\u6210\u65F6\u9650\uFF0C\u786E\u4FDD\u95ED\u73AF\u7BA1\u7406\u843D\u5B9E\u5230\u4F4D\u3002`,argumentative:`\u628A\u5199\u4F5C\u6548\u7387\u5B8C\u5168\u4EA4\u7ED9\u81EA\u52A8\u7EED\u5199\u6A21\u578B\uFF0C\u770B\u4F3C\u8282\u7701\u4E86\u8D77\u8349\u65F6\u95F4\uFF0C\u5B9E\u5219\u4F1A\u524A\u5F31\u4F5C\u8005\u5BF9\u53D9\u4E8B\u56E0\u679C\u7684\u5224\u65AD\u529B\u3002\u771F\u6B63\u51B3\u5B9A\u4E00\u7BC7\u7A3F\u4EF6\u53EF\u8BFB\u6027\u7684\uFF0C\u5F80\u5F80\u4E0D\u662F\u8F9E\u85FB\u662F\u5426\u5DE5\u6574\uFF0C\u800C\u662F\u6BCF\u4E00\u6BB5\u7684\u4E3B\u8BED\u3001\u89C6\u89D2\u4E0E\u65F6\u95F4\u951A\u70B9\u662F\u5426\u7AD9\u5F97\u4F4F\u3002

\u5F53\u5BA1\u6821\u5DE5\u5177\u53EA\u68C0\u67E5\u6807\u70B9\u4E0E\u7981\u7528\u8BCD\u65F6\uFF0C\u6587\u7AE0\u4F9D\u7136\u53EF\u80FD\u50CF\u6D41\u6C34\u8D26\u4E00\u6837\u677E\u6563\uFF1B\u53EA\u6709\u628A\u201C\u8C01\u5728\u8BF4\u8BDD\u3001\u6B64\u523B\u5728\u54EA\u91CC\u201D\u7EB3\u5165\u786C\u7EA6\u675F\uFF0C\u4EBA\u673A\u534F\u4F5C\u624D\u7B97\u8DE8\u8FC7\u53CA\u683C\u7EBF\u3002`,"self-media":`\u5199\u957F\u6587\u6700\u6015\u4EC0\u4E48\uFF1F\u4E0D\u662F\u5361\u58F3\uFF0C\u800C\u662F\u81EA\u5DF1\u8BFB\u7740\u633A\u987A\uFF0C\u8BFB\u8005\u770B\u4E09\u884C\u5C31\u51FA\u620F\u3002\u4E0A\u5468\u6211\u5E2E\u670B\u53CB\u6539\u4E00\u4EFD\u8FDE\u8F7D\u7A3F\uFF0C\u4EBA\u7269\u5916\u8C8C\u5199\u5F97\u8D3C\u7EC6\uFF0C\u7ED3\u679C\u4E0B\u4E00\u6BB5\u7A81\u7136\u8E66\u5230\u5199\u5B57\u697C\u5341\u4E03\u5C42\uFF0C\u5B8C\u5168\u6CA1\u4EA4\u4EE3\u8FD9\u662F\u8C01\u7684\u529E\u516C\u5BA4\u3002

\u5176\u5B9E\u6539\u6CD5\u7279\u522B\u7B80\u5355\uFF1A\u6BCF\u6362\u4E00\u4E2A\u573A\u666F\uFF0C\u5148\u7528\u534A\u53E5\u8BDD\u628A\u4EBA\u7269\u548C\u5730\u70B9\u6302\u4E0A\u94A9\uFF1B\u63D0\u5230\u91CD\u5927\u4E8B\u4EF6\u65F6\uFF0C\u987A\u624B\u4EA4\u4EE3\u4E00\u53E5\u201C\u8FD9\u662F\u53BB\u5E74\u8FD8\u662F\u7B2C\u4E00\u6B21\u201D\u3002\u522B\u5C0F\u770B\u8FD9\u5341\u51E0\u4E2A\u5B57\uFF0C\u753B\u9762\u4E00\u4E0B\u5C31\u7A33\u4E86\u3002`,general:`\u9648\u9ED8\u628A\u8336\u676F\u653E\u5728\u684C\u89D2\uFF0C\u987A\u624B\u62C9\u5F00\u4E86\u767E\u53F6\u7A97\u3002\u4E0A\u5348\u7684\u96E8\u521A\u505C\uFF0C\u5BF9\u9762\u697C\u9876\u7684\u94C1\u76AE\u8FD8\u6CDB\u7740\u4E00\u70B9\u6C34\u5149\u3002

\u6797\u5C9A\u53D1\u6765\u6D88\u606F\u8BF4\u4E0B\u5348\u4E09\u70B9\u5728\u8001\u56FE\u4E66\u9986\u95E8\u53E3\u78B0\u5934\uFF0C\u628A\u4E0A\u4E2A\u6708\u6CA1\u6838\u5B8C\u7684\u51E0\u4EFD\u7B14\u8BB0\u4E00\u8D77\u5E26\u8FC7\u53BB\u3002`},en:{fiction:`Clara was twenty-eight, teaching literature at a middle school. Her height was 1.66 meters, straight black hair down to her mid-back, waist 62 centimeters, cup C, always wearing flat shoes.

The office was on the seventeenth floor of an old tower in the south district, grey haze pressing against the curtain wall all day. Fingerprint check-in at eight-thirty, overtime past nine whenever a deadline hit.

Coming out at night, collar damp with sweat, shirt hem half out of the trousers. The elevator mirror caught someone with drooping shoulders.

Life wasn't bad; it was the kind most people envied. Colleagues never said it out loud, though everyone knew.

At the annual banquet, the manager led the first toast, face flushed red, slapping David on the shoulder and joking how lucky he was.`,webnovel:`The moment Clara forced the archive door open, her flashlight beam caught the rusted brass box tucked in the corner. Outside in the stairwell, David crouched by the rail, hearing nothing through the earpiece except dry static.

Ten minutes earlier they had split up at the old tram stop, neither expecting an entire sub-basement lined with reels of uncatalogued film. The latch on the box gave half an inch, revealing a half-signed transfer order.`,"news-report":`City transit officials confirmed on Thursday that the Phase II South Expressway viaduct will open for trial traffic at midnight Saturday. The 14.8-kilometer six-lane corridor is rated for 80 km/h operation.

Completed over twenty-six months, the expansion adds three grade-separated interchanges and live tidal-lane sensors expected to ease morning commuter bottlenecks across the river crossings.`,"academic-paper":`Long-horizon agentic drafting pipelines frequently suffer from perspective drift and ungrounded scene cuts. We introduce a dual-channel validation architecture that decouples lexical rules from narrative anchor tracking.

Evaluated across 840 multilingual chapters, the anchor detector reduces unowned setting transitions and orphaned character introductions by 42.6% without increasing token latency.`,"formal-document":`Memorandum on Q4 Laboratory Safety Audits: All division leads shall complete chemical inventory reconciliation, corridor clearance verification, and backup lighting inspection prior to the final business day of the month.

Signed audit logs must be submitted to the Compliance Office by Wednesday at 17:00, specifying remediation owners and completion dates for any open items.`,argumentative:`Delegating prose drafting entirely to fluent autocomplete feels efficient, yet it quietly erodes causal structure. What separates readable writing from sterile filler is rarely vocabulary range; it is whether every paragraph anchors who is speaking, where the camera stands, and when the event occurs.

Proofreading tools that only flag adjectives leave structural drift untouched. Treating narrative ownership as a verifiable lint rule closes that gap.`,"self-media":`Here is the fastest way to spot why a draft feels off even when every sentence sounds smooth: check where your camera jumps. Last week I reviewed a chapter that spent five lines on physical measurements, then abruptly teleported into a seventeenth-floor office without naming whose desk it was.

Two tiny fixes solve 80% of this: attach every new room to a character's gaze, and give every milestone event a clear temporal hook.`,general:`David set his mug by the window and tilted the blinds open. The morning rain had just stopped, leaving a thin sheen across the opposite rooftop.

Clara texted that she would meet him outside the old library at three sharp with the remaining field notes.`},es:{fiction:`Luc\xEDa tiene 28 a\xF1os y ense\xF1a lengua en un colegio. Ella med\xEDa 1.66 metros, llevaba el pelo liso y el cabello negro hasta mitad de la espalda, piernas rectas, copa C y zapatos planos.

La oficina estaba en la planta diecisiete de una torre vieja del sur, con una bruma gris pegada al cristal todo el d\xEDa. Control de huella a las ocho y media y salidas pasadas las nueve en semana de entrega.

Al salir de noche, el cuello de la camisa estaba h\xFAmedo y los hombros ca\xEDan hacia delante en el espejo del ascensor.

La vida no iba mal; era de esas que otros envidian. Los compa\xF1eros callaban, pero todos lo sab\xEDan.

El d\xEDa de la cena de empresa, el gerente levant\xF3 la primera copa, con el rostro encendido, y palme\xF3 el hombro de Mateo entre risas.`,webnovel:`En cuanto Luc\xEDa empuj\xF3 la puerta met\xE1lica del archivo, la linterna ilumin\xF3 una caja de bronce oxidada junto al rodapi\xE9. Fuera, en el rellano, Mateo aguardaba pegado a la barandilla escuchando solo est\xE1tica por el pinganillo.

Diez minutos antes se hab\xEDan separado en la esquina del viejo tranv\xEDa sin sospechar que bajo el s\xF3tano aguardaban tres hileras intactas de cintas sin catalogar.`,"news-report":`La concejal\xEDa de movilidad confirm\xF3 este jueves que el viaducto sur entrar\xE1 en fase de pruebas a partir de la medianoche del s\xE1bado. El tramo de 14,8 kil\xF3metros cuenta con seis carriles y una velocidad m\xE1xima de 80 km/h.

Ejecutada en veintis\xE9is meses, la obra incorpora tres enlaces a distinto nivel y sensores de flujo reversible destinados a aliviar los atascos matinales.`,"academic-paper":`Los sistemas de redacci\xF3n prolongada con agentes suelen padecer saltos de perspectiva y p\xE9rdidas de continuidad. Presentamos una arquitectura de doble canal que separa el estilo l\xE9xico del rastreo de anclajes narrativos.

En pruebas sobre 840 cap\xEDtulos multiling\xFCes, el detector redujo en un 42,6 % las transiciones de escenario sin sujeto propietario ni referencia temporal.`,"formal-document":`Circular sobre la inspecci\xF3n trimestral de seguridad en laboratorios: cada responsable de unidad deber\xE1 verificar el inventario de reactivos, despejar las v\xEDas de evacuaci\xF3n y comprobar las luminarias de emergencia antes de fin de mes.

El acta firmada se remitir\xE1 a la Oficina de Cumplimiento el mi\xE9rcoles antes de las 17:00 con plazos concretos de subsanaci\xF3n.`,argumentative:`Confiar toda la redacci\xF3n a modelos predictivos ahorra minutos al principio, pero suele diluir la causalidad interna del relato. Lo que sostiene una escena no es el adorno verbal, sino dejar claro qui\xE9n observa, a qui\xE9n pertenece el espacio y en qu\xE9 momento ocurre la acci\xF3n.

Cuando la revisi\xF3n autom\xE1tica solo tacha muletillas, el texto sigue sonando inconexo; verificar anclajes estructurales devuelve firmeza a la prosa.`,"self-media":`\xBFPor qu\xE9 un borrador suena raro aunque todas las frases parezcan correctas? Casi siempre falla el enfoque de c\xE1mara: describes a un personaje como una ficha t\xE9cnica y, en el p\xE1rrafo siguiente, saltas a una oficina vac\xEDa sin decir de qui\xE9n es.

Prueba dos ajustes sencillos: vincula cada nuevo espacio a un personaje presente y sit\xFAa cada escena clave con una referencia temporal clara.`,general:`Mateo dej\xF3 la taza junto a la ventana y entreabri\xF3 la persiana. La lluvia de la ma\xF1ana acababa de parar y el tejado de enfrente brillaba bajo una luz tenue.

Luc\xEDa escribi\xF3 que llegar\xEDan a las tres a la puerta de la antigua biblioteca con los cuadernos pendientes.`},fr:{fiction:`Camille avait vingt-huit ans et enseignait les lettres dans un coll\xE8ge. Elle mesurait 1,66 m\xE8tre, portait des cheveux noirs et raides jusqu'au milieu du dos, tour de taille 62 centim\xE8tres, bonnet C, toujours en chaussures plates.

Le bureau se trouvait au dix-septi\xE8me \xE9tage d'une vieille tour du quartier sud, derri\xE8re une paroi vitr\xE9e toujours voil\xE9e de brume grise. Pointage par empreinte \xE0 huit heures et demie, veill\xE9es jusqu'\xE0 neuf heures les soirs de bouclage.

En sortant le soir, le col humide de sueur, le miroir de l'ascenseur renvoyait l'image d'un homme aux \xE9paules vo\xFBt\xE9es.

La vie n'\xE9tait pas mauvaise ; c'\xE9tait celle que beaucoup envient. Les coll\xE8gues n'en parlaient pas, mais chacun le savait.

Le soir du banquet annuel, le directeur porta le premier toast, les joues empourpr\xE9es, en tapant sur l'\xE9paule de Julien sous les rires de la table.`,webnovel:`D\xE8s que Camille for\xE7a la porte m\xE9tallique des archives, le faisceau de sa lampe accrocha un coffret de laiton rouill\xE9 pr\xE8s de la plinthe. Dehors sur le palier, Julien guettait l'escalier, l'oreillette satur\xE9e d'un gr\xE9sillement sec.

Dix minutes plus t\xF4t, ils s'\xE9taient s\xE9par\xE9s au terminus du vieux tramway sans imaginer qu'un sous-sol entier abritait encore trois rang\xE9es de bobines oubli\xE9es.`,"news-report":`La direction des transports a confirm\xE9 jeudi l'ouverture exp\xE9rimentale du viaduc sud \xE0 compter de samedi minuit. Long de 14,8 kilom\xE8tres, l'ouvrage compte six voies limit\xE9es \xE0 80 km/h.

Achev\xE9 en vingt-six mois, le chantier ajoute trois \xE9changeurs d\xE9nivel\xE9s et des capteurs de r\xE9gulation cens\xE9s d\xE9sengorger les acc\xE8s matinaux.`,"academic-paper":`Les cha\xEEnes de r\xE9daction multi-agents peinent souvent \xE0 maintenir la focalisation sur des textes longs. Nous proposons une validation \xE0 double canal qui distingue l'analyse stylistique du suivi des ancrages narratifs.

Sur un corpus de 840 chapitres multilingues, cette approche r\xE9duit de 42,6 % les changements de d\xE9cor non rattach\xE9s \xE0 un sujet.`,"formal-document":`Note de service relative \xE0 l'audit trimestriel de s\xE9curit\xE9 : chaque chef d'unit\xE9 devra contr\xF4ler le registre des r\xE9actifs, d\xE9gager les issues de secours et tester l'\xE9clairage de s\xE9curit\xE9 avant la fin du mois.

Le proc\xE8s-verbal sign\xE9 devra parvenir au Bureau de Conformit\xE9 mercredi avant 17 h 00, accompagn\xE9 des \xE9ch\xE9ances de correction.`,argumentative:`Confier toute la r\xE9daction \xE0 l'auto-compl\xE9tion acc\xE9l\xE8re le premier jet, mais fragilise la continuit\xE9 logique. Ce qui rend une page vivante tient moins \xE0 l'\xE9clat des adjectifs qu'\xE0 la pr\xE9cision des rep\xE8res : qui parle, \xE0 qui appartient ce lieu et \xE0 quel instant bascule la sc\xE8ne.

Tant que la relecture se borne \xE0 chasser les tics de langage, la prose reste flottante ; contr\xF4ler les ancrages r\xE9tablit l'architecture du r\xE9cit.`,"self-media":`Pourquoi un texte para\xEEt-il bancal alors que chaque phrase semble fluide ? Neuf fois sur dix, la cam\xE9ra d\xE9croche : on empile des mensurations comme sur une fiche, puis on saute dans un bureau anonyme sans rattacher le d\xE9cor au narrateur.

Deux r\xE9flexes suffisent : relier chaque nouveau lieu au regard d'un personnage et dater bri\xE8vement tout \xE9v\xE9nement pivot.`,general:`Julien posa sa tasse pr\xE8s de la fen\xEAtre et releva le store. L'averse venait de cesser, laissant un fin reflet d'eau sur les toits d'en face.

Camille envoya un message pour confirmer le rendez-vous de quinze heures devant l'ancienne biblioth\xE8que avec les derniers carnets.`},pt:{fiction:`Beatriz tem 28 anos e leciona literatura em uma escola estadual. Ela media 1.66 metro, cabelos pretos e lisos at\xE9 o meio das costas, pernas longas, copa C e sempre de sapatos baixos.

O escrit\xF3rio ficava no d\xE9cimo s\xE9timo andar de uma torre antiga na zona sul, com uma n\xE9voa cinzenta encostada na vidra\xE7a o dia inteiro. Registro biom\xE9trico \xE0s oito e meia e ser\xF5es at\xE9 as nove em semana de prazo.

Na sa\xEDda \xE0 noite, o colarinho \xFAmido e os ombros ca\xEDdos apareciam no espelho do elevador.

A vida n\xE3o era ruim; era daquelas que muita gente inveja. Os colegas n\xE3o diziam nada, mas todos percebiam.

No dia da festa da empresa, o gerente ergueu o primeiro brinde, o rosto vermelho, e deu um tapa no ombro de Rafael entre brincadeiras.`,webnovel:`Assim que Beatriz for\xE7ou a porta de ferro do arquivo, o feixe da lanterna alcan\xE7ou uma caixa de lat\xE3o enferrujada no rodap\xE9. Do lado de fora, Rafael vigiava o corredor ouvindo apenas chiado est\xE1tico no fone.

Dez minutos antes tinham se separado na parada do bonde antigo, sem imaginar que o subsolo guardava tr\xEAs fileiras intactas de rolos de filme sem registro.`,"news-report":`A secretaria de mobilidade confirmou nesta quinta-feira que o viaduto sul ser\xE1 aberto em opera\xE7\xE3o assistida \xE0 meia-noite de s\xE1bado. O corredor de 14,8 quil\xF4metros possui seis faixas e limite de 80 km/h.

Conclu\xEDda em vinte e seis meses, a obra inclui tr\xEAs trevos em desn\xEDvel e sensores revers\xEDveis para aliviar os gargalos matinais.`,"academic-paper":`Fluxos de reda\xE7\xE3o longa baseados em agentes frequentemente sofrem com deriva de perspectiva e cortes espaciais sem sujeito. Propomos uma valida\xE7\xE3o em dois canais que separa regras lexicais do rastreamento de \xE2ncoras narrativas.

Em 840 cap\xEDtulos multil\xEDngues, o m\xE9todo reduziu em 42,6% as transi\xE7\xF5es de cen\xE1rio sem dono expl\xEDcito.`,"formal-document":`Comunicado sobre a vistoria trimestral de seguran\xE7a laboratorial: cada coordena\xE7\xE3o deve conferir o invent\xE1rio qu\xEDmico, desobstruir rotas de fuga e testar a ilumina\xE7\xE3o de emerg\xEAncia at\xE9 o \xFAltimo dia \xFAtil do m\xEAs.

O relat\xF3rio assinado deve ser protocolado at\xE9 quarta-feira \xE0s 17h00 com respons\xE1veis e prazos definidos.`,argumentative:`Entregar toda a escrita ao preenchimento autom\xE1tico economiza minutos no rascunho, mas enfraquece a causalidade do texto. O que sustenta um bom cap\xEDtulo n\xE3o s\xE3o floreios, e sim deixar expl\xEDcito quem observa, de quem \xE9 o ambiente e quando o fato acontece.

Revisores que apenas cortam adjetivos deixam o texto solto; validar \xE2ncoras narrativas devolve clareza \xE0 cena.`,"self-media":`J\xE1 reparou quando um texto soa estranho mesmo sem erros gramaticais? Quase sempre \xE9 falta de \xE2ncora: voc\xEA lista medidas f\xEDsicas como uma ficha t\xE9cnica e logo depois salta para um escrit\xF3rio no 17\xBA andar sem dizer de quem \xE9.

Dois ajustes resolvem r\xE1pido: conecte todo ambiente novo ao ponto de vista de algu\xE9m e marque o tempo de cada evento importante.`,general:`Rafael apoiou a x\xEDcara perto da janela e abriu a persiana. A chuva da manh\xE3 tinha acabado de passar, deixando um brilho fino nos telhados vizinhos.

Beatriz mandou mensagem confirmando o encontro \xE0s tr\xEAs em frente \xE0 antiga biblioteca.`},ja:{fiction:`\u7F8E\u54B2\u306F28\u6B73\u3067\u3001\u4E2D\u5B66\u6821\u306E\u56FD\u8A9E\u6559\u5E2B\u3092\u3057\u3066\u3044\u308B\u3002\u5F7C\u5973\u306F\u8EAB\u9577166\u30BB\u30F3\u30C1\u3001\u9ED2\u9AEA\u30B9\u30C8\u30EC\u30FC\u30C8\u3067\u80CC\u4E2D\u306E\u4E2D\u307B\u3069\u307E\u3067\u3042\u308A\u3001\u771F\u3063\u76F4\u3050\u306A\u811A\u306BC\u30AB\u30C3\u30D7\u3067\u3001\u666E\u6BB5\u306F\u3044\u3064\u3082\u30D5\u30E9\u30C3\u30C8\u30B7\u30E5\u30FC\u30BA\u3092\u5C65\u3044\u3066\u3044\u308B\u3002

\u30AA\u30D5\u30A3\u30B9\u306F\u5357\u533A\u306E\u53E4\u3044\u30D3\u30EB\u306E\u5341\u4E03\u968E\u306B\u3042\u308A\u3001\u30AC\u30E9\u30B9\u7A93\u306E\u5916\u306B\u306F\u3044\u3064\u3082\u7070\u8272\u306E\u9727\u304C\u304B\u304B\u3063\u3066\u3044\u305F\u3002\u516B\u6642\u534A\u306B\u6307\u7D0B\u8A8D\u8A3C\u3067\u51FA\u793E\u3057\u3001\u7DE0\u3081\u5207\u308A\u524D\u306B\u306F\u591C\u4E5D\u6642\u307E\u3067\u6B8B\u696D\u304C\u7D9A\u304F\u3002

\u591C\u306B\u5916\u3078\u51FA\u308B\u3068\u895F\u5143\u304C\u6C57\u3067\u6E7F\u308A\u3001\u30A8\u30EC\u30D9\u30FC\u30BF\u30FC\u306E\u93E1\u306B\u306F\u80A9\u3092\u843D\u3068\u3057\u305F\u7537\u304C\u6620\u3063\u305F\u3002

\u66AE\u3089\u3057\u5411\u304D\u306F\u60AA\u304F\u306A\u304F\u3001\u5468\u56F2\u304C\u7FA8\u3080\u90E8\u985E\u3060\u3063\u305F\u3002\u540C\u50DA\u306F\u53E3\u306B\u51FA\u3055\u306A\u3044\u304C\u3001\u8AB0\u3082\u304C\u5206\u304B\u3063\u3066\u3044\u305F\u3002

\u5FD8\u5E74\u4F1A\u306E\u65E5\u3001\u90E8\u9577\u304C\u97F3\u982D\u3092\u53D6\u3063\u3066\u4E7E\u676F\u3057\u3001\u9854\u3092\u8D64\u304F\u3057\u305F\u8AB0\u304B\u304C\u5065\u592A\u306E\u80A9\u3092\u53E9\u3044\u3066\u56C3\u3057\u7ACB\u3066\u305F\u3002`,webnovel:`\u7F8E\u54B2\u304C\u66F8\u5EAB\u306E\u9244\u6249\u3092\u62BC\u3057\u958B\u3051\u305F\u77AC\u9593\u3001\u61D0\u4E2D\u96FB\u706F\u306E\u5149\u304C\u9685\u306B\u7F6E\u304B\u308C\u305F\u9306\u3073\u305F\u771F\u936E\u306E\u7BB1\u3092\u7167\u3089\u3057\u51FA\u3057\u305F\u3002\u5ECA\u4E0B\u3067\u898B\u5F35\u3063\u3066\u3044\u305F\u5065\u592A\u306E\u30A4\u30E4\u30DB\u30F3\u306B\u306F\u3001\u4E7E\u3044\u305F\u30CE\u30A4\u30BA\u3060\u3051\u304C\u97FF\u3044\u3066\u3044\u308B\u3002

\u5341\u5206\u524D\u3001\u4E8C\u4EBA\u306F\u53E4\u3044\u8DEF\u9762\u96FB\u8ECA\u306E\u505C\u7559\u6240\u3067\u4E8C\u624B\u306B\u5206\u304B\u308C\u305F\u3070\u304B\u308A\u3060\u3063\u305F\u3002\u5730\u4E0B\u306B\u672A\u6574\u7406\u306E\u30D5\u30A3\u30EB\u30E0\u68DA\u304C\u4E09\u5217\u3082\u6B8B\u3063\u3066\u3044\u308B\u3068\u306F\u8AB0\u3082\u601D\u3063\u3066\u3044\u306A\u304B\u3063\u305F\u3002`,"news-report":`\u5E02\u4EA4\u901A\u5C40\u306F\u6728\u66DC\u65E5\u3001\u5357\u90E8\u30D0\u30A4\u30D1\u30B9\u4E8C\u671F\u533A\u9593\u306E\u9AD8\u67B6\u6A4B\u3092\u4ECA\u9031\u571F\u66DC\u65E5\u306E\u5348\u524D\u96F6\u6642\u304B\u3089\u8A66\u9A13\u958B\u653E\u3059\u308B\u3068\u767A\u8868\u3057\u305F\u3002\u7DCF\u5EF6\u957714.8\u30AD\u30ED\u3001\u7247\u5074\u4E09\u8ECA\u7DDA\u3067\u8A2D\u8A08\u901F\u5EA6\u306F\u6642\u901F80\u30AD\u30ED\u3068\u306A\u308B\u3002

\u5DE5\u671F\u4E8C\u5341\u516D\u304B\u6708\u3092\u7D4C\u3066\u5B8C\u6210\u3057\u305F\u672C\u8DEF\u7DDA\u306B\u306F\u4E09\u304B\u6240\u306E\u7ACB\u4F53\u4EA4\u5DEE\u3068\u53EF\u5909\u8ECA\u7DDA\u30BB\u30F3\u30B5\u30FC\u304C\u5C0E\u5165\u3055\u308C\u3001\u671D\u5915\u306E\u6E0B\u6EDE\u7DE9\u548C\u304C\u898B\u8FBC\u307E\u308C\u3066\u3044\u308B\u3002`,"academic-paper":`\u30DE\u30EB\u30C1\u30A8\u30FC\u30B8\u30A7\u30F3\u30C8\u306B\u3088\u308B\u9577\u6587\u751F\u6210\u3067\u306F\u3001\u8996\u70B9\u306E\u3076\u308C\u3084\u5834\u9762\u8EE2\u63DB\u6642\u306E\u4E3B\u8A9E\u6B20\u843D\u304C\u983B\u767A\u3059\u308B\u3002\u672C\u7814\u7A76\u3067\u306F\u8A9E\u5F59\u898F\u5247\u3068\u7269\u8A9E\u30A2\u30F3\u30AB\u30FC\u691C\u8A3C\u3092\u5206\u96E2\u3057\u305F\u4E8C\u7CFB\u7D71\u30C1\u30A7\u30C3\u30AF\u6A5F\u69CB\u3092\u63D0\u6848\u3059\u308B\u3002

\u591A\u8A00\u8A9E840\u7AE0\u3092\u5BFE\u8C61\u3068\u3057\u305F\u8A55\u4FA1\u5B9F\u9A13\u306B\u304A\u3044\u3066\u3001\u672C\u624B\u6CD5\u306F\u6240\u6709\u4E3B\u4E0D\u660E\u306E\u5834\u9762\u8EE2\u63DB\u309242.6%\u524A\u6E1B\u3057\u3064\u3064\u3001\u5FDC\u7B54\u9045\u5EF6\u3092\u307B\u307C\u5897\u52A0\u3055\u305B\u306A\u304B\u3063\u305F\u3002`,"formal-document":`2026\u5E74\u5EA6\u5B9F\u9A13\u5BA4\u5B89\u5168\u5B9A\u671F\u70B9\u691C\u306E\u5B9F\u65BD\u901A\u77E5\uFF1A\u5404\u90E8\u7F72\u8CAC\u4EFB\u8005\u306F\u4ECA\u6708\u672B\u307E\u3067\u306B\u8A66\u85AC\u53F0\u5E33\u306E\u7167\u5408\u3001\u907F\u96E3\u901A\u8DEF\u306E\u78BA\u4FDD\u304A\u3088\u3073\u975E\u5E38\u7528\u7167\u660E\u306E\u52D5\u4F5C\u78BA\u8A8D\u3092\u5B8C\u4E86\u3059\u308B\u3053\u3068\u3002

\u70B9\u691C\u7D50\u679C\u5831\u544A\u66F8\u306F\u6765\u9031\u6C34\u66DC\u65E517\u6642\u307E\u3067\u306B\u5B89\u5168\u7BA1\u7406\u5BA4\u3078\u63D0\u51FA\u3057\u3001\u8981\u6539\u5584\u9805\u76EE\u306B\u306F\u62C5\u5F53\u8005\u3068\u662F\u6B63\u671F\u9650\u3092\u660E\u8A18\u3055\u308C\u305F\u3044\u3002`,argumentative:`\u4E0B\u66F8\u304D\u3092\u3059\u3079\u3066\u81EA\u52D5\u88DC\u5B8C\u306B\u59D4\u306D\u308B\u3068\u57F7\u7B46\u901F\u5EA6\u306F\u4E0A\u304C\u308B\u304C\u3001\u5834\u9762\u540C\u58EB\u306E\u56E0\u679C\u95A2\u4FC2\u304C\u5E0C\u8584\u306B\u306A\u308A\u3084\u3059\u3044\u3002\u6587\u7AE0\u306E\u8AAD\u307F\u3084\u3059\u3055\u3092\u6C7A\u3081\u308B\u306E\u306F\u83EF\u7F8E\u306A\u4FEE\u8F9E\u3067\u306F\u306A\u304F\u3001\u300C\u8AB0\u304C\u898B\u3066\u3044\u308B\u5834\u6240\u304B\u300D\u300C\u3044\u3064\u306E\u51FA\u6765\u4E8B\u304B\u300D\u3068\u3044\u3046\u30A2\u30F3\u30AB\u30FC\u306E\u660E\u78BA\u3055\u3067\u3042\u308B\u3002

\u7981\u5247\u8A9E\u3060\u3051\u3092\u6A5F\u68B0\u7684\u306B\u524A\u3063\u3066\u3082\u6563\u6F2B\u3055\u306F\u6D88\u3048\u306A\u3044\u3002\u69CB\u9020\u7684\u306A\u4E3B\u8A9E\u3068\u6642\u9593\u8EF8\u306E\u691C\u8A3C\u3092\u7D44\u307F\u8FBC\u3080\u3053\u3068\u3067\u3001\u63A8\u6572\u306E\u8CEA\u306F\u5927\u304D\u304F\u5411\u4E0A\u3059\u308B\u3002`,"self-media":`\u6587\u7AE0\u306E\u6587\u6CD5\u306F\u5408\u3063\u3066\u3044\u308B\u306E\u306B\u3001\u306A\u305C\u304B\u8AAD\u3093\u3067\u3044\u3066\u60C5\u666F\u304C\u6D6E\u304B\u3070\u306A\u3044\u3053\u3068\u304C\u3042\u308A\u307E\u3059\u3002\u591A\u304F\u306E\u5834\u5408\u3001\u4EBA\u7269\u3092\u30B9\u30DA\u30C3\u30AF\u8868\u306E\u3088\u3046\u306B\u4E26\u3079\u305F\u76F4\u5F8C\u3001\u8AB0\u306E\u8077\u5834\u304B\u3082\u66F8\u304B\u305A\u306B\u30D3\u30EB\u306E\u5834\u9762\u3078\u98DB\u3093\u3067\u3044\u308B\u306E\u304C\u539F\u56E0\u3067\u3059\u3002

\u65B0\u3057\u3044\u5834\u6240\u306B\u79FB\u308B\u305F\u3073\u306B\u300C\u8AB0\u306E\u8996\u70B9\u304B\u300D\u3092\u4E00\u8A00\u6DFB\u3048\u3001\u884C\u4E8B\u306B\u306F\u300C\u53BB\u5E74\u304B\u4ECA\u5E74\u304B\u300D\u3092\u66F8\u304D\u6DFB\u3048\u308B\u3060\u3051\u3067\u8AAD\u307F\u3084\u3059\u3055\u304C\u5287\u7684\u306B\u5909\u308F\u308A\u307E\u3059\u3002`,general:`\u5065\u592A\u306F\u30DE\u30B0\u30AB\u30C3\u30D7\u3092\u7A93\u8FBA\u306B\u7F6E\u304D\u3001\u30D6\u30E9\u30A4\u30F3\u30C9\u3092\u5C11\u3057\u5F15\u304D\u4E0A\u3052\u305F\u3002\u671D\u306E\u96E8\u306F\u3061\u3087\u3046\u3069\u4E0A\u304C\u308A\u3001\u5411\u304B\u3044\u306E\u5C4B\u6839\u306B\u8584\u3044\u6C34\u5149\u304C\u6B8B\u3063\u3066\u3044\u308B\u3002

\u7F8E\u54B2\u304B\u3089\u3001\u5348\u5F8C\u4E09\u6642\u306B\u53E4\u3044\u56F3\u66F8\u9928\u306E\u524D\u3067\u843D\u3061\u5408\u3063\u3066\u5148\u6708\u306E\u30CE\u30FC\u30C8\u3092\u6574\u7406\u3057\u3088\u3046\u3068\u9023\u7D61\u304C\u5C4A\u3044\u305F\u3002`},ko:{fiction:`\uC218\uC9C4\uC740 28\uC0B4\uB85C \uC911\uD559\uAD50\uC5D0\uC11C \uAC00\uB974\uCE58\uB294 \uAD6D\uC5B4 \uAD50\uC0AC\uB2E4. \uADF8\uB140\uB294 \uD0A4 166\uC13C\uD2F0\uBBF8\uD130\uC5D0 \uAC80\uC740 \uBA38\uB9AC\uC640 \uC0DD\uBA38\uB9AC, \uAE34 \uB2E4\uB9AC, C\uCEF5\uC774\uBA70 \uD3C9\uC18C \uB298 \uB2E8\uD654\uB97C \uC2E0\uB294\uB2E4.

\uC0AC\uBB34\uC2E4\uC740 \uB0A8\uAD6C \uC624\uB798\uB41C \uBE4C\uB529 17\uCE35\uC5D0 \uC788\uC5C8\uACE0, \uC720\uB9AC\uCC3D \uBC16\uC5D0\uB294 \uB298 \uD68C\uC0C9 \uC548\uAC1C\uAC00 \uB07C\uC5B4 \uC788\uC5C8\uB2E4. \uC5EC\uB35F \uC2DC \uBC18 \uC9C0\uBB38 \uCD9C\uADFC\uC5D0 \uB9C8\uAC10 \uC8FC\uAC04\uC774\uBA74 \uBC24 \uC544\uD649 \uC2DC\uAE4C\uC9C0 \uC57C\uADFC\uC774 \uC774\uC5B4\uC84C\uB2E4.

\uBC24\uC5D0 \uB098\uC624\uBA74 \uC154\uCE20 \uAE43\uC774 \uB540\uC5D0 \uC816\uC5B4 \uC788\uC5C8\uACE0 \uC5D8\uB9AC\uBCA0\uC774\uD130 \uAC70\uC6B8\uC5D0\uB294 \uC5B4\uAE68\uAC00 \uCD95 \uCC98\uC9C4 \uC0AC\uB78C\uC774 \uBE44\uCCE4\uB2E4.

\uC0B4\uB9BC\uC740 \uB098\uC058\uC9C0 \uC54A\uC544 \uB0A8\uB4E4\uC774 \uBD80\uB7EC\uC6CC\uD558\uB294 \uD3B8\uC774\uC5C8\uB2E4. \uB3D9\uB8CC\uB4E4\uB3C4 \uB9D0\uC740 \uC548 \uD574\uB3C4 \uC18D\uC73C\uB85C\uB294 \uB2E4 \uC54C\uACE0 \uC788\uC5C8\uB2E4.

\uC1A1\uB144\uD68C \uB0A0, \uBD80\uC7A5\uC774 \uBA3C\uC800 \uAC74\uBC30\uB97C \uC81C\uC758\uD588\uACE0 \uC5BC\uAD74\uC774 \uBD89\uC5B4\uC9C4 \uB204\uAD70\uAC00\uAC00 \uBBFC\uC218\uC758 \uC5B4\uAE68\uB97C \uD22D \uCE58\uBA70 \uB18D\uB2F4\uC744 \uAC74\uB138\uB2E4.`,webnovel:`\uC218\uC9C4\uC774 \uBB38\uC11C\uACE0 \uCCA0\uBB38\uC744 \uBC00\uC5B4 \uC5F0 \uC21C\uAC04 \uC190\uC804\uB4F1 \uBD88\uBE5B\uC774 \uAD6C\uC11D\uC758 \uB179\uC2A8 \uB18B\uC1E0 \uC0C1\uC790\uB97C \uBE44\uCDC4\uB2E4. \uBC16\uC5D0\uC11C \uBCF5\uB3C4\uB97C \uC9C0\uD0A4\uB358 \uBBFC\uC218\uC758 \uC774\uC5B4\uD3F0\uC5D0\uC11C\uB294 \uAC70\uCE5C \uC7A1\uC74C\uB9CC \uD758\uB7EC\uB098\uC654\uB2E4.

\uC2ED \uBD84 \uC804 \uC61B \uC804\uCC28 \uC815\uB958\uC7A5\uC5D0\uC11C \uD769\uC5B4\uC9C8 \uB54C\uB9CC \uD574\uB3C4 \uC9C0\uD558\uC5D0 \uBBF8\uBD84\uB958 \uD544\uB984 \uC11C\uAC00\uAC00 \uC138 \uC904\uC774\uB098 \uC228\uACA8\uC838 \uC788\uC744 \uC904\uC740 \uC544\uBB34\uB3C4 \uBAB0\uB790\uB2E4.`,"news-report":`\uC2DC \uAD50\uD1B5\uBCF8\uBD80\uB294 \uBAA9\uC694\uC77C \uB0A8\uBD80 \uC21C\uD658 \uACE0\uAC00\uB3C4\uB85C 2\uB2E8\uACC4 \uAD6C\uAC04\uC744 \uC774\uBC88 \uD1A0\uC694\uC77C \uC790\uC815\uBD80\uD130 \uC2DC\uBC94 \uAC1C\uD1B5\uD55C\uB2E4\uACE0 \uBC1D\uD614\uB2E4. \uCD1D\uC5F0\uC7A5 14.8\uD0AC\uB85C\uBBF8\uD130, \uC655\uBCF5 6\uCC28\uC120\uC73C\uB85C \uC124\uACC4 \uC18D\uB3C4\uB294 \uC2DC\uC18D 80\uD0AC\uB85C\uBBF8\uD130\uB2E4.

26\uAC1C\uC6D4 \uACF5\uC0AC \uB05D\uC5D0 \uC644\uACF5\uB41C \uC774\uBC88 \uAD6C\uAC04\uC5D0\uB294 \uC785\uCCB4 \uAD50\uCC28\uB85C \uC138 \uACF3\uACFC \uAC00\uBCC0 \uCC28\uB85C \uC13C\uC11C\uAC00 \uC801\uC6A9\uB418\uC5B4 \uCD9C\uD1F4\uADFC \uC815\uCCB4 \uD574\uC18C\uAC00 \uAE30\uB300\uB41C\uB2E4.`,"academic-paper":`\uC7A5\uBB38 \uC0DD\uC131 \uC5D0\uC774\uC804\uD2B8 \uD30C\uC774\uD504\uB77C\uC778\uC5D0\uC11C\uB294 \uC2DC\uC810 \uC774\uD0C8\uACFC \uBC30\uACBD \uC18C\uC720\uAD8C \uB204\uB77D\uC774 \uBE48\uBC88\uD788 \uBC1C\uC0DD\uD55C\uB2E4. \uBCF8 \uC5F0\uAD6C\uB294 \uC5B4\uD718 \uADDC\uCE59 \uAC80\uC0AC\uC640 \uC11C\uC0AC \uC575\uCEE4 \uCD94\uC801\uC744 \uBD84\uB9AC\uD55C \uC774\uC911 \uCC44\uB110 \uAC80\uC99D \uAD6C\uC870\uB97C \uC81C\uC548\uD55C\uB2E4.

\uB2E4\uAD6D\uC5B4 840\uAC1C \uCC55\uD130 \uD3C9\uAC00\uC5D0\uC11C \uC81C\uC548 \uAE30\uBC95\uC740 \uC8FC\uCCB4 \uC5C6\uB294 \uC7A5\uBA74 \uC804\uD658\uC744 42.6% \uC904\uC774\uBA74\uC11C \uC9C0\uC5F0 \uC2DC\uAC04 \uC99D\uAC00\uB97C \uCD5C\uC18C\uD654\uD588\uB2E4.`,"formal-document":`2026\uB144\uB3C4 \uC2E4\uD5D8\uC2E4 \uC548\uC804 \uC815\uAE30 \uC810\uAC80 \uC548\uB0B4: \uAC01 \uBD80\uC11C \uCC45\uC784\uC790\uB294 \uC774\uB2EC \uB9D0\uAE4C\uC9C0 \uC2DC\uC57D \uAD00\uB9AC \uB300\uC7A5 \uB300\uC870, \uBE44\uC0C1\uAD6C \uD1B5\uB85C \uD655\uBCF4 \uBC0F \uBE44\uC0C1 \uC870\uBA85 \uC810\uAC80\uC744 \uC644\uB8CC\uD574\uC57C \uD569\uB2C8\uB2E4.

\uC11C\uBA85\uB41C \uC810\uAC80\uD45C\uB294 \uB2E4\uC74C \uC8FC \uC218\uC694\uC77C 17\uC2DC\uAE4C\uC9C0 \uC548\uC804\uAD00\uB9AC\uC2E4\uB85C \uC81C\uCD9C\uD558\uACE0 \uC2DC\uC815 \uC870\uCE58\uAC00 \uD544\uC694\uD55C \uD56D\uBAA9\uC740 \uB2F4\uB2F9\uC790\uC640 \uC644\uB8CC \uAE30\uD55C\uC744 \uBA85\uC2DC\uD558\uC2DC\uAE30 \uBC14\uB78D\uB2C8\uB2E4.`,argumentative:`\uCD08\uACE0 \uC791\uC131\uC744 \uC790\uB3D9 \uC644\uC131\uC5D0\uB9CC \uB9E1\uAE30\uBA74 \uC18D\uB3C4\uB294 \uBE68\uB77C \uBCF4\uC774\uC9C0\uB9CC \uC7A5\uBA74 \uC0AC\uC774\uC758 \uC778\uACFC\uAC00 \uB290\uC2A8\uD574\uC9C0\uAE30 \uC27D\uB2E4. \uAE00\uC758 \uD761\uC785\uB825\uC744 \uACB0\uC815\uC9D3\uB294 \uAC83\uC740 \uD654\uB824\uD55C \uC218\uC2DD\uC5B4\uAC00 \uC544\uB2C8\uB77C \uAC01 \uBB38\uB2E8\uC758 \uD654\uC790\uC640 \uACF5\uAC04, \uC2DC\uAC04 \uC575\uCEE4\uAC00 \uC815\uD655\uD788 \uB9DE\uBB3C\uB824 \uC788\uB294\uC9C0 \uC5EC\uBD80\uB2E4.

\uB2E8\uC21C \uAE08\uCE59\uC5B4\uB9CC \uAC70\uB974\uB294 \uAD50\uC815\uC740 \uD750\uB984\uC758 \uBD95\uAD34\uB97C \uB9C9\uC9C0 \uBABB\uD55C\uB2E4. \uC11C\uC0AC \uC18C\uC720\uAD8C \uAC80\uC99D\uC744 \uB9B0\uD2B8 \uADDC\uCE59\uC73C\uB85C \uB2E4\uB8E8\uC5B4\uC57C \uBE44\uB85C\uC18C \uC644\uC131\uB3C4\uAC00 \uC62C\uB77C\uAC04\uB2E4.`,"self-media":`\uBB38\uC7A5\uC740 \uB9E4\uB044\uB7EC\uC6B4\uB370 \uAE00\uC774 \uBD95 \uB5A0 \uBCF4\uC77C \uB54C\uAC00 \uC788\uC2B5\uB2C8\uB2E4. \uB300\uBD80\uBD84 \uC778\uBB3C \uC678\uBAA8\uB97C \uC774\uB825\uC11C\uCC98\uB7FC \uB098\uC5F4\uD55C \uB4A4 \uAC11\uC790\uAE30 \uB204\uAD6C \uC0AC\uBB34\uC2E4\uC778\uC9C0\uB3C4 \uC548 \uC801\uACE0 \uB2E4\uB978 \uACF5\uAC04\uC73C\uB85C \uB118\uC5B4\uAC00\uAE30 \uB54C\uBB38\uC785\uB2C8\uB2E4.

\uC7A5\uBA74\uC774 \uBC14\uB014 \uB54C\uB9C8\uB2E4 \uB204\uAD6C\uC758 \uC2DC\uC120\uC778\uC9C0 \uBC18 \uB9C8\uB514\uB9CC \uBD99\uC774\uACE0, \uC911\uC694\uD55C \uD589\uC0AC\uC5D0\uB294 \uC5B8\uC81C \uC77C\uC778\uC9C0 \uC2DC\uAC04 \uB2E8\uC11C\uB97C \uB2EC\uC544 \uBCF4\uC138\uC694.`,general:`\uBBFC\uC218\uB294 \uBA38\uADF8\uC794\uC744 \uCC3D\uAC00\uC5D0 \uB0B4\uB824\uB193\uACE0 \uBE14\uB77C\uC778\uB4DC\uB97C \uC5F4\uC5C8\uB2E4. \uC544\uCE68 \uBE44\uAC00 \uB9C9 \uADF8\uCCD0 \uB9DE\uC740\uD3B8 \uC9C0\uBD95\uC5D0 \uC605\uC740 \uBB3C\uBE5B\uC774 \uB0A8\uC544 \uC788\uC5C8\uB2E4.

\uC218\uC9C4\uC5D0\uAC8C\uC11C \uC624\uD6C4 \uC138 \uC2DC\uC5D0 \uC61B \uB3C4\uC11C\uAD00 \uC55E\uC5D0\uC11C \uB9CC\uB098 \uC9C0\uB09C\uC8FC \uB178\uD2B8\uB97C \uB9C8\uC800 \uC815\uB9AC\uD558\uC790\uB294 \uBA54\uC2DC\uC9C0\uAC00 \uC654\uB2E4.`},tr:{fiction:`Elif 28 ya\u015F\u0131ndayd\u0131 ve bir ortaokulda \xF6\u011Fretmen olarak \xE7al\u0131\u015F\u0131yordu. Onun boyu 1.66 metre, d\xFCz sa\xE7 ve siyah sa\xE7lar\u0131 s\u0131rt\u0131na kadar uzan\u0131yor, ince bel ve d\xFCzg\xFCn bacaklarla her zaman d\xFCz ayakkab\u0131 giyiyordu.

Ofis g\xFCneydeki eski bir i\u015F merkezinin on yedinci kat\u0131ndayd\u0131 ve cam duvar\u0131n d\u0131\u015F\u0131nda g\xFCn boyu gri bir pus duruyordu. Sabah sekiz bu\xE7ukta parmak izi okutuluyor, teslim haftalar\u0131nda mesai dokuza sark\u0131yordu.

Gece \xE7\u0131karken yaka terden \u0131slanm\u0131\u015F oluyordu ve asans\xF6r aynas\u0131nda omuzlar\u0131 d\xFC\u015Fm\xFC\u015F biri g\xF6r\xFCn\xFCyordu.

Hayat fena say\u0131lmazd\u0131; bir\xE7ok ki\u015Finin \xF6zendi\u011Fi t\xFCrdendi. \u0130\u015F arkada\u015Flar\u0131 ses \xE7\u0131karmasa da herkes fark\u0131ndayd\u0131.

\u015Eirket yeme\u011Fi g\xFCn\xFC, m\xFCd\xFCr ilk kadehi kald\u0131rd\u0131; y\xFCz\xFC k\u0131zarm\u0131\u015F biri Kerem'in omzuna vurup \u015Fakayla tak\u0131ld\u0131.`,webnovel:`Elif ar\u015Fiv odas\u0131n\u0131n demir kap\u0131s\u0131n\u0131 aralad\u0131\u011F\u0131 an el fenerinin \u0131\u015F\u0131\u011F\u0131 k\xF6\u015Fedeki pasl\u0131 pirin\xE7 kutuya vurdu. D\u0131\u015Far\u0131da merdiven sahanl\u0131\u011F\u0131nda n\xF6bet tutan Kerem'in kulakl\u0131\u011F\u0131ndan yaln\u0131zca kuru bir c\u0131z\u0131rt\u0131 geliyordu.

On dakika \xF6nce eski tramvay dura\u011F\u0131nda ayr\u0131l\u0131rlarken alt katta \xFC\xE7 s\u0131ra kataloglanmam\u0131\u015F film makaras\u0131 sakland\u0131\u011F\u0131n\u0131 ikisi de tahmin etmemi\u015Fti.`,"news-report":`Ula\u015F\u0131m dairesi per\u015Fembe g\xFCn\xFC yapt\u0131\u011F\u0131 a\xE7\u0131klamada, G\xFCney Ekspres Viyad\xFC\u011F\xFC ikinci etab\u0131n\u0131n cumartesi gece yar\u0131s\u0131 deneme trafi\u011Fine a\xE7\u0131laca\u011F\u0131n\u0131 duyurdu. 14,8 kilometrelik alt\u0131 \u015Feritli hat saatte 80 kilometre h\u0131z i\xE7in tasarland\u0131.

Yirmi alt\u0131 ayda tamamlanan proje, \xFC\xE7 katl\u0131 kav\u015Fak ve sabah yo\u011Funlu\u011Funu azaltmas\u0131 beklenen dinamik \u015Ferit sens\xF6rlerini i\xE7eriyor.`,"academic-paper":`Uzun metin \xFCreten \xE7oklu ajan sistemleri s\u0131kl\u0131kla bak\u0131\u015F a\xE7\u0131s\u0131 kaymas\u0131 ve sahne kopuklu\u011Fu ya\u015Far. Bu \xE7al\u0131\u015Fmada s\xF6zl\xFCksel kurallar\u0131 anlat\u0131 \xE7\u0131pas\u0131 takibinden ay\u0131ran \xE7ift kanall\u0131 bir do\u011Frulama mimarisi sunuyoruz.

840 \xE7ok dilli b\xF6l\xFCm \xFCzerinde yap\u0131lan testlerde y\xF6ntem, sahipsiz mekan ge\xE7i\u015Flerini %42,6 oran\u0131nda azaltm\u0131\u015Ft\u0131r.`,"formal-document":`\xDC\xE7 Ayl\u0131k Laboratuvar G\xFCvenlik Denetimi Duyurusu: T\xFCm birim sorumlular\u0131 ay\u0131n son i\u015F g\xFCn\xFCne kadar kimyasal envanter mutabakat\u0131n\u0131, acil \xE7\u0131k\u0131\u015F koridoru kontrol\xFCn\xFC ve yedek ayd\u0131nlatma testini tamamlamal\u0131d\u0131r.

\u0130mzal\u0131 denetim formlar\u0131n\u0131n \xE7ar\u015Famba saat 17:00'ye kadar Uyum Ofisine iletilmesi gerekmektedir.`,argumentative:`Taslak yaz\u0131m\u0131n\u0131 tamamen otomatik tamamlamaya b\u0131rakmak ba\u015Fta h\u0131z kazand\u0131r\u0131r, ancak metnin nedensellik ba\u011F\u0131n\u0131 sessizce zay\u0131flat\u0131r. Bir yaz\u0131y\u0131 ak\u0131c\u0131 k\u0131lan s\xFCsl\xFC s\u0131fatlar de\u011Fil, her paragrafta kimin konu\u015Ftu\u011Funun ve mekan\u0131n kime ait oldu\u011Funun net olmas\u0131d\u0131r.

Yaln\u0131zca yasakl\u0131 kelime avlayan ara\xE7lar kurgu kopuklu\u011Funu yakalayamaz; anlat\u0131 \xE7\u0131palar\u0131n\u0131 kural olarak denetlemek metni sa\u011Flamla\u015Ft\u0131r\u0131r.`,"self-media":`Her c\xFCmlesi do\u011Fru kuruldu\u011Fu halde bir taslak neden da\u011F\u0131n\u0131k hissettirir? \xC7o\u011Fu zaman kamera z\u0131plar: karakteri \xF6l\xE7\xFC listesi gibi s\u0131ralay\u0131p hemen ard\u0131ndan kimin ofisi oldu\u011Funu s\xF6ylemeden on yedinci kata ge\xE7ersiniz.

\u0130ki k\xFC\xE7\xFCk d\xFCzeltme yeterlidir: her yeni mekan\u0131 bir karakterin bak\u0131\u015F\u0131na ba\u011Flay\u0131n ve \xF6nemli olaylara k\u0131sa bir zaman i\u015Fareti ekleyin.`,general:`Kerem kupas\u0131n\u0131 pencere kenar\u0131na b\u0131rak\u0131p jaluziyi aralad\u0131. Sabah ya\u011Fmuru yeni dinmi\u015Fti ve kar\u015F\u0131 \xE7at\u0131lar\u0131n \xFCzerinde ince bir \u0131slak par\u0131lt\u0131 kalm\u0131\u015Ft\u0131.

Elif, ge\xE7en aydan kalan notlar\u0131 birlikte g\xF6zden ge\xE7irmek i\xE7in saat \xFC\xE7te eski k\xFCt\xFCphanenin \xF6n\xFCnde bulu\u015Fmay\u0131 teklif eden bir mesaj g\xF6nderdi.`}},Y={zh:{original:`\u6797\u5C9A\u6BD4\u6211\u5C0F\u56DB\u5C81\uFF0C\u4E8C\u5341\u516B\uFF0C\u5728\u4E00\u6240\u4E2D\u5B66\u6559\u8BED\u6587\u3002\u8EAB\u9AD8\u4E00\u7C73\u516D\u516D\uFF0C\u9ED1\u76F4\u53D1\u7559\u5230\u540E\u80CC\u4E2D\u95F4\uFF0C\u80F8\u662F C\u3002

\u529E\u516C\u5BA4\u5728\u57CE\u5357\u4E00\u680B\u8001\u5199\u5B57\u697C\u7684\u5341\u4E03\u5C42\uFF0C\u73BB\u7483\u5E55\u5899\u5916\u9762\u6C38\u8FDC\u4E00\u5C42\u7070\u96FE\u3002

\u5E74\u4F1A\u90A3\u5929\u7ECF\u7406\u5E26\u5934\u656C\u9152\uFF0C\u6709\u4EBA\u62CD\u7740\u9648\u9ED8\u7684\u80A9\u8180\u8D77\u54C4\u3002`,candidate:`\u59BB\u5B50\u6797\u5C9A\u6BD4\u6211\u5C0F\u56DB\u5C81\uFF0C\u4ECA\u5E74\u4E8C\u5341\u516B\uFF0C\u5728\u57CE\u4E1C\u4E00\u6240\u4E2D\u5B66\u6559\u8BED\u6587\u3002\u5979\u4E2A\u5B50\u9AD8\u6311\uFF0C\u4E00\u5934\u9ED1\u76F4\u53D1\u5E38\u5E74\u9F50\u5230\u80CC\u5FC3\uFF0C\u603B\u7231\u7A7F\u5E73\u5E95\u978B\u7AD9\u5728\u8D70\u5ECA\u7B49\u6211\u3002

\u6211\u5728\u57CE\u5357\u8001\u5199\u5B57\u697C\u5341\u4E03\u5C42\u4E0A\u73ED\uFF0C\u6BCF\u5929\u5BF9\u7740\u73BB\u7483\u5E55\u5899\u5916\u6563\u4E0D\u6389\u7684\u7070\u96FE\uFF0C\u8D76\u4EA4\u671F\u65F6\u7ECF\u5E38\u71AC\u5230\u4E5D\u70B9\u3002

\u53BB\u5E74\u5E74\u4F1A\u662F\u6797\u5C9A\u7B2C\u4E00\u6B21\u966A\u6211\u51FA\u5E2D\uFF0C\u90E8\u95E8\u7ECF\u7406\u521A\u4E00\u656C\u9152\uFF0C\u540C\u4E8B\u4EEC\u4FBF\u7EA2\u7740\u8138\u51D1\u8FC7\u6765\u6253\u8DA3\u3002`},en:{original:`Clara is four years younger than me, twenty-eight, teaching literature. Height 1.66m, straight black hair, cup C.

The office was on the seventeenth floor of an old building in the south district, grey haze outside.

On the day of the annual banquet, the manager led a toast and someone clapped David on the shoulder.`,candidate:`My wife, Clara, is four years younger than I am\u2014twenty-eight, and a literature teacher at a public middle school. She wears flat shoes so she can rest her chin just below my shoulder, her dark hair falling straight down her back.

My own office sits on the seventeenth floor of an aging south-side tower, where grey haze presses against the glass until nine on deadline nights.

At last winter's banquet\u2014the first company dinner Clara ever attended with me\u2014the manager raised the opening toast before our colleagues crowded around laughing.`},es:{original:`Luc\xEDa tiene veintiocho a\xF1os y ense\xF1a lengua. Mide 1,66 metros, pelo negro liso, talla C.

La oficina estaba en la planta diecisiete de un edificio viejo del sur, siempre con bruma gris.

El d\xEDa de la cena anual, el gerente levant\xF3 la copa y alguien palme\xF3 el hombro de Mateo.`,candidate:`Mi mujer, Luc\xEDa, es cuatro a\xF1os menor que yo; tiene veintiocho a\xF1os y ense\xF1a lengua en un instituto. Con zapatos planos me llega justo al hombro y lleva el pelo negro y liso hasta mitad de la espalda.

Mi oficina queda en la planta diecisiete de una torre antigua del sur, frente a una bruma gris que en semanas de entrega me retiene hasta las nueve.

En la cena anual del invierno pasado \u2014la primera a la que Luc\xEDa me acompa\xF1\xF3\u2014 el gerente alz\xF3 la primera copa antes de que los compa\xF1eros nos rodearan entre bromas.`},fr:{original:`Camille a vingt-huit ans et enseigne les lettres. Elle mesure 1,66 m, cheveux noirs raides, bonnet C.

Le bureau se trouvait au dix-septi\xE8me \xE9tage d'une vieille tour du sud, toujours dans la brume grise.

Le soir du banquet annuel, le directeur porta un toast et quelqu'un tapa sur l'\xE9paule de Julien.`,candidate:`Ma femme, Camille, a quatre ans de moins que moi ; elle a vingt-huit ans et enseigne les lettres au coll\xE8ge. Toujours en chaussures plates, ses cheveux noirs tombent droit jusqu'au milieu du dos.

Mon propre bureau se trouve au dix-septi\xE8me \xE9tage d'une vieille tour du sud, face \xE0 une brume grise qui ne se l\xE8ve pas m\xEAme quand les bouclages nous retiennent jusqu'\xE0 neuf heures.

Lors du banquet annuel de l'hiver dernier \u2014 le premier auquel Camille m'accompagnait \u2014 le directeur leva son verre avant que nos coll\xE8gues ne viennent nous taquiner.`},pt:{original:`Beatriz tem vinte e oito anos e d\xE1 aula de literatura. Mede 1,66 m, cabelo preto liso, ta\xE7a C.

O escrit\xF3rio ficava no d\xE9cimo s\xE9timo andar de uma torre antiga na zona sul, sempre com n\xE9voa cinzenta.

No dia do jantar anual, o gerente ergueu o brinde e algu\xE9m bateu no ombro de Rafael.`,candidate:`Minha esposa, Beatriz, \xE9 quatro anos mais nova do que eu; aos vinte e oito, leciona literatura em uma escola estadual. De sapatos baixos, o cabelo preto e liso cai reto at\xE9 o meio das costas.

Meu escrit\xF3rio fica no d\xE9cimo s\xE9timo andar de uma torre antiga na zona sul, diante de uma n\xE9voa cinzenta que costuma ficar at\xE9 as nove em semana de prazo.

No jantar anual do inverno passado \u2014 o primeiro em que Beatriz foi comigo \u2014 o gerente ergueu o primeiro brinde antes de a equipe cercar nossa mesa.`},ja:{original:`\u7F8E\u54B2\u306F\u4E8C\u5341\u516B\u6B73\u3067\u56FD\u8A9E\u6559\u5E2B\u3060\u3002\u8EAB\u9577166\u30BB\u30F3\u30C1\u3001\u9ED2\u9AEA\u30B9\u30C8\u30EC\u30FC\u30C8\u3001C\u30AB\u30C3\u30D7\u3002

\u30AA\u30D5\u30A3\u30B9\u306F\u5357\u533A\u306E\u53E4\u3044\u30D3\u30EB\u306E\u5341\u4E03\u968E\u306B\u3042\u308A\u3001\u5916\u306F\u3044\u3064\u3082\u7070\u8272\u306E\u9727\u3060\u3063\u305F\u3002

\u5FD8\u5E74\u4F1A\u306E\u65E5\u3001\u90E8\u9577\u304C\u4E7E\u676F\u306E\u97F3\u982D\u3092\u53D6\u308A\u3001\u8AB0\u304B\u304C\u5065\u592A\u306E\u80A9\u3092\u53E9\u3044\u305F\u3002`,candidate:`\u59BB\u306E\u7F8E\u54B2\u306F\u79C1\u3088\u308A\u56DB\u3064\u4E0B\u306E\u4E8C\u5341\u516B\u6B73\u3067\u3001\u5E02\u7ACB\u4E2D\u5B66\u6821\u3067\u56FD\u8A9E\u3092\u6559\u3048\u3066\u3044\u308B\u3002\u3044\u3064\u3082\u30D5\u30E9\u30C3\u30C8\u30B7\u30E5\u30FC\u30BA\u3092\u5C65\u304D\u3001\u80CC\u4E2D\u307E\u3067\u5C4A\u304F\u307E\u3063\u3059\u3050\u306A\u9ED2\u9AEA\u304C\u6B69\u304F\u305F\u3073\u306B\u63FA\u308C\u308B\u3002

\u79C1\u306E\u8077\u5834\u306F\u5357\u533A\u306E\u53E4\u3044\u30D3\u30EB\u306E\u5341\u4E03\u968E\u306B\u3042\u308A\u3001\u7DE0\u3081\u5207\u308A\u524D\u306B\u306F\u30AC\u30E9\u30B9\u8D8A\u3057\u306B\u7070\u8272\u306E\u9727\u3092\u773A\u3081\u306A\u304C\u3089\u591C\u4E5D\u6642\u307E\u3067\u673A\u306B\u5411\u304B\u3046\u3053\u3068\u3082\u73CD\u3057\u304F\u306A\u3044\u3002

\u53BB\u5E74\u306E\u5FD8\u5E74\u4F1A\u306F\u3001\u7F8E\u54B2\u304C\u521D\u3081\u3066\u79C1\u306E\u4F1A\u793E\u306E\u5E2D\u306B\u9854\u3092\u51FA\u3057\u305F\u591C\u3060\u3063\u305F\u3002\u90E8\u9577\u304C\u6700\u521D\u306E\u676F\u3092\u63B2\u3052\u308B\u3084\u3044\u306A\u3084\u3001\u540C\u50DA\u305F\u3061\u304C\u9854\u3092\u307B\u3053\u308D\u3070\u305B\u3066\u96C6\u307E\u3063\u3066\u304D\u305F\u3002`},ko:{original:`\uC218\uC9C4\uC740 \uC2A4\uBB3C\uC5EC\uB35F \uC0B4\uC774\uACE0 \uAD6D\uC5B4 \uAD50\uC0AC\uB2E4. \uD0A4 166cm, \uAC80\uC740 \uC0DD\uBA38\uB9AC, C\uCEF5\uC774\uB2E4.

\uC0AC\uBB34\uC2E4\uC740 \uB0A8\uAD6C \uC624\uB798\uB41C \uBE4C\uB529 17\uCE35\uC5D0 \uC788\uC5C8\uACE0 \uCC3D\uBC16\uC740 \uB298 \uD68C\uC0C9 \uC548\uAC1C\uC600\uB2E4.

\uC1A1\uB144\uD68C \uB0A0 \uBD80\uC7A5\uC774 \uAC74\uBC30\uB97C \uC81C\uC758\uD588\uACE0 \uB204\uAD70\uAC00 \uBBFC\uC218\uC758 \uC5B4\uAE68\uB97C \uB450\uB4DC\uB838\uB2E4.`,candidate:`\uC544\uB0B4 \uC218\uC9C4\uC740 \uB098\uBCF4\uB2E4 \uB124 \uC0B4 \uC5B4\uB9B0 \uC2A4\uBB3C\uC5EC\uB35F\uC73C\uB85C \uC911\uD559\uAD50\uC5D0\uC11C \uAD6D\uC5B4\uB97C \uAC00\uB974\uCE5C\uB2E4. \uB298 \uB2E8\uD654\uB97C \uC2E0\uACE0 \uB2E4\uB2C8\uBA70 \uB4F1 \uC911\uAC04\uAE4C\uC9C0 \uB0B4\uB824\uC624\uB294 \uAC80\uC740 \uC0DD\uBA38\uB9AC\uAC00 \uB2E8\uC815\uD558\uB2E4.

\uB0B4 \uC0AC\uBB34\uC2E4\uC740 \uB0A8\uAD6C \uC624\uB798\uB41C \uBE4C\uB529 17\uCE35\uC5D0 \uC788\uC5B4\uC11C \uB9C8\uAC10 \uC8FC\uAC04\uC774\uBA74 \uD68C\uC0C9 \uC548\uAC1C \uB080 \uCC3D\uBC16\uC744 \uB450\uACE0 \uBC24 \uC544\uD649 \uC2DC\uAE4C\uC9C0 \uB0A8\uAE30 \uC77C\uC464\uC600\uB2E4.

\uC791\uB144 \uC1A1\uB144\uD68C\uB294 \uC218\uC9C4\uC774 \uCC98\uC74C\uC73C\uB85C \uB0B4 \uD68C\uC0AC \uBAA8\uC784\uC5D0 \uB3D9\uD589\uD55C \uB0A0\uC774\uC5C8\uB2E4. \uBD80\uC7A5\uC774 \uCCAB \uAC74\uBC30\uC0AC\uB97C \uC62C\uB9AC\uC790\uB9C8\uC790 \uB3D9\uB8CC\uB4E4\uC774 \uC6C3\uC73C\uBA70 \uC6B0\uB9AC \uC790\uB9AC\uB85C \uBAB0\uB824\uC654\uB2E4.`},tr:{original:`Elif yirmi sekiz ya\u015F\u0131nda edebiyat \xF6\u011Fretmeni. Boyu 1.66 m, d\xFCz siyah sa\xE7l\u0131, C beden.

Ofis g\xFCneydeki eski bir binan\u0131n on yedinci kat\u0131ndayd\u0131, d\u0131\u015Far\u0131s\u0131 hep gri pustu.

Y\u0131ll\u0131k yemekte m\xFCd\xFCr kadeh kald\u0131rd\u0131 ve biri Kerem'in omzuna vurdu.`,candidate:`E\u015Fim Elif benden d\xF6rt ya\u015F k\xFC\xE7\xFCk; yirmi sekiz ya\u015F\u0131nda bir ortaokulda edebiyat dersi veriyor. D\xFCz ayakkab\u0131lar\u0131yla omuz hizama kadar geliyor, siyah d\xFCz sa\xE7lar\u0131 s\u0131rt\u0131n\u0131n ortas\u0131na uzan\u0131yor.

Kendi ofisim g\xFCneydeki eski bir kulede, teslim gecelerinde saat dokuza kadar cam\u0131n \xF6n\xFCnde gri pusun as\u0131l\u0131 kald\u0131\u011F\u0131 on yedinci katta.

Ge\xE7en k\u0131\u015Fki y\u0131ll\u0131k yemek, Elif'in benimle \u015Firket davetlerine ilk geli\u015Fiydi; m\xFCd\xFCr ilk kadehi kald\u0131r\u0131r kald\u0131rmaz i\u015F arkada\u015Flar\u0131m\u0131z g\xFCl\xFC\u015Ferek etraf\u0131m\u0131z\u0131 sard\u0131.`}};var ne=new Set(ee.map(n=>n.code));function a(n,s={},l=[]){let m=document.createElement(n);for(let[d,b]of Object.entries(s))b!=null&&(d==="className"?m.className=b:d==="textContent"?m.textContent=b:d.startsWith("on")&&typeof b=="function"?m.addEventListener(d.slice(2).toLowerCase(),b):d==="disabled"||d==="selected"||d==="checked"?m[d]=!!b:m.setAttribute(d,String(b)));for(let d of Array.isArray(l)?l:[l])d==null||d===!1||m.appendChild(typeof d=="string"?document.createTextNode(d):d);return m}function Be(){let n=document.createElementNS("http://www.w3.org/2000/svg","svg");n.setAttribute("width","16"),n.setAttribute("height","16"),n.setAttribute("viewBox","0 0 24 24"),n.setAttribute("fill","none"),n.setAttribute("stroke","currentColor"),n.setAttribute("stroke-width","2"),n.setAttribute("stroke-linecap","round"),n.setAttribute("stroke-linejoin","round");let s=document.createElementNS("http://www.w3.org/2000/svg","path");s.setAttribute("d","M12 19l7-7 3 3-7 7-3-3z");let l=document.createElementNS("http://www.w3.org/2000/svg","path");l.setAttribute("d","M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z");let m=document.createElementNS("http://www.w3.org/2000/svg","path");return m.setAttribute("d","M2 2l7.586 7.586"),n.appendChild(s),n.appendChild(l),n.appendChild(m),n}function Re(n){if(n)return n;let s=window.location.pathname||"/";return s.endsWith("/plugins/human-writing")||s.endsWith("/plugins/human-writing/")?"/plugins/human-writing/api/rpc":"./api/rpc"}function Ee(n){if(n&&ne.has(n.toLowerCase()))return n.toLowerCase();let l=(new URLSearchParams(window.location.search||"").get("lang")||"").toLowerCase();if(ne.has(l))return l;let m=(navigator.language||"").toLowerCase();return m.startsWith("zh")?"zh":m.startsWith("es")?"es":m.startsWith("fr")?"fr":m.startsWith("pt")?"pt":m.startsWith("ja")?"ja":m.startsWith("ko")?"ko":m.startsWith("tr")?"tr":"en"}function ze(n){if(n==="light"||n==="dark")return n;let l=new URLSearchParams(window.location.search||"").get("theme");return l==="light"||l==="dark"?l:window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}function J(n,s){let l=te[n]||te.en;return l[s]||l.fiction||""}function ie(n){return Y[n]||Y.en}var re=class{constructor(s){let{explicitModeKey:l,rpcEndpoint:m,enableMcpApp:d=!0,createMcpApp:b=null,getExtraHeaders:k=null,onPushResult:_,onThemeChange:p}=s,h=new URLSearchParams(window.location.search||"").get("host");l?this.modeKey=l:h==="antigravity"?this.modeKey="modeMcp":h==="dsh"?this.modeKey="modeDsh":h==="opencode"?this.modeKey="modeOpencode":this.modeKey=(window.location.pathname||"").includes("/plugins/human-writing")?"modeDsh":"modeWeb",this.rpcEndpoint=Re(m),this.enableMcpApp=d,this.createMcpApp=b,this.getExtraHeaders=k,this.mcpApp=null,this.rpcId=0,this.onPushResult=_,this.onThemeChange=p}async init(){if(!this.enableMcpApp||typeof this.createMcpApp!="function")return;let s=this.createMcpApp();if(!s||!s.App)return;let{App:l,applyDocumentTheme:m,applyHostStyleVariables:d}=s,b=new l({name:"Human Writing Studio",version:"0.20.1"},{});if(b.ontoolinput=()=>{},b.ontoolresult=k=>{k&&k.structuredContent&&this.onPushResult(k.structuredContent)},b.onhostcontextchanged=k=>{k?.theme&&(m?.(k.theme),this.onThemeChange?.(k.theme==="dark"?"dark":"light")),k?.styles?.variables&&d?.(k.styles.variables)},window.parent!==window)try{await Promise.race([b.connect(),new Promise((_,p)=>setTimeout(()=>p(new Error("MCP App handshake timeout")),1200))]),this.mcpApp=b,this.modeKey="modeMcp";let k=b.getHostContext();k?.theme&&(m?.(k.theme),this.onThemeChange?.(k.theme==="dark"?"dark":"light",!0)),k?.styles?.variables&&d?.(k.styles.variables)}catch{}}async callTool(s,l={}){let m;if(this.mcpApp)m=await this.mcpApp.callServerTool({name:s,arguments:l});else{let b=typeof this.getExtraHeaders=="function"?this.getExtraHeaders():{},k=await fetch(this.rpcEndpoint,{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/json",...b},body:JSON.stringify({jsonrpc:"2.0",id:++this.rpcId,method:"tools/call",params:{name:s,arguments:l}})});if(!k.ok)throw new Error(`RPC HTTP ${k.status}`);let _=await k.json();if(_.error)throw new Error(_.error.message||"JSON-RPC error");m=_.result}if(m?.isError){let b=m.content?.[0]?.text||"Tool call failed";throw new Error(b)}if(m?.structuredContent)return m.structuredContent;let d=m?.content?.[0]?.text||"{}";return JSON.parse(d)}};function de(n,s={}){if(!n)throw new Error("mountStudio requires a target element");let l=s.themeTarget||document.documentElement,m=s.surface||"standalone",d=new URLSearchParams(window.location.search||""),b=s.initialTab||d.get("tab"),k=s.initialStyle||d.get("style")||"",_=s.initialSample??d.get("sample")==="1",p=s.initialAbSample??d.get("abSample")==="1",h=s.initialView||d.get("view");n.dataset&&(n.dataset.surface=m),l&&l!==n&&l.dataset&&(l.dataset.surface=m);let v=!1,e={lang:Ee(s.initialLang),theme:ze(s.initialTheme),tab:["overview","board","lint","ledger"].includes(b)?b:"lint",lintView:["anchors","voice"].includes(h)?h:"inline",state:null,selectedPackageDir:"",packageDetail:null,selectedFilePath:d.get("file")||"",lintInput:"",originalInput:"",lintStyle:V.includes(k)?k:"",usingSample:_,lintReport:null,anchorReport:null,voiceReport:null,statsReport:null,protectionReport:null,fidelityReport:null,abOriginal:"",abCandidate:"",abBrief:"",abComparison:null,abReveal:null,sessionContext:B(s.initialSessionContext),manualSessionId:"",banner:"",busy:!1};function B(t){let r=t&&typeof t=="object"?t:{},u=Array.isArray(r.sessions)?r.sessions.filter(g=>g&&typeof g.id=="string"&&g.id).map(g=>({id:g.id,title:String(g.title||g.id),cwd:typeof g.cwd=="string"?g.cwd:""})):[];return{sessionId:typeof r.sessionId=="string"?r.sessionId:"",sessionTitle:typeof r.sessionTitle=="string"?r.sessionTitle:"",workspaceRoot:typeof r.workspaceRoot=="string"?r.workspaceRoot:"",sessions:u}}function R(){let t=e.sessionContext;if(e.manualSessionId&&t.sessions.length){let r=t.sessions.find(u=>u.id===e.manualSessionId);if(r)return{sessionId:r.id,sessionTitle:r.title,workspaceRoot:r.cwd||t.workspaceRoot}}return{sessionId:t.sessionId,sessionTitle:t.sessionTitle,workspaceRoot:t.workspaceRoot}}function S(){let t=R(),r={};return t.sessionId&&(r["X-DSH-Session-Id"]=encodeURIComponent(t.sessionId)),t.workspaceRoot&&(r["X-DSH-Workspace-Root-Encoded"]=encodeURIComponent(t.workspaceRoot),/^[\x20-\x7e]+$/.test(t.workspaceRoot)&&(r["X-DSH-Workspace-Root"]=t.workspaceRoot)),r}function A(t){l?.setAttribute("data-theme",t)}function i(t){let r=F[e.lang]||F.en;return Object.prototype.hasOwnProperty.call(r,t)?r[t]:Object.prototype.hasOwnProperty.call(F.en,t)?F.en[t]:t}function E(t){e.banner=t,P()}function Z(t){if(t==null)return"";let r=Math.floor(t/60),u=t%60;return`${i("leasePrefix")}${r}${i("leaseMin")}${u}${i("leaseSec")}`.trim()}function I(t){return t==="approved"||t==="submitted"||t==="pass"?"pill pill-ok":t==="claimed"||t==="ready"?"pill pill-accent":t==="revise"||t==="expired"?"pill pill-warn":t==="blocked"||t==="error"?"pill pill-danger":"pill"}function M(t){return{ready:i("statusReady"),revise:i("statusRevise"),blocked:i("statusBlocked"),claimed:i("statusClaimed"),submitted:i("statusSubmitted"),pending:i("statusPending"),approved:i("statusApproved"),pass:i("statusPass")}[t]||t}let N=new re({explicitModeKey:s.hostMode,rpcEndpoint:s.rpcEndpoint,enableMcpApp:s.enableMcpApp!==!1,createMcpApp:s.createMcpApp||null,getExtraHeaders:S,onPushResult:U,onThemeChange:(t,r)=>{e.theme=t,A(e.theme),r||P()}});function U(t){v||(t.active_tab&&(e.tab=t.active_tab),t.state&&(e.state=t.state,e.lintStyle||(e.lintStyle=t.state.config?.style||"fiction")),t.selected_package&&(e.selectedPackageDir=t.selected_package.package_dir,e.packageDetail=t.selected_package),t.selected_file&&(e.lintInput=t.selected_file.text||"",e.lintReport=t.selected_file.lint||null),P())}async function z(){if(!v){e.busy=!0,P();try{let t=await N.callTool("studio_get_state",{});if(v)return;if(e.state=t,e.lintStyle||(e.lintStyle=t.config?.style||"fiction"),!e.selectedPackageDir&&t.packages?.length&&(e.selectedPackageDir=t.packages[0].package_dir),e.selectedPackageDir)try{e.packageDetail=await N.callTool("studio_inspect_package",{package_dir:e.selectedPackageDir})}catch{e.packageDetail=null}if(v)return;if(_&&!e.lintInput)e.lintInput=J(e.lang,e.lintStyle),e.usingSample=!0;else if(!e.lintInput&&(e.selectedFilePath||t.files?.length)){let r=e.selectedFilePath||t.files.find(u=>u.endsWith(".md"))||t.files[0];if(r)try{let u=await N.callTool("studio_read_file",{path:r});if(v)return;e.selectedFilePath=r,e.lintInput=u.text||"",e.usingSample=!1}catch{}}if(p&&!e.abOriginal&&!e.abCandidate){let r=ie(e.lang);e.abOriginal=r.original,e.abCandidate=r.candidate}e.banner=""}catch(t){if(v)return;e.banner=t.message}finally{v||(e.busy=!1,P())}}}async function D(){if(v)return;let t=e.lintInput;if(!t.trim()){E(i("pasteNeedText"));return}e.busy=!0,P();try{let r=e.state?.config?.allow||[],u=e.lintStyle||e.state?.config?.style||"fiction",[g,w,C]=await Promise.all([N.callTool("check_narrative_anchors",{text:t,style:u,allow:r}),N.callTool("check_dialogue_voice",{text:t,style:u,allow:r}),N.callTool("get_style_statistics",{text:t,style:u})]);if(v)return;if(e.anchorReport=g,e.voiceReport=w,e.lintReport=g.lint,e.statsReport=C,e.originalInput.trim()){let[T,o]=await Promise.all([N.callTool("verify_protected_content",{source_text:e.originalInput,candidate_text:t}),N.callTool("verify_fidelity",{source_text:e.originalInput,candidate_text:t})]);if(v)return;e.protectionReport=T,e.fidelityReport=o}else e.protectionReport=null,e.fidelityReport=null;e.banner=""}catch(r){if(v)return;e.banner=r.message}finally{v||(e.busy=!1,P())}}function fe(){let t=e.state;if(!t)return a("div",{className:"card",textContent:i("refreshing")});let r=t.config||{},u=a("select",{id:"cfg-style"},["","general",...t.styles||[]].map(y=>a("option",{value:y,textContent:y||"(unset)",selected:(r.style||"")===y}))),g=a("select",{id:"cfg-doc-type"},["","auto","general",...t.styles||[]].map(y=>a("option",{value:y,textContent:y||"(unset)",selected:(r.document_type||"")===y}))),w=a("input",{type:"text",id:"cfg-context",value:r.context||"",placeholder:"ledger.md"}),C=a("div",{className:"chip-list"},(r.allow||[]).length?(r.allow||[]).map(y=>a("span",{className:"chip"},[y,a("button",{title:y,textContent:"\xD7",onClick:async()=>{try{await N.callTool("studio_update_config",{toggle_allow_rule:y}),await z()}catch(j){E(j.message)}}})])):[a("span",{className:"muted",textContent:i("noAllowed")})]),T=e.sessionContext.sessions||[],o=R(),c=T.length?a("div",{className:"field"},[a("label",{textContent:i("activeSessionLabel")}),a("select",{onChange:async y=>{e.manualSessionId=y.target.value,e.selectedFilePath="",e.selectedPackageDir="",e.packageDetail=null,e.usingSample||(e.lintInput=""),await z()}},[...e.sessionContext.sessionId&&!T.some(y=>y.id===e.sessionContext.sessionId)?[a("option",{value:"",textContent:e.sessionContext.sessionTitle||e.sessionContext.sessionId,selected:!e.manualSessionId})]:[],...T.map(y=>a("option",{value:y.id,textContent:y.cwd?`${y.title} (${y.cwd})`:y.title,selected:o.sessionId===y.id}))])]):null,x=a("div",{className:"card"},[a("div",{className:"card-title"},[a("span",{textContent:i("overviewConfigTitle")}),a("span",{className:t.config_path?"pill pill-ok":"pill",textContent:t.config_path?i("configActive"):i("configUnset")})]),t.config_error?a("div",{className:"status-banner",textContent:t.config_error}):null,c,a("div",{className:"field"},[a("label",{textContent:i("defaultStyle")}),u]),a("div",{className:"field"},[a("label",{textContent:i("docType")}),g]),a("div",{className:"field"},[a("label",{textContent:i("contextPath")}),w]),a("div",{className:"field"},[a("label",{textContent:i("allowedRules")}),C]),a("div",{className:"row-actions"},[a("button",{className:"btn btn-primary",textContent:i("saveDefaults"),onClick:async()=>{try{await N.callTool("studio_update_config",{style:u.value,document_type:g.value,context:w.value}),await z(),E(i("savedDefaults"))}catch(y){E(y.message)}}})])]),O=(t.packages||[]).length?(t.packages||[]).map(y=>{let j=y.counts||{},W=y.kind==="writing"?j.approved??0:j.completed??0;return a("div",{className:"task-row"},[a("div",{className:"task-head"},[a("span",{className:"task-id",textContent:y.package_dir}),a("div",{className:"metric-strip"},[a("span",{className:"pill pill-accent",textContent:y.kind}),a("span",{className:"pill pill-ok",textContent:`${W}/${j.total??0}`}),a("span",{className:"pill",textContent:`ready ${j.ready??0}`})])]),y.error?a("div",{className:"muted",textContent:y.error}):null,a("div",{className:"row-actions",style:"margin-top:8px"},[a("button",{className:"btn btn-sm",textContent:i("inspectBoard"),onClick:async()=>{e.selectedPackageDir=y.package_dir,e.tab="board",await z()}})])])}):[a("div",{className:"muted",textContent:i("noPackages")})],H=a("div",{className:"card"},[a("div",{className:"card-title"},[a("span",{textContent:i("runtimeTitle")}),a("div",{className:"metric-strip"},[a("span",{className:"pill",textContent:`${(t.files||[]).length} ${i("filesCount")}`}),a("span",{className:"pill pill-accent",textContent:`${(t.rules||[]).length} ${i("rulesCount")}`})])]),a("div",{className:"chip-list",style:"margin-bottom:12px"},[a("span",{className:"pill pill-ok",textContent:"human-writing"}),a("span",{className:"pill pill-ok",textContent:"fiction-craft"}),a("span",{className:"pill pill-ok",textContent:"longform-studio"})]),a("div",{className:"muted",style:"margin-bottom:10px",textContent:i("skillsLabel")}),a("div",{className:"task-list"},O)]);return a("div",{className:"panel-grid"},[x,H])}function he(){let t=e.state?.packages||[];if(!t.length)return a("div",{className:"card",textContent:i("boardEmpty")});let r=a("select",{onChange:async c=>{e.selectedPackageDir=c.target.value,await z()}},t.map(c=>a("option",{value:c.package_dir,textContent:`${c.package_dir} (${c.kind})`,selected:c.package_dir===e.selectedPackageDir}))),u=e.packageDetail;if(!u)return a("div",{className:"card"},[a("div",{className:"field"},[a("label",{textContent:i("packageDir")}),r])]);let g=u.tasks||[],w=u.kind==="writing"?g.filter(c=>c.status==="approved"||c.status==="submitted").length:g.filter(c=>c.receipt_error===null).length,C=g.length?Math.round(w/g.length*100):0,T=g.map(c=>{let x=c.ready&&c.status==="pending"?"ready":c.status;return a("div",{className:"task-row"},[a("div",{className:"task-head"},[a("span",{className:"task-id",textContent:c.task_id}),a("div",{className:"metric-strip"},[c.agent_id?a("span",{className:"pill",textContent:c.agent_id}):null,c.lease_remaining_seconds!==void 0&&c.lease_remaining_seconds!==null?a("span",{className:"pill pill-warn",textContent:Z(c.lease_remaining_seconds)}):null,c.revisions?a("span",{className:"pill",textContent:`rev ${c.revisions}`}):null,a("span",{className:I(x),textContent:M(x)})])]),c.dependency_error?a("div",{className:"muted",textContent:c.dependency_error}):null,c.preview?a("div",{className:"anchor-excerpt",style:"margin-top:6px;margin-bottom:0",textContent:c.preview}):null])}),o=u.verification?.ready_for_assembly||u.verification?.ready_for_reconciliation;return a("div",{className:"card"},[a("div",{className:"card-title"},[a("span",{textContent:i("boardTitle")}),a("div",{className:"metric-strip"},[a("span",{className:"pill pill-accent",textContent:`${w}/${g.length} (${C}%)`}),a("span",{className:o?"pill pill-ok":"pill",textContent:i(o?"gatePassed":"gateOpen")})])]),a("div",{className:"field"},[a("label",{textContent:i("packageDir")}),r]),a("div",{className:"progress-track"},[a("div",{className:"progress-fill",style:`width:${C}%`})]),a("div",{className:"task-list"},T)])}function ve(t,r){if(!t)return a("div",{className:"muted",textContent:i("runPromptHint")});let u=a("div",{className:"highlighted-doc"}),g=(r||[]).filter(C=>Number.isInteger(C.start)&&Number.isInteger(C.end)&&C.end>C.start&&C.end<=t.length).sort((C,T)=>C.start-T.start),w=0;for(let C of g)C.start<w||(C.start>w&&u.appendChild(document.createTextNode(t.slice(w,C.start))),u.appendChild(a("span",{className:`hl-${C.severity||"medium"}`,title:`${C.rule_id}: ${C.message}`,textContent:t.slice(C.start,C.end)})),w=C.end);return w<t.length&&u.appendChild(document.createTextNode(t.slice(w))),u}function be(){let t=e.anchorReport;if(!t||!t.paragraphs?.length)return a("div",{className:"muted",textContent:i("runPromptHint")});let r=i("fixAdvice")||{},u=t.summary?.recommended_fix_codes||[],g=u.length?u.map(o=>r[o]||o):t.summary?.recommended_fixes||[],w=g.length?a("div",{className:"fix-box"},[a("strong",{textContent:i("fixGuideTitle")}),a("ul",{className:"fix-list"},g.map(o=>a("li",{textContent:o})))]):null,C=i("anchorLabels")||{},T=t.paragraphs.map(o=>{let c=o.status==="flagged",x=o.anchor_code&&C[o.anchor_code]||o.subject_anchor,O=o.setting_cue_raw!==void 0?o.setting_cue_raw||i("settingInherited"):o.setting_cue,H=o.time_cue_raw!==void 0?o.time_cue_raw||i("timeUnmarked"):o.time_cue;return a("div",{className:c?"anchor-row anchor-row-flagged":"anchor-row"},[a("div",{className:"task-head"},[a("span",{className:"task-id",textContent:`${i("paraPrefix")}${o.index}${i("paraSuffix")} L${o.line}`}),a("div",{className:"metric-strip"},[a("span",{className:c?"pill pill-warn":"pill pill-ok",textContent:x}),a("span",{className:"pill",textContent:`${i("settingLabel")}: ${O}`}),a("span",{className:"pill",textContent:`${i("timeLabel")}: ${H}`})])]),a("div",{className:"anchor-excerpt",textContent:o.excerpt}),o.findings?.length?a("div",{className:"chip-list"},o.findings.map(y=>a("span",{className:"pill pill-danger",textContent:y.rule_id}))):null])});return a("div",{},[a("div",{className:"task-list"},T),w])}function ye(){let t=e.voiceReport;if(!t)return a("div",{className:"muted",textContent:i("runPromptHint")});let r=t.turns||[];if(!r.length)return a("div",{className:"muted",textContent:i("voiceEmpty")});let u=i("fixAdvice")||{},g=t.summary?.recommended_fix_codes||[],w=g.length?a("div",{className:"fix-box"},[a("strong",{textContent:i("fixGuideTitle")}),a("ul",{className:"fix-list"},g.map(o=>a("li",{textContent:u[o]||o})))]):null,C=i("voiceLabels")||{},T=r.map(o=>{let c=o.status==="flagged",x=o.voice_code&&C[o.voice_code]||o.voice_code;return a("div",{className:c?"anchor-row anchor-row-flagged":"anchor-row"},[a("div",{className:"task-head"},[a("span",{className:"task-id",textContent:`${i("voiceTurnPrefix")}${o.index}${i("voiceTurnSuffix")} L${o.line} (${o.length})`}),a("div",{className:"metric-strip"},[a("span",{className:c?"pill pill-warn":"pill pill-ok",textContent:x}),a("span",{className:o.has_spoken_marker?"pill pill-ok":"pill",textContent:o.has_spoken_marker?i("voiceMarkerYes"):i("voiceMarkerNo")}),a("span",{className:o.has_emotion_punct?"pill pill-ok":"pill",textContent:o.has_emotion_punct?i("voicePunctYes"):i("voicePunctNo")})])]),a("div",{className:"anchor-excerpt",textContent:o.excerpt}),o.findings?.length?a("div",{className:"chip-list"},o.findings.map(O=>a("span",{className:"pill pill-danger",textContent:O.rule_id}))):null])});return a("div",{},[a("div",{className:"task-list"},T),w])}function ke(){let t=e.state?.files||[],r=ae[e.lang]||ae.en,u=e.lintStyle||e.state?.config?.style||"fiction",g=(e.state?.styles||[]).filter(f=>!V.includes(f)),w=[...V,...g],C=a("div",{className:"card sector-deck"},[a("div",{className:"card-title"},[a("span",{textContent:i("sectorDeckTitle")}),a("div",{className:"row-actions"},[a("button",{className:"btn btn-sm btn-primary",textContent:i("loadSampleBtn"),onClick:async()=>{e.lintInput=J(e.lang,u),e.usingSample=!0,await D()}}),a("button",{className:"btn btn-sm",textContent:i("clearPasteBtn"),onClick:()=>{e.lintInput="",e.usingSample=!1,e.lintReport=null,e.anchorReport=null,e.voiceReport=null,e.statsReport=null,e.banner="",P()}})])]),a("div",{className:"sector-grid",role:"group","aria-label":i("sectorDeckTitle")},V.map(f=>{let q=r[f]||{title:f,desc:""};return a("button",{className:"sector-card",type:"button","aria-pressed":String(u===f),"data-sector":f,onClick:async()=>{e.lintStyle=f,e.usingSample||!e.lintInput.trim()?(e.lintInput=J(e.lang,f),e.usingSample=!0,await D()):await D()}},[a("span",{className:"sector-card-title",textContent:q.title}),a("span",{className:"sector-card-desc",textContent:q.desc})])}))]),T=a("select",{onChange:async f=>{if(f.target.value)try{e.selectedFilePath=f.target.value;let q=await N.callTool("studio_read_file",{path:f.target.value});e.lintInput=q.text||"",e.usingSample=!1,await D()}catch(q){E(q.message)}}},[a("option",{value:"",textContent:i("selectFilePlaceholder")}),...t.map(f=>a("option",{value:f,textContent:f,selected:e.selectedFilePath===f}))]),o=a("select",{onChange:f=>{e.lintStyle=f.target.value,P()}},w.map(f=>a("option",{value:f,textContent:r[f]?.title?`${r[f].title} (${f})`:f,selected:u===f}))),c=a("textarea",{className:"prose-textarea",placeholder:i("candidatePlaceholder"),onInput:f=>{e.lintInput=f.target.value,e.usingSample=!1}});c.value=e.lintInput;let x=a("textarea",{style:"min-height:76px",placeholder:i("origPlaceholder"),onInput:f=>{e.originalInput=f.target.value}});x.value=e.originalInput;let O=e.lintReport?.findings||[],H=O.length?O.map(f=>a("div",{className:"finding-item"},[a("div",{className:"task-head"},[a("span",{className:"task-id",textContent:`${f.rule_id} (${f.category})`}),a("div",{className:"row-actions"},[a("span",{className:I(f.severity==="high"?"blocked":"revise"),textContent:f.severity}),a("button",{className:"btn btn-sm",textContent:i("allowBtn"),onClick:async()=>{try{await N.callTool("studio_update_config",{toggle_allow_rule:f.rule_id}),await z(),await D()}catch(q){E(q.message)}}})])]),a("div",{textContent:f.message}),f.excerpt?a("div",{className:"muted",style:"margin-top:4px",textContent:`L${f.line}: "${f.excerpt}"`}):null])):[a("div",{className:"muted",textContent:e.lintReport?i("noFindings"):i("runPromptHint")})],y=e.fidelityReport?a("div",{className:"metric-strip",style:"margin-top:10px"},[a("span",{className:e.protectionReport?.ok?"pill pill-ok":"pill pill-danger",textContent:`${i("literalsLabel")} ${e.protectionReport?.ok?i("statusPass"):"CHECK"}`}),a("span",{className:"pill pill-accent",textContent:`${i("fidelityLabel")} ${e.fidelityReport.status}`})]):null,j=a("div",{className:"segmented"},[a("button",{className:"segmented-btn","aria-pressed":String(e.lintView==="inline"),textContent:i("viewInline"),onClick:()=>{e.lintView="inline",P()}}),a("button",{className:"segmented-btn","aria-pressed":String(e.lintView==="anchors"),textContent:i("viewAnchors"),onClick:()=>{e.lintView="anchors",P()}}),a("button",{className:"segmented-btn","aria-pressed":String(e.lintView==="voice"),textContent:i("viewVoice"),onClick:()=>{e.lintView="voice",P()}})]),W=[];return e.lintReport&&W.push(a("span",{className:O.length?"pill pill-warn":"pill pill-ok",textContent:`${i("scoreWord")} ${e.lintReport.score} (${e.lintReport.label})`})),e.statsReport&&W.push(a("span",{className:"pill",textContent:`CV ${e.statsReport.sentence_length_cv??"-"}`})),e.anchorReport?.summary&&W.push(a("span",{className:e.anchorReport.summary.flagged_count?"pill pill-warn":"pill pill-ok",textContent:`${i("anchoredBadge")} ${e.anchorReport.summary.anchored_count}/${e.anchorReport.summary.total_paragraphs}`})),a("div",{},[C,a("div",{className:"panel-grid"},[a("div",{className:"card"},[a("div",{className:"card-title"},[a("span",{textContent:i("lintInputTitle")})]),a("div",{className:"field"},[a("label",{textContent:i("loadFile")}),T]),a("div",{className:"field"},[a("label",{textContent:i("styleLabel")}),o]),a("div",{className:"field"},[a("label",{textContent:i("candidateLabel")}),c,a("div",{className:"paste-hint-bar",textContent:i("pasteHint")})]),a("div",{className:"field"},[a("label",{textContent:i("origLabel")}),x]),a("div",{className:"row-actions"},[a("button",{className:"btn btn-primary",textContent:i("runCheck"),onClick:D})]),y]),a("div",{className:"card"},[a("div",{className:"card-title"},[a("span",{textContent:`${i("highlightsTitle")} (${O.length})`}),a("div",{className:"row-actions"},[...W,j])]),e.lintView==="anchors"?be():e.lintView==="voice"?ye():ve(e.lintInput,O),a("div",{className:"task-list",style:"margin-top:12px"},H)])])])}function Ce(){let t=e.state?.ledger,r=e.state?.ballots_tally||{original:0,candidate:0,tie:0,total:0},u=a("div",{className:"card"},[a("div",{className:"card-title"},[a("span",{textContent:i("ledgerTitle")}),t?.counts?a("div",{className:"metric-strip"},[a("span",{className:"pill pill-ok",textContent:`${i("confirmed")} ${t.counts.confirmed}`}),a("span",{className:"pill pill-warn",textContent:`${i("pending")} ${t.counts.pending}`}),a("span",{className:"pill pill-danger",textContent:`${i("conflicts")} ${t.counts.conflicts}`})]):null]),t?.text?a("pre",{className:"highlighted-doc",textContent:t.text}):a("div",{className:"muted",textContent:t?.error||i("ledgerEmpty")})]),g=a("textarea",{className:"prose-textarea",style:"min-height:86px",placeholder:i("abOriginal"),onInput:c=>{e.abOriginal=c.target.value}});g.value=e.abOriginal;let w=a("textarea",{className:"prose-textarea",style:"min-height:86px",placeholder:i("abCandidate"),onInput:c=>{e.abCandidate=c.target.value}});w.value=e.abCandidate;let C=e.abComparison?a("div",{style:"margin-top:12px"},[a("div",{className:"ab-grid"},[a("div",{},[a("strong",{textContent:i("versionA")}),a("div",{className:"ab-box",textContent:e.abComparison.version_a})]),a("div",{},[a("strong",{textContent:i("versionB")}),a("div",{className:"ab-box",textContent:e.abComparison.version_b})])]),a("div",{className:"row-actions",style:"margin-top:10px"},[...["A","B","tie","insufficient-evidence"].map(c=>a("button",{className:"btn",textContent:i(c==="A"?"preferA":c==="B"?"preferB":c==="tie"?"tieBtn":"insufficientBtn"),onClick:async()=>{try{let x=await N.callTool("studio_record_ballot",{comparison_id:e.abComparison.comparison_id,verdict:c});e.abReveal=x.ballot,e.abComparison=null,await z()}catch(x){E(x.message)}}}))])]):null,T=e.abReveal?a("div",{className:"status-banner",style:"margin-top:10px"},[`Recorded verdict "${e.abReveal.verdict}" -> winner: ${e.abReveal.winner} (A=${e.abReveal.mapping.A}, B=${e.abReveal.mapping.B}).`]):null,o=a("div",{className:"card"},[a("div",{className:"card-title"},[a("span",{textContent:i("abTitle")}),a("div",{className:"metric-strip"},[a("span",{className:"pill",textContent:`${i("totalVotes")} ${r.total}`}),a("span",{className:"pill pill-ok",textContent:`${i("candWins")} ${r.candidate}`}),a("span",{className:"pill",textContent:`${i("origWins")} ${r.original}`})])]),a("div",{className:"field"},[a("label",{textContent:i("abOriginal")}),g]),a("div",{className:"field"},[a("label",{textContent:i("abCandidate")}),w]),a("div",{className:"row-actions"},[a("button",{className:"btn btn-primary",textContent:i("startBlind"),onClick:async()=>{if(!e.abOriginal.trim()||!e.abCandidate.trim()){E(i("pasteNeedPair"));return}try{e.abReveal=null,e.abComparison=await N.callTool("studio_blind_compare",{original_text:e.abOriginal,candidate_text:e.abCandidate,style:e.lintStyle||e.state?.config?.style||"fiction"}),P()}catch(c){E(c.message)}}}),a("button",{className:"btn",textContent:i("loadAbSampleBtn"),onClick:()=>{let c=ie(e.lang);e.abOriginal=c.original,e.abCandidate=c.candidate,e.abComparison=null,e.abReveal=null,P()}})]),C,T]);return a("div",{className:"panel-grid"},[u,o])}function le(t,r=!0){if(!t||!ne.has(t)||e.lang===t)return Promise.resolve();if(e.lang=t,e.usingSample&&(e.lintInput=J(e.lang,e.lintStyle||"fiction")),p||e.abOriginal&&e.abCandidate&&Object.values(Y).some(u=>u.original===e.abOriginal)){let u=ie(e.lang);e.abOriginal=u.original,e.abCandidate=u.candidate}return P(),r&&e.usingSample&&e.lintInput.trim()?D():Promise.resolve()}function P(){if(v||!n)return;n.replaceChildren();let t=a("select",{className:"lang-select","aria-label":"Language",onChange:async x=>{await le(x.target.value,!0)}},ee.map(x=>a("option",{value:x.code,textContent:x.label,selected:e.lang===x.code}))),r=R(),u=r.sessionTitle||(r.sessionId?r.sessionId.slice(0,12):""),g=u.length>28?`${u.slice(0,27)}\u2026`:u,w=a("header",{className:"studio-header glass-panel"},[a("div",{className:"brand-row"},[a("span",{className:"brand-mark"},[Be()]),a("h1",{className:"brand-title",textContent:i("brandTitle")}),a("span",{className:"pill pill-accent",textContent:i(N.modeKey)}),g?a("span",{className:"pill pill-accent",textContent:g}):null,e.state?.root_name?a("span",{className:"pill",textContent:e.state.root_name}):null,e.lintStyle||e.state?.config?.style?a("span",{className:"pill pill-ok",textContent:e.lintStyle||e.state?.config?.style}):null]),a("div",{className:"header-controls"},[t,a("button",{className:"btn btn-sm",textContent:e.theme==="dark"?i("themeLight"):i("themeDark"),onClick:()=>{e.theme=e.theme==="dark"?"light":"dark",A(e.theme),P()}}),a("button",{className:"btn btn-sm",textContent:e.busy?i("refreshing"):i("refresh"),disabled:e.busy,onClick:z})])]),C=[["overview",i("tabOverview")],["board",i("tabBoard")],["lint",i("tabLint")],["ledger",i("tabLedger")]],T=a("nav",{className:"tab-bar glass-panel",role:"tablist"},C.map(([x,O])=>a("button",{className:"tab-btn",role:"tab","aria-selected":String(e.tab===x),textContent:O,onClick:()=>{e.tab=x,P()}}))),o;e.tab==="overview"?o=fe():e.tab==="board"?o=he():e.tab==="lint"?o=ke():o=Ce();let c=a("div",{className:"studio-shell"},[w,a("div",{className:"nav-row"},[T]),e.banner?a("div",{className:"status-banner",textContent:e.banner}):null,o]);n.appendChild(c)}async function we(){A(e.theme),P(),await N.init(),!v&&(await z(),!v&&e.tab==="lint"&&e.lintInput.trim()&&!e.anchorReport&&await D())}return we(),{setTheme(t){v||t!=="light"&&t!=="dark"||e.theme!==t&&(e.theme=t,A(e.theme),P())},setLang(t){return v?Promise.resolve():le(t,!0)},setSessionContext(t){if(v)return Promise.resolve();let r=R(),u=B(t);u.sessionId!==e.sessionContext.sessionId&&(e.manualSessionId=""),e.sessionContext=u;let g=R();return r.sessionId!==g.sessionId||r.workspaceRoot!==g.workspaceRoot?(e.selectedFilePath="",e.selectedPackageDir="",e.packageDetail=null,e.usingSample||(e.lintInput=""),z()):(r.sessionTitle!==g.sessionTitle&&P(),Promise.resolve())},refresh(){return v?Promise.resolve():z()},dispose(){v=!0;try{n.replaceChildren()}catch{}}}}var X="human-writing-studio",se="humanWritingStudio",Q={zh:{nav:"\u5199\u4F5C\u5DE5\u4F5C\u53F0",tab:"\u5199\u4F5C\u5DE5\u4F5C\u53F0"},en:{nav:"Writing Studio",tab:"Writing Studio"},ja:{nav:"\u57F7\u7B46\u30B9\u30BF\u30B8\u30AA",tab:"\u57F7\u7B46\u30B9\u30BF\u30B8\u30AA"},es:{nav:"Estudio de Escritura",tab:"Estudio"},fr:{nav:"Studio d\u2019\xC9criture",tab:"Studio"},pt:{nav:"Est\xFAdio de Escrita",tab:"Est\xFAdio"},ko:{nav:"\uAE00\uC4F0\uAE30 \uC2A4\uD29C\uB514\uC624",tab:"\uAE00\uC4F0\uAE30 \uC2A4\uD29C\uB514\uC624"},tr:{nav:"Yazma St\xFCdyosu",tab:"Yazma St\xFCdyosu"},de:{nav:"Writing Studio",tab:"Writing Studio"},ru:{nav:"Writing Studio",tab:"Writing Studio"}},Oe=new Set(["zh","en","es","fr","pt","ja","ko","tr"]);function oe(){let n=typeof document<"u"?document.documentElement:null;if(n){if(n.hasAttribute("data-ds-dark-theme")||n.getAttribute("data-theme")==="dark"||n.classList.contains("dark"))return"dark";if(n.getAttribute("data-theme")==="light"||n.hasAttribute("data-ds-light-theme")||n.classList.contains("light"))return"light"}return typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}function G(n){let l=String(n||(typeof document<"u"?document.documentElement?.lang:"")||(typeof navigator<"u"?navigator.language:"")||"en").trim().toLowerCase().split(/[-_]/)[0];return Oe.has(l)?l:"en"}function me(){if(typeof document<"u"&&typeof document.baseURI=="string"&&document.baseURI)try{let n=new URL(document.baseURI);if(n.protocol==="http:"||n.protocol==="https:"||n.protocol==="dsh-app:")return new URL("plugins/human-writing/api/rpc",document.baseURI).toString()}catch{}return"/plugins/human-writing/api/rpc"}function $(n={},s,l){let m=s?.byId&&typeof s.byId=="object"?s.byId:{},d=String(n?.sessionId||s?.current||""),b=d?m[d]:void 0,k=Array.isArray(l?.items)?l.items:[],_=l?.recentWorkspaceId,p=_?k.find(S=>S?.workspaceId===_):void 0,h="";typeof b?.cwd=="string"&&b.cwd.trim()?h=b.cwd.trim():typeof p?.path=="string"&&p.path.trim()?h=p.path.trim():typeof k[0]?.path=="string"&&k[0].path.trim()&&(h=k[0].path.trim());let v=String(b?.title||b?.displayTitle||p?.title||"").trim(),e=[],B=new Set,R=(S,A)=>{if(!S||B.has(S)||!A||typeof A!="object")return;let i=typeof A.cwd=="string"?A.cwd.trim():"";!i&&S!==d||(B.add(S),e.push({id:S,title:String(A.title||A.displayTitle||S).trim()||S,cwd:i||h}))};d&&b&&R(d,b);for(let[S,A]of Object.entries(m)){if(e.length>=20)break;R(S,A)}return{sessionId:d,sessionTitle:v,workspaceRoot:h,sessions:e,sessionsKey:e.map(S=>`${S.id}:${S.title}:${S.cwd}`).join("|")}}function Ie(){return`:root,
:host,
.studio-host-root {
  color-scheme: light dark;
  --font-ui: var(--font-sans, "PingFang SC", "Microsoft YaHei UI", system-ui, -apple-system, "Segoe UI", sans-serif);
  --font-prose: "Songti SC", "Noto Serif SC", "Source Han Serif SC", Georgia, "Times New Roman", serif;
  --font-mono: ui-monospace, "JetBrains Mono", SFMono-Regular, Menlo, Consolas, monospace;

  /* Glacial Ink & Frosted Mineral Glass \u2014 Light Frost Default */
  --bg-canvas: #ebf0f7;
  --bg-canvas-end: #e2e9f3;
  --orb-1: rgba(15, 118, 110, 0.16);
  --orb-2: rgba(56, 189, 248, 0.18);
  --orb-3: rgba(99, 102, 241, 0.11);

  --glass-surface: rgba(255, 255, 255, 0.66);
  --glass-elevated: rgba(255, 255, 255, 0.78);
  --glass-inset: rgba(241, 246, 252, 0.58);
  --glass-input: rgba(255, 255, 255, 0.72);
  --glass-border: rgba(148, 163, 184, 0.34);
  --glass-specular: rgba(255, 255, 255, 0.92);
  --glass-shadow: 0 12px 34px rgba(15, 23, 42, 0.08), 0 2px 8px rgba(15, 23, 42, 0.04);

  --fg: #111827;
  --fg-muted: #4b5563;
  --fg-soft: #6b7280;

  --accent: #0f766e;
  --accent-strong: #115e59;
  --accent-soft: rgba(15, 118, 110, 0.13);
  --accent-fg: #ffffff;

  --ok: #047857;
  --ok-bg: rgba(16, 185, 129, 0.14);
  --warn: #b45309;
  --warn-bg: rgba(245, 158, 11, 0.15);
  --danger: #b91c1c;
  --danger-bg: rgba(239, 68, 68, 0.14);

  --radius-shell: 20px;
  --radius-card: 16px;
  --radius-ctrl: 10px;
  --blur-glass: blur(22px) saturate(165%);
}

[data-theme="dark"],
:host([data-theme="dark"]),
.studio-host-root[data-theme="dark"] {
  --bg-canvas: #0a1019;
  --bg-canvas-end: #101928;
  --orb-1: rgba(45, 212, 191, 0.16);
  --orb-2: rgba(56, 189, 248, 0.14);
  --orb-3: rgba(129, 140, 248, 0.12);

  --glass-surface: rgba(17, 25, 40, 0.68);
  --glass-elevated: rgba(24, 34, 54, 0.78);
  --glass-inset: rgba(15, 23, 42, 0.56);
  --glass-input: rgba(15, 23, 42, 0.72);
  --glass-border: rgba(255, 255, 255, 0.13);
  --glass-specular: rgba(255, 255, 255, 0.18);
  --glass-shadow: 0 18px 44px rgba(0, 0, 0, 0.42), 0 4px 12px rgba(0, 0, 0, 0.28);

  --fg: #eef2f7;
  --fg-muted: #9aa7b8;
  --fg-soft: #78869a;

  --accent: #2dd4bf;
  --accent-strong: #14b8a6;
  --accent-soft: rgba(45, 212, 191, 0.16);
  --accent-fg: #052e2b;

  --ok: #34d399;
  --ok-bg: rgba(16, 185, 129, 0.18);
  --warn: #fbbf24;
  --warn-bg: rgba(245, 158, 11, 0.18);
  --danger: #f87171;
  --danger-bg: rgba(239, 68, 68, 0.2);
}

@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]),
  :host(:not([data-theme="light"])),
  .studio-host-root:not([data-theme="light"]) {
    --bg-canvas: #0a1019;
    --bg-canvas-end: #101928;
    --orb-1: rgba(45, 212, 191, 0.16);
    --orb-2: rgba(56, 189, 248, 0.14);
    --orb-3: rgba(129, 140, 248, 0.12);

    --glass-surface: rgba(17, 25, 40, 0.68);
    --glass-elevated: rgba(24, 34, 54, 0.78);
    --glass-inset: rgba(15, 23, 42, 0.56);
    --glass-input: rgba(15, 23, 42, 0.72);
    --glass-border: rgba(255, 255, 255, 0.13);
    --glass-specular: rgba(255, 255, 255, 0.18);
    --glass-shadow: 0 18px 44px rgba(0, 0, 0, 0.42), 0 4px 12px rgba(0, 0, 0, 0.28);

    --fg: #eef2f7;
    --fg-muted: #9aa7b8;
    --fg-soft: #78869a;

    --accent: #2dd4bf;
    --accent-strong: #14b8a6;
    --accent-soft: rgba(45, 212, 191, 0.16);
    --accent-fg: #052e2b;

    --ok: #34d399;
    --ok-bg: rgba(16, 185, 129, 0.18);
    --warn: #fbbf24;
    --warn-bg: rgba(245, 158, 11, 0.18);
    --danger: #f87171;
    --danger-bg: rgba(239, 68, 68, 0.2);
  }
}

* {
  box-sizing: border-box;
}

html,
body {
  min-height: 100%;
}

body {
  margin: 0;
  padding: 0;
  color: var(--fg);
  font-family: var(--font-ui);
  font-size: 13px;
  line-height: 1.55;
  background-color: var(--bg-canvas);
  background-image:
    radial-gradient(circle at 12% 14%, var(--orb-1) 0%, transparent 42%),
    radial-gradient(circle at 86% 18%, var(--orb-2) 0%, transparent 44%),
    radial-gradient(circle at 52% 88%, var(--orb-3) 0%, transparent 46%),
    linear-gradient(150deg, var(--bg-canvas), var(--bg-canvas-end));
  background-attachment: fixed;
  -webkit-font-smoothing: antialiased;
}

button,
input,
select,
textarea {
  font-family: inherit;
}

button:focus-visible,
input:focus-visible,
select:focus-visible,
textarea:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.studio-shell {
  max-width: 1200px;
  margin: 0 auto;
  padding: 16px 18px 36px;
}

.studio-host-root {
  width: 100%;
  height: 100%;
  min-height: 0;
  overflow-y: auto;
  overflow-x: hidden;
  color: var(--fg);
  font-family: var(--font-ui);
  font-size: 13px;
  line-height: 1.55;
  background-color: var(--bg-canvas);
  background-image:
    radial-gradient(circle at 12% 14%, var(--orb-1) 0%, transparent 42%),
    radial-gradient(circle at 86% 18%, var(--orb-2) 0%, transparent 44%),
    radial-gradient(circle at 52% 88%, var(--orb-3) 0%, transparent 46%),
    linear-gradient(150deg, var(--bg-canvas), var(--bg-canvas-end));
  box-sizing: border-box;
  -webkit-font-smoothing: antialiased;
}

.studio-host-root .studio-shell {
  width: 100%;
}

.studio-host-root[data-surface="conversation-tab"] .studio-shell {
  max-width: 1080px;
  padding: 12px 14px 28px;
}

.glass-panel {
  background: var(--glass-surface);
  border: 1px solid var(--glass-border);
  box-shadow: inset 0 1px 0 var(--glass-specular), var(--glass-shadow);
  backdrop-filter: var(--blur-glass);
  -webkit-backdrop-filter: var(--blur-glass);
}

.studio-header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 14px 18px;
  border-radius: var(--radius-shell);
  margin-bottom: 14px;
}

.brand-row {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.brand-mark {
  width: 30px;
  height: 30px;
  border-radius: 9px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: var(--accent-soft);
  border: 1px solid var(--glass-border);
  color: var(--accent);
  flex-shrink: 0;
}

.brand-title {
  font-size: 16px;
  font-weight: 700;
  letter-spacing: -0.015em;
  margin: 0;
}

.header-controls {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 3px 10px;
  border-radius: 999px;
  font-size: 11.5px;
  font-weight: 550;
  background: var(--glass-inset);
  border: 1px solid var(--glass-border);
  color: var(--fg-muted);
  white-space: nowrap;
}

.pill-accent {
  background: var(--accent-soft);
  color: var(--accent);
  border-color: transparent;
}

.pill-ok {
  background: var(--ok-bg);
  color: var(--ok);
  border-color: transparent;
}

.pill-warn {
  background: var(--warn-bg);
  color: var(--warn);
  border-color: transparent;
}

.pill-danger {
  background: var(--danger-bg);
  color: var(--danger);
  border-color: transparent;
}

.nav-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 14px;
}

.tab-bar {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 4px;
  padding: 4px;
  border-radius: 13px;
}

@media (max-width: 540px) {
  .tab-bar {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    width: 100%;
  }

  .tab-btn {
    text-align: center;
    padding: 7px 8px;
  }
}

.tab-btn {
  appearance: none;
  border: 1px solid transparent;
  background: transparent;
  color: var(--fg-muted);
  padding: 7px 14px;
  border-radius: 9px;
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 140ms ease, color 140ms ease, border-color 140ms ease;
}

.tab-btn:hover {
  color: var(--fg);
  background: var(--glass-inset);
}

.tab-btn[aria-selected="true"] {
  background: var(--glass-elevated);
  color: var(--fg);
  border-color: var(--glass-border);
  box-shadow: inset 0 1px 0 var(--glass-specular), 0 2px 8px rgba(15, 23, 42, 0.08);
}

.panel-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 14px;
}

@media (min-width: 820px) {
  .panel-grid {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr);
    align-items: start;
  }
}

.card {
  background: var(--glass-surface);
  border: 1px solid var(--glass-border);
  box-shadow: inset 0 1px 0 var(--glass-specular), var(--glass-shadow);
  backdrop-filter: var(--blur-glass);
  -webkit-backdrop-filter: var(--blur-glass);
  border-radius: var(--radius-card);
  padding: 16px;
}

.card-title {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
  font-size: 14px;
  font-weight: 650;
  margin: 0 0 12px;
}

.metric-strip {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 5px;
  margin-bottom: 12px;
}

.field label {
  font-size: 12px;
  font-weight: 600;
  color: var(--fg-muted);
}

input[type="text"],
select,
textarea {
  width: 100%;
  border: 1px solid var(--glass-border);
  border-radius: var(--radius-ctrl);
  background: var(--glass-input);
  color: var(--fg);
  padding: 8px 11px;
  font-size: 13px;
  transition: border-color 140ms ease, background-color 140ms ease;
}

textarea {
  min-height: 155px;
  resize: vertical;
  line-height: 1.65;
}

.prose-textarea {
  font-family: var(--font-prose);
  font-size: 14px;
  line-height: 1.8;
}

.btn {
  appearance: none;
  border: 1px solid var(--glass-border);
  background: var(--glass-elevated);
  color: var(--fg);
  border-radius: var(--radius-ctrl);
  padding: 7px 13px;
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
  box-shadow: inset 0 1px 0 var(--glass-specular);
  transition: transform 120ms ease, background-color 140ms ease, border-color 140ms ease;
}

.btn:hover:not(:disabled) {
  border-color: var(--accent);
}

.btn:active:not(:disabled) {
  transform: translateY(1px);
}

.btn-primary {
  background: var(--accent);
  color: var(--accent-fg);
  border-color: transparent;
  box-shadow: 0 4px 14px var(--accent-soft);
}

.btn-primary:hover:not(:disabled) {
  background: var(--accent-strong);
  border-color: transparent;
}

.btn-sm {
  padding: 4px 10px;
  font-size: 11.5px;
  border-radius: 8px;
}

.btn:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}

.row-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
}

.segmented {
  display: inline-flex;
  padding: 3px;
  border-radius: 10px;
  background: var(--glass-inset);
  border: 1px solid var(--glass-border);
  gap: 3px;
}

.segmented-btn {
  appearance: none;
  border: none;
  background: transparent;
  color: var(--fg-muted);
  padding: 4px 10px;
  border-radius: 7px;
  font-size: 11.5px;
  font-weight: 600;
  cursor: pointer;
}

.segmented-btn[aria-pressed="true"] {
  background: var(--glass-elevated);
  color: var(--fg);
  box-shadow: 0 1px 4px rgba(15, 23, 42, 0.08);
}

.chip-list {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 3px 9px;
  border-radius: 8px;
  background: var(--glass-inset);
  border: 1px solid var(--glass-border);
  font-size: 11.5px;
  font-family: var(--font-mono);
}

.chip button {
  appearance: none;
  border: none;
  background: none;
  color: var(--fg-muted);
  cursor: pointer;
  padding: 0 2px;
  font-size: 13px;
  line-height: 1;
}

.progress-track {
  width: 100%;
  height: 9px;
  border-radius: 999px;
  background: var(--glass-inset);
  border: 1px solid var(--glass-border);
  overflow: hidden;
  margin: 10px 0 14px;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--accent), #38bdf8);
  border-radius: 999px;
  transition: width 220ms ease;
}

.task-list {
  display: flex;
  flex-direction: column;
  gap: 9px;
}

.task-row,
.anchor-row,
.finding-item {
  border: 1px solid var(--glass-border);
  border-radius: 12px;
  padding: 10px 12px;
  background: var(--glass-inset);
  box-shadow: inset 0 1px 0 var(--glass-specular);
}

.anchor-row-flagged {
  border-color: rgba(217, 119, 6, 0.45);
  background: rgba(245, 158, 11, 0.07);
}

.task-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 4px;
}

.task-id {
  font-family: var(--font-mono);
  font-size: 12px;
  font-weight: 650;
}

.muted {
  color: var(--fg-muted);
  font-size: 12px;
}

.highlighted-doc {
  border: 1px solid var(--glass-border);
  border-radius: 12px;
  background: var(--glass-inset);
  padding: 14px 16px;
  max-height: 360px;
  max-width: 68ch;
  overflow-y: auto;
  white-space: pre-wrap;
  word-break: break-word;
  font-family: var(--font-prose);
  font-size: 14px;
  line-height: 1.85;
}

.anchor-excerpt {
  font-family: var(--font-prose);
  font-size: 13.5px;
  line-height: 1.75;
  margin: 6px 0;
  color: var(--fg);
}

.hl-high {
  background: var(--danger-bg);
  border-bottom: 2px solid var(--danger);
  border-radius: 4px;
  padding: 1px 2px;
}

.hl-medium {
  background: var(--warn-bg);
  border-bottom: 2px solid var(--warn);
  border-radius: 4px;
  padding: 1px 2px;
}

.hl-low {
  background: var(--accent-soft);
  border-bottom: 1.5px dashed var(--accent);
  border-radius: 4px;
  padding: 1px 2px;
}

.fix-box {
  margin-top: 10px;
  padding: 10px 12px;
  border-radius: 11px;
  background: var(--accent-soft);
  border: 1px solid var(--glass-border);
}

.fix-list {
  margin: 6px 0 0;
  padding-left: 18px;
  font-size: 12px;
  color: var(--fg);
}

.fix-list li + li {
  margin-top: 4px;
}

.ab-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 10px;
  align-items: stretch;
}

.ab-grid > div {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

@media (min-width: 720px) {
  .ab-grid {
    grid-template-columns: 1fr 1fr;
  }
}

.ab-box {
  flex: 1;
  border: 1px solid var(--glass-border);
  border-radius: 12px;
  padding: 12px;
  background: var(--glass-inset);
  white-space: pre-wrap;
  font-family: var(--font-prose);
  font-size: 13.5px;
  line-height: 1.8;
  max-height: 220px;
  overflow-y: auto;
}

.status-banner {
  border: 1px solid var(--glass-border);
  background: var(--glass-elevated);
  border-radius: 12px;
  padding: 9px 13px;
  margin-bottom: 12px;
  font-size: 12.5px;
  box-shadow: inset 0 1px 0 var(--glass-specular);
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    transition: none !important;
    animation: none !important;
  }
}

.lang-select {
  width: auto;
  min-width: 118px;
  padding: 5px 10px;
  font-size: 12px;
  font-weight: 600;
  border-radius: 999px;
}

.sector-deck {
  margin-bottom: 12px;
}

.sector-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
}

@media (min-width: 820px) {
  .sector-grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

.sector-card {
  appearance: none;
  text-align: left;
  cursor: pointer;
  border: 1px solid var(--glass-border);
  border-radius: 12px;
  padding: 10px 12px;
  background: var(--glass-inset);
  color: var(--fg);
  font-family: inherit;
  display: flex;
  flex-direction: column;
  gap: 4px;
  transition: transform 0.14s ease, background 0.14s ease, border-color 0.14s ease, box-shadow 0.14s ease;
}

.sector-card:hover {
  transform: translateY(-1px);
  background: var(--glass-elevated);
  border-color: var(--accent);
}

.sector-card[aria-pressed="true"] {
  background: var(--accent-soft);
  border-color: var(--accent);
  box-shadow: inset 0 1px 0 var(--glass-specular), 0 0 0 1px var(--accent);
}

.sector-card-title {
  font-size: 12.5px;
  font-weight: 700;
  line-height: 1.3;
  color: var(--fg);
}

.sector-card[aria-pressed="true"] .sector-card-title {
  color: var(--accent);
}

.sector-card-desc {
  font-size: 11px;
  line-height: 1.35;
  color: var(--muted);
}

.paste-hint-bar {
  margin-top: 6px;
  font-size: 11.5px;
  color: var(--muted);
}
`}function pe({size:n=16}={}){return L.default.createElement("svg",{width:n,height:n,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true"},L.default.createElement("path",{d:"M12 19l7-7 3 3-7 7-3-3z"}),L.default.createElement("path",{d:"M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"}),L.default.createElement("path",{d:"M2 2l7.586 7.586"}))}function ue(n,s){function l({surfaceName:p,sessionContext:h}){let v=L.default.useRef(null),e=L.default.useRef(null),B=L.default.useRef(h),R=Ie();return L.default.useEffect(()=>{let S=v.current;if(!S||typeof S.attachShadow!="function")return;let A=S.shadowRoot||S.attachShadow({mode:"open"});if(typeof A.replaceChildren=="function")A.replaceChildren();else for(;A.firstChild;)A.removeChild(A.firstChild);let i=document.createElement("style");i.textContent=R;let E=document.createElement("div");E.className="studio-host-root",A.appendChild(i),A.appendChild(E);let Z=s?.getSnapshot?.()?.locale||s?.getSnapshot?.()?.current,I=de(E,{themeTarget:E,surface:p,hostMode:"modeDsh",rpcEndpoint:me(),enableMcpApp:!1,initialTheme:oe(),initialLang:G(Z),initialSessionContext:B.current});e.current=I;let M=null;typeof MutationObserver=="function"&&document.documentElement&&(M=new MutationObserver(()=>{I.setTheme(oe()),s||I.setLang(G())}),M.observe(document.documentElement,{attributes:!0,attributeFilter:["data-ds-dark-theme","data-ds-light-theme","data-theme","class","lang"]}));let N=null;return s&&typeof s.subscribe=="function"&&(N=s.subscribe(()=>{let U=s.getSnapshot?.(),z=U?.locale||U?.current;I.setLang(G(z))})),()=>{if(e.current===I&&(e.current=null),typeof N=="function")try{N()}catch{}if(M)try{M.disconnect()}catch{}I.dispose()}},[p,R]),L.default.useEffect(()=>{e.current&&h&&e.current.setSessionContext(h)},[h?.sessionId,h?.workspaceRoot,h?.sessionTitle,h?.sessionsKey]),L.default.createElement("div",{ref:v,"data-hw-studio-surface":p,style:{width:"100%",height:"100%",minWidth:0,minHeight:0,flex:"1 1 0%",display:"flex",flexDirection:"column",overflow:"hidden"}})}function m({sessionContext:p}){let h=L.default.useRef(null);return L.default.useLayoutEffect(()=>{let e=h.current?.closest?.("[data-conversation-scroll]");if(!e)return;let B=e.getAttribute("data-conversation-overscroll"),R=e.getAttribute("data-conversation-scroll-anchor");return e.setAttribute("data-conversation-overscroll","none"),e.setAttribute("data-conversation-scroll-anchor","none"),()=>{B===null?e.removeAttribute("data-conversation-overscroll"):e.setAttribute("data-conversation-overscroll",B),R===null?e.removeAttribute("data-conversation-scroll-anchor"):e.setAttribute("data-conversation-scroll-anchor",R)}},[]),L.default.createElement("div",{ref:h,style:{flex:"1 1 0",minHeight:0,height:"100%",width:"100%",minWidth:0,display:"flex",flexDirection:"column",position:"relative",zIndex:1,marginTop:"1px",marginBottom:"calc(var(--dsh-composer-height, 0px) * -1)",paddingBottom:"var(--dsh-composer-height, 0px)",boxSizing:"border-box",overflow:"hidden"}},L.default.createElement(l,{surfaceName:"conversation-tab",sessionContext:p}))}let d=p=>n==="conversation-tab"?L.default.createElement(m,{sessionContext:p}):L.default.createElement(l,{surfaceName:"sidebar",sessionContext:p});function b(p){let h=p.useSessions(e=>e),v=p.useWorkspaces(e=>e);return d($(p,h,v))}function k(p){let h=p.useSessions(v=>v);return d($(p,h,void 0))}function _(p){let h=p.useWorkspaces(v=>v);return d($(p,void 0,h))}return function(h={}){let v=typeof h?.useSessions=="function",e=typeof h?.useWorkspaces=="function";return v&&e?L.default.createElement(b,h):v?L.default.createElement(k,h):e?L.default.createElement(_,h):d($(h,void 0,void 0))}}var De="human-writing-studio",je=["slots"];function ge(n){let s=typeof n.get=="function"?n.get("locale"):null,l=null;if(s&&typeof s.register=="function"){try{n.effect(()=>s.register(se,Q),"human-writing-studio: dictionaries")}catch{}try{typeof s.bind=="function"&&(l=s.bind(se))}catch{l=null}}let m=p=>{if(typeof l=="function")try{let B=l(p);if(B&&B!==p&&!String(B).endsWith(`.${p}`))return B}catch{}let h=s?.getSnapshot?.()?.locale||s?.getSnapshot?.()?.current,v=G(h);return(Q[v]||Q.en)[p]||Q.en[p]||p},d=ue("sidebar",s),b=ue("conversation-tab",s),k=[],_=p=>{typeof p=="function"&&k.push(p)};_(n.slots.inject("main",()=>n.slots.register({name:"main",key:X},d))),_(n.slots.inject("sidebar.panellist",()=>n.slots.register({name:"sidebar.panellist",id:X,order:24,label:()=>m("nav")},pe))),_(n.slots.inject("conversation.view",()=>n.slots.register({name:"conversation.view",id:X,order:35,label:()=>m("tab")},b))),typeof n.effect=="function"&&k.length&&n.effect(()=>()=>{for(let p of k.splice(0).reverse())try{p()}catch{}},"human-writing-studio: slots")}var qe=ge;
    return module.exports && module.exports.__esModule ? module.exports.default ?? module.exports : module.exports;
  },
});
