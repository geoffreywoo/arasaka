const pair = (en, ja) => ({ en, ja });

const stamp = (drafted, reviewed, approved, sealed) => ({
  drafted,
  reviewed,
  approved,
  sealed,
});

export const networkRecords = [
  {
    id: "asset-succession",
    caseId: "NC-1102",
    code: "AS / 1102 / 01",
    revision: "02",
    day: 0,
    image: "banking-vault",
    publicPage: "banking",
    name: pair("Asset Succession Instruction", "資産継承指示書"),
    department: pair("Asset & Client Custody / Tokyo", "資産管理部（荒坂銀行） / 東京"),
    summary: pair("The asset changes hands. The instructions remain in force.", "資産は移管される。既存の入構指示は引き続き有効。"),
    annotation: pair(
      "The schedule lists buildings, equipment, and retained records. The people who maintain them appear in a separate annex.",
      "一覧には建物、装備、保管記録がある。それらを維持する人々は別紙に記載されている。"
    ),
    ringi: stamp(
      pair("Custody Desk Officer", "資産管理担当官"),
      pair("Regional Counsel", "北米法務部"),
      pair("Arasaka Bank Desk", "荒坂銀行統括"),
      pair("Group Secretariat", "グループ秘書室")
    ),
    sections: [
      [
        pair("Instruction received", "受理した指示"),
        pair(
          "Asset & Client Custody has accepted the succession packet for the Night City Waterfront regional annex. The packet covers the real-property interest, installed industrial equipment, and the technical records necessary to resume distribution. It does not transfer personal credential authority between staff. Existing contractor appointments sit outside the asset schedule. The incoming administrator has signed the distinction. This instruction records an institutional transfer of property; it is not an authorization renewing every contractor badge.",
          "資産管理部は、ナイトシティ臨海部地域別館の資産継承資料一式を受理した。対象は不動産権益、設置済み産業装備、および流通再開に必要な技術台帳である。職員個人の認証権限移譲は含まれない。既存の業務委託契約は資産一覧と別建てで記載される。後任管理責任者はこの区分を確認署名した。本書は組織上の資産移管を記録するものであり、全委託要員の入構資格更新を意味しない。"
        ),
      ],
      [
        pair("Continuing obligations", "継続する管理義務"),
        pair(
          "The incoming administrator must preserve maintenance access only where a current authorization can be traced. Appearance on a legacy payroll sheet does not constitute a valid gate order, and expired credentials shall not be renewed solely because diagnostic equipment requires calibration. Where records diverge, Regional Counsel must designate the authorizing desk. Neither private banking staff nor gate supervisors may fabricate interim permissions.",
          "後任管理責任者は、有効な承認根拠を追跡できる場合に限り保守アクセスを維持すること。旧給与台帳への記載のみを理由に入構を許可してはならず、設備点検の必要性を理由に期限切れ資格証を更新することも禁ずる。記録が不一致の場合、北米法務部が承認責任部門を特定する。銀行窓口およびゲート責任者による便宜的な暫定許可の発行は認められない。"
        ),
      ],
      [
        pair("Excluded correspondence", "別扱いとした補足通信"),
        pair(
          "The maintenance contractor representative appended an early-shift roster with the succession packet. A handwritten margin note names the technician holding the service cabinet key and requests confirmation of which entrance the morning shift should approach. That roster was logged as excluded supporting correspondence rather than incorporated into the asset schedule. Asset Custody forwarded the entrance inquiry to Night City operations without implying renewal of the service contract.",
          "保守委託先の代表は早朝勤務表を資料に添付した。欄外の手書き注記には設備棚の鍵を預かる担当者を明記し、朝の班が使用する入口を指示するよう求めている。当該勤務表は資産一覧へ編入せず、補足通信として別保管した。資産管理部は入口照会を地域運用側へ回付したが、これを以て委託契約の更新承諾と解釈してはならない。"
        ),
      ],
      [
        pair("Completion condition", "移管完了条件"),
        pair(
          "Financial succession closes upon the administrator's signature acknowledging the asset schedule and retained records. Operational exceptions travel alongside that acknowledgment. In particular, a completed property transfer never constitutes evidence that pedestrian gate access has been restored to maintenance staff. Public dispatches may proclaim the facility transition without implying restoration of individual contractor clearances. The legacy roster bears a handwritten ink correction beside the early shift; that mark remains archived.",
          "後任管理責任者が資産一覧と保管記録を受領確認した時点で金融上の移管手続は完了する。ただし運用上の例外事項はその確認記録と一体で引き継がれる。資産移管の完了は、従来入構していた保守要員の通行権復旧を示す証拠ではない。公表文で施設移行を謳う場合も、個人資格の復旧を示唆してはならない。旧勤務表の早朝欄にある手書き訂正は、受領資料の一部としてそのまま保全される。"
        ),
      ],
    ],
  },
  {
    id: "territorial-access",
    caseId: "NC-1102",
    code: "TA / 1102 / 02",
    revision: "01",
    day: 1,
    image: "night-city-tower",
    publicPage: "night-city-operations",
    name: pair("Territorial Access Report", "施設境界アクセス報告書"),
    department: pair("Regional Security / Night City", "地域保安部 / ナイトシティ"),
    summary: pair("Distribution resumed. The pedestrian exception remains open.", "貨物搬入再開。職員通用口の例外は未解決。"),
    annotation: pair(
      "The service cabinet key was returned to the counter. Nobody had asked for it back.",
      "設備棚の鍵が窓口へ返却された。返却を求めた者はいなかった。"
    ),
    ringi: stamp(
      pair("Gate Shift Supervisor", "ゲート勤務統括"),
      pair("Regional Security", "地域保安部"),
      pair("Regional Counsel", "北米法務部"),
      pair("Records Office", "文書管理室")
    ),
    sections: [
      [
        pair("First shift after handover", "移管後初回の勤務"),
        pair(
          "The Night City annex unsealed its armored cargo bay at dawn under the retained logistics register. Scheduled transport convoys entered once receiving officers verified each manifest. Across the plaza at the pedestrian glass turnstiles, the maintenance crew presented pre-transition badges matching the contractor roster. Because the active gate registry lacked a current entry order under the incoming administrator, Security logged the request and held the crew outside the perimeter line.",
          "ナイトシティ地域別館は、保持されていた物流台帳に基づき未明に装甲荷受け口を開門した。予定搬入車両は担当官の積荷照合を経て順次入構した。一方、敷地内の職員用ガラスゲートでは保守チームが移管前の旧資格証を提示した。氏名は委託先勤務表と一致したが、ゲート台帳に後任管理責任者名義の有効な入構指令が登録されていなかったため、保安要員は申請を記録した上で作業員を境界線の外に待機させた。"
        ),
      ],
      [
        pair("Boundary of the decision", "境界判断の範囲"),
        pair(
          "Gate logs record an authorization omission rather than forged credentials or hostile intent. Officers received no directive to detain, interrogate, or forcibly disperse the contractor personnel. Loading dock commerce continued operating simultaneously under separate logistics authority. Internal dispatches must preserve the distinction between an operational cargo hall and a closed pedestrian turnstile rather than collapsing both under one blanket label.",
          "本件は承認記録の欠落であり、資格証の偽造やチームの敵対性を認定するものではない。保安部隊に対し、作業員の拘束や尋問を行う指示は発出されていない。荷受けホールは別個の物流指令により正常稼働を継続した。内部報告においては、稼働中の貨物区画と閉鎖された職員入口の差異を明確に保持しなければならない。"
        ),
      ],
      [
        pair("Contact attempts", "関係部署への照会経緯"),
        pair(
          "Regional Security telephoned the incoming administrator's desk at 07:15. Asset Custody confirmed property completion without possessing authority to issue perimeter badges. The outgoing coordinator recognized every worker by sight yet held no active command signature. Regional Counsel requested that the pending appointments attach to dossier NC-1102. When the contractor representative asked whether the morning shift should remain at the curb for midday clearance, no desk supplied a reporting hour.",
          "地域保安部は07時15分に後任管理責任者窓口へ連絡した。資産管理部は資産移管の完了を確認したものの、ゲート入構証の発行権限を有さなかった。前施設担当者は作業員全員の顔を識別できたが、既に署名権限を失っていた。北米法務部は未処理任用を案件NC-1102へ合綴するよう指示した。委託先代表が昼の交代まで待機すべきか照会したが、確定時刻を回答できた部門はなかった。"
        ),
      ],
      [
        pair("End of shift record", "勤務終了時の保全記録"),
        pair(
          "The maintenance team departed before noon without crossing the glass turnstile. Prior to leaving, their representative placed the brass service cabinet key upon the reception desk wrapped inside a folded copy of the legacy roster. Security logged custody of the key without construing the return as formal contract surrender. At shift end, cargo throughput stood complete while the pedestrian exception stayed open — uncompensated hours remaining outside this report.",
          "保守チームは正午前に境界を越えぬまま現場を退去した。退去の際、代表者は旧勤務表の写しに包んだ設備棚の真鍮製鍵を窓口に置いて去った。保安部は受領を記録したが、これを契約上の権利放棄とは解釈しなかった。勤務終了時点で貨物配送は完全稼働する一方、職員入口の例外は未解決のまま残り、逸失勤務に対する補償処理は本報告の対象外とされた。"
        ),
      ],
    ],
  },
  {
    id: "institutional-review",
    caseId: "NC-1102",
    code: "IR / 1102 / 03",
    revision: "03",
    day: 7,
    image: "tokyo-concourse",
    publicPage: "organization",
    name: pair("Institutional Review", "組織統括審査記録"),
    department: pair("Group Secretariat / Tokyo", "グループ秘書室 / 東京"),
    summary: pair("The transition is complete. Not every consequence is closed.", "移行は完了。すべての帰結が終結したわけではない。"),
    annotation: pair(
      "The public statement occupies one line. The exception requires all three records.",
      "公表文は一行である。例外の説明には三つの記録すべてを要する。"
    ),
    ringi: stamp(
      pair("Secretariat Analyst", "秘書室調査官"),
      pair("Regional Counsel", "北米法務部"),
      pair("Secretariat Director", "秘書室長"),
      pair("Group Secretariat", "グループ秘書室")
    ),
    sections: [
      [
        pair("Basis of review", "審査の根拠"),
        pair(
          "Group Secretariat audited handover NC-1102 after the incoming annex administrator submitted the public dispatch phrase Regional transition complete. Asset schedules stand executed and Night City distribution runs at capacity. Those facts verify institutional dominion over the property without establishing that contractor maintenance appointments were renewed. This review separates the settled public transfer from the unresolved pedestrian exception.",
          "後任管理責任者から「地域移行完了」との広報文言が上申されたことを受け、グループ秘書室は案件NC-1102の審査を実施した。資産台帳は執行され、ナイトシティ拠点の流通は完全稼働している。これらは組織の施設掌握を証明するが、委託保守契約の更新を意味するものではない。本審査は完了した公表事実と未解決の通行例外を明確に区分する。"
        ),
      ],
      [
        pair("Assignment of responsibility", "責任部門の特定"),
        pair(
          "The receiving administrator bears sole responsibility for identifying which office may countersign maintenance renewals. Security executes verified instructions; Asset Custody preserves deeds; Regional Counsel holds disputed wording. Five overlapping desks must not force an external contractor representative to deduce Arasaka's internal hierarchy from unanswered desk referrals.",
          "後任管理責任者は、保守更新の副署権限を持つ部門を特定する全責任を負う。保安部は指示を執行し、資産管理部は証書を保持し、法務部は争点範囲を管理する。複数の所管部門が存在することを以て、外部委託先がたらい回しの返答から社内権限構造を推測せねばならぬ状態を放置してはならない。"
        ),
      ],
      [
        pair("Public account", "公表表現の統制"),
        pair(
          "Both the Night City operations portal and the Restoration Year 1 newsroom summary may publish the approved statement that facility transition is complete under new administration. Public pages must not dilute that institutional achievement with internal gate correspondence, nor fabricate assurances regarding individual contractor passes. Internal exception tags remain indexed strictly within the Records Office ledger.",
          "ナイトシティ拠点ページおよび再興元年広報発表においては、施設移行完了と新管理体制への移行を簡潔に宣言することとする。公表面において内部のゲート照会経緯を混入させ、あるいは個別の保守資格復旧を約束する記載を行ってはならない。内部例外番号は文書管理室の台帳にのみ保持する。"
        ),
      ],
      [
        pair("Disposition", "審査終結"),
        pair(
          "Transfer review NC-1102 is closed. The contractor-access exception stays assigned to the annex administrator alongside retained correspondence. The service cabinet key remains logged at the front gate desk without a disposal order. Arasaka has definitively settled who commands the annex. It has not settled when the maintenance team will step inside.",
          "移管審査NC-1102はこれを以て終結とする。委託先入構例外は引き続き施設管理責任者の管理下に置かれ、関係通信を保全する。設備棚の鍵は正面窓口保管のまま廃棄指示を発出しない。荒坂は誰が施設を統べるかを確定した。保守チームがいつ敷居を跨げるかは、確定していない。"
        ),
      ],
    ],
  },
];

