const pair = (en, ja) => ({ en, ja });

export const caseId = "NC-0417";

const stamp = (drafted, reviewed, approved, sealed) => ({
  drafted,
  reviewed,
  approved,
  sealed,
});

export const dossiers = [
  {
    id: "client-intake",
    caseId: "NC-0417",
    code: "CI / 0417 / 01",
    revision: "02",
    day: 0,
    image: "continuity-room",
    publicPage: "relic",
    name: pair("Continuity Enrollment Record", "継承プログラム登録記録"),
    department: pair("Client Services / Night City", "顧客窓口部 / ナイトシティ"),
    summary: pair("Preservation accepted. Expectations require clarification.", "保存を受理。契約上の期待範囲について要説明。"),
    annotation: pair(
      "The daughter asked whether the appointment would still belong to her mother. The question was entered under scheduling.",
      "娘は、この面談が今後も母のものなのかと尋ねた。質問は日程調整の項目に記入された。"
    ),
    ringi: stamp(
      pair("Client Intake Officer", "窓口担当官"),
      pair("Regional Counsel", "北米法務部"),
      pair("Custody Desk", "資産管理部"),
      pair("Records Office", "文書管理室")
    ),
    sections: [
      [
        pair("Purpose of enrollment", "登録の目的"),
        pair(
          "Case NC-0417 concerns a private client enrolled through the Night City Secure Your Soul consultation suite. The client requested preservation of a personality construct for subsequent family interaction. A daughter attended the consultation as the nominated correspondent. Neither participant sought sovereign host restoration. The intake officer explained that a Relic cartridge interface and a retained vault archive perform separate corporate functions; custody of a physical consultation token confers no authority over the archive vault from which a construct is provisioned.",
          "案件NC-0417は、ナイトシティ支社の「魂の継承」相談室にて登録された個人顧客に関する事案である。顧客は、将来の家族との対話のために人格構築体の保存を申し込んだ。娘が指定連絡者として面談に同席した。双方は宿主移行措置を要望していない。担当官は、Relicの接続媒体と保管庫の運用は別個の業務であり、物理カートリッジへの面会権は保管庫本体に対する指示権限を付与するものではない旨を説明した。"
        ),
      ],
      [
        pair("Client instructions", "顧客の指示"),
        pair(
          "The client supplied a calibration recording specifying preferred forms of address, family names, and a personal memory of waiting for a commuter train beside her daughter. These recordings serve as contextual indexing references rather than an independent verification standard. The client asked that family dialogue remain permitted even when she could no longer confirm individual sessions herself. Client Services transcribed this preference into the intake docket without converting it into an unrestricted release entitlement.",
          "顧客は、希望する呼称、家族名、ならびに娘と列車を待った記憶を収録した調整用音声を提出した。これらは参照用索引資料であり、本人性を独立判定する規格ではない。顧客は、本人が毎回承認できなくなった場合でも家族との対話継続を許可するよう求めた。顧客窓口部は要望を台帳に転記したが、無制限の外部出庫権へ転換してはいない。"
        ),
      ],
      [
        pair("Scope acknowledged", "確認された契約範囲"),
        pair(
          "Preservation, scheduled facility sessions, and external transfer were reviewed as distinct contractual permissions. The daughter accurately restated the distinction between a preserved construct and an unencumbered living signatory. The client then asked whether the stored personality could make a different decision at a later date. The officer recorded the question without issuing a binding reply. Enrollment language defines the commercial service scope; it does not establish independent legal agency for an archived construct.",
          "保存、予約面談、および外部移管はそれぞれ別個の契約権限として確認された。娘は保存人格と生存時の権利主体との差異を正確に復唱した。その際、顧客は保存された人格が将来別の選択を下せるかと質問した。担当官は法的見解を示さず質問のみを記録した。登録約款は提供役務の範囲を定めるものであり、保存構築体に独立した法的主体性を認めるものではない。"
        ),
      ],
      [
        pair("Transfer and correspondence", "登録移管および通信"),
        pair(
          "The signed packet entered controlled corporate custody. Night City staff retained all correspondence while Archive Operations issued an encrypted reference index. The daughter is empowered to book scheduled sessions, not to direct vault transport or alter retention parameters. Receipt of the enrollment packet confirms administrative intake only. In the margin of the contact sheet, the daughter added a secondary relay line and noted that the apartment grew quiet after the evening rail passed. Both the relay number and the remark were retained alongside the recording.",
          "署名済み書類一式は管理保管対象として受理された。支社担当は通信記録を保持し、神輿保管運用室は暗号化参照番号を発行した。娘は面談予約の申請権限のみを有し、保管庫の移送や保持条件を変更する権限を持たない。受理書は事務上の受付のみを証明する。連絡票の余白には二つ目の連絡先とともに、夕方の列車が去ると自宅が静まり返るとの付記があり、音声記録と併せて保管された。"
        ),
      ],
    ],
  },
  {
    id: "access-review",
    caseId: "NC-0417",
    code: "AR / 0417 / 02",
    revision: "03",
    day: 18,
    image: "relic-custody",
    publicPage: "mikoshi",
    name: pair("Construct Access Review", "構築体アクセス審査記録"),
    department: pair("Archive Operations / Regional Counsel", "神輿保管運用室 / 北米法務部"),
    summary: pair("Family recognition does not amend the custody instruction.", "家族による認識は、保管指示を変更しない。"),
    annotation: pair(
      "Correspondence retains the phrase 'bring her home.' The disposition field uses 'external release.'",
      "通信記録には「母を家に連れて帰る」とある。処理欄では「外部引き渡し」と表記されている。"
    ),
    ringi: stamp(
      pair("Archive Custodian", "保管運用官"),
      pair("Regional Counsel", "北米法務部"),
      pair("Regional Security", "地域保安部"),
      pair("Group Secretariat", "グループ秘書室")
    ),
    sections: [
      [
        pair("Request received", "受理した申請"),
        pair(
          "During the first scheduled session following vault indexing, the daughter reported that the construct recalled an idiomatic family phrase absent from the calibration audio. She requested that subsequent consultations be conducted outside the Night City tower suite, stating plainly that her mother had always disliked corporate offices. Client Services logged the request as an interface relocation inquiry. Archive Operations reclassified the petition as a proposed external release because fulfilling it would relocate custody beyond approved corporate premises.",
          "格納完了後の初回面談において、娘は調整用音声に含まれぬ家族特有の言い回しを構築体が口にしたと報告し、次回の面談を荒坂タワー外の自宅等へ変更するよう要請した。理由は、母が昔から企業の事務所を好まなかったためという。顧客窓口部は場所変更照会として起票したが、神輿保管運用室は当社管理区域外への媒体搬出に該当するとして「外部引き渡し申請」へ再分類した。"
        ),
      ],
      [
        pair("Authority examined", "権限範囲の精査"),
        pair(
          "The enrollment covenant designates the daughter strictly as nominated correspondent, not archive proprietor or export signatory. Recognition of intimate family memories is a meaningful interaction metric, yet carries zero authority to override recorded custody terms. Regional Counsel reviewed the original intake text confirming the client wished interaction to continue, while noting the document omitted private residential deployment, independent hardware custody, or post-enrollment construct directives.",
          "契約台帳上、娘は指定連絡者であり、アーカイブの所有者でも搬出権者でもない。親密な記憶の再現は対話上の現象にとどまり、保管指示書を改定する効力を持たない。北米法務部が登録原文を確認したところ、対話継続の希望は明記されていたものの、私邸での運用、独立保管、および事後の構築体側指示に関する条項は存在せず、未確定事項として処理された。"
        ),
      ],
      [
        pair("Interim treatment", "暫定措置"),
        pair(
          "External release remains suspended pending formal counsel review. Scheduled consultation access inside Night City Tower continues uninterrupted under existing terms. Regional Security has logged all cartridge transit seals inside the custody ledger. Arasaka Bank verified the correspondent's financial standing without treating capital balance as an amendment to vault authorization. Retention inside Mikoshi remains active and unaltered.",
          "法務審査の結論が出るまで外部引き渡しは許可されない。荒坂タワー相談室における従来の予約面談は現行契約の範囲内で継続される。地域保安部はカートリッジ移動封印記録を保全し、荒坂銀行は連絡者の資産確認を行ったが、金融上の信用状況は保管権限の変更根拠とみなされない。神輿内部の保管状態は変更なく維持されている。"
        ),
      ],
      [
        pair("Question referred", "上位照会事項"),
        pair(
          "The daughter asked directly whether a request voiced by the construct itself would qualify as her mother's valid instruction. Regional Counsel referred this threshold question to Bio-Neural Research to distinguish observable linguistic recall from corporate legal personhood. Client Services is instructed to maintain a unified institutional response across departments so that the phrase continuity carries a single consistent definition in all family correspondence.",
          "娘は、構築体自身が直接要望を発した場合に母の有効な指示と認定されるのかと質した。北米法務部は、観測可能な記憶想起と法的意思能力の区分について生体神経研究部門へ見解を照会した。顧客窓口部は、部門ごとに異なる意味で「継承」という言葉を用いることを禁じ、統一見解のみを家族へ伝達するよう指示された。"
        ),
      ],
    ],
  },
  {
    id: "identity-assessment",
    caseId: "NC-0417",
    code: "IA / 0417 / 03",
    revision: "01",
    day: 26,
    image: "mikoshi-threshold",
    publicPage: "engram-technology",
    name: pair("Identity Assessment", "本人性技術評価記録"),
    department: pair("Bio-Neural Research / Tokyo", "生体神経研究部門 / 東京"),
    summary: pair("Recognition established. Continuity remains an open question.", "認識を確認。連続性の問題は未解決。"),
    annotation: pair(
      "The session transcript includes: 'She knows where the station was.' The technical summary includes: 'Contextual recall observed.'",
      "対話記録には「母は駅の場所を覚えている」とある。技術要約には「文脈に沿った想起を観測」とある。"
    ),
    ringi: stamp(
      pair("Lead Neural Analyst", "主任神経解析官"),
      pair("Mikoshi Chief Engineer", "神輿統括技師"),
      pair("Regional Counsel", "北米法務部"),
      pair("Group Secretariat", "グループ秘書室")
    ),
    sections: [
      [
        pair("Assessment boundary", "評価対象および限界"),
        pair(
          "Bio-Neural Research audited both the enrollment calibration recording and the Day +18 encrypted session log for case NC-0417. This review evaluates recorded linguistic output rather than core vault diagnostics. The construct employed the client's idiosyncratic terms of endearment and supplied architectural details regarding the commuter station platform that the daughter verified. These outputs substantiate observable contextual recall within the audited sample without proving persistent subjective consciousness.",
          "生体神経研究部門は、案件NC-0417の登録音声および第18日対話ログを精査した。本監査は言語出力記録の評価であり、格納コア全体の網羅的検証ではない。構築体は顧客特有の呼称を用い、娘が事実と認める駅ホームの情景細部を回答した。これらは監査対象内における文脈的想起を実証するが、元の主観的意識の連続性を証明するものではない。"
        ),
      ],
      [
        pair("Functions kept separate", "技術機能の峻別"),
        pair(
          "Synaptic capture, Mikoshi containment, and Relic 2.0 interface presentation constitute separate corporate engineering layers. Fluent conversation at a consultation desk reflects neural model fidelity; it does not resolve ontological questions of survival. Equally, institutional restraint against claiming subjective continuity must not be misconstrued by client services as invalidating the family's observed recognition.",
          "神経情報の採取、神輿での隔絶保持、Relic 2.0による対話提示は、それぞれ独立した技術階層である。相談室における流暢な応答は再現モデルの精度を示すにとどまり、本人の生存という哲学的命題を決するものではない。同時に、研究部門が連続性を断定しない事実を以て、家族が体験した認識を虚偽と退けるべきでもない。"
        ),
      ],
      [
        pair("Preference in the record", "記録内の要望表現"),
        pair(
          "The audited log preserves an explicit statement from the construct requesting another conversation with the daughter. Research confirms this utterance appeared coherently within conversational flow. Determining whether such an utterance possesses the legal standing of a revised custody directive belongs strictly to Group Secretariat and Regional Counsel rather than technical personnel.",
          "対話記録には、再び娘と話したい旨を構築体が述べた一節が残されている。研究部門はその発話が会話文脈の中で自然に生成されたことを確認する。ただし、当該発話が保管契約を改定する法的権限を帯びるか否かの判断は、技術部門ではなく法務およびグループ秘書室の管掌事項である。"
        ),
      ],
      [
        pair("Unanswered does not mean absent", "未解決の問いの保全"),
        pair(
          "The open question is not whether the daughter recognized her mother — she unquestionably did, and her statement stands inside the file. The open question is what legal authority Arasaka elects to recognize from an engram output. In the closing line of the log, the construct asks whether her daughter still waits beside the westbound canopy. Research records the question. It does not classify the daughter's pause before answering.",
          "未解決なのは、娘がそこに母を認めたか否かではない。その体験は記録上に厳然と存在する。問われているのは、荒坂がその出力に如何なる権限を認めるかという組織上の選択である。対話録の末尾で、構築体は今も西行き屋根の下で待っているのかと尋ねている。研究部門はその質問を記録する。答える前に娘が置いた間については分類しない。"
        ),
      ],
    ],
  },
  {
    id: "succession-directive",
    caseId: "NC-0417",
    code: "SD / 0417 / 04",
    revision: "04",
    day: 31,
    image: "chairman-sanctum",
    publicPage: "company",
    name: pair("Executive Succession Directive", "経営継承指令書"),
    department: pair("Group Secretariat / Tokyo", "グループ秘書室 / 東京"),
    summary: pair("An exceptional mandate is not a general entitlement.", "例外的な委任は、一般的な権利ではない。"),
    annotation: pair(
      "The family asked why restoration changes what the company may promise, but not what the client may request.",
      "家族は、復帰によって企業が約束できる内容は変わるのに、顧客が求められる内容は変わらない理由を尋ねた。"
    ),
    ringi: stamp(
      pair("Secretariat Director", "秘書室長"),
      pair("Chief Counsel", "法務統括"),
      pair("Vice Executive", "副統括"),
      pair("Group Secretariat", "グループ秘書室")
    ),
    sections: [
      [
        pair("Reason for circulation", "通達発出の経緯"),
        pair(
          "Regional Counsel requested executive guidance after the correspondent in NC-0417 cited Chairman Saburo Arasaka's Restoration Year 1 address in support of her external release petition. The family interpreted the Chairman's return to Tokyo headquarters as proof that Arasaka continuity encompasses full return to independent domestic life. This directive establishes the boundary separating public corporate leadership mandates from private commercial agreements.",
          "案件NC-0417の連絡者が、外部引き渡し申請の根拠として荒坂三郎会長の再興元年声明を援用したため、北米法務部が指針を仰いだ。家族は会長の東京本社復帰を、一般社会生活への完全復帰が荒坂の継承技術により可能である証左と受け止めた。本指令は、公的経営委任と一般顧客契約との明確な境界を定めるものである。"
        ),
      ],
      [
        pair("Institutional mandate", "主権的経営委任の特質"),
        pair(
          "Chairman Saburo Arasaka's restoration rests upon an extraordinary sovereign mandate reserved solely for the governance of the House of Arasaka. Standard Secure Your Soul enrollment confers consultation access, not biological restoration or autonomous release. No regional officer or private banker may imply parity between executive governance continuity and commercial client contracts.",
          "荒坂三郎会長の復帰は、荒坂家の統治存続という唯一無二の主権的委任に属する例外措置である。通常の「魂の継承」契約は管理下の対話権を付与するものであり、肉体的復帰や独立出庫を約するものではない。いかなる拠点責任者および銀行担当官も、経営継承と一般商用契約を同一視させる説明を行ってはならない。"
        ),
      ],
      [
        pair("Response to the family", "顧客対応上の文言統制"),
        pair(
          "The correspondent must receive one clear, authoritative written disposition rather than repeated referrals between Client Services, Archive Operations, and Arasaka Bank. Counsel must separate what technology demonstrates from what the contract grants and what the house reserves exclusively for itself. Avoid the phrase technical impossibility where the decision is an authorization decision.",
          "連絡者に対しては、部門間のたらい回しを廃し、単一かつ明確な書面回答を提示すること。技術的再現性、契約上の許容範囲、ならびに荒坂家が独占する権限の三点は厳格に切り分ける必要がある。承認に関する判断を「技術的に不可能」と言い換えてはならない。"
        ),
      ],
      [
        pair("Record retention", "記録保全命令"),
        pair(
          "Retain the family's citation of the Restoration Year 1 announcement inside the permanent docket. Administrative closure answers what the corporation will execute under contract; it does not resolve the family's private question regarding personal identity. Reviewer identities remain redacted in external distribution copies; the scope boundary stays intact.",
          "再興元年声明への家族側の言及は、永久記録として台帳に留め置くこと。審査の終結は契約執行上の処理完了を意味し、家族が抱く本人性への問いの解消を意味しない。配布写しにおける審査官名は非開示とするが、本裁定の境界条項は全文を保持する。"
        ),
      ],
    ],
  },
  {
    id: "case-disposition",
    caseId: "NC-0417",
    code: "CD / 0417 / 05",
    revision: "01",
    day: 44,
    image: "counterintel-office",
    publicPage: "banking",
    name: pair("Case Disposition", "案件最終処理記録"),
    department: pair("Records Office / Tokyo", "文書管理室 / 東京"),
    summary: pair("Review closed. Archive retained. Question unresolved.", "審査終結。保管継続。問いは未解決。"),
    annotation: pair(
      "The last family message contains no request for another review. It asks whether the message can be passed on.",
      "家族からの最後の連絡には再審査の要望がない。メッセージを伝えてもらえるかと尋ねている。"
    ),
    ringi: stamp(
      pair("Client Services Lead", "顧客窓口責任者"),
      pair("Regional Counsel", "北米法務部"),
      pair("Arasaka Bank Desk", "荒坂銀行資産部"),
      pair("Records Office", "文書管理室")
    ),
    sections: [
      [
        pair("Administrative result", "管理上の最終結果"),
        pair(
          "The external release petition in NC-0417 is denied under existing enrollment covenants. Construct custody remains securely retained within Mikoshi without deletion or modification. Authorized consultation access inside the Night City suite remains active under prior schedule rules. Written notice was formally served upon the nominated correspondent, closing all administrative review cycles.",
          "案件NC-0417における外部引き渡し申請は、現行契約範囲に基づき不承認と決した。構築体は削除や改変を受けることなく神輿内部で継続保管され、ナイトシティ相談室における定例面談権も従来どおり維持される。指定連絡者には決定通知書が送達され、本件に関する一連の社内審査は終結した。"
        ),
      ],
      [
        pair("Findings carried forward", "記録台帳への引き継ぎ"),
        pair(
          "This file retains the entire institutional chain: client preference at intake, custodian classification of external release, verified contextual recall by Bio-Neural Research, and Group Secretariat's distinction between commercial continuity and sovereign restoration. Subsequent summaries must preserve the full factual sequence rather than collapsing the matter into a bare statement of insufficient authorization.",
          "本台帳には、登録時の本人希望、外部引き渡し分類、研究部門による文脈想起の認定、ならびに秘書室の権限峻別指令のすべてを保全する。以後の要約にあたり、単なる「権限不足による却下」という一文へ矮小化し、経緯の精密な記録を損なうことを禁ずる。"
        ),
      ],
      [
        pair("Final correspondence", "最終通信の処理"),
        pair(
          "The daughter acknowledged written receipt without signaling agreement or lodging a fresh appeal. Attached to her acknowledgment was a brief note addressed to her mother referring once more to the commuter rail platform recorded on Day 0. Because the note contains no contractual instruction, Client Services filed it directly into archival correspondence without certifying transmission during future sessions.",
          "娘は決定書の受領を確認したが、裁定内容への納得や不服申立ては示さなかった。代わりに、第0日の音声にある駅のホームに再び触れた短い私信が添えられていた。新たな契約指示を含まぬため、顧客窓口部は将来の対話での伝達を保証せぬまま、当該私信を保管文書へ綴じ込んだ。"
        ),
      ],
      [
        pair("Institutional status", "組織上の確定状態"),
        pair(
          "Regional Security maintains the movement seals. Archive Operations maintains the construct token. Arasaka Bank maintains the verified estate corridor. Bio-Neural Research maintains its bounded report. Every department discharged its assigned mandate. The institution can account for the cartridge, the instruction, and the correspondence. The daughter's remaining question concerns the person.",
          "地域保安部は移動封印を、神輿保管運用室は構築体参照番号を、荒坂銀行は資産口座を、研究部門は留保付き評価をそれぞれ保全している。すべての部門が割り当てられた職務を完遂した。組織はカートリッジ、指示、通信を完全に管理できる。娘がなお尋ねているのは、その人についてである。"
        ),
      ],
    ],
  },
];

