import { dossiers, loyaltyRecords } from "./archive-content.mjs";
import { networkProfiles, networkRecords } from "./network-content.mjs";

export const origin = "https://www.arasaka.com";
export const languages = ["en", "ja"];
export const pair = (en, ja) => ({ en, ja });

const scene = (key, en, ja, position = "center") => ({ stem: key + "-v7", alt: pair(en, ja), position });

export const assets = {
  "tokyo-central": scene("tokyo-central", "Commuters crossing the plaza under the red banners of Arasaka headquarters in Tokyo", "赤い垂れ幕が並ぶ荒坂東京本社前の広場を行き交う人々", "79% 44%"),
  "westbound": scene("westbound", "Mother and daughter waiting on an elevated platform at daybreak", "夜明けの高架ホームで電車を待つ母と娘", "30% center"),
  "appointment": scene("appointment", "A daughter facing an empty chair in a consultation room at dusk", "夕暮れの相談室で空席に向かい合う娘", "53% center"),
  "private-bank": scene("private-bank", "A private banker presents a succession file to two generations of a family overlooking Tokyo Bay", "東京湾を望む応接室で親子に承継書類を手渡す銀行員"),
  "photonics": scene("photonics", "A cleanroom engineer examines the patterned surface of a wafer", "クリーンルームでウエハーの表面を確認する技術者"),
  "waterfront": scene("waterfront", "A crew waits beside the gates of the Night City freight terminal in the rain", "雨のナイトシティで貨物ターミナルの門の前に待つ作業員たち", "67% center"),
  "badge": scene("badge", "A personnel badge on the receiving desk in the morning light", "朝の光が差し込む窓口に返却された社員証"),
  "relic-window": scene("relic-window", "The faceted red glass of the Relic cartridge and the gold contacts in its fitted case", "専用ケースに収まるRelicの深紅の光学窓と金色の端子"),

  "hero-monolith": {
    stem: "hero-monolith-v6",
    alt: pair("Arasaka Tokyo headquarters monolith towers above rain-slicked plaza and maglev skybridges at night", "雨に濡れた広場と高架連絡橋の上にそびえる、夜の東京荒坂本社モノリス"),
    position: "58% center",
  },
  "tokyo-concourse": {
    stem: "tokyo-concourse-v6",
    alt: pair("Tokyo headquarters concrete skybridges spanning the dusk atrium above a crimson records threshold", "夕暮れの本社アトリウムを架けるコンクリートの連絡橋と、深紅の文書管理室境界"),
    position: "center",
  },
  "night-city-tower": {
    stem: "night-city-tower-v6",
    alt: pair("Night City Waterfront Arasaka annex in coastal marine fog showing armored loading bay and separate pedestrian gate", "沿岸の霧の中に立つナイトシティ地域別館。装甲荷受け口と分離された職員用ゲート"),
    position: "55% center",
  },
  "chairman-sanctum": {
    stem: "chairman-sanctum-v6",
    alt: pair("Tokyo executive sanctum overlooking rain-misted metropolis with black lacquered desk, ancient pine bonsai, and empty chair", "雨霧の東京を望む最上階執務室。黒漆の執務机、黒松の盆栽、空いた役員椅子"),
    position: "center",
  },
  "banking-vault": {
    stem: "banking-vault-v6",
    alt: pair("Arasaka Bank Tokyo sovereign private banking hall and security-glass vault corridor overlooking Tokyo Bay", "東京湾を望む荒坂銀行東京本店のプライベート・バンキング室と保安ガラス奥の金庫廊下"),
    position: "center",
  },
  "security-ops": {
    stem: "security-ops-v6",
    alt: pair("Arasaka tactical protection detail stationed beside an armored executive AV transport on a rain-dampened pad", "雨上がりの発着場で装甲輸送AVの傍らに展開する、荒坂特殊警護部隊"),
    position: "58% center",
  },
  "relic-hero": {
    stem: "relic-hero-v6",
    alt: pair("Relic 2.0 brushed titanium biochip cartridge with glowing crimson core and gold neural contacts in its transport case", "専用チタン製ケースに収められたRelic 2.0神経バイオチップ。深紅の格納コアと金端子"),
    position: "68% center",
  },
  "relic-macro": {
    stem: "relic-macro-v6",
    alt: pair("Macro engineering detail of Relic 2.0 24k gold neural pin array, sapphire waveguide prism, and bio-polymer core", "Relic 2.0の24金神経接点アレイ、サファイア光導波プリズム、生体ポリマーコアの接写"),
    position: "center",
  },
  "relic-custody": {
    stem: "relic-custody-v6",
    alt: pair("Secure Your Soul custodians transferring an open titanium Relic custody case across a black granite counter", "黒御影石の窓口で、チタン製Relic専用ケースを引き継ぐ魂の継承プログラム管理官"),
    position: "center",
  },
  "mikoshi-vault": {
    stem: "mikoshi-vault-v6",
    alt: pair("Cathedral-scale subterranean Mikoshi engram containment chamber with towering black optical columns and glass walkway", "地下深くに広がる神輿エングラム格納室。光導体を内蔵した黒鉛柱群と監視用ガラス通路"),
    position: "center",
  },
  "mikoshi-threshold": {
    stem: "mikoshi-threshold-v6",
    alt: pair("Sealed obsidian Mikoshi containment column behind an armored glass threshold and crimson perimeter beacon", "保安ガラス境界と深紅の監視灯の奥に鎮座する、密閉型・神輿格納モノリス"),
    position: "center",
  },
  "mantis-blades": {
    stem: "mantis-blades-v6",
    alt: pair("Arasaka forearm Mantis Blades articulated carbon-titanium surgical cyberware mounted on an obsidian laboratory plinth", "黒曜石の検査台に固定された荒坂製マンティス・ブレード。炭素・チタン多関節機構と熱処理刃"),
    position: "center",
  },
  "cyberdeck-mk5": {
    stem: "cyberdeck-mk5-v6",
    alt: pair("Arasaka Mk.5 Shadow netrunning cyberdeck chassis with gold neuro-bus pin header and crimson optical trace channels", "荒坂Mk.5シャドウ・サイバーデッキ本体。金製神経バス端子と深紅の光導体トレース"),
    position: "center",
  },
  "shingen-dark": {
    stem: "shingen-dark-v6",
    alt: pair("TKI-20 Shingen smart submachine gun side profile on dark slate featuring carbon receiver and urushi-red grip inlay", "TKI-20信玄スマート・サブマシンガン側面図。炭素複合機関部と漆赤のグリップ装飾"),
    position: "center",
  },
  "shingen-detail": {
    stem: "shingen-detail-v6",
    alt: pair("Close-up engineering detail of TKI-20 Shingen optical smart-link aperture and micro-gyro muzzle shroud", "TKI-20信玄のスマートリンク光学照準開口部およびマイクロジャイロ銃口部の精細接写"),
    position: "center",
  },
  "yukimura-dark": {
    stem: "yukimura-dark-v6",
    alt: pair("HJKE-11 Yukimura smart pistol side profile on dark slate with squared vented targeting shroud and gunmetal slide", "HJKE-11幸村スマート・ピストル側面図。角型放熱照準シュラウドとガンメタル遊底"),
    position: "center",
  },
  "masamune-dark": {
    stem: "masamune-dark-v6",
    alt: pair("HJSH-18 Masamune burst assault rifle side profile on dark slate with carbon-titanium receiver and crimson selector", "HJSH-18正宗バースト・アサルトライフル側面図。炭素・チタン機関部と深紅の切替器"),
    position: "center",
  },
  "kenshin-dark": {
    stem: "kenshin-dark-v6",
    alt: pair("JKE-X2 Kenshin electromagnetic tech pistol side profile featuring dual recessed copper induction rail channels", "JKE-X2謙信テック・ピストル側面図。二条の埋め込み式銅製電磁誘導レール構造"),
    position: "center",
  },
  "kujira-carrier": {
    stem: "kujira-carrier-v6",
    alt: pair("Stealth nuclear supercarrier Kujira cutting through foggy Pacific swells at twilight", "霧深い太平洋のうねりを切り裂いて航行する、ステルス超大型原子力空母「鯨」"),
    position: "60% center",
  },
  "orbital-campus": {
    stem: "orbital-campus-v6",
    alt: pair("Arasaka Orbital Medical and Research Campus in Low Earth Orbit above the Pacific night terminator", "低軌道上に展開する荒坂軌道医療・研究ステーション。地球の夜明境界線の上空にて"),
    position: "58% center",
  },
  "continuity-room": {
    stem: "continuity-room-v6",
    alt: pair("Mother and adult daughter seated inside a rainy-dusk Secure Your Soul consultation suite opposite an empty chair", "雨暮れの「魂の継承」個別相談室で、空席を挟んで向かい合う母と娘の横顔"),
    position: "center",
  },
  "counterintel-office": {
    stem: "counterintel-office-v6",
    alt: pair("Underground internal review chamber holding a ribbon-bound black archival dossier, deactivated badge, and unlit terminal", "地下審査室のスチール机に置かれた黒紐綴じの極秘文書、停止中の端末、無効化済みID証"),
    position: "center",
  },
};