// Public-facing sentence is clean corporate pride; records reveal the unresolved human boundary.
export const regionalBulletin = [
  {
    day: 0,
    code: "AS / 1102 / 01",
    recordId: "asset-succession",
    office: pair("Asset & Client Custody (Arasaka Bank)", "資産管理部（荒坂銀行）"),
    publicState: pair("Asset schedule executed", "資産移管台帳 執行完了"),
    internalDetail: pair(
      "Facility buildings and logistics hardware transferred to incoming administrator. Maintenance contractor roster logged separately as excluded correspondence.",
      "施設権益および産業設備を後任管理責任者へ移管。保守委託勤務表は資産一覧から除外し、別扱いの補足通信として記録。"
    ),
    statusTag: pair("EXECUTED", "執行済"),
  },
  {
    day: 1,
    code: "TA / 1102 / 02",
    recordId: "territorial-access",
    office: pair("Regional Security / Night City", "地域保安部 / ナイトシティ"),
    publicState: pair("Cargo loading bay active", "装甲荷受け口 稼働再開"),
    internalDetail: pair(
      "Cargo transport admitted under retained movement order. Maintenance team denied pedestrian turnstile entry; brass service cabinet key left on counter without request.",
      "搬入車両は正常入構。一方、保守要員は新権限未登録のため職員用ゲート外で待機し、設備棚の鍵を窓口に残し退去。"
    ),
    statusTag: pair("EXCEPTION OPEN", "例外継続中"),
  },
  {
    day: 7,
    code: "IR / 1102 / 03",
    recordId: "institutional-review",
    office: pair("Group Secretariat / Tokyo", "グループ秘書室 / 東京"),
    publicState: pair("Regional transition complete.", "地域移行完了。"),
    internalDetail: pair(
      "Administrative handover closed as complete. Pedestrian exception stays assigned to receiving administrator; no return-to-work schedule confirmed.",
      "組織上の移管審査を終結と認定。職員通用口の例外は管理責任者へ据え置かれ、保守要員の復帰日は未確定。"
    ),
    statusTag: pair("REVIEW CLOSED", "審査終結"),
  },
];