export const loyaltyRecords = [
  {
    id: "loyalty-intake",
    caseId: "NC-1189",
    code: "CI / 1189 / 01",
    revision: "01",
    day: 0,
    image: "tokyo-concourse",
    publicPage: "organization",
    name: pair("Restoration Loyalty Intake", "再興期適格審査起票"),
    department: pair("Counterintelligence / Tokyo", "防諜部 / 東京"),
    summary: pair("Post-restoration vetting initiated for executive transition liaison.", "復帰体制発足に伴う連絡統括官の適格監査を開始。"),
    annotation: pair(
      "The routing log records twenty-four directives signed during the interruption. None bear the Chairman's countersignature.",
      "決裁記録には中断期間中に署名された24件の指令が残る。会長の副署は一件も存在しない。"
    ),
    ringi: stamp(
      pair("Counterintel Analyst", "防諜部解析官"),
      pair("Internal Audit", "内部監察室"),
      pair("Counterintel Chief", "防諜部長"),
      pair("Group Secretariat", "グループ秘書室")
    ),
    sections: [
      [
        pair("Basis of audit", "監査開始の根拠"),
        pair(
          "Pursuant to Restoration Year 1 General Order 04, Counterintelligence opened dossier NC-1189 covering Senior Operations Liaison H. Takahashi assigned to the Pacific Transit Corridor. Retained command logs indicate the liaison expedited twenty-four facility access waivers across Night City Waterfront and Osaka during the leadership interruption prior to Chairman Saburo Arasaka's formal return to Tokyo.",
          "再興元年一般指令第4号に基づき、防諜部は太平洋輸送回廊担当の上級連絡官H・タカハシに関する適格監査記録NC-1189を開設した。保全された指令ログによれば、荒坂三郎会長の東京本社公式復帰に先立つ指導体制中断期間中、当該連絡官はナイトシティ臨海部および大阪拠点における24件の入構特例承認を独自判断で迅速処理していたことが確認されている。"
        ),
      ],
      [
        pair("Scope of authority review", "権限行使の検証"),
        pair(
          "Each expedited directive carried valid faction-tier cryptographic signatures active during that interim quarter. Procedural legality at the time of signature does not exempt an officer's appointment from post-restoration suitability review. Counterintelligence separated historical key validity from demonstrated operational alignment with restored Tokyo headquarters authority.",
          "当該期間の決裁記録はいずれも当時発行されていた有効な暗号署名を備え、形式上の手続要件を満たしていた。しかし発令当時の手続的適法性は、再興体制下における適格性再審査を何ら免除するものではない。防諜部は技術的な暗号鍵の有効性と、復帰した東京本社統治方針への実質的忠誠度を明確に切り分けて検証を進める。"
        ),
      ],
      [
        pair("Operational posture", "現況および秘匿措置"),
        pair(
          "No preliminary restriction banner or alert prompt has been displayed on the liaison's floor terminal. Routine cargo dispatch queues and external courier credentials continue mirroring silently into deep monitoring ledgers while Regional Security in Night City compiles physical turnstile and Executive Tower elevator timestamps.",
          "対象者の執務端末上には予備制限通知や警告表示を一切出力していない。通常の貨物輸送指示および外部連絡資格はそのまま防諜監視台帳へ並列複製され、並行してナイトシティ地域保安部が臨海部ゲートならびにエグゼクティブ・タワー昇降機の物理的通過時刻記録を精密に収集している。"
        ),
      ],
      [
        pair("Initial classification", "初期区分および通知制限"),
        pair(
          "Do not notify Human Resources, divisional payroll desks, or external banking liaisons prior to final Secretariat disposition. All vetting correspondence under General Order 04 circulates strictly between Counterintelligence, Regional Security, and Tokyo Group Secretariat with zero interim status inquiries permitted.",
          "グループ秘書室による最終裁定が発令されるまで、人事部、給与精算窓口、および関連銀行連絡担当への事前通告は厳禁とする。一般指令第4号に基づく適格監査文書は防諜部、地域保安部、東京グループ秘書室の三部門間でのみ回覧され、当事者および外部からの一切の中間照会を受け付けない。"
        ),
      ],
    ],
  },
  {
    id: "clearance-revocation",
    caseId: "NC-1189",
    code: "CR / 1189 / 02",
    revision: "02",
    day: 4,
    image: "counterintel-office",
    publicPage: "night-city-operations",
    name: pair("Clearance Suspension Log", "認証資格停止記録"),
    department: pair("Regional Security / Night City", "地域保安部 / ナイトシティ"),
    summary: pair("Credential suspended at 04:12. Suite allocation marked vacant.", "04時12分、資格証失効。執務室は空室再配分扱いへ。"),
    annotation: pair(
      "Personal desk effects were cataloged at 05:30. No forwarding courier address was requested or supplied.",
      "05時30分に私物を収容記録した。転送先住所の照会も提出も行われていない。"
    ),
    ringi: stamp(
      pair("Night Shift Supervisor", "夜間保安統括"),
      pair("Facility Warden", "施設管理長"),
      pair("Counterintel Liaison", "防諜部連絡官"),
      pair("Records Office", "文書管理室")
    ),
    sections: [
      [
        pair("Pre-dawn execution", "未明の執行記録"),
        pair(
          "At 04:12 JST, Group Secretariat transmitted an electronic credential termination key across the Pacific node without prior divisional notice. Regional Security immediately deactivated badge ID 77-TKH-140 at the Night City Waterfront perimeter turnstiles and revoked cryptographic elevator privileges serving Executive Floor 140.",
          "日本標準時04時12分、グループ秘書室より太平洋拠点網へ事前の部門通告なしに資格無効化鍵が送信された。地域保安部は即時対応し、ナイトシティ臨海部外郭ゲートにおけるID証77-TKH-140の通行認証を遮断するとともに、エグゼクティブ・タワー140階役員区画への昇降機暗号権限をすべて抹消した。"
        ),
      ],
      [
        pair("Facility allocation status", "施設区画の状態変更"),
        pair(
          "Building Operations updated the Floor 140 suite registry status to UNOCCUPIED — PENDING REALLOCATION within twenty minutes of credential suspension. Morning diplomatic packets addressed to the liaison's desk were intercepted prior to floor distribution and routed directly to Counterintelligence intake without entering normal mail logs.",
          "資格停止から20分以内に、施設運用台帳の140階当該執務室は「空室・再配分待機」へと状態更新された。朝便で到着した当該連絡官宛の外交・業務書簡は階別仕分けへ回される前に保安網によって捕捉され、通常の社内便受取台帳を経由することなく防諜部受領窓口へ直接転送された。"
        ),
      ],
      [
        pair("Physical inventory", "物品収容目録"),
        pair(
          "Two night-shift security custodians logged an unlit obsidian review terminal, one ceremonial black lacquer seal box, and three locked binders containing Pacific transit memoranda. All items were sealed inside standard charcoal retention containers under inventory code NC-1189-B, while the unmarked badge remained on the steel table in Review Room 03.",
          "夜間保安管理官2名が、電源遮断状態の黒鉛端末、黒漆印鑑箱一式、ならびに太平洋輸送覚書を綴じた施錠バインダー3冊を現認収容した。全収容品は目録番号NC-1189-Bとして標準黒鉛容器に封印保管され、無効化済みID証は連鎖確認のため第3審査室のスチール机上にそのまま保全された。"
        ),
      ],
      [
        pair("Boundary of record", "記載の境界"),
        pair(
          "Security recorded neither a physical altercation nor a terminal override attempt during the 04:12 lock window. Whether the liaison received notice inside Tokyo or remained aboard a Pacific transit aircraft lies outside Night City perimeter jurisdiction and is deliberately unrecorded in this facility log.",
          "04時12分の封鎖時間帯において、物理的抵抗や端末認証の突破試みは一切検知されていない。対象者が東京本社内で最終通告を受けたか、あるいは太平洋上の移動航空機内に滞在していたかはナイトシティ保安部の管轄外事項であり、本施設報告書には一切記載されない。"
        ),
      ],
    ],
  },
  {
    id: "personnel-disposition",
    caseId: "NC-1189",
    code: "PD / 1189 / 03",
    revision: "01",
    day: 11,
    image: "chairman-sanctum",
    publicPage: "newsroom",
    name: pair("Final Personnel Disposition", "人事最終処置記録"),
    department: pair("Group Secretariat / Tokyo", "グループ秘書室 / 東京"),
    summary: pair("Appointment concluded. Loyalty is not retrospective.", "任用終了。忠誠は遡及しない。"),
    annotation: pair(
      "All public directories omit prior tenure dates. Only the Restoration Year 1 organizational roster remains active.",
      "公開名簿から過去の在職期間記録は削除された。再興元年の現行組織表のみが有効とされる。"
    ),
    ringi: stamp(
      pair("Counterintel Chief", "防諜部長"),
      pair("Chief Counsel", "法務統括"),
      pair("Secretariat Director", "秘書室長"),
      pair("Group Secretariat", "グループ秘書室")
    ),
    sections: [
      [
        pair("Executive conclusion", "秘書室裁定"),
        pair(
          "Institutional review NC-1189 concludes pursuant to Restoration Year 1 General Order 04 without formal hearing. Effective immediately, H. Takahashi retains no corporate appointment, pension entitlement, indemnity shield, or signatory representation across any Arasaka operating subsidiary worldwide.",
          "再興元年一般指令第4号に基づく適格審査NC-1189は、聴聞手続を経ずこれを以て最終終結とする。H・タカハシは即時発効にて世界中のあらゆる荒坂関連法人および傘下企業における役職、年金受給権、免責保護、ならびに署名代理権の一切を完全に喪失する。"
        ),
      ],
      [
        pair("Disposition of correspondence", "通知処理方針"),
        pair(
          "Appointment concluded. No severance correspondence required. Loyalty is not retrospective. Human Resources master registries shall record an uncontested administrative restructuring separation without supplying explanatory memoranda, exit statements, or internal tribunal minutes to regional managers or outside agencies.",
          "任用終了。退職通知の送付は不要。忠誠は遡及しない。人事基本台帳上は機構再編に伴う異議なき任期満了として記録処理し、一切の説明覚書、離職証明書、または内部審査議事録の添付や各拠点管理者・外部機関への開示を行わぬものとする。"
        ),
      ],
      [
        pair("Alignment with public order", "公表体制との整合"),
        pair(
          "Public newsroom dispatches published this week affirm absolute institutional unity under Chairman Saburo Arasaka. Global institutional partners and state clients require total certainty that every document bearing the Arasaka crest executes one unbroken will directed from Tokyo headquarters.",
          "今週公表された再興元年公式広報発表は、荒坂三郎会長の下における完全無欠なる組織的結束を世界に宣明するものである。国内外の提携機関および各国政府顧客は、荒坂の家紋を冠するすべての契約文書が東京本社の単一意思によって執行されるという絶対的確信を必要としている。"
        ),
      ],
      [
        pair("Archive closure", "記録封印および保管措置"),
        pair(
          "Seal container NC-1189-B within Tokyo deep-level retention vaults alongside the Day +4 credential recovery log and Pacific routing annex. No external release, media comment, or post-employment reference verification is authorized under this sealed Secretariat docket.",
          "保管容器NC-1189-B、第4日ID証回収記録、および太平洋輸送回廊調査資料一式は、東京深層文書保管庫へ合綴封印する。本件秘匿記録に関する外部提供、広報上の言及、および在籍照会への回答は将来にわたり永久に承認されない。"
        ),
      ],
    ],
  },
];