export const businesses = [
  {
    id: "security",
    code: "01 / SEC-DEF",
    name: pair("Security & Defense", "警備・防衛"),
    shortName: pair("Security", "警備・防衛"),
    image: "security-ops",
    metric: pair("Tokyo / Night City", "東京 / ナイトシティ"),
    summary: pair(
      "We protect the people who run major institutions and the ports, plants and transport networks they rely on.",
      "企業や公的機関の要人を警護し、その活動を支える港湾・工場・交通網の安全を守ります。"
    ),
    description: pair(
      "Arasaka Security unifies executive close-protection, precision smart and electromagnetic weapons manufacturing, autonomous perimeter robotics, and Pacific carrier deterrence under a single chain of command. From a personal bodyguard detail in Night City to the stealth supercarrier Kujira off Coronado Bay, protection is engineered without external dependency.",
      "荒坂警備は、要人警護、スマート兵器および電磁兵器の精密製造、自律型境界防衛、そして太平洋空母群による抑止力を単一の指揮系統に統合いたします。ナイトシティの要人警護からコロナド湾沖の超大型空母「鯨」に至るまで、外部に依存せぬ自己完結型の守護体制をご提供しております。"
    ),
    capabilities: [
      [
        pair("Executive & Sovereign Protection", "要人・国家級警護"),
        pair(
          "Vetted close-protection regiments, armored AV airframes, and counter-assassination protocols licensed for corporate and municipal jurisdictions.",
          "厳選された要人警護連隊、装甲AV輸送網、ならびに各国法人・自治体の認可に基づく対暗殺プロトコルを運用しております。"
        ),
      ],
      [
        pair("Precision Smart & Tech Armaments", "スマート・テック兵器製造"),
        pair(
          "Integrated firearm and ballistic-guidance families — Shingen, Yukimura, Masamune, and Kenshin — issued alongside biometric smart-link firmware.",
          "信玄、幸村、正宗、謙信に連なる統合兵器群を、生体認証対応スマートリンク・ファームウェアとともに供給いたします。"
        ),
      ],
      [
        pair("Maritime & Orbital Deterrence", "海洋・軌道防衛戦力"),
        pair(
          "Deep-water power projection led by the nuclear stealth supercarrier Kujira and orbital perimeter telemetry across Pacific rim lanes.",
          "ステルス原子力空母「鯨」を中核とする外洋抑止戦力と、環太平洋・軌道境界の統合監視網を維持しております。"
        ),
      ],
    ],
    related: ["shingen", "yukimura", "masamune", "kenshin"],
    statement: pair("Order is not negotiated. It is engineered and enforced.", "秩序は交渉するものではない。設計し、貫徹するものである。"),
    context: pair(
      "With Chairman Saburo Arasaka's return, divisional security commands across Tokyo, Night City, and the Pacific Fleet operate under unified Restoration Year 1 directives.",
      "荒坂三郎会長の復帰を受け、東京、ナイトシティ、太平洋艦隊の各防衛指揮系統は、再興元年の統一指令の下に再編されました。"
    ),
  },
  {
    id: "banking",
    code: "02 / BANK-CAP",
    name: pair("Banking & Capital", "銀行・資本"),
    shortName: pair("Banking", "銀行・資本"),
    image: "private-bank",
    metric: pair("Tokyo / Frankfurt", "東京 / フランクフルト"),
    summary: pair(
      "We hold deeds, settle transfers and administer family trusts across generations.",
      "権利証のお預かりから決済、家族信託の管理まで、世代を超えた資産承継をお手伝いします。"
    ),
    description: pair(
      "Arasaka Bank operates beyond quarterly horizons. Our private chambers connect sovereign corporate liquidity, industrial M&A, armored vault custody, and perpetual Client Continuity Trusts designed to endure across lifetimes.",
      "荒坂銀行は四半期単位の近視眼を超越いたします。当社のプライベート・バンキング部門は、企業の基幹流動性、戦略的M&A、物理金庫保管、そして一代の生命を超えて存続する永続承継信託を一つに結びます。"
    ),
    capabilities: [
      [
        pair("Sovereign & Dynastic Trusts", "永続承継信託"),
        pair(
          "Multi-generational estate instruments paired directly with Secure Your Soul enrollment and verified correspondent custody.",
          "「魂の継承」プログラムおよび確認済み代理権管理と直結した、多世代型資産承継信託を設計いたします。"
        ),
      ],
      [
        pair("Corporate Finance & Facility Transfers", "企業金融・施設移管"),
        pair(
          "Cross-border industrial acquisition schedules, municipal infrastructure bonds, and controlled regional asset transitions.",
          "国境を越えた産業買収スキーム、都市インフラ債券、ならびに厳格に管理された地域拠点移管を遂行いたします。"
        ),
      ],
      [
        pair("Zero-Exposure Vault Custody", "極秘金庫保管"),
        pair(
          "Biometric physical vaults beneath Tokyo Bay and Night City Waterfront securing instruments, deeds, and neural carrier keys.",
          "東京湾岸およびナイトシティ臨海部の生体認証地下金庫にて、重要証書、資産台帳、神経媒体鍵を保管いたします。"
        ),
      ],
    ],
    related: ["relic", "mikoshi"],
    artifactLinks: [
      { id: "asset-succession", role: pair("Active Financial Instrument", "発効済み資産移管文書"), code: "AS / 1102 / 01" },
      { id: "case-disposition", role: pair("Custody Identity Ruling", "信託本人性審査裁定"), code: "CD / 0417 / 05" },
    ],
    statement: pair("Capital should share the longevity of the house that built it.", "資本は、それを築いた家系と等しい永続性を備えるべきである。"),
    context: pair(
      "A financial schedule and a physical perimeter belong to the same conglomerate: Arasaka Bank executes title transfers while Group Secretariat and Regional Security govern who crosses the threshold.",
      "資産台帳と物理境界は同一の複合企業体に属します。荒坂銀行が権利移管を執行し、秘書室および地域保安部がその先の入構権限を統括いたします。"
    ),
  },
  {
    id: "technology",
    code: "03 / TECH-BIO",
    name: pair("Bio-Neural & Technology", "生体神経・先端技術"),
    shortName: pair("Technology", "先端技術"),
    image: "photonics",
    metric: pair("Chiba / Orbital Node 01", "千葉 / 低軌道ノード01"),
    summary: pair(
      "Chiba makes the biochip. Mikoshi preserves the recording. Our engineers connect the two.",
      "千葉で製造したバイオチップと、神輿に保管された記録。その二つをつなぐ技術を開発しています。"
    ),
    description: pair(
      "From the Secure Your Soul program and Relic 2.0 biochip to Mikoshi's orbital and subterranean containment chambers, Mantis Blades cyberware, and Mk.5 Shadow netrunning decks, Arasaka engineers technologies that defeat both biological decay and network intrusion.",
      "「魂の継承」プログラムとRelic 2.0バイオチップ、神輿の地下・軌道格納基盤から、マンティス・ブレード義体兵器、Mk.5シャドウ・サイバーデッキに至るまで。荒坂は肉体の老朽化と電子網への侵入の双方を克服する技術を具現化いたします。"
    ),
    capabilities: [
      [
        pair("Secure Your Soul & Relic 2.0", "魂の継承とRelic 2.0"),
        pair(
          "Lossless neural sampling, encrypted engram retention, and controlled biochip interaction engineered for enduring human memory.",
          "無損失の神経記録採取、暗号化エングラム保持、ならびに管理されたバイオチップ接続により、お客様の記憶と知性を永続化いたします。"
        ),
      ],
      [
        pair("Military Cyberware & Augmentation", "軍用・要人警護義体"),
        pair(
          "Titanium-carbon subcutaneous combat prosthetics and high-bandwidth neural links manufactured in cleanrooms across Chiba and Osaka.",
          "千葉および大阪の専用クリーンルームにて、炭素・チタン合金製戦闘義体および高帯域神経接続装置を精密製造しております。"
        ),
      ],
      [
        pair("Data Fortress & Black ICE Suites", "データ要塞・対侵入防御"),
        pair(
          "Enterprise netrunning cyberdecks and autonomous black-ICE defensive meshes protecting sovereign archives across Earth and orbit.",
          "地上と低軌道の基幹アーカイブを衛る企業向けサイバーデッキおよび自律型ブラックICE防御網を提供いたします。"
        ),
      ],
    ],
    related: ["relic", "mikoshi", "cyberdeck", "mantis-blades"],
    statement: pair("Death is no longer a boundary. It is a matter of custody.", "死はもはや境界ではない。それは管理と継承の領域である。"),
    context: pair(
      "Chairman Saburo Arasaka's Restoration Year 1 mandate elevates human continuity from private research to the central pillar of the Arasaka empire.",
      "荒坂三郎会長の再興元年方針により、人格継承技術は個別研究の枠を超え、荒坂帝国の中核事業として位置づけられました。"
    ),
  },
];