export const networkProfiles = [
  {
    id: "organization",
    route: "/company/organization/",
    section: "company",
    parent: "company",
    image: "tokyo-concourse",
    name: pair("Organization & Authority", "組織・決裁権限体系"),
    code: "GROUP / GOVERNANCE",
    summary: pair(
      "Six sovereign directorates under Chairman Saburo Arasaka — each accountable for a defined boundary of corporate command.",
      "荒坂三郎会長の下に置かれた六つの基幹部門。それぞれが明確な権限と統治領域を分担いたします。"
    ),
    intro: pair(
      "Every Arasaka action — transferring a Night City compound, vaulting a client construct inside Mikoshi, or concluding a post-restoration audit — passes through distinct offices whose authorities never collapse into convenience.",
      "ナイトシティ施設の移管、神輿への人格格納、再興期の人事監査に至るまで、荒坂のあらゆる執行はそれぞれ独立した権限を持つ専門部門の厳格な合議と決裁を経て行われます。"
    ),
    sections: [
      [
        pair("Group Secretariat", "グループ秘書室"),
        pair(
          "Headquartered in Tokyo Tower. Retains imperial restoration directives, approves all public conglomerate proclamations, and adjudicates final closure across inter-divisional reviews.",
          "東京本社最上層に置かれ、再興元年の基本方針、全社公表文言の承認、ならびに部門間重要案件の最終裁定を統括いたします。"
        ),
        "office-secretariat",
      ],
      [
        pair("Regional Counsel", "北米法務部 / 法務室"),
        pair(
          "Maintains strict separation between commercial hospitality, technical observation, and enforceable legal permission across global jurisdictions.",
          "各地域法域において、顧客対応上の説明、技術的観測結果、および法的執行権限の境界を厳格に保全いたします。"
        ),
        "office-counsel",
      ],
      [
        pair("Asset & Client Custody (Arasaka Bank)", "資産管理部（荒坂銀行）"),
        pair(
          "Administers dynastic trusts, facility transfer schedules, and verified correspondent instruments across Tokyo Bay and Frankfurt.",
          "東京本店およびフランクフルト拠点を軸に、永続信託、拠点移管台帳、確認済み代理権証書を管理執行いたします。"
        ),
        "office-asset-custody",
      ],
      [
        pair("Regional Security & Perimeter Command", "地域保安部"),
        pair(
          "Executes verified physical gate orders, cargo bay manifests, and close-protection details. Never substitutes prior familiarity for active authorization.",
          "確定済み入構指令、搬入台帳照合、要人警護実務を執行いたします。旧知や慣例を以て正規承認に代えることは一切ございません。"
        ),
        "office-security",
      ],
      [
        pair("Archive Operations (Mikoshi Custody)", "神輿保管運用室"),
        pair(
          "Operates air-gapped subterranean and orbital containment monoliths, logging every construct index, cartridge transfer seal, and retrieval request.",
          "物理隔絶された地下・低軌道格納モノリスを運用し、全構築体番号、輸送封印、接続申請を管理いたします。"
        ),
        "office-archive",
      ],
      [
        pair("Counterintelligence & Records Office", "防諜部・文書管理室"),
        pair(
          "Oversees Restoration Year 1 loyalty vetting, internal data fortress integrity, and classified dossier retention under sealed chain of custody.",
          "再興元年の適格性監査、社内電脳網の防衛、ならびに社外秘文書の厳封保全を担います。"
        ),
        "office-counterintel",
      ],
    ],
    related: ["company", "newsroom", "banking", "security", "technology", "succession-directive", "institutional-review", "personnel-disposition"],
  },
  {
    id: "tokyo-operations",
    route: "/operations/tokyo/",
    section: "operations",
    parent: "operations",
    image: "tokyo-concourse",
    name: pair("Tokyo Headquarters", "東京本社"),
    code: "TOKYO // 35.6762°N 139.6503°E",
    summary: pair(
      "Imperial command center, private vault governance, and Chiba-Osaka precision industrial engineering.",
      "全社統括指令中枢、中央金庫管理、ならびに千葉・大阪精密工業基盤を率いる東京本社。"
    ),
    intro: pair(
      "High above central Tokyo, concrete skybridges join divisions that never merge their records. A continuity trust signed in the banking marble hall crosses beneath glass thresholds before Group Secretariat determines what the corporation will execute.",
      "東京中心部にそびえる本社では、コンクリートの連絡橋が各部門を結びつつ、記録と権限は決して混同されません。荒坂銀行の大理石窓口で交わされた信託契約は、保安境界を越えてグループ秘書室の最終統括へと連なります。"
    ),
    sections: [
      [
        pair("Imperial Monolith & Concourse", "本社モノリス・アトリウム"),
        pair(
          "Poured Tadao Ando concrete, obsidian glass, and crimson architectural seals establish unmistakable sovereign presence. Concourse arrival grants courtesy within the atrium, never clearance beyond its thresholds.",
          "打放しコンクリート、黒鉛ガラス、漆赤の境界意匠が一貫した威厳を形づくります。アトリウムへの来訪は礼遇を意味し、その奥の執務区画への通行権を意味しません。"
        ),
        "location-tokyo-concourse",
      ],
      [
        pair("Chiba & Osaka Manufacturing Ring", "千葉・大阪精密製造圏"),
        pair(
          "Bio-neural cleanrooms, Damascus-titanium cyberware lines, and TKI-20 / HJSH-18 ordnance testing ranges connect directly to Tokyo Bay container vaults.",
          "生体神経クリーンルーム、炭素・チタン義体製造ライン、信玄・正宗の精密試験施設が東京湾岸保管施設と直結しております。"
        ),
        "location-tokyo-foundry",
      ],
      [
        pair("Restoration Year 1 Command", "再興元年 統括指令"),
        pair(
          "Under Chairman Saburo Arasaka, every international asset transfer and personnel directive returns to direct Tokyo oversight.",
          "荒坂三郎会長の直接統帥の下、世界中のあらゆる拠点移管および人事指令が東京本社の統一監督下に置かれております。"
        ),
        "location-tokyo-command",
      ],
    ],
    related: ["organization", "company", "newsroom", "technology", "asset-succession", "succession-directive", "loyalty-intake"],
  },
  {
    id: "night-city-operations",
    route: "/operations/night-city/",
    section: "operations",
    parent: "operations",
    image: "night-city-tower",
    name: pair("Night City", "ナイトシティ拠点"),
    code: "NIGHT CITY // 35.3733°N 120.8499°W",
    summary: pair(
      "Regional transition complete. Armored Waterfront logistics, Arasaka Tower continuity suites, and Pacific Rim security.",
      "地域移行完了。臨海物流拠点、荒坂タワー継承相談室、および環太平洋保安網の要衝。"
    ),
    intro: pair(
      "Night City connects Arasaka protective regiments, private Secure Your Soul consultations, and Japanese hardware logistics across the Free State of Northern California under direct Tokyo alignment.",
      "ナイトシティ拠点は、北カリフォルニア自由州における要人警護部隊、個別「魂の継承」相談室、ならびに日本製精密装備の流通網を東京本社と直結させる北米の要衝です。"
    ),
    sections: [
      [
        pair("Regional transition complete", "地域移行完了"),
        pair(
          "The Night City Waterfront annex operates smoothly under its newly installed administrator. Automated loading halls and armored transport convoys operate at full capacity under Restoration Year 1 movement schedules.",
          "ナイトシティ臨海部地域別館は新任管理責任者の下で順調に稼働しております。装甲荷受けホールおよび輸送護送網は再興元年の物流計画に基づき完全稼働体制へと移行いたしました。"
        ),
        "location-nc-annex",
      ],
      [
        pair("Arasaka Tower & Waterfront Thresholds", "荒坂タワーおよび臨海保安境界"),
        pair(
          "Dedicated diplomatic elevators, deep-level Mikoshi access vaults, and discrete freight and pedestrian perimeters enforce precision separation across every shift.",
          "要人専用昇降機、深層神輿接続区画、ならびに貨物・歩行者分離ゲートが、昼夜を問わず厳格な境界秩序を維持しております。"
        ),
        "location-nc-tower",
      ],
      [
        pair("Pacific Rim Logistics & Armory Custody", "環太平洋物流・装備保管"),
        pair(
          "Armored distribution terminals receive verified shipments directly from the Kujira carrier escort corridor for licensed regional deployment.",
          "空母「鯨」護衛航路を経由した純正装備の搬入を受け、認可済み地域警備部隊への供給・整備を一括管理いたします。"
        ),
        "location-nc-armory",
      ],
    ],
    related: ["security", "shingen", "yukimura", "masamune", "asset-succession", "territorial-access", "institutional-review"],
  },
  {
    id: "orbital-operations",
    route: "/operations/orbital/",
    section: "operations",
    parent: "operations",
    image: "orbital-campus",
    name: pair("Orbital & Maritime Command", "軌道・外洋統合司令"),
    code: "LEO NODE-01 // PACIFIC FLEET",
    summary: pair(
      "Low-Earth-Orbit medical and engram sanctuary paired with the Kujira stealth supercarrier strike group.",
      "低軌道医療・研究ステーション「ノード01」と、ステルス原子力空母「鯨」機動部隊による立体防衛圏。"
    ),
    intro: pair(
      "Sovereignty cannot rely solely on terrestrial borders. Arasaka extends surgical continuity laboratories into Low Earth Orbit while maintaining unmatched maritime deterrence aboard the stealth supercarrier Kujira.",
      "真の主権は陸上の国境のみに留まりません。荒坂は低軌道上に隔絶された医療・継承研究施設を展開すると同時に、ステルス超大型空母「鯨」による無比の海上抑止力を維持しております。"
    ),
    sections: [
      [
        pair("Orbital Medical & Research Campus", "軌道医療・研究ステーション"),
        pair(
          "Positioned in Low Earth Orbit above the Pacific night terminator, Node-01 houses zero-gravity bio-neural research bays, restricted surgical clinics, and mirrored Mikoshi optical vault cores.",
          "太平洋上空の低軌道に展開するノード01は、微小重力下の生体神経研究区画、特約医療施設、および神輿軌道ミラー格納コアを擁しております。"
        ),
        "location-orbital-node",
      ],
      [
        pair("Stealth Supercarrier Kujira", "ステルス超大型空母「鯨」"),
        pair(
          "Commissioned for blue-water strategic deterrence and secure trans-Pacific executive transport, Kujira anchors Arasaka's sovereign presence off Coronado Bay and the Japanese home islands.",
          "外洋戦略抑止および超厳戒海上輸送のために就役した原子力空母「鯨」は、日本本土とコロナド湾沖を結ぶ荒坂海洋主権の象徴です。"
        ),
        "location-kujira-fleet",
      ],
      [
        pair("Orbital Clearance Charter", "軌道域出入許可規定"),
        pair(
          "Launch manifests, telemetry relays, and clinical admission aboard Node-01 operate exclusively under Tokyo Group Secretariat signature.",
          "ノード01への軌道輸送計画、通信中継、および医療区画への収容手続は、東京グループ秘書室の直接署名によってのみ承認されます。"
        ),
        "location-orbital-charter",
      ],
    ],
    related: ["security", "technology", "mikoshi", "relic", "newsroom", "succession-directive"],
  },
];