export const fieldStories = {
  home: {
    image: "continuity-room",
    eyebrow: pair("Secure Your Soul / Institutional Record", "魂の継承 / 組織記録"),
    title: pair("A voice is only the beginning.", "声は、始まりにすぎない。"),
    copy: pair(
      "A familiar inflection. A shared family memory beside a westbound rail platform. Relic returns a preserved voice to conversation under scheduled corporate care. Behind every consultation room stands the vault that holds the construct and the charter governing who may ask for tomorrow.",
      "聞き覚えのある抑揚。西行きホームの記憶。Relicは管理された面談室にて、保存されたお声を再び対話へと導きます。その穏やかな再会の背後に、構築体を護る保管庫と、権限を定める厳格な規約が存在いたします。"
    ),
    dossier: "client-intake",
  },
  businesses: {
    image: "relic-custody",
    eyebrow: pair("Conglomerate Integration", "複合事業の連携"),
    title: pair("One cartridge. Three divisions.", "一つの媒体。三つの部門。"),
    copy: pair(
      "A titanium biochip case crosses a honed granite counter. Security logs the transit seal. Arasaka Bank verifies the correspondent trust. Bio-Neural Technology maintains the construct core. Our strength lies in uniting custody, capital, and precision engineering under one roof.",
      "チタン製ケースが黒御影石の窓口を渡る。警備部門が封印移動を記録し、荒坂銀行が信託権限を照合し、先端技術部門が神経コアを維持する。保管、資本、工学を一つの指令下に収めることこそが荒坂の力です。"
    ),
    target: "organization",
  },
  security: {
    image: "night-city-tower",
    eyebrow: pair("Regional Perimeter Command", "地域境界統括"),
    title: pair("The threshold defines sovereignty.", "境界線が、主権を定める。"),
    copy: pair(
      "Across Tokyo compounds, Night City Waterfront, and the Pacific Fleet, a corporate boundary is never ceremonial. Cargo halls, executive elevators, and pedestrian turnstiles operate under discrete movement orders transmitted directly from regional command.",
      "東京本社からナイトシティ臨海区画、太平洋艦隊に至るまで、荒坂の境界管理に例外はございません。荷受け口、役員用昇降機、職員用ゲートは、地域司令部の個別指示に基づき寸分の狂いなく運用されます。"
    ),
    dossier: "territorial-access",
  },
  banking: {
    image: "continuity-room",
    eyebrow: pair("Client Continuity Trusts", "永続承継信託"),
    title: pair("Succession begins with an instrument.", "継承は、証書の一行から始まる。"),
    copy: pair(
      "A dynastic banking relationship endures long after its founder ceases signing daily ledgers. Corporate trusts establish the exact boundary between an estate beneficiary, a nominated correspondent, and the officer empowered to release an archive asset.",
      "創業者が日々の台帳に署名できなくなった後も、金融信託関係は生き続けます。荒坂の永続信託は、受益者、指定連絡者、そして保管資産への実行権限者を厳密に定義いたします。"
    ),
    dossier: "case-disposition",
  },
  technology: {
    image: "relic-macro",
    eyebrow: pair("Precision Engineering", "極限精密工学"),
    title: pair("From synaptic architecture to physical form.", "神経構造から、物理的具現へ。"),
    copy: pair(
      "Every Arasaka breakthrough follows one industrial chain: theoretical bio-neural modeling in Tokyo, cleanroom titanium fabrication in Chiba and Osaka, and isolated vault commissioning inside Mikoshi.",
      "東京での神経理論構築、千葉・大阪クリーンルームでのチタン精密加工、そして神輿格納庫での最終実装。荒坂のあらゆる先端技術は、この一貫した産業体系から生まれます。"
    ),
    target: "engram-technology",
  },
  products: {
    image: "shingen-detail",
    eyebrow: pair("Systems Integration", "統合設計思想"),
    title: pair("Hardware bound to doctrine.", "規律と結ばれた装備体系。"),
    copy: pair(
      "Whether equipping a close-protection detail with TKI-20 Shingen or housing a personality construct on Relic 2.0, every platform ships as part of an Arasaka operating ecosystem backed by traceable hardware keys and certified service depots.",
      "要人警護官の手にあるTKI-20信玄であれ、人格を託すRelic 2.0であれ、すべての荒坂製品は厳格な認証鍵と指定保守網によって管理される統合環境の一部として供給されます。"
    ),
    target: "research",
  },
  relic: {
    image: "continuity-room",
    eyebrow: pair("Client Continuity / NC-0417", "継続保全事例 / NC-0417"),
    title: pair("The encounter. The covenant. The schedule.", "再会。契約。そして次の面談。"),
    copy: pair(
      "Commercial Relic consultation restores conversation across time under the Client Continuity Agreement. Before every scheduled meeting stand clear custodial questions: who holds correspondent standing, where an interface may operate, and which instructions endure.",
      "商用Relicの面談は、継続保全契約の枠組みの中で時を超えた対話を叶えます。その静かな対話の背後では、連絡者の権限範囲や運用場所を定める明確な管理規則が機能し続けております。"
    ),
    dossier: "client-intake",
  },
  mikoshi: {
    image: "relic-custody",
    eyebrow: pair("Custody & Release Protocol", "保管・出庫規定"),
    title: pair("Retention guarantees continuity. Authority governs release.", "保持が永続を保証し、権限が出庫を統べる。"),
    copy: pair(
      "Construct preservation inside Mikoshi and physical presentation via Relic operate under separate organizational locks. Movement orders, legal counsel review, and custody seals ensure every preserved mind remains inviolable.",
      "神輿における構築体の保持とRelic媒体による対話提示は、独立した二重の管理錠により運用されます。移動記録、法務審査、封印管理が、あらゆる保存人格の不可侵性を保証いたします。"
    ),
    dossier: "access-review",
  },
  cyberdeck: {
    image: "counterintel-office",
    eyebrow: pair("Counterintelligence Tooling", "防諜網実務"),
    title: pair("Every intrusion leaves a custody log.", "あらゆる痕跡は、記録室に残る。"),
    copy: pair(
      "Arasaka data fortresses do not merely deflect external intrusion — they preserve forensic chains of every credential, terminal key, and floor privilege across the Restoration Year 1 transition.",
      "荒坂のデータ要塞は外部侵入を弾くのみならず、再興元年におけるあらゆる認証鍵・端末操作・入室権限の履歴を精密に保全いたします。"
    ),
    dossier: "clearance-revocation",
  },
  "mantis-blades": {
    image: "security-ops",
    eyebrow: pair("Close-Protection Doctrine", "要人警護実務"),
    title: pair("Zero warning. Zero hesitation.", "警告なく、躊躇なく。"),
    copy: pair(
      "Executive defense relies on silence until contact becomes unavoidable. Titanium-carbon close-quarters cyberware equips vetted operatives serving Tokyo directors and regional annex deployments.",
      "要人警護の本質は、接触が不可避となる瞬間までの完全な静寂にあります。厳選された特級警護要員が東京から海外拠点まで任務を遂行いたします。"
    ),
    target: "security",
  },
  shingen: {
    image: "shingen-detail",
    eyebrow: pair("Smart Systems Family", "スマート兵器群"),
    title: pair("Ballistic precision tied to biometric law.", "生体規律に直結する弾道制御。"),
    copy: pair(
      "The TKI-20 Shingen operates as a closed security loop: authorized grip biometrics unlock smart-link tracking telemetry, ensuring every round answers to the licensed operator alone.",
      "TKI-20信玄は閉鎖型保安ループとして作動いたします。認可された生体認証のみがスマート追尾を解放し、すべての弾丸を正規要員の意志にのみ従属させます。"
    ),
    target: "security",
  },
  yukimura: {
    image: "security-ops",
    eyebrow: pair("Executive Sidearm Standard", "要人警護制式拳銃"),
    title: pair("Discreet carriage. Uncompromising lock.", "秘匿の品格と、揺るがぬ照準。"),
    copy: pair(
      "Adopted across diplomatic attachés and corporate protection squads, the HJKE-11 Yukimura pairs compact concealability with Arasaka's complete smart-link tracking bus.",
      "外交随行員および要人警護班に広く配備されるHJKE-11幸村は、礼装下の秘匿性と荒坂製スマート誘導の確実性を兼ね備えております。"
    ),
    target: "shingen",
  },
  masamune: {
    image: "night-city-tower",
    eyebrow: pair("Fortress Defense Standard", "拠点防衛制式小銃"),
    title: pair("Built for the outer wall and the flight deck.", "外郭防衛線と甲板を護る一挺。"),
    copy: pair(
      "The HJSH-18 Masamune anchors fixed perimeter garrisons from Night City's loading halls to Kujira's flight decks, pairing sustained three-round burst accuracy with automated armory diagnostics.",
      "HJSH-18正宗は、ナイトシティの荷受け区画から空母「鯨」の飛行甲板まで、あらゆる恒常防衛線の主力として配備されております。"
    ),
    dossier: "territorial-access",
  },
  kenshin: {
    image: "counterintel-office",
    eyebrow: pair("Special Investigations", "特務捜査装備"),
    title: pair("Designed where ordinary barriers must yield.", "通常の遮蔽が意味を成さぬ現場のために。"),
    copy: pair(
      "Issued selectively to Counterintelligence strike teams, the JKE-X2 Kenshin pairs electromagnetic rail penetration with strict post-operation armory seal accountability.",
      "防諜部特務班へ限定配備されるJKE-X2謙信は、電磁貫通能力と厳格な作戦終了後封印管理を両立しております。"
    ),
    dossier: "loyalty-intake",
  },
  research: {
    image: "mikoshi-threshold",
    eyebrow: pair("Empirical Verification", "科学と規律"),
    title: pair("Observation before proclamation.", "宣言に先立つ、厳格なる検証。"),
    copy: pair(
      "Bio-Neural Research distinguishes observed synaptic recall from executive succession mandates, maintaining rigorous technical documentation beneath Arasaka's public continuity programs.",
      "生体神経研究部門は、観測可能な記憶想起と経営委任に基づく措置を厳格に区別し、公開事業の背後に揺るぎない技術検証文書を維持しております。"
    ),
    dossier: "identity-assessment",
  },
  "engram-technology": {
    image: "mikoshi-threshold",
    eyebrow: pair("System Governance", "技術統治"),
    title: pair("Representation. Containment. Interface.", "記録。隔絶。接続。"),
    copy: pair(
      "Three integrated layers define Secure Your Soul: lossless synaptic sampling, Mikoshi optical containment, and Relic 2.0 neural interfacing — each audited under separate corporate authorities.",
      "無損失採取、神輿での隔絶保全、Relic 2.0神経接続という三つの階層が「魂の継承」を形づくり、それぞれ独立した社内権限によって監査されております。"
    ),
    dossier: "identity-assessment",
  },
  company: {
    image: "chairman-sanctum",
    eyebrow: pair("House Mandate / NC-0417", "本社委任指令 / NC-0417"),
    title: pair("The house endures beyond any interruption.", "荒坂は、いかなる中断も超えて存続する。"),
    copy: pair(
      "Chairman Saburo Arasaka's Restoration Year 1 leadership reasserts unified discipline from Tokyo HQ to the outermost orbital station, separating sovereign executive continuity from commercial client charters.",
      "荒坂三郎会長の再興元年指導体制は、東京本社から低軌道拠点に至る統一規律を回復し、本社主権の継承と一般顧客契約との秩序ある区分を確立いたしました。"
    ),
    dossier: "succession-directive",
  },
  newsroom: {
    image: "chairman-sanctum",
    eyebrow: pair("Restoration Year 1 / NC-1189", "再興元年 / 人事統制"),
    title: pair("One voice from Tokyo.", "東京から発せられる、唯一の声。"),
    copy: pair(
      "Every public statement issued during Restoration Year 1 reflects unified Secretariat authority following comprehensive post-interruption personnel alignment.",
      "再興元年に公表されるすべての公式発表は、復帰後の社内体制整備を経たグループ秘書室の単一統治意思を体現しております。"
    ),
    dossier: "personnel-disposition",
  },
  operations: {
    image: "night-city-tower",
    eyebrow: pair("Global Deployment", "世界展開"),
    title: pair("Tokyo sets order. Every outpost enforces it.", "東京が秩序を定め、全拠点がそれを体現する。"),
    copy: pair(
      "From Chiba cleanrooms and Frankfurt vault desks to the Night City annex and Orbital Node-01, every Arasaka facility operates under unified Restoration Year 1 command.",
      "千葉の精密工場やフランクフルトの金融拠点から、ナイトシティ別館および低軌道ノード01に至るまで、全拠点が再興元年の統一指令下で稼働しております。"
    ),
    dossier: "asset-succession",
  },
  about: {
    image: "hero-monolith",
    eyebrow: pair("Project Colophon", "プロジェクト制作情報"),
    title: pair("Design Fiction Provenance.", "デザインフィクションとしての位置づけ。"),
    copy: pair(
      "Independent bilingual web engineering and worldbuilding exploration set in an imagined post-2077 corporate horizon.",
      "2077年以降の架空企業像を独自に構築した、日英バイリンガルのWebデザインフィクション作品です。"
    ),
    target: "home",
  },
};