export const products = [
  {
    id: "relic",
    code: "SYS-RELIC-2.0",
    name: pair("Relic 2.0", "Relic 2.0"),
    kanji: "魂の継承",
    category: pair("Secure Your Soul / Biochip", "魂の継承 / 神経バイオチップ"),
    image: "relic-hero",
    business: "technology",
    domain: "continuity",
    era: pair("Restoration Year 1", "再興元年仕様"),
    headline: pair("Death is a failure of planning.", "別れを、過去のものに。"),
    summary: pair(
      "A voice your family knows. A conversation only you could have.",
      "聞き慣れた声で、ご家族にしか分からない話を。"
    ),
    overview: pair(
      "Through the Secure Your Soul program, Relic places a high-fidelity digital personality construct inside a titanium-shielded biochip cartridge engineered for direct neural interfacing. Held within Arasaka's premier vault environment and accessed on schedule, Relic ensures your family and enterprise never lose the voice that built them.",
      "「魂の継承」プログラムの中核をなすRelicは、高精細なデジタル人格構築体をチタン遮蔽バイオチップに格納し、直接の神経対話を実現いたします。当社最高度の保管施設と定時接続管理により、ご家族と組織が築き上げた知性との対話を永続的に維持いたします。"
    ),
    features: [
      [
        pair("Lossless Synaptic Encoding", "無損失神経符号化"),
        pair(
          "Captures episodic memory, linguistic cadence, and executive reasoning patterns across 14 trillion weighted synaptic pathways.",
          "14兆規模の神経結合経路から、記憶、語調、意思決定の様式を極めて高い忠実度で記録・再現いたします。"
        ),
      ],
      [
        pair("Sapphire Optical Cartridge", "サファイア光導波カートリッジ"),
        pair(
          "Self-contained brushed titanium module housing an isolated bio-polymer core and 24-karat gold 1,024-pin neural contact bus.",
          "生体ポリマー・コアと1,024接点の24金神経バスを内蔵した、高剛性チタン製密閉モジュールを採用しております。"
        ),
      ],
      [
        pair("Mikoshi Sovereign Custody", "神輿との恒久連携"),
        pair(
          "Every authorized Relic cartridge synchronizes through Mikoshi vault custody protocols under verified correspondent credentials.",
          "認可されたすべてのRelic媒体は、神輿保管施設の厳格な管理プロトコルおよび確認済み連絡権限の下で運用されます。"
        ),
      ],
    ],
    specs: [
      [pair("Designation", "型式"), pair("SYS-RELIC-2.0", "SYS-RELIC-2.0")],
      [pair("Program", "関連計画"), pair("Secure Your Soul", "魂の継承（セキュア・ユア・ソウル）")],
      [pair("Division", "担当部門"), pair("Bio-Neural & Technology", "生体神経・先端技術部門")],
      [pair("Core Architecture", "中核構造"), pair("Bio-Polymer Cryo-Optic Core", "生体ポリマー低温光導波コア")],
      [pair("Interface Bus", "接続規格"), pair("1,024-Pin 24k Neural Port", "1,024接点 24金神経端子")],
      [pair("Archive Backbone", "保管基盤"), pair("Mikoshi Vault (Earth / LEO)", "神輿保管基盤（地上・低軌道）")],
      [pair("Origin", "製造拠点"), pair("Tokyo Chiba Bio-Foundry", "東京・千葉生体精密工場")],
      [pair("Access Protocol", "運用規定"), pair("Client Continuity Agreement", "継続保全契約（要審査）")],
    ],
    note: pair(
      "Access to preserved personalities is administered by Arasaka under the Client Continuity Agreement. Archive custody remains vested in Arasaka Corporation.",
      "保全された人格へのアクセスおよび面談手配は、継続保全契約に基づき当社が厳格に管理いたします。保管基盤の運用権限は荒坂株式会社に帰属します。"
    ),
    contextTitle: pair("Preservation across generations.", "世代を超えて続く対話。"),
    context: pair(
      "Under Chairman Saburo Arasaka's restored stewardship, continuity stands alongside defense and banking as a permanent pillar of corporate order.",
      "荒坂三郎会長の復帰に伴い、人格継承事業は防衛・金融と並ぶ荒坂の恒久的な柱として、さらなる飛躍を遂げております。"
    ),
    related: ["mikoshi", "cyberdeck", "mantis-blades", "yukimura"],
  },
  {
    id: "mikoshi",
    code: "INFRA-MIKOSHI",
    name: pair("Mikoshi", "神輿"),
    kanji: "神輿",
    category: pair("Sovereign Engram Vault", "エングラム恒久格納基盤"),
    image: "mikoshi-vault",
    business: "technology",
    domain: "continuity",
    era: pair("Restoration Year 1", "再興元年仕様"),
    headline: pair("The sanctuary where legacy endures.", "遺産が永遠に護られる、聖域。"),
    summary: pair(
      "Sovereign subterranean and orbital containment architecture safeguarding humanity's most consequential minds.",
      "人類史を導く重要な人格構築体を恒久的に守護する、地下および低軌道の隔絶格納基盤。"
    ),
    overview: pair(
      "Mikoshi is not consumer hardware — it is Arasaka's sovereign engram vault architecture spanning subterranean Tokyo containment halls, Night City deep-level access vaults, and Orbital Node-01. Isolated behind multi-layered black ICE meshes and physical air-gaps, Mikoshi guarantees zero unauthorized alteration or external intrusion.",
      "「神輿」は一般機器ではございません。東京地下格納施設、ナイトシティ深層アクセス区画、ならびに低軌道ノード01を結ぶ、荒坂の主権級エングラム格納基盤です。多層ブラックICE防衛網と物理的エアギャップにより、一切の外部干渉と改変を遮断いたします。"
    ),
    features: [
      [
        pair("Air-Gapped Monolith Architecture", "物理隔絶モノリス構造"),
        pair(
          "Construct matrices reside inside vibration-isolated obsidian optical columns disconnected from public net infrastructure.",
          "格納区画は公衆網から完全に遮断され、耐震・電磁遮蔽を施した黒曜石光導柱の内部で厳重に維持されます。"
        ),
      ],
      [
        pair("Tri-Node Global Redundancy", "三重拠点冗長保全"),
        pair(
          "Encrypted optical mirror synchronization across Tokyo HQ, Night City Tower vault, and Orbital Node-01.",
          "東京本社、ナイトシティ支社深層区画、低軌道ノード01の三拠点間にて暗号化光同期を実行いたします。"
        ),
      ],
      [
        pair("Custodial Separation of Authority", "保管・執行権限分離"),
        pair(
          "Retention, technical audit, and external interface provisioning operate under independent internal clearances.",
          "保管管理、技術監査、外部対話の許可執行は、それぞれ独立した社内承認系統によって統括されます。"
        ),
      ],
    ],
    specs: [
      [pair("Designation", "型式"), pair("INFRA-MIKOSHI", "INFRA-MIKOSHI")],
      [pair("Classification", "分類"), pair("Sovereign Engram Vault", "主権級エングラム格納基盤")],
      [pair("Division", "担当部門"), pair("Archive Operations", "神輿保管運用室")],
      [pair("Containment Medium", "格納媒体"), pair("Monolithic Optical Lattice", "モノリス型光格子記憶素子")],
      [pair("Network Posture", "通信態勢"), pair("Air-Gapped / Black ICE Shielded", "物理隔絶・ブラックICE多層防御")],
      [pair("Primary Nodes", "主要拠点"), pair("Tokyo · Night City · LEO-01", "東京・ナイトシティ・低軌道01")],
      [pair("Client Carrier", "連携媒体"), pair("Relic 2.0 Biochip", "Relic 2.0 バイオチップ")],
      [pair("Clearance Tier", "取扱区分"), pair("Custodial Clearance Required", "専任保管承認制")],
    ],
    note: pair(
      "Vault admission, archive queries, and release authorizations remain subject to Archive Operations and Regional Counsel oversight.",
      "格納区画へのアクセス、記録照会、および外部出庫の可否は、神輿保管運用室ならびに法務部門の管轄下に置かれます。"
    ),
    contextTitle: pair("Built to outlast empires.", "国家の寿命を超える恒久基盤。"),
    context: pair(
      "What a nation cannot preserve across a century, Arasaka retains indefinitely beneath concrete, vacuum, and black ice.",
      "一国家が百年かけても維持し得ぬ記憶と叡智を、荒坂はコンクリートと真空、そして防衛知性網の奥深くに恒久保持いたします。"
    ),
    related: ["relic", "cyberdeck", "kenshin", "shingen"],
  },
  {
    id: "cyberdeck",
    code: "OS-DECK-MK5",
    name: pair("Arasaka Mk.5 Shadow", "荒坂 Mk.5 シャドウ"),
    kanji: "影",
    category: pair("Tactical Cyberdeck", "企業戦術サイバーデッキ"),
    image: "cyberdeck-mk5",
    business: "technology",
    domain: "continuity",
    era: pair("Restoration Year 1", "再興元年仕様"),
    headline: pair("Total trace sovereignty inside hostile subnets.", "敵性電脳空間における絶対的制圧権。"),
    summary: pair(
      "Arasaka's fifth-generation covert netrunning deck featuring hardened black-ICE buses and sub-millisecond quickhack execution.",
      "硬化ブラックICEバスとミリ秒未満の高速ハック処理を備えた、荒坂第五世代の隠密ネットランナー用サイバーデッキ。"
    ),
    overview: pair(
      "Engineered for Arasaka Counterintelligence and high-tier corporate netrunners, the Mk.5 Shadow eliminates thermal bleed during prolonged covert intrusions. Its custom carbon-titanium chassis houses eight dedicated daemon buffer slots and automatic trace-severing subroutines.",
      "荒坂防諜部および最精鋭ネットランナー向けに設計されたMk.5シャドウは、長期潜入時の熱輻射を徹底抑制いたします。炭素・チタン複合筐体に8基の専用デーモン・バッファと自動追跡遮断サブルーチンを統合しております。"
    ),
    features: [
      [
        pair("Trace-Severing Optical Bus", "追跡遮断型光バス"),
        pair(
          "Automatic packet scrambling reduces counter-hack upload telemetry across corporate data fortresses.",
          "自動パケット攪乱機構により、企業データ要塞内での逆探知シグナルを極小化いたします。"
        ),
      ],
      [
        pair("Eight-Slot RAM Matrix", "8スロット並列記憶配列"),
        pair(
          "Hardware-accelerated quickhack queuing for coordinated squad-level optical and cyberware disruption.",
          "部隊単位での光学・義体無力化を同時並行処理する専用ハードウェア・キューを内蔵しております。"
        ),
      ],
      [
        pair("Black ICE Hardening", "対ブラックICE硬化処理"),
        pair(
          "Isolated sacrificial neural fuse layer shields the operator's frontal cortex from lethal feedback spikes.",
          "隔離型保護回路により、過負荷時の致死的逆流パルスから術者の前頭葉を遮断防護いたします。"
        ),
      ],
    ],
    specs: [
      [pair("Designation", "型式"), pair("OS-DECK-MK5 Shadow", "OS-DECK-MK5 影")],
      [pair("Class", "種別"), pair("Iconic Netrunning Cyberdeck", "特級戦術サイバーデッキ")],
      [pair("Division", "担当部門"), pair("Bio-Neural & Counterintel", "先端技術・防諜支援部門")],
      [pair("Daemon Buffers", "搭載スロット"), pair("8 Hardware Quickhack Slots", "8基 ハードウェア・スロット")],
      [pair("Neural Port", "神経端子"), pair("Gold-Plated Cortical Pin Array", "金メッキ大脳皮質直結アレイ")],
      [pair("Thermal Rating", "熱隠蔽性"), pair("Sub-Ambient Passive Sink", "低熱輻射パッシブ放熱")],
      [pair("Origin", "製造拠点"), pair("Osaka Precision Microelectronics", "大阪精密電子工場")],
      [pair("Distribution", "供給区分"), pair("Corporate & Security Clearance", "社内保安・認可機関限定")],
    ],
    note: pair(
      "Unauthorized firmware extraction or non-corporate subnet deployment violates Arasaka intellectual custody covenants.",
      "無許可のファームウェア抽出および非公認網への接続は、当社の知的財産および保安規約に抵触いたします。"
    ),
    contextTitle: pair("Silence before breach.", "侵害の気配すら残さぬ静寂。"),
    context: pair(
      "Whether defending Mikoshi perimeters or neutralizing hostile surveillance nodes, the Mk.5 Shadow establishes invisible dominance.",
      "神輿外郭の防衛から敵性監視網の無力化まで、Mk.5シャドウは音なき電子領域の覇権を確立いたします。"
    ),
    related: ["mikoshi", "relic", "mantis-blades", "yukimura"],
  },
  {
    id: "mantis-blades",
    code: "CW-MANTIS-IV",
    name: pair("Arasaka Mantis Blades", "荒坂マンティス・ブレード"),
    kanji: "蟷螂",
    category: pair("Close-Protection Cyberware", "近接警護用戦闘義体"),
    image: "mantis-blades",
    business: "technology",
    domain: "continuity",
    era: pair("Restoration Year 1", "再興元年仕様"),
    headline: pair("Subcutaneous precision. Instant deployment.", "皮下に潜む精密機構。零秒の展開。"),
    summary: pair(
      "Articulated carbon-titanium forearm blades with thermal-edge finishing for elite close-protection operatives.",
      "炭素・チタン多関節機構と熱処理刃を備え、最精鋭警護部隊の腕部に格納される近接戦闘義体。"
    ),
    overview: pair(
      "Designed for silent VIP extraction and close-quarters threat elimination where firearm discharge is unacceptable, Arasaka Mantis Blades fold seamlessly within a matte carbon-fiber forearm housing. Hydraulic micro-actuators lock curved Damascus-titanium blades into position in 0.14 seconds.",
      "銃器の使用が許されぬ密室での要人護衛および瞬時の脅威排除を目的に設計された荒坂製マンティス・ブレード。艶消し炭素繊維製前腕ユニットの内部から、油圧マイクロアクチュエータにより0.14秒で湾曲チタン合金刃を展開・固定いたします。"
    ),
    features: [
      [
        pair("Concealed Forearm Chassis", "前腕完全格納筐体"),
        pair(
          "Matte carbon-fiber outer shell maintains tailored executive suit silhouette until neural deployment command.",
          "展開指令が発せられるまで、礼装・スーツの袖下に完全に収まる薄型炭素筐体を採用しております。"
        ),
      ],
      [
        pair("Damascus-Titanium Geometry", "ダマスカス・チタン鍛造刃"),
        pair(
          "Layered alloy edge retains monomolecular sharpness under repeated heavy ballistic armor impact.",
          "多層鍛造チタン合金刃により、重装甲への連続打撃下でも極微細な切れ味を維持いたします。"
        ),
      ],
      [
        pair("Thermal Crimson Edge Channel", "熱制御エッジ流路"),
        pair(
          "Controlled thermal conditioning along the spine inhibits structural micro-fractures under peak kinetic load.",
          "刃背の熱制御流路により、最大運動負荷時の構造微細亀裂を防ぎ、耐久性を高めております。"
        ),
      ],
    ],
    specs: [
      [pair("Designation", "型式"), pair("CW-MANTIS-IV", "CW-MANTIS-IV")],
      [pair("Class", "種別"), pair("Subcutaneous Arm Cyberware", "前腕格納型戦闘義体")],
      [pair("Division", "担当部門"), pair("Bio-Neural & Close Protection", "生体神経・要人警護部門")],
      [pair("Blade Alloy", "刃体材質"), pair("Layered Damascus Titanium", "多層鍛造ダマスカス・チタン")],
      [pair("Actuation Time", "展開速度"), pair("0.14s Hydraulic Lock", "0.14秒 油圧完全固定")],
      [pair("Neural Bus", "神経接続"), pair("Direct Spinal Reflex Bridge", "脊髄反射直結バス対応")],
      [pair("Origin", "製造拠点"), pair("Chiba Bio-Cybernetics Division", "千葉生体義体製造部")],
      [pair("Certification", "装着資格"), pair("Tier-1 Operative Implant License", "特級警護要員認定限定")],
    ],
    note: pair(
      "Surgical installation requires certified Arasaka cybernetic clinic authorization and periodic spinal-reflex calibration.",
      "本義体の外科的装着には、荒坂認定医療施設の承認および定期的な脊髄反射較正が必要です。"
    ),
    contextTitle: pair("Form meets lethal discipline.", "礼節の内に秘めた絶対の刃。"),
    context: pair(
      "From Tokyo boardrooms to Night City executive transports, silent readiness defines Arasaka protection.",
      "東京の役員会議室からナイトシティの護送現場まで、音なき即応性こそが荒坂警備の規律です。"
    ),
    related: ["yukimura", "shingen", "cyberdeck", "kenshin"],
  },
  {
    id: "shingen",
    code: "TKI-20",
    name: pair("TKI-20 Shingen", "TKI-20 信玄"),
    kanji: "信玄",
    category: pair("Smart Submachine Gun", "スマート・サブマシンガン"),
    image: "shingen-dark",
    business: "security",
    domain: "armaments",
    era: pair("Restoration Year 1", "再興元年仕様"),
    headline: pair("The decision is yours. The rest is ours.", "引き金までが、人の仕事。"),
    summary: pair(
      "Standard issue to Arasaka close-protection details. Smart munitions acquire, track, and correct in flight.",
      "荒坂警備の要人警護部隊が制式採用。スマート弾が目標を捕捉・追尾し、飛翔中に弾道を補正いたします。"
    ),
    overview: pair(
      "The TKI-20 Shingen fuses compact bullpup ergonomics with Arasaka's battlefield-proven smart-link optical tracking core. Fires explosive-tipped caseless three-round bursts capable of locking up to three hostile signatures simultaneously in dense urban corridors.",
      "TKI-20「信玄」は、コンパクトなブルパップ構造と実戦で実証された荒坂のスマートリンク光学追尾中枢を融合させた制式短機関銃です。都市部の近接環境において最大3目標を同時捕捉し、飛翔中に弾道を自動補正する3点バースト射撃を実現いたします。"
    ),
    features: [
      [
        pair("Multi-Target Smart Acquisition", "複数目標同時捕捉"),
        pair(
          "Twin-sensor optical rangefinder locks three independent signatures inside a 24-degree tracking cone.",
          "複眼光学測距センサーにより、照準円錐内の最大3目標を同時に追尾ロックいたします。"
        ),
      ],
      [
        pair("Micro-Gyro Caseless Munitions", "自律誘導無薬莢弾"),
        pair(
          "Fin-stabilized projectiles execute mid-flight trajectory correction with thermal ignition payloads.",
          "安定翼付き弾頭が飛翔中の軌道修正を行い、着弾時の確実な制圧効果を発揮いたします。"
        ),
      ],
      [
        pair("Biometric Grip Interlock", "生体認証インターロック"),
        pair(
          "Urushi-lacquered grip scales integrate sub-dermal grip ID verification preventing unauthorized discharge.",
          "漆仕上げグリップ内部に生体識別機構を組み込み、非認可者による作動を物理的に遮断いたします。"
        ),
      ],
    ],
    specs: [
      [pair("Designation", "型式"), pair("TKI-20 Shingen", "TKI-20 信玄")],
      [pair("Class", "兵器分類"), pair("Smart Submachine Gun", "スマート・サブマシンガン")],
      [pair("Division", "担当部門"), pair("Security & Defense", "警備・防衛部門")],
      [pair("Guidance", "誘導方式"), pair("Smart-Link Optical Lock", "スマートリンク光学追尾")],
      [pair("Fire Mode", "射撃様式"), pair("3-Round Burst / Auto", "3点バースト / 全自動")],
      [pair("Chassis", "主要筐体"), pair("Carbon-Polymer & Titanium", "炭素複合材・チタン合金")],
      [pair("Origin", "製造拠点"), pair("Tokyo Heavy Armaments", "東京重工業兵器廠")],
      [pair("Export Tier", "供給区分"), pair("Licensed Corporate & State Forces", "認可企業・政府保安部門限定")],
    ],
    note: pair(
      "Supplied only to licensed corporate and state security forces. Integrated grip telemetry requires active smart-link certification.",
      "認可を受けた企業および政府の保安部門に限りご提供しております。運用には有効なスマートリンク認証が必須となります。"
    ),
    contextTitle: pair("Engineered as one system.", "人・照準・弾道の完全統合。"),
    context: pair(
      "Developed alongside Arasaka close-protection tactical doctrine, Shingen gives perimeter teams decisive precision without collateral drift.",
      "荒坂の要人警護教範と並行して開発された「信玄」は、要所警護部隊に二次被害を排した精密制圧能力をもたらします。"
    ),
    related: ["yukimura", "masamune", "kenshin", "mantis-blades"],
  },
  {
    id: "yukimura",
    code: "HJKE-11",
    name: pair("HJKE-11 Yukimura", "HJKE-11 幸村"),
    kanji: "幸村",
    category: pair("Smart Pistol", "スマート・ピストル"),
    image: "yukimura-dark",
    business: "security",
    domain: "armaments",
    era: pair("Restoration Year 1", "再興元年仕様"),
    headline: pair("Authority in a concealed frame.", "懐中に収まる、絶対の制圧力。"),
    summary: pair(
      "Arasaka's signature compact smart pistol designed for executive protection details and plainclothes attachés.",
      "要人警護員および私服警護官のために設計された、荒坂の制式小型スマート・ピストル。"
    ),
    overview: pair(
      "Compact yet unmistakable in its squared vented targeting shroud, the HJKE-11 Yukimura translates smart-guided munitions into a low-profile sidearm. Built for split-second draw stability and zero missed follow-ups inside diplomatic or corporate interiors.",
      "角型放熱照準シュラウドを特徴とするHJKE-11「幸村」は、スマート誘導技術を携行性に優れた拳銃サイズへと凝縮した一挺です。要人随行や外交・役員区画における瞬時の抜銃と確実な初弾命中を両立いたします。"
    ),
    features: [
      [
        pair("Vented Forward Targeting Shroud", "角型放熱照準シュラウド"),
        pair(
          "Houses micro-telemetry transceivers while dissipating rapid burst thermal loads during sustained protection action.",
          "内蔵マイクロ誘導送受信機を保護しつつ、連続射撃時の熱負荷を効率的に放散いたします。"
        ),
      ],
      [
        pair("Burst & Semi Precision Modes", "バースト・単発両用制御"),
        pair(
          "Instant transition between controlled single smart-round placement and 3-round saturation lock.",
          "精密な単発制圧と3点バーストによる瞬間制圧を状況に応じ即座に切り替えられます。"
        ),
      ],
      [
        pair("Low-Profile Holster Geometry", "秘匿携行設計"),
        pair(
          "Chamfered gunmetal slide lines prevent garment snagging under tailored corporate protection coats.",
          "要人警護用礼装コートの下でも引っ掛かりを生まぬ面取り加工済みガンメタル遊底を採用しております。"
        ),
      ],
    ],
    specs: [
      [pair("Designation", "型式"), pair("HJKE-11 Yukimura", "HJKE-11 幸村")],
      [pair("Class", "兵器分類"), pair("Smart Pistol", "スマート・ピストル")],
      [pair("Division", "担当部門"), pair("Security & Defense", "警備・防衛部門")],
      [pair("Guidance", "誘導方式"), pair("Smart-Link Micro-Gyro", "スマートリンク超小型誘導")],
      [pair("Slide Construction", "遊底材質"), pair("Brushed Gunmetal Titanium", "ヘアライン仕上チタン合金")],
      [pair("Safety", "安全機構"), pair("Sub-Dermal Palm Verification", "掌紋・生体認識ロック")],
      [pair("Origin", "製造拠点"), pair("Osaka Small Arms Works", "大阪精密火器製作所")],
      [pair("Export Tier", "供給区分"), pair("Executive Protection & Diplomatic", "要人警護・外交保安限定")],
    ],
    note: pair(
      "Issued with traceable serial governance under Regional Security equipment custody schedules.",
      "地域保安部の装備管理台帳によるシリアル番号追跡管理の下で貸与・供給されます。"
    ),
    contextTitle: pair("One industrial language.", "一貫した工業哲学の結晶。"),
    context: pair(
      "Paired with the TKI-20 Shingen across Arasaka security squads, Yukimura delivers unyielding smart-weapon consistency at sidearm scale.",
      "警護部隊で「信玄」と対を成す「幸村」は、拳銃の枠組みで荒坂スマート兵器の信頼性を体現いたします。"
    ),
    related: ["shingen", "kenshin", "masamune", "mantis-blades"],
  },
  {
    id: "masamune",
    code: "HJSH-18",
    name: pair("HJSH-18 Masamune", "HJSH-18 正宗"),
    kanji: "正宗",
    category: pair("Power Burst Assault Rifle", "パワー・バースト・アサルトライフル"),
    image: "masamune-dark",
    business: "security",
    domain: "armaments",
    era: pair("Restoration Year 1", "再興元年仕様"),
    headline: pair("Long-corridor dominance. Zero dispersion.", "長距離回廊を制する、無比の集弾性。"),
    summary: pair(
      "Standard perimeter assault carbine engineered for Arasaka rapid-response platoons and corporate fortress defense.",
      "荒坂即応小隊および拠点防衛部隊の主力として配備される、高剛性バースト・アサルトライフル。"
    ),
    overview: pair(
      "Built for armored security battalions guarding Tokyo compounds, offshore platforms, and Night City perimeters, the HJSH-18 Masamune combines a rigid bullpup-hybrid carbon receiver with counter-balanced recoil dampening for pinpoint three-round bursts at range.",
      "東京本社施設、海洋拠点、ナイトシティ外郭を防衛する装甲警備大隊の主力小銃HJSH-18「正宗」。高剛性炭素・チタン複合機関部と反動相殺機構により、長距離下でも誤差なき3点バースト射撃を可能にいたします。"
    ),
    features: [
      [
        pair("Rigid Carbon-Titanium Receiver", "高剛性炭素チタン機関部"),
        pair(
          "Monolithic upper chassis eliminates barrel harmonics shift across sustained high-tempo engagements.",
          "一体型上部フレームが連射時の銃身振動歪みを抑え、初弾から最終弾までの集弾性を維持いたします。"
        ),
      ],
      [
        pair("High-Velocity 3-Round Burst", "高初速3点バースト"),
        pair(
          "Rapid cyclic pulse compresses three armor-piercing impacts onto a single target point before recoil peak.",
          "反動が頂点に達する前に3発の徹甲弾を一点へ集中着弾させる高速バースト周期を備えております。"
        ),
      ],
      [
        pair("Modular Rail & Thermal Optics", "拡張軌道・熱光学照準対応"),
        pair(
          "Full-length stepped upper rail interfaces natively with Arasaka tactical helmet HUDs and perimeter optics.",
          "全通式ステップド・レールにより、荒坂製タクティカルHUDおよび拠点監視光学系と即時連動いたします。"
        ),
      ],
    ],
    specs: [
      [pair("Designation", "型式"), pair("HJSH-18 Masamune", "HJSH-18 正宗")],
      [pair("Class", "兵器分類"), pair("Power Assault Rifle", "パワー・アサルトライフル")],
      [pair("Division", "担当部門"), pair("Security & Defense", "警備・防衛部門")],
      [pair("Ballistics", "弾道特性"), pair("High-Velocity Ricochet Capable", "高初速・跳弾制御対応")],
      [pair("Fire Mode", "射撃様式"), pair("3-Round Precision Burst", "精密3点バースト")],
      [pair("Optic Interface", "照準規格"), pair("Integrated Mil-Spec Top Rail", "軍用規格統合トップレール")],
      [pair("Origin", "製造拠点"), pair("Tokyo Chiba Arms Complex", "千葉重火器生産拠点")],
      [pair("Deployment", "配備区分"), pair("Battalion & Fortress Standard", "警備大隊・要塞防衛制式")],
    ],
    note: pair(
      "Maintained inside Arasaka armory custody lockers with automated post-shift diagnostic logging.",
      "荒坂武器庫の自動診断記録付き保管ロッカーにて、毎勤務終了後に厳重管理されます。"
    ),
    contextTitle: pair("The backbone of perimeter control.", "拠点防衛の揺るぎなき中枢。"),
    context: pair(
      "Issued aboard the Kujira carrier group and across Night City perimeter gates, Masamune enforces corporate territory around the clock.",
      "超大型空母「鯨」の艦載警備隊からナイトシティの各拠点まで、「正宗」が昼夜を問わず荒坂の領域を守護いたします。"
    ),
    related: ["shingen", "kenshin", "yukimura", "mantis-blades"],
  },
  {
    id: "kenshin",
    code: "JKE-X2",
    name: pair("JKE-X2 Kenshin", "JKE-X2 謙信"),
    kanji: "謙信",
    category: pair("Electromagnetic Tech Pistol", "電磁テック・ピストル"),
    image: "kenshin-dark",
    business: "security",
    domain: "armaments",
    era: pair("Restoration Year 1", "再興元年仕様"),
    headline: pair("Cover is an assumption. Rail acceleration is fact.", "遮蔽物は前提にすぎない。電磁加速が貫く。"),
    summary: pair(
      "Twin-rail electromagnetic tech sidearm capable of piercing hardened composite cover and cybernetic plating.",
      "二条の電磁誘導レールにより複合装甲や遮蔽物を貫通する、荒坂の次世代テック・ピストル。"
    ),
    overview: pair(
      "The JKE-X2 Kenshin integrates dual recessed copper-alloy induction rails inside an angular matte carbon slide. Charged capacitor bursts propel hyper-dense projectiles straight through reinforced concrete partitions and heavy tactical subdermal armor.",
      "JKE-X2「謙信」は、精密加工された二条の銅合金電磁誘導レールを内蔵した戦術テック・ピストルです。高密度コンデンサ蓄電による電磁加速射出により、強化コンクリート隔壁や重装甲皮下アーマーを容易に貫通いたします。"
    ),
    features: [
      [
        pair("Dual Copper Induction Rails", "二条銅製電磁誘導レール"),
        pair(
          "Twin parallel accelerator rails synchronize magnetic pulse timing for lethal muzzle velocity.",
          "上下二条の誘導レールが磁場パルスを精密同調させ、極限の初速と直進安定性を実現いたします。"
        ),
      ],
      [
        pair("Barrier Penetration Discharge", "隔壁貫通チャージ射撃"),
        pair(
          "Full-capacitor charge cycles punch through cover walls flagged by squad Kiroshi/Arasaka threat optics.",
          "フルチャージ時には味方光学索敵と連動し、隔壁越しの敵性目標を的確に無力化いたします。"
        ),
      ],
      [
        pair("Capacitor Heat-Dissipation Slide", "蓄電熱分散スライド"),
        pair(
          "Milled titanium vents strip thermal energy from the rails immediately after discharge.",
          "チタン製放熱スリットにより、電磁射撃直後のレール発熱を瞬時に排出いたします。"
        ),
      ],
    ],
    specs: [
      [pair("Designation", "型式"), pair("JKE-X2 Kenshin", "JKE-X2 謙信")],
      [pair("Class", "兵器分類"), pair("Electromagnetic Tech Pistol", "電磁テック・ピストル")],
      [pair("Division", "担当部門"), pair("Security & Defense", "警備・防衛部門")],
      [pair("Propulsion", "加速機構"), pair("Twin Copper Induction Rails", "二条銅製電磁レール")],
      [pair("Fire Mode", "射撃様式"), pair("Burst / Charged Penetrator", "連射 / 蓄電貫通射撃")],
      [pair("Slide Material", "遊底材質"), pair("Carbon Steel & Titanium Venting", "炭素鋼・チタン放熱構造")],
      [pair("Origin", "製造拠点"), pair("Tokyo Experimental Ballistics", "東京特殊弾道研究所")],
      [pair("Export Tier", "供給区分"), pair("Counterintel & Heavy Security", "防諜部・重警備部隊限定")],
    ],
    note: pair(
      "High-capacitance rail discharge modules require certified Arasaka armorer inspection every 500 cycles.",
      "高容量コンデンサおよび電磁レール機構は、500射撃周期ごとに認定整備官の点検を要します。"
    ),
    contextTitle: pair("When smart locks are jammed, physics prevails.", "電波妨害下でも揺るがぬ物理法則の勝利。"),
    context: pair(
      "Engineered as a hard-kill counterpart to smart-link systems, Kenshin guarantees decisive lethality inside hardened corporate vaults.",
      "スマート誘導が遮断された強固な電子防衛空間においても、「謙信」の電磁運動エネルギーは確実な制圧力を保証いたします。"
    ),
    related: ["masamune", "yukimura", "shingen", "cyberdeck"],
  },
];