export const globalHubs = [
  {
    id: "hub-tokyo",
    routeId: "tokyo-operations",
    x: 245,
    y: 192,
    code: "TYO-HQ",
    coords: "35.6762°N 139.6503°E",
    name: pair("Tokyo Headquarters", "東京本社"),
    role: pair("Group Secretariat · Arasaka Bank", "グループ秘書室・荒坂銀行本店"),
    status: pair("SOVEREIGN COMMAND", "本社統括稼働"),
    note: pair(
      "Restoration Year 1 command center directing global security, banking trusts, and bio-neural charters.",
      "再興元年の全社指令中枢。警備、金融信託、生体神経事業を統括。"
    ),
  },
  {
    id: "hub-osaka",
    routeId: "products",
    x: 224,
    y: 205,
    code: "OSA-IND",
    coords: "34.6937°N 135.5023°E",
    name: pair("Osaka & Chiba Ring", "大阪・千葉製造圏"),
    role: pair("Ordnance & Cyberware Foundries", "精密火器・生体義体工場"),
    status: pair("NOMINAL OUTPUT", "定格生産中"),
    note: pair(
      "Cleanroom fabrication for Relic 2.0 cartridges, Mantis Blades, Mk.5 Shadow decks, and Yukon/Masamune arms.",
      "Relic 2.0、マンティス・ブレード、Mk.5デッキ、および制式火器の一貫生産拠点。"
    ),
  },
  {
    id: "hub-kujira",
    routeId: "orbital-operations",
    x: 425,
    y: 222,
    code: "PAC-KUJIRA",
    coords: "PACIFIC CORRIDOR // FLEET-01",
    name: pair("Kujira Carrier Group", "超大型空母「鯨」機動群"),
    role: pair("Maritime Deterrence & Escort", "外洋抑止・戦略輸送"),
    status: pair("ON STATION", "洋上哨戒中"),
    note: pair(
      "Nuclear stealth supercarrier projecting maritime sovereignty between Tokyo Bay and Night City Waterfront.",
      "東京湾とナイトシティ沖を結び、比類なき海上抑止力を維持するステルス空母。"
    ),
  },
  {
    id: "hub-nc",
    routeId: "night-city-operations",
    x: 615,
    y: 196,
    code: "NC-TOWER",
    coords: "35.3733°N 120.8499°W",
    name: pair("Night City Waterfront", "ナイトシティ拠点"),
    role: pair("Arasaka Tower · Regional Annex", "荒坂タワー・地域別館"),
    status: pair("TRANSITION COMPLETE", "地域移行完了"),
    note: pair(
      "Corporate Tower continuity suites, Mikoshi regional node, and newly transitioned cargo distribution annex.",
      "継続相談室、神輿地域接続点、および新体制下の臨海物流別館を展開。"
    ),
  },
  {
    id: "hub-frankfurt",
    routeId: "banking",
    x: 78,
    y: 145,
    code: "FRA-BNK",
    coords: "50.1109°N 8.6821°E",
    name: pair("Frankfurt Vault Desk", "フランクフルト支店"),
    role: pair("Eurodollar Clearing & Trusts", "欧州ユーロダラー決済・信託"),
    status: pair("ACTIVE CLEARING", "決済網稼働"),
    note: pair(
      "European sovereign settlement desk linking continental industrial credit to Tokyo Bay custody reserves.",
      "欧州域内の企業金融および資産決済を東京本店の保管準備と直結させる金融拠点。"
    ),
  },
  {
    id: "hub-orbital",
    routeId: "orbital-operations",
    x: 470,
    y: 78,
    code: "LEO-01",
    coords: "LOW EARTH ORBIT // 420 KM",
    name: pair("Orbital Node-01", "低軌道ノード 01"),
    role: pair("Orbital Medical & Mikoshi Mirror", "軌道医療・神輿軌道ミラー"),
    status: pair("ISOLATED LINK", "暗号衛星直結"),
    note: pair(
      "Air-gapped orbital surgical clinic and subterranean-synced engram mirror beyond terrestrial jurisdiction.",
      "地上の法域を超越し、特約医療研究と神輿軌道ミラー格納を担う低軌道施設。"
    ),
  },
];

export const inspections = {
  relic: [
    {
      asset: "relic-hero",
      name: pair("Overview", "外観全体"),
      copy: pair(
        "Relic 2.0 encased inside its fitted brushed-titanium custody chassis. Preserved personality constructs synchronize exclusively with verified Mikoshi vaults.",
        "専用チタン製ケースに収められたRelic 2.0。保存された人格構築体は、認証済み神輿格納基盤とのみ暗号同期いたします。"
      ),
      pins: [
        { x: 74, y: 42, label: pair("Cryo-Optic Core", "低温光導波コア"), readout: pair("Bio-polymer containment lumen housing 14T synaptic weights.", "14兆規模の神経重み付けを保持する生体ポリマー光格納室。") },
        { x: 64, y: 58, label: pair("24k Neural Port", "24金神経端子"), readout: pair("1,024-pin direct cortical transfer bus with hardware parity lock.", "ハードウェア整合ロック付き1,024接点直結神経バス。") },
      ],
    },
    {
      asset: "relic-macro",
      name: pair("Macro Bus", "接点・精密構造"),
      copy: pair(
        "Extreme macro inspection of the sapphire waveguide prism, recessed micro-fasteners, and 1,024-pin 24k gold neural bus.",
        "サファイア光導波プリズム、埋め込みマイクロ締結具、および24金神経接点アレイの極限接写。"
      ),
      pins: [
        { x: 50, y: 48, label: pair("Gold Pin Matrix", "金接点マトリクス"), readout: pair("Sub-micron zero-resistance neural contact array.", "サブミクロン精度の無抵抗神経接続ピン配列。") },
        { x: 71, y: 36, label: pair("Sapphire Waveguide", "サファイア導波窓"), readout: pair("Optical verification prism for archive integrity handshakes.", "保管整合性ハンドシェイク専用の光学検証プリズム。") },
      ],
    },
    {
      asset: "relic-custody",
      name: pair("Chain of Custody", "保管移送"),
      copy: pair(
        "Every transport outside Mikoshi custody vaults travels under gloved dual-officer custody and sealed granite counter verification.",
        "神輿保管庫外への輸送は、必ず二名の専門管理官による手袋着用下での封印手続を経て執行されます。"
      ),
      pins: [
        { x: 49, y: 55, label: pair("Dual-Custody Seal", "二重封印ケース"), readout: pair("Case transit remains logged across Regional Security & Asset Custody.", "ケース移送記録は保安部と資産管理部の双方で保全。") },
      ],
    },
  ],
  mikoshi: [
    {
      asset: "mikoshi-vault",
      name: pair("Vault Hall", "格納主空間"),
      copy: pair(
        "Cathedral-scale obsidian containment columns isolated beneath raw concrete, cold optical light, and multi-layered black ICE defenses.",
        "地下深くに並ぶ黒曜石光導柱群。物理隔絶と多層ブラックICE防衛網によりあらゆる干渉を遮断いたします。"
      ),
      pins: [
        { x: 50, y: 74, label: pair("Observation Threshold", "監視用境界通路"), readout: pair("Glass bridge separates vault maintenance from core optical shafts.", "監視通路と中核格納柱を隔てる厳格な物理境界。") },
        { x: 35, y: 34, label: pair("Optical Shaft 04", "第4光格納柱"), readout: pair("Redundant encrypted engram lattices mirrored to LEO Node-01.", "低軌道ノード01へ冗長ミラー同期される光格子記憶柱。") },
      ],
    },
    {
      asset: "mikoshi-threshold",
      name: pair("Boundary Seal", "隔絶境界"),
      copy: pair(
        "Laser-etched structural glass and biometric crimson interlocks govern admission into individual monolith retention bays.",
        "レーザー刻印強化ガラスと生体連動インターロックが、各格納モノリス区画への立ち入りを統制いたします。"
      ),
      pins: [
        { x: 48, y: 42, label: pair("Monolith Core", "単体格納モノリス"), readout: pair("Vibration-damped titanium collar isolating sovereign constructs.", "耐震チタン制振環により保護された中核格納ユニット。") },
        { x: 85, y: 66, label: pair("Perimeter Interlock", "境界認証灯"), readout: pair("Direct Secretariat key required to disengage glass partition.", "ガラス隔壁の解錠にはグループ秘書室の発行鍵が必須。") },
      ],
    },
  ],
  cyberdeck: [
    {
      asset: "cyberdeck-mk5",
      name: pair("Hardware Bay", "本体・筐体構造"),
      copy: pair(
        "Severe carbon-titanium chassis isolating eight quickhack daemon buffers behind sub-ambient thermal cooling fins.",
        "8基のデーモン・バッファと低熱輻射冷却フィンを内蔵する炭素・チタン複合筐体。"
      ),
      pins: [
        { x: 41, y: 63, label: pair("Neuro-Bus Pins", "神経直結端子"), readout: pair("Hardened 24k gold cortical port for zero-latency upload.", "低遅延通信を実現する硬化24金大脳皮質ポート。") },
        { x: 64, y: 35, label: pair("Trace-Sever Channels", "追跡遮断光路"), readout: pair("Three crimson optical buffers scramble hostile telemetry.", "逆探知信号を即時遮断する三連深紅光バッファ。") },
      ],
    },
    {
      asset: "mikoshi-threshold",
      name: pair("Fortress Perimeter", "要塞防衛運用"),
      copy: pair(
        "Deployed alongside Mikoshi and Counterintelligence teams to neutralize unauthorized data fortress probes before signature lock.",
        "神輿および防諜部門の電脳要塞外郭に展開し、侵入探知前の無力化を遂行いたします。"
      ),
      pins: [
        { x: 48, y: 46, label: pair("Sacrificial Fuse", "逆流遮断層"), readout: pair("Hardware fuse protects operator cortex from black-ICE backlash.", "術者の神経系をブラックICE逆流から護る物理遮断層。") },
      ],
    },
  ],
  "mantis-blades": [
    {
      asset: "mantis-blades",
      name: pair("Articulation Bay", "多関節展開構造"),
      copy: pair(
        "Twin carbon-fiber forearm shells deploy curved Damascus-titanium blades in 0.14 seconds via hydraulic micro-linkages.",
        "艶消し炭素繊維製前腕ユニットから、0.14秒で湾曲ダマスカス・チタン刃を展開固定いたします。"
      ),
      pins: [
        { x: 44, y: 42, label: pair("Hydraulic Linkage", "油圧精密リンク"), readout: pair("Zero-play titanium micro-actuators lock blades under heavy shock.", "衝撃下でも一切の遊びを生じぬチタン製油圧機構。") },
        { x: 65, y: 24, label: pair("Thermal Edge Channel", "熱制御刃背流路"), readout: pair("Recessed crimson thermal path maintains edge structural integrity.", "高負荷切断時の歪みを防ぐ深紅の熱制御流路。") },
      ],
    },
    {
      asset: "security-ops",
      name: pair("Field Readiness", "要人警護配備"),
      copy: pair(
        "Subcutaneous concealment allows diplomatic protection squads to board secured AV transports unarmed until contact occurs.",
        "皮下完全格納構造により、礼装警護要員が搭乗時・待機時の威圧感を排しつつ即応態勢を維持します。"
      ),
      pins: [
        { x: 36, y: 52, label: pair("Close-Protection Squad", "要人警護班"), readout: pair("Silent deployment doctrine inside diplomatic or executive corridors.", "役員区画・外交施設内での発砲を排した静音制圧運用の要。") },
      ],
    },
  ],
  shingen: [
    {
      asset: "shingen-dark",
      name: pair("Profile", "側面全体"),
      copy: pair(
        "TKI-20 Shingen in clean side profile: carbon-polymer bullpup chassis, urushi-red grip lock, and top-mounted smart rail.",
        "TKI-20信玄側面全図。炭素複合ブルパップ機関部、漆赤グリップ認証部、スマート照準レールを統合。"
      ),
      pins: [
        { x: 75, y: 36, label: pair("Smart Barrel Shroud", "スマート銃口部"), readout: pair("Optical transceiver steers fin-stabilized munitions in flight.", "無薬莢誘導弾へ飛翔中軌道指令を送る光学誘導部。") },
        { x: 33, y: 61, label: pair("Urushi Grip Lock", "漆生体グリップ"), readout: pair("Biometric grip verification prevents unauthorized discharge.", "非認可者の誤射・奪取射撃を阻む生体認証機構。") },
      ],
    },
    {
      asset: "shingen-detail",
      name: pair("Smart-Link Optics", "光学照準細部"),
      copy: pair(
        "Macro detail of the forward smart-link tracking aperture, recessed crimson rangefinder glass, and vented micro-gyro muzzle.",
        "前部スマートリンク光学追尾開口部、深紅測距ガラス、マイクロジャイロ銃口の精密接写。"
      ),
      pins: [
        { x: 58, y: 48, label: pair("Laser Rangefinder", "深紅測距レンズ"), readout: pair("Continuous multi-target acquisition across 24° tracking cone.", "24度視界内の複数目標を同時追尾ロック。") },
        { x: 24, y: 54, label: pair("Micro-Gyro Muzzle", "誘導銃口アセンブリ"), readout: pair("Imparts terminal telemetry signature upon bullet exit.", "発射瞬間に誘導弾頭へ目標座標を送信。") },
      ],
    },
  ],
  yukimura: [
    {
      asset: "yukimura-dark",
      name: pair("Profile", "側面全体"),
      copy: pair(
        "HJKE-11 Yukimura smart pistol combining squared forward optical housing with a low-snag gunmetal executive frame.",
        "HJKE-11幸村側面全図。角型前部光学シュラウドと礼装携行に適したガンメタル筐体を融合。"
      ),
      pins: [
        { x: 64, y: 32, label: pair("Vented Optic Shroud", "角型放熱照準部"), readout: pair("Tracks agile targets while shedding burst heat load.", "連続バースト射撃時の発熱を逃がす放熱誘導シュラウド。") },
        { x: 32, y: 58, label: pair("Palm Verification", "掌紋認証グリップ"), readout: pair("Sub-dermal biometric lock binds pistol to assigned operative.", "専任警護官の掌紋・生体鍵に直結。") },
      ],
    },
    {
      asset: "security-ops",
      name: pair("Protection Standard", "警護携行運用"),
      copy: pair(
        "Standard sidearm across Arasaka diplomatic protection squads deploying by armored AV between Tokyo and Night City.",
        "東京・ナイトシティ間を移動する装甲AV警護隊の制式携帯拳銃として配備されております。"
      ),
      pins: [
        { x: 56, y: 58, label: pair("AV Escort Detail", "AV随行警護"), readout: pair("Issued with encrypted armory telemetry tags.", "全挺が武器庫追跡タグにより管理。") },
      ],
    },
  ],
  masamune: [
    {
      asset: "masamune-dark",
      name: pair("Profile", "側面全体"),
      copy: pair(
        "HJSH-18 Masamune power assault rifle built around a rigid monolithic carbon-titanium chassis and crimson selector.",
        "HJSH-18正宗パワー・アサルトライフル。一体型炭素・チタン機関部により長距離3点バーストを高精度化。"
      ),
      pins: [
        { x: 52, y: 26, label: pair("Stepped Top Rail", "全通拡張レール"), readout: pair("Direct lock interface for tactical ballistic optics and HUD link.", "各種光学照準器およびヘルメットHUD連携用レール。") },
        { x: 43, y: 52, label: pair("3-Round Burst Selector", "3点バースト切替"), readout: pair("High-cyclic burst compresses three armor-piercing impacts.", "反動到達前に3発を同一点へ撃ち込む高速切替機構。") },
      ],
    },
    {
      asset: "night-city-tower",
      name: pair("Perimeter Garrison", "拠点防衛配備"),
      copy: pair(
        "Primary long-arm of Night City Annex gates, offshore loading halls, and Kujira security battalions.",
        "ナイトシティ臨海拠点および空母「鯨」防衛大隊の主力小銃として運用されます。"
      ),
      pins: [
        { x: 76, y: 68, label: pair("Loading Hall Guard", "荷受け防衛班"), readout: pair("Assigned per shift roster under Regional Security command.", "地域保安部の交代勤務台帳に基づき支給。") },
      ],
    },
  ],
  kenshin: [
    {
      asset: "kenshin-dark",
      name: pair("Profile", "側面全体"),
      copy: pair(
        "JKE-X2 Kenshin electromagnetic tech pistol exposing twin recessed copper induction rail channels inside a titanium slide.",
        "JKE-X2謙信テック・ピストル。二条の銅製電磁誘導レールをチタン放熱遊底に内蔵。"
      ),
      pins: [
        { x: 64, y: 36, label: pair("Twin Induction Rails", "二条電磁誘導レール"), readout: pair("Accelerates penetrator cores directly through reinforced cover.", "高蓄電パルスにより遮蔽物越しの目標を貫通制圧。") },
        { x: 28, y: 42, label: pair("Capacitor Indicator", "蓄電状態表示灯"), readout: pair("Crimson optical indicator confirms full rail charge cycle.", "満充電状態を示す深紅の光学表示点。") },
      ],
    },
    {
      asset: "counterintel-office",
      name: pair("Special Seal Custody", "防諜封印保管"),
      copy: pair(
        "Issued selectively under Counterintelligence sealing protocols rather than general corporate patrol rosters.",
        "一般巡回警備には支給されず、防諜部の特別封印承認下でのみ出庫されます。"
      ),
      pins: [
        { x: 54, y: 78, label: pair("Retention Docket", "出庫封印台帳"), readout: pair("Post-shift diagnostics mandatory every 500 rail cycles.", "500射撃周期ごとに分解点検記録を義務化。") },
      ],
    },
  ],
};