export const heritageSystems = [
  {
    code: "HERITAGE / SMG",
    name: pair("Minami 10", "ミナミ 10"),
    era: pair("Classic Production Era", "初期量産時代"),
    summary: pair(
      "Standard corporate defense submachine gun of the early 21st century whose polymer modularity laid the foundation for the Shingen family.",
      "21世紀初頭の荒坂企業警備を支えた制式短機関銃。その樹脂モジュラー思想は後の「信玄」へと受け継がれました。"
    ),
  },
  {
    code: "ARMOR / ASSISTED",
    name: pair("Neo Guardian", "ネオ・ガーディアン"),
    era: pair("Unification Era", "統一戦争期仕様"),
    summary: pair(
      "Heavy assisted combat power armor deployed for high-threat compound fortification and maritime boarding operations.",
      "重要拠点防衛および海上強襲制圧のために開発された、高耐久パワード・コンバットアーマー。"
    ),
  },
  {
    code: "ARMOR / HEAVY",
    name: pair("Shin DaiOni", "新・大鬼"),
    era: pair("Special Battalion Reserve", "特務大隊予備戦力"),
    summary: pair(
      "Full-conversion heavy assisted power armor engineered strictly for extreme armored suppression under direct Group Secretariat release.",
      "グループ秘書室の直接承認下でのみ出動する、極限制圧用・重装甲パワードアーマー。"
    ),
  },
];