// Semantic typed entity registry powering the Tokyo Authority Directory & institutional graph.
export const institutionalEntities = [
  { id: "office-secretariat", type: "office", page: "organization", anchor: "office-secretariat", name: pair("Group Secretariat", "グループ秘書室") },
  { id: "office-counsel", type: "office", page: "organization", anchor: "office-counsel", name: pair("Regional Counsel", "北米法務部") },
  { id: "office-asset-custody", type: "office", page: "organization", anchor: "office-asset-custody", name: pair("Asset & Client Custody", "資産管理部（荒坂銀行）") },
  { id: "office-security", type: "office", page: "organization", anchor: "office-security", name: pair("Regional Security", "地域保安部") },
  { id: "office-archive", type: "office", page: "organization", anchor: "office-archive", name: pair("Archive Operations", "神輿保管運用室") },
  { id: "office-counterintel", type: "office", page: "organization", anchor: "office-counterintel", name: pair("Counterintelligence & Records", "防諜部・文書管理室") },
  { id: "tokyo-concourse", type: "facility", page: "tokyo-operations", anchor: "location-tokyo-concourse", name: pair("Tokyo HQ Concourse", "東京本社アトリウム") },
  { id: "night-city-annex", type: "facility", page: "night-city-operations", anchor: "location-nc-annex", name: pair("Night City Waterfront Annex", "ナイトシティ臨海別館") },
  { id: "orbital-node-01", type: "facility", page: "orbital-operations", anchor: "location-orbital-node", name: pair("Orbital Node-01 & Kujira", "低軌道ノード01・空母鯨") },
  { id: "NC-0417", type: "case", page: "archive", anchor: "NC-0417", name: pair("The Cost of Continuity", "継承の代償") },
  { id: "NC-1102", type: "case", page: "archive", anchor: "NC-1102", name: pair("The Regional Transition", "地域の移行") },
  { id: "NC-1189", type: "case", page: "archive", anchor: "NC-1189", name: pair("Post-Restoration Loyalty Review", "再興期適格審査") },
];

export const institutionalEdges = [
  ["office-secretariat", "succession-directive", "issues", pair("Issues directive", "指令発出")],
  ["office-secretariat", "institutional-review", "issues", pair("Closes review", "審査終結")],
  ["office-secretariat", "personnel-disposition", "issues", pair("Issues disposition", "処置確定")],
  ["office-counsel", "access-review", "reviews-scope", pair("Reviews legal scope", "法務範囲精査")],
  ["office-counsel", "institutional-review", "reviews-scope", pair("Retains disputed scope", "例外範囲保持")],
  ["office-asset-custody", "asset-succession", "issues", pair("Accepts asset schedule", "資産台帳受理")],
  ["office-asset-custody", "case-disposition", "retains", pair("Verifies estate ledger", "信託口座保全")],
  ["office-security", "territorial-access", "enforces", pair("Enforces gate boundary", "境界通行執行")],
  ["office-security", "clearance-revocation", "enforces", pair("Suspends credential", "資格証停止執行")],
  ["office-archive", "access-review", "retains", pair("Retains Mikoshi construct", "神輿保管維持")],
  ["office-counterintel", "loyalty-intake", "issues", pair("Opens vetting docket", "適格監査起票")],
  ["office-counterintel", "case-disposition", "retains", pair("Seals final docket", "最終記録封印")],
  ["tokyo-concourse", "office-secretariat", "situates", pair("Houses headquarters", "本社中枢所在")],
  ["night-city-annex", "territorial-access", "subject-of", pair("Subject of gate report", "報告対象施設")],
  ["orbital-node-01", "succession-directive", "subject-of", pair("Governed by mandate", "特別委任管轄")],
  ["NC-0417", "client-intake", "contains", pair("Day +0 Intake", "第0日 登録")],
  ["NC-0417", "access-review", "contains", pair("Day +18 Access", "第18日 審査")],
  ["NC-0417", "identity-assessment", "contains", pair("Day +26 Assessment", "第26日 評価")],
  ["NC-0417", "succession-directive", "contains", pair("Day +31 Directive", "第31日 指令")],
  ["NC-0417", "case-disposition", "contains", pair("Day +44 Disposition", "第44日 終結")],
  ["NC-1102", "asset-succession", "contains", pair("Day +0 Asset Packet", "第0日 移管")],
  ["NC-1102", "territorial-access", "contains", pair("Day +1 Gate Report", "第1日 境界")],
  ["NC-1102", "institutional-review", "contains", pair("Day +7 Review", "第7日 統括")],
  ["NC-1189", "loyalty-intake", "contains", pair("Day +0 Vetting", "第0日 起票")],
  ["NC-1189", "clearance-revocation", "contains", pair("Day +4 Suspension", "第4日 停止")],
  ["NC-1189", "personnel-disposition", "contains", pair("Day +11 Disposition", "第11日 終結")],
];