const page = (
  id,
  route,
  section,
  template,
  title,
  titleJa,
  description,
  descriptionJa,
  image,
  parent = null,
  cardTitle = null,
  cardTitleJa = null,
  cardEyebrow = null,
  cardEyebrowJa = null
) => ({
  id,
  route,
  section,
  template,
  title: pair(title, titleJa),
  description: pair(description, descriptionJa),
  image,
  parent,
  cardTitle: pair(cardTitle || title.split("|")[0].trim(), cardTitleJa || titleJa.split("|")[0].trim()),
  cardEyebrow: pair(cardEyebrow || `ARASAKA / ${section.toUpperCase()}`, cardEyebrowJa || "荒坂株式会社"),
});

export const pages = [
  page(
    "home",
    "/",
    "home",
    "home",
    "Arasaka Corporation | Order Endures",
    "荒坂株式会社 | 秩序は、永続する。",
    "An independent design-fiction portrait of Arasaka Corporation after 2077: global security, banking, Secure Your Soul, and Relic technology.",
    "2077年以降の荒坂株式会社を描く独立デザインフィクション。世界規模の警備、銀行、魂の継承、Relic技術。",
    "tokyo-central",
    null,
    "Order Endures.",
    "秩序は、永続する。",
    "ARASAKA CORPORATION // RESTORATION YEAR 1",
    "荒坂株式会社 // 再興元年"
  ),
  page(
    "businesses",
    "/businesses/",
    "businesses",
    "businesses",
    "Divisions | Arasaka Corporation",
    "事業部門 | 荒坂株式会社",
    "Explore Arasaka Security & Defense, Arasaka Bank & Capital, and Bio-Neural & Advanced Technology.",
    "荒坂の警備・防衛、銀行・資本、生体神経・先端技術の各中核部門をご案内いたします。",
    "tokyo-concourse",
    null,
    "Three Divisions. One Command.",
    "三つの柱。一つの指令。",
    "ARASAKA // GROUP DIVISIONS",
    "荒坂 // 事業部門一覧"
  ),
  ...businesses.map(b =>
    page(
      b.id,
      `/businesses/${b.id}/`,
      "businesses",
      "business",
      `${b.name.en} | Arasaka Corporation`,
      `${b.name.ja} | 荒坂株式会社`,
      b.summary.en,
      b.summary.ja,
      b.image,
      "businesses",
      b.name.en,
      b.name.ja,
      `ARASAKA // ${b.code}`,
      `荒坂 // ${b.name.ja}`
    )
  ),
  page(
    "products",
    "/products/",
    "products",
    "products",
    "Platforms & Armaments | Arasaka Catalog",
    "プラットフォーム・兵器製品 | 荒坂カタログ",
    "Inspect Relic 2.0, Mikoshi, Mk.5 Shadow Cyberdeck, Mantis Blades, TKI-20 Shingen, HJKE-11 Yukimura, HJSH-18 Masamune, and JKE-X2 Kenshin.",
    "Relic 2.0、神輿、Mk.5シャドウ、マンティス・ブレード、TKI-20信玄、HJKE-11幸村、HJSH-18正宗、JKE-X2謙信をご案内いたします。",
    "relic-window",
    null,
    "Systems & Armaments Catalog",
    "先端基盤・制式兵器一覧",
    "ARASAKA // PLATFORMS & HARDWARE",
    "荒坂 // 製品カタログ"
  ),
  ...products.map(p =>
    page(
      p.id,
      `/products/${p.id}/`,
      "products",
      "product",
      `${p.name.en} | Arasaka ${p.category.en}`,
      `${p.name.ja} | 荒坂 ${p.category.ja}`,
      p.summary.en,
      p.summary.ja,
      p.image,
      "products",
      p.name.en,
      p.name.ja,
      `ARASAKA // ${p.code}`,
      `荒坂 // ${p.code}`
    )
  ),
  page(
    "research",
    "/research/",
    "research",
    "research",
    "Bio-Neural Research & Continuity | Arasaka",
    "生体神経・人格継承研究 | 荒坂株式会社",
    "Arasaka research across lossless neural sampling, Mikoshi engram vaults, cybernetic integration, and counter-ICE computation.",
    "無損失神経符号化、神輿エングラム格納基盤、生体義体統合、対侵入防御計算に関する荒坂の先端研究。",
    "photonics",
    null,
    "Bio-Neural Research",
    "生体神経・継承研究",
    "ARASAKA // APPLIED RESEARCH",
    "荒坂 // 研究開発"
  ),
  page(
    "engram-technology",
    "/research/engram-technology/",
    "research",
    "engram",
    "Secure Your Soul & Engram Architecture | Arasaka",
    "魂の継承とエングラム基盤設計 | 荒坂株式会社",
    "Explore the three-stage continuity architecture linking Neural Capture, Mikoshi Sovereign Containment, and Relic 2.0 interfacing.",
    "神経記録採取、神輿格納基盤、Relic 2.0接続の三段階で構成される「魂の継承」技術体系。",
    "westbound",
    "research",
    "Secure Your Soul Architecture",
    "「魂の継承」基盤設計",
    "ARASAKA // CONTINUITY ARCHITECTURE",
    "荒坂 // 魂の継承プログラム"
  ),
  page(
    "company",
    "/company/",
    "company",
    "company",
    "Company & Chairman's Address | Arasaka Corporation",
    "企業情報・会長挨拶 | 荒坂株式会社",
    "Chairman Saburo Arasaka's Restoration Year 1 address, imperial corporate heritage since 1915, and unified conglomerate governance.",
    "荒坂三郎会長による再興元年挨拶、1915年創業の沿革、ならびに復興期グループの統治体制。",
    "hero-monolith",
    null,
    "Chairman's Address & Heritage",
    "会長挨拶・沿革",
    "ARASAKA // TOKYO HEADQUARTERS",
    "荒坂 // 企業情報"
  ),
  page(
    "organization",
    "/company/organization/",
    "company",
    "organization",
    "Organization & Authority Directory | Arasaka",
    "組織図・権限体系 | 荒坂株式会社",
    "Explore the six institutional offices governing asset schedules, construct custody, perimeter access, and loyalty audits across Arasaka.",
    "資産台帳、構築体保管、施設入構、適格監査を分担統括する荒坂の六つの基幹部門と決裁体系。",
    "tokyo-concourse",
    "company",
    "Organization & Authority",
    "組織と決裁権限",
    "ARASAKA // GROUP SECRETARIAT",
    "荒坂 // 組織・権限体系"
  ),
  page(
    "newsroom",
    "/company/newsroom/",
    "company",
    "newsroom",
    "Group News | Arasaka Corporation",
    "グループニュース | 荒坂株式会社",
    "Restoration Year 1 announcements: Chairman's return, Night City annex completion, Kujira Pacific deployment, and Orbital Campus.",
    "再興元年の公式発表：会長復帰宣言、ナイトシティ拠点移行完了、空母「鯨」太平洋展開、軌道施設稼働。",
    "kujira-carrier",
    "company",
    "Group News",
    "公式発表・再興元年概況",
    "ARASAKA // RESTORATION YEAR 1 DISPATCHES",
    "荒坂 // 公式広報"
  ),
  page(
    "operations",
    "/operations/",
    "operations",
    "operations",
    "Global Operations & Command Network | Arasaka",
    "グローバル拠点・統合司令網 | 荒坂株式会社",
    "Interactive command directory spanning Tokyo HQ, Night City Waterfront, Osaka Foundry, Frankfurt Bank, Kujira Fleet, and Orbital Node-01.",
    "東京本社、ナイトシティ臨海拠点、大阪工場、フランクフルト支店、空母「鯨」、低軌道ノード01を結ぶ世界拠点網。",
    "orbital-campus",
    null,
    "Global Command Network",
    "グローバル統括拠点網",
    "ARASAKA // GLOBAL OPERATIONS",
    "荒坂 // 世界拠点"
  ),
  ...networkProfiles
    .filter(p => p.id !== "organization")
    .map(p =>
      page(
        p.id,
        p.route,
        p.section,
        "facility",
        `${p.name.en} | Arasaka Global Operations`,
        `${p.name.ja} | 荒坂 グローバル拠点`,
        p.summary.en,
        p.summary.ja,
        p.image,
        p.parent,
        p.name.en,
        p.name.ja,
        `ARASAKA // ${p.code}`,
        `荒坂 // ${p.name.ja}`
      )
    ),
  page(
    "archive",
    "/archive/",
    "archive",
    "archive",
    "Institutional Archive: Classified Records | Arasaka",
    "極秘文書アーカイブ | 荒坂 文書管理室",
    "Internal circulation records across three chronologies: NC-0417 Continuity, NC-1102 Regional Transition, and NC-1189 Loyalty Review.",
    "社外秘内部記録アーカイブ：案件NC-0417（継承）、NC-1102（地域移行）、NC-1189（再興期適格審査）。",
    "counterintel-office",
    null,
    "Records Office Archive",
    "社外秘文書アーカイブ",
    "ARASAKA // RECORDS OFFICE [CONFIDENTIAL]",
    "荒坂 // 文書管理室【社外秘】"
  ),
  ...dossiers.map(d =>
    page(
      d.id,
      `/archive/${d.id}/`,
      "archive",
      "dossier",
      `${d.name.en} | NC-0417 | Arasaka Records Office`,
      `${d.name.ja} | NC-0417 | 荒坂 文書管理室`,
      `Internal record ${d.code}: ${d.summary.en}`,
      `内部記録 ${d.code}：${d.summary.ja}`,
      d.image,
      "archive",
      `${d.code} — ${d.name.en}`,
      `${d.code} — ${d.name.ja}`,
      `RESTRICTED // NC-0417 // DAY +${d.day}`,
      `社外秘 // NC-0417 // 第${d.day}日`
    )
  ),
  ...networkRecords.map(d =>
    page(
      d.id,
      `/archive/${d.id}/`,
      "archive",
      "dossier",
      `${d.name.en} | NC-1102 | Arasaka Records Office`,
      `${d.name.ja} | NC-1102 | 荒坂 文書管理室`,
      `Internal record ${d.code}: ${d.summary.en}`,
      `内部記録 ${d.code}：${d.summary.ja}`,
      d.image,
      "archive",
      `${d.code} — ${d.name.en}`,
      `${d.code} — ${d.name.ja}`,
      `RESTRICTED // NC-1102 // DAY +${d.day}`,
      `社外秘 // NC-1102 // 第${d.day}日`
    )
  ),
  ...loyaltyRecords.map(d =>
    page(
      d.id,
      `/archive/${d.id}/`,
      "archive",
      "dossier",
      `${d.name.en} | NC-1189 | Arasaka Records Office`,
      `${d.name.ja} | NC-1189 | 荒坂 文書管理室`,
      `Internal record ${d.code}: ${d.summary.en}`,
      `内部記録 ${d.code}：${d.summary.ja}`,
      d.image,
      "archive",
      `${d.code} — ${d.name.en}`,
      `${d.code} — ${d.name.ja}`,
      `RESTRICTED // NC-1189 // DAY +${d.day}`,
      `社外秘 // NC-1189 // 第${d.day}日`
    )
  ),
  page(
    "about",
    "/about/",
    "about",
    "about",
    "About This Project & Provenance | Arasaka Design Fiction",
    "本プロジェクトについて・出典 | アラサカ デザインフィクション",
    "Project provenance, creative attribution, rights boundaries, and source documentation for this independent Cyberpunk 2077 web experiment.",
    "本デザインフィクションの制作趣旨、権利表記、出典一覧、および創作上の設定区分について。",
    "hero-monolith",
    null,
    "About & Provenance",
    "制作背景と出典表記",
    "GEOFF WOO // DESIGN FICTION COLOPHON",
    "制作表記・出典"
  ),
];

export const label = id =>
  ({
    home: pair("Home", "ホーム"),
    businesses: pair("Divisions", "事業部門"),
    products: pair("Products", "製品"),
    research: pair("Research", "先端研究"),
    company: pair("Company", "企業情報"),
    operations: pair("Global Operations", "世界拠点"),
    "engram-technology": pair("Secure Your Soul", "魂の継承"),
    newsroom: pair("Newsroom", "公式発表"),
    archive: pair("Archive", "文書室"),
    about: pair("About & Provenance", "出典・制作情報"),
  }[id] ||
  businesses.find(b => b.id === id)?.name ||
  products.find(p => p.id === id)?.name ||
  dossiers.find(d => d.id === id)?.name ||
  networkProfiles.find(p => p.id === id)?.name ||
  networkRecords.find(d => d.id === id)?.name ||
  loyaltyRecords.find(d => d.id === id)?.name);

export const retiredRoutes = {
  "/contact/": "/operations/",
  "/industries/": "/businesses/",
  "/products/securenet/": "/businesses/security/",
  "/products/perimeter/": "/businesses/security/",
  "/products/custody/": "/businesses/banking/",
  "/products/soulkiller/": "/research/engram-technology/",
};