export const authorityScenarios = [
  {
    id: "asset-transfer",
    label: pair("Asset Transfer", "地域資産移管"),
    question: pair(
      "Who signs a regional facility transfer — and who leaves the maintenance crew outside the gate?",
      "誰が地域拠点移管に署名し、誰が保守要員をゲート外に留め置くのか。"
    ),
    issuer: "office-asset-custody",
    reviewer: "office-counsel",
    enforcer: "office-security",
    recordId: "asset-succession",
    secondaryRecordId: "territorial-access",
    summary: pair(
      "Asset Custody closes property title on Day +0 without renewing contractor badges. Regional Security executes only verified turnstile orders on Day +1. Group Secretariat closes the review on Day +7.",
      "資産管理部は第0日に資産移管を完了させますが、委託先資格証の更新権は持ちません。地域保安部は有効指令なき職員通行を第1日に遮断し、グループ秘書室は第7日に審査を終結いたします。"
    ),
  },
  {
    id: "construct-release",
    label: pair("Construct Release", "構築体外部出庫"),
    question: pair(
      "Can a family's recognition or a construct's voice authorize removal from Mikoshi custody?",
      "家族による認識や構築体自身の要望によって、神輿からの外部引き渡しは認められるのか。"
    ),
    issuer: "office-archive",
    reviewer: "office-counsel",
    enforcer: "office-secretariat",
    recordId: "access-review",
    secondaryRecordId: "succession-directive",
    summary: pair(
      "Archive Operations retains the construct index; Bio-Neural Research confirms contextual recall; Group Secretariat rules that sovereign restoration belongs strictly to executive mandate, not private contracts.",
      "神輿保管運用室が格納権を保持し、研究部門は文脈想起を確認しますが、最終権限を持つグループ秘書室は、主権的復帰と一般商用契約を峻別し外部引き渡しを却下いたします。"
    ),
  },
  {
    id: "facility-access",
    label: pair("Facility Access", "施設境界通行"),
    question: pair(
      "Why can an armored cargo bay operate at full capacity while the adjacent pedestrian door remains locked?",
      "なぜ装甲荷受け口が完全稼働する一方で、隣接する職員用ゲートは閉鎖され続けるのか。"
    ),
    issuer: "office-secretariat",
    reviewer: "office-counsel",
    enforcer: "office-security",
    recordId: "territorial-access",
    secondaryRecordId: "institutional-review",
    summary: pair(
      "Cargo schedules and pedestrian clearances occupy separate legal ledgers. Familiar workers holding legacy badges cannot enter until an identified authorizing desk registers their roster.",
      "貨物輸送台帳と職員通行台帳は異なる法務記録に属します。どれほど熟知された作業員であっても、正当な責任部門による新規登録がなされぬ限り、保安部はゲートを開放いたしません。"
    ),
  },
  {
    id: "loyalty-review",
    label: pair("Loyalty Review", "再興期適格監査"),
    question: pair(
      "What remains in the record when a senior liaison's Restoration Year 1 clearance is revoked?",
      "幹部連絡官の再興期適格審査により資格が剥奪された際、社内記録には何が残されるのか。"
    ),
    issuer: "office-counterintel",
    reviewer: "office-security",
    enforcer: "office-secretariat",
    recordId: "loyalty-intake",
    secondaryRecordId: "personnel-disposition",
    summary: pair(
      "Counterintelligence logs historical routing keys; Regional Security deactivates Floor 140 elevator privileges at 04:12; Group Secretariat issues final separation without severance correspondence.",
      "防諜部が中断期の決裁ログを保全し、地域保安部が04時12分に役員階権限を停止し、グループ秘書室が退職通知不要の任用終了を発令いたします。"
    ),
  },
];

// Contextual connections rendered with explicit edge semantics on each page.
export const connections = {
  home: ["products", "engram-technology", "newsroom", "archive"],
  businesses: ["security", "banking", "technology", "organization"],
  security: ["shingen", "yukimura", "masamune", "kenshin", "night-city-operations", "territorial-access"],
  banking: ["organization", "asset-succession", "case-disposition", "newsroom"],
  technology: ["relic", "mikoshi", "cyberdeck", "mantis-blades", "engram-technology"],
  products: ["relic", "mikoshi", "shingen", "engram-technology"],
  relic: ["mikoshi", "engram-technology", "client-intake", "access-review"],
  mikoshi: ["relic", "engram-technology", "access-review", "identity-assessment"],
  cyberdeck: ["mikoshi", "kenshin", "clearance-revocation", "organization"],
  "mantis-blades": ["security", "yukimura", "shingen", "tokyo-operations"],
  shingen: ["yukimura", "masamune", "security", "night-city-operations"],
  yukimura: ["shingen", "kenshin", "security", "tokyo-operations"],
  masamune: ["shingen", "kenshin", "night-city-operations", "territorial-access"],
  kenshin: ["masamune", "cyberdeck", "loyalty-intake", "security"],
  research: ["engram-technology", "relic", "mikoshi", "identity-assessment"],
  "engram-technology": ["relic", "mikoshi", "identity-assessment", "succession-directive"],
  company: ["organization", "newsroom", "tokyo-operations", "succession-directive"],
  newsroom: ["company", "orbital-operations", "night-city-operations", "personnel-disposition"],
  operations: ["tokyo-operations", "night-city-operations", "orbital-operations", "organization"],
  archive: ["client-intake", "asset-succession", "loyalty-intake"],
  about: ["home", "company", "archive"],
};
