/* =====================================================================
   data.js — Content source for the site (bilingual).
   The dynamic sections (About, Publications, Grants ... Contact) are
   rendered from the SITE object below by app.js. The hero identity
   (name, tagline, roles) is static bilingual HTML in index.html so it
   shows even with JavaScript disabled; SITE.name is reused by app.js
   for the localized portrait alt text. To change the hero name/roles,
   edit index.html; everything else lives here.
   All factual content is taken from the owner's CV.
   ===================================================================== */

const SITE = {
  /* ---- Basic identity (name also used for the portrait alt) ----- */
  name:   { en: "Wanqiang Wu", zh: "吴万强" },

  /* ---- Quick links (hero buttons) ------------------------------- */
  links: {
    email:   "wuwq63@mail.sysu.edu.cn",
    email2:  "aiden.wwq@icloud.com",
    scholar: "https://scholar.google.com/citations?user=SM5BpEcAAAAJ",
    orcid:   "https://orcid.org/0000-0002-3199-6934",
    cvEn:    "assets/CV_Wanqiang_Wu.pdf",
    cvZh:    "assets/CV_Wu_Wanqiang_zh.pdf",
  },

  /* ---- At-a-glance metrics -------------------------------------- */
  metrics: [
    { value: "12",  label: { en: "peer-reviewed articles", zh: "篇同行评审论文" } },
    { value: "10",  label: { en: "SSCI-indexed", zh: "篇 SSCI 收录" } },
    { value: "132", label: { en: "citations", zh: "次被引" } },
    { value: "3",   label: { en: "grants as PI", zh: "项主持课题" } },
  ],
  metricsNote: {
    en: "Citations: Google Scholar 90 + CNKI 38 (updated November 2026).",
    zh: "被引统计 Google Scholar 90 + 知网 38（2026 年 11 月更新）。",
  },

  /* ---- About ---------------------------------------------------- */
  about: {
    en: [
      "Wanqiang Wu is a Yat-sen Postdoctoral Fellow at Sun Yat-sen University, a Visiting Associate Professor at Xinjiang University of Political Science and Law, and a licensed attorney in Mainland China. His research sits at the intersection of criminal procedure, the Chinese legal system, and the use of artificial intelligence in criminal justice, with a sustained commitment to empirical legal methods.",
      "He holds a Ph.D. in Criminal Procedure Law (Cum Laude) from the KoGuan School of Law, Shanghai Jiao Tong University, where he was supervised by Prof. Xifen Lin and wrote his dissertation on the digital transformation of criminal procuratorial work in China. He previously earned an LL.M. in Arbitration and Dispute Resolution from City University of Hong Kong and an LL.B. from Chongqing University School of Law, where he studied under Prof. Zhengfa Zi. He was a visiting researcher at Cornell Law School in 2023&ndash;2024, hosted by Prof. Yun-Chien Chang, and is a Digital Humanism Junior Visiting Fellow at the Institute for Human Sciences (IWM) in Vienna from September to November 2026.",
      "His work has appeared in journals including <i>Behavioral Sciences &amp; the Law</i>, <i>Modern China</i>, <i>Crime, Law and Social Change</i>, the <i>International Review of Economics and Finance</i>, and the <i>International Journal of Law, Crime and Justice</i>, and has been cited in venues such as <i>World Politics</i>, the <i>Berkeley Technology Law Journal</i>, <i>The British Journal of Criminology</i>, <i>Computer Law &amp; Security Review</i>, <i>Minds and Machines</i>, <i>Asian Journal of Criminology</i>, and <i>China Legal Science</i>.",
    ],
    zh: [
      "吴万强，中山大学法学院逸仙博士后、新疆政法学院讲席副教授，中国大陆执业律师。研究领域聚焦刑事诉讼法、法律与科技以及人工智能在刑事司法中的应用，长期坚持法律实证研究方法。",
      "他于上海交通大学凯原法学院获诉讼法学博士学位，系优秀毕业生，师从林喜芬教授，博士论文题为《检察机关刑事检察业务的数字化改革研究》。此前，他在香港城市大学法学院取得仲裁及争议解决法学硕士学位，在重庆大学法学院完成本科学业，师从自正法教授。2023&ndash;2024 年，他以联合培养博士身份赴康奈尔大学法学院访问研究，合作导师为张永健教授；2026 年 9&ndash;11 月，任维也纳人文科学研究所（IWM）数字人文主义青年访问研究员。",
      "其研究成果发表于 <i>Behavioral Sciences &amp; the Law</i>、<i>Modern China</i>、<i>Crime, Law and Social Change</i>、<i>International Review of Economics and Finance</i>、<i>International Journal of Law, Crime and Justice</i> 等期刊，并被《中国法学》、<i>World Politics</i>、<i>Berkeley Technology Law Journal</i>、<i>The British Journal of Criminology</i>、<i>Computer Law &amp; Security Review</i>、<i>Minds and Machines</i>、<i>Asian Journal of Criminology</i> 等刊物引用。",
    ],
  },

  /* ---- News timeline -------------------------------------------- *
   * date: "YYYY.MM" when the month is documented in the CV, "YYYY"
   * otherwise. Newest first. Rendered as [date] + one line.          */
  news: [
    { date: "2026.11",
      en: "Elected Committee Member of the Computational Law Branch of the China Computer Federation (CCF).",
      zh: "当选中国计算机学会（CCF）计算法学分会委员。" },
    { date: "2026.10",
      en: "Appointed to the inaugural Youth Editorial Board of <i>Science and Technology Management Research</i> (2026&ndash;2028).",
      zh: "受聘为《科技管理研究》首届青年编委（2026&ndash;2028）。" },
    { date: "2026.10",
      en: "Awarded a National Social Science Fund of China Youth Project (26CFX083) as Principal Investigator, on decision biases in criminal prosecution under human&ndash;machine collaboration.",
      zh: "主持国家社会科学基金青年项目（26CFX083）“人机协同下刑事检察决策偏误的生成逻辑与抑制路径研究”。" },
    { date: "2026.09",
      en: "One paper published in <i>International Journal of Law, Crime and Justice</i> (SSCI Law Q1), on relational responsibility and the sealing of minor criminal records.",
      zh: "论文发表于 <i>International Journal of Law, Crime and Justice</i>（SSCI 法学 Q1），主题为关系性责任与轻罪记录封存。" },
    { date: "2026.09",
      en: "Joined the Institute for Human Sciences (IWM), Vienna, as a Digital Humanism Junior Visiting Fellow (Sep&ndash;Nov 2026).",
      zh: "赴维也纳人文科学研究所（IWM）任数字人文主义青年访问研究员（2026 年 9&ndash;11 月）。" },
    { date: "2026.08",
      en: "Appointed to the inaugural Youth Editorial Board of the <i>Journal of Zhejiang Gongshang University</i> (2026&ndash;2029).",
      zh: "受聘为《浙江工商大学学报》首届青年编委（2026&ndash;2029）。" },
    { date: "2026.06",
      en: "One paper published in <i>Behavioral Sciences &amp; the Law</i> (SSCI Law Q1), on front-end governance of juvenile cybercrime.",
      zh: "论文发表于 <i>Behavioral Sciences &amp; the Law</i>（SSCI 法学 Q1），主题为未成年人网络犯罪的前端治理。" },
    { date: "2026.05",
      en: "Started as Principal Investigator on a Shanghai Center for Japan Studies project on cryptocurrency-crime governance in Japan.",
      zh: "主持上海日本研究交流中心委托课题，研究日本虚拟货币犯罪的司法治理机制。" },
    { date: "2026.03",
      en: "Two papers published: <i>Sage Open</i> (parole practices) and <i>Policing: A Journal of Policy and Practice</i> (prosecutor&ndash;police interaction).",
      zh: "两篇论文发表：<i>Sage Open</i>（假释实践）与 <i>Policing: A Journal of Policy and Practice</i>（检警互动机制）。" },
    { date: "2026.02",
      en: "Began a Visiting Associate Professorship at Xinjiang University of Political Science and Law (2026&ndash;2028).",
      zh: "出任新疆政法学院讲席副教授（2026&ndash;2028）。" },
    { date: "2026",
      en: "Awarded the Postdoctoral Fellowship Program (Grade C) of the China Postdoctoral Science Foundation, a national competitive fellowship.",
      zh: "获中国博士后科学基金博士后创新人才支持计划（C 档，全国竞争性资助）。" },
    { date: "2026",
      en: "Received the 7th Chen Guangzhong Outstanding Doctoral Dissertation Award in Procedural Law.",
      zh: "获第七届陈光中诉讼法学优秀博士学位论文奖。" },
    { date: "2026",
      en: "Awarded a Guangdong Provincial Philosophy and Social Sciences Project (Youth, GD26YFX17) as Principal Investigator.",
      zh: "主持广东省哲学社会科学规划青年项目（GD26YFX17）。" },
    { date: "2025.08",
      en: "Joined Sun Yat-sen University Law School as a Yat-sen Postdoctoral Fellow.",
      zh: "入职中山大学法学院，任逸仙博士后。" },
    { date: "2025.06",
      en: "Received the Ph.D. in Criminal Procedure Law from Shanghai Jiao Tong University, with the Outstanding Graduate Award.",
      zh: "获上海交通大学法学博士学位（诉讼法学），并获评优秀毕业生。" },
    { date: "2025.06",
      en: "One paper published in the <i>International Journal of Law, Crime and Justice</i> (SSCI Law Q1), on AI in criminal proceedings.",
      zh: "论文发表于 <i>International Journal of Law, Crime and Justice</i>（SSCI 法学 Q1），主题为刑事程序中的人工智能应用。" },
    { date: "2025.04",
      en: "One paper published in <i>Crime, Law and Social Change</i>, measuring the economic impact of organized crime.",
      zh: "论文发表于 <i>Crime, Law and Social Change</i>，测量有组织犯罪的经济影响。" },
  ],

  /* ---- Research interests --------------------------------------- */
  research: {
    intro: {
      en: "I study how China&rsquo;s criminal justice institutions change, and how those changes can be measured. Recurring threads are the expanding role of the procuratorate, the turn to data and AI in adjudication, and what both mean for fairness and rights.",
      zh: "我关注中国刑事司法制度如何变迁，以及如何对这些变迁加以测量。贯穿其中的主线是检察权的扩张、裁判中的数据与人工智能转向，以及二者对公正与权利的影响。",
    },
    areas: [
      { en: "AI &amp; Criminal Justice", zh: "人工智能与刑事司法",
        dEn: "How courts and procuratorates deploy artificial intelligence, and what algorithmic adjudication means for access to justice and due process.",
        dZh: "法院与检察机关如何部署人工智能，以及算法裁判对司法可及性与正当程序的意义。" },
      { en: "The Chinese Procuratorate", zh: "中国检察制度",
        dEn: "The expansion of procuratorial power within and beyond criminal justice, and reforms to case-quality assessment and supervision.",
        dZh: "检察权在刑事司法内外的扩张，以及案件质量评价与法律监督的制度变革。" },
      { en: "Empirical Legal Studies", zh: "法律实证研究",
        dEn: "Quantitative and case-based methods for measuring institutional behaviour, from organized-crime crackdowns to environmental public-interest litigation.",
        dZh: "以定量与案例方法测量制度行为，议题涵盖扫黑除恶到环境公益诉讼。" },
      { en: "Law and Society", zh: "法律与社会",
        dEn: "Criminal procedure read against its social and economic context, including legal transplantation and corporate compliance in China.",
        dZh: "将刑事诉讼置于社会与经济语境中考察，涵盖法律移植与中国企业合规。" },
    ],
  },

  /* ---- Publications --------------------------------------------- *
   * role badge is bilingual. "lead" highlights the entry.
   * Wu's name in the authors string is wrapped in <b>...</b>.        */
  publications: [
    { year: 2026, date: { en: "Forthcoming", zh: "已录用" },
      authors: "Chan, P. C. H., &amp; <b>Wu, W.</b>",
      title: "Does Greenwashing Predict Penalties? Evidence from Chinese Listed Companies&rsquo; Environmental Disclosures",
      venue: "Fordham Environmental Law Review", detail: "Vol. 38 (forthcoming)",
      badges: ["Law review"],
      role: { en: "Second author", zh: "第二作者" } },

    { year: 2026, date: { en: "Dec 2026", zh: "2026 年 12 月" },
      authors: "Wang, Z., &amp; <b>Wu, W.</b>",
      title: "Beyond the Liberal Legal Subject: Relational Responsibility, Relational Autonomy, and the Sealing of Minor Criminal Records in China",
      venue: "International Journal of Law, Crime and Justice", detail: "87: 100904",
      badges: ["SSCI · Law Q1", "Top 19%"],
      role: { en: "Corresponding author", zh: "通讯作者" },
      url: "https://doi.org/10.1016/j.ijlcj.2026.100904",
      pdf: "assets/papers/ijlcj-2026-beyond-liberal-legal-subject-sealing-minor-records.pdf" },

    { year: 2026, date: { en: "Jun 2026", zh: "2026 年 6 月" },
      authors: "Zi, Z., Yuan, Z., Zhang, S., &amp; <b>Wu, W.</b>",
      title: "Front-End Governance of Juvenile Cybercrime in China: Platform Accountability, Risk Mitigation, and Tri-Partite Collaboration",
      venue: "Behavioral Sciences &amp; the Law", detail: "44(5): 734&ndash;748",
      badges: ["SSCI · Law Q1", "Top 23%"], cites: 1,
      role: { en: "Corresponding author", zh: "通讯作者" },
      url: "https://doi.org/10.1002/bsl.70077",
      pdf: "assets/papers/bsl-2026-front-end-governance-juvenile-cybercrime.pdf" },

    { year: 2026, date: { en: "Mar 2026", zh: "2026 年 3 月" },
      authors: "Tun, X., Lin, R., Luo, T., &amp; <b>Wu, W.</b>",
      title: "Between Punishment and Reintegration: Empirical Reflections on Parole Practices in China",
      venue: "Sage Open", detail: "16(1): 21582440251414931",
      badges: ["SSCI · Q1", "Top 4%"], cites: 1,
      role: { en: "Corresponding author", zh: "通讯作者" },
      url: "https://doi.org/10.1177/21582440251414931",
      pdf: "assets/papers/sageopen-2026-between-punishment-and-reintegration.pdf" },

    { year: 2026, date: { en: "Mar 2026", zh: "2026 年 3 月" },
      authors: "Fang, S., <b>Wu, W.</b>, &amp; Lin, X.",
      title: "Controlling Investigation through Collaboration: An Empirical Study of China&rsquo;s New Prosecutor&ndash;Police Interaction Mechanism",
      venue: "Policing: A Journal of Policy and Practice", detail: "20: paag005",
      badges: ["SSCI · Q2", "Top 23%"],
      role: { en: "Second author", zh: "第二作者" },
      url: "https://doi.org/10.1093/police/paag005",
      pdf: "assets/papers/policing-2026-controlling-investigation.pdf" },

    { year: 2025, date: { en: "Jun 2025", zh: "2025 年 6 月" },
      authors: "<b>Wu, W.</b>, &amp; Lin, X.",
      title: "Access to Technology, Access to Justice: China&rsquo;s Artificial Intelligence Application in Criminal Proceedings",
      venue: "International Journal of Law, Crime and Justice", detail: "81: 100741",
      badges: ["SSCI · Law Q1", "Top 19%"], cites: 47,
      role: { en: "First author", zh: "第一作者" }, lead: true,
      url: "https://doi.org/10.1016/j.ijlcj.2025.100741",
      pdf: "assets/papers/ijlcj-2025-access-to-technology.pdf" },

    { year: 2025, date: { en: "Apr 2025", zh: "2025 年 4 月" },
      authors: "<b>Wu, W.</b>, Lan, H., Ma, Y., &amp; Lin, X.",
      title: "The Dark Hand of the Underworld: Measuring the Economic Impact of Organized Crime",
      venue: "Crime, Law and Social Change", detail: "83(1): Article 25",
      badges: ["SSCI · Q2", "Top 18%"], cites: 5,
      role: { en: "Co-first author", zh: "共同第一作者" },
      url: "https://doi.org/10.1007/s10611-025-10209-6",
      pdf: "assets/papers/clsc-2025-dark-hand-underworld.pdf" },

    { year: 2024, date: { en: "Nov 2024", zh: "2024 年 11 月" },
      authors: "<b>Wu, W.</b>, Chan, P. C. H., &amp; Lin, X.",
      title: "Urban Pollution Governance, Prosecutor-led Environmental Public Interest Litigation, and Regional Environmental Disparities in China: Evidence from 282 Cities",
      venue: "China: An International Journal", detail: "22(4): 73&ndash;95",
      badges: ["SSCI · Q2"], cites: 2,
      role: { en: "First author", zh: "第一作者" },
      url: "https://doi.org/10.56159/chn.2024.a945294",
      pdf: "assets/papers/caij-2024-urban-pollution-governance.pdf" },

    { year: 2024, date: { en: "Sep 2024", zh: "2024 年 9 月" },
      authors: "Lin, X., <b>Wu, W.</b>, Lan, H., &amp; Ma, Y.",
      title: "The Impact of Anti-organized Crime on Business Environment: Evidence from China&rsquo;s Anti-Mafia Campaign",
      venue: "International Review of Economics and Finance", detail: "95: 103435",
      badges: ["SSCI · Q1", "Top 11%"], cites: 6,
      role: { en: "Second author", zh: "第二作者" },
      url: "https://doi.org/10.1016/j.iref.2024.103435",
      pdf: "assets/papers/iref-2024-anti-organized-crime-business.pdf" },

    { year: 2024, date: { en: "Mar 2024", zh: "2024 年 3 月" },
      authors: "<b>Wu, W.</b>, &amp; Lin, X.",
      title: "Constrained Expansion: The Expansion of China&rsquo;s Procuratorial Power within and beyond Criminal Justice",
      venue: "Modern China", detail: "50(5): 568&ndash;606",
      badges: ["SSCI · Q2", "Top 5%"], cites: 10,
      role: { en: "First author", zh: "第一作者" }, lead: true,
      url: "https://doi.org/10.1177/00977004241232874",
      pdf: "assets/papers/modernchina-2024-constrained-power-expansion.pdf" },

    { year: 2024, date: { en: "Jun 2024", zh: "2024 年 6 月" },
      authors: "Chan, P. C. H., &amp; <b>Wu, W.</b>",
      title: "From &lsquo;Line Appraisal&rsquo; to &lsquo;Case-Process Ratio&rsquo;: Will the New Case Quality Assessment System Facilitate the Changing Role of the Chinese Prosecutor",
      venue: "Hong Kong Law Journal", detail: "54(1): 205&ndash;231",
      badges: ["SSCI · Q4"], cites: 4,
      role: { en: "Corresponding author", zh: "通讯作者" },
      url: "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=4808916",
      pdf: "assets/papers/hklj-2024-line-appraisal-case-process-ratio.pdf" },

    { year: 2022, date: { en: "Jul 2022", zh: "2022 年 7 月" },
      authors: "Lin, X., &amp; <b>Wu, W.</b>",
      title: "Something Lost, Something Gained: Changes in China&rsquo;s Procuratorate in Response to the Reform of the National Supervision System",
      venue: "China Law and Society Review", detail: "6(1): 79&ndash;110",
      badges: ["Scopus"], cites: 13,
      role: { en: "Co-corresponding author", zh: "共同通讯作者" },
      url: "https://doi.org/10.1163/25427466-07010002",
      pdf: "assets/papers/clsr-2022-something-lost-something-gained.pdf" },

    { year: 2020, date: { en: "Dec 2020", zh: "2020 年 12 月" },
      authors: "Zi, Z., &amp; <b>Wu, W.</b>",
      title: "The Evolutionary Logic and Normative Interpretation of the Rights of Defendants in Criminal <i>in Absentia</i> Proceedings",
      titleZh: "刑事缺席审判程序被告人权利的演进逻辑与规范阐释",
      venue: "China Journal of Applied Jurisprudence", venueZh: "中国应用法学", detail: "(6): 125&ndash;142",
      badges: ["CSSCI"], cites: 38,
      role: { en: "Second author", zh: "第二作者" },
      pdf: "assets/papers/cjal-2020-defendant-rights-in-absentia.pdf" },
  ],

  bookChapters: [],

  working: [],

  /* ---- Grants & projects ---------------------------------------- */
  grants: [
    { role: { en: "Principal Investigator", zh: "主持人" }, pi: true,
      title: { en: "The Generative Logic and Mitigation Pathways of Biases in Criminal Prosecutorial Decision-Making under Human-Machine Collaboration",
               zh: "人机协同下刑事检察决策偏误的生成逻辑与抑制路径研究" },
      org: { en: "National Social Science Fund of China (Youth Project, 26CFX083)",
             zh: "国家社会科学基金青年项目（26CFX083）" },
      period: "2026", status: { en: "Ongoing", zh: "在研" } },
    { role: { en: "Principal Investigator", zh: "主持人" }, pi: true,
      title: { en: "Research on Sentencing Systems from the Perspective of Digital Technology: Evidence from the Guangdong-Hong Kong-Macao Greater Bay Area",
               zh: "数字技术视角下的量刑制度研究——以粤港澳大湾区为例" },
      org: { en: "Guangdong Provincial Philosophy and Social Sciences Planning Project (Youth, GD26YFX17)",
             zh: "广东省哲学社会科学规划青年项目（GD26YFX17）" },
      period: "2026", status: { en: "Ongoing", zh: "在研" } },
    { role: { en: "Principal Investigator", zh: "主持人" }, pi: true,
      title: { en: "Research on the Judicial Governance Mechanism of Cryptocurrency Crimes in Japan",
               zh: "日本虚拟货币犯罪的司法治理机制研究" },
      org: { en: "Shanghai Center for Japan Studies (Shanghai Foreign Affairs Office)",
             zh: "上海日本研究交流中心（上海市外办主管）委托课题" },
      period: "2026.05&ndash;2026.12", status: { en: "Completed (Excellent)", zh: "优秀结项" } },
    { role: { en: "Core Member (Rank 10)", zh: "骨干成员（排名第 10）" },
      title: { en: "Research on Key Technologies and Equipment for Intelligent Adjudication of All Case Types",
               zh: "全案由智能裁判关键技术与装备研究" },
      org: { en: "National Key R&amp;D Program of China (2022YFC3340900)",
             zh: "国家重点研发计划（2022YFC3340900）" },
      period: "2022&ndash;2025", status: { en: "Completed", zh: "已结项" } },
    { role: { en: "Team Member (Rank 7)", zh: "课题组成员（排名第 7）" },
      title: { en: "Quantitative Assessment of Factors Influencing Prosecutorial Sentencing Decisions",
               zh: "检察机关量刑决策影响因素的量化评估研究" },
      org: { en: "National Social Science Fund of China (22BFX057)",
             zh: "国家社科基金一般项目（22BFX057）" },
      period: "2023&ndash;2024", status: { en: "Completed", zh: "已结项" } },
    { role: { en: "Team Member (Rank 3)", zh: "课题组成员（排名第 3）" },
      title: { en: "Application of Next-Generation AI Technologies in Criminal Justice: The Shanghai Model and Future Pathways",
               zh: "新一代人工智能技术的刑事司法应用：上海模式与未来发展路径" },
      org: { en: "Shanghai Science and Technology Innovation Action Plan, Soft Science Project (22692111900)",
             zh: "上海市科技创新行动计划软科学研究项目（22692111900）" },
      period: "2022&ndash;2023", status: { en: "Completed", zh: "已结项" } },
  ],

  /* ---- Talks ---------------------------------------------------- */
  talks: [
    { year: 2025, title: "Between Punishment and Reintegration: Empirical Reflections on Parole Practices in China",
      venue: { en: "Young Scholar Workshop: Empirical Legal Studies in the Sinophone Region, Cornell University, USA",
               zh: "华语区法律实证研究青年学者工作坊，康奈尔大学，美国" } },
    { year: 2025, title: "AI in China&rsquo;s Criminal Justice",
      venue: { en: "Smart Courts Workshop, University of Cologne, Germany",
               zh: "智慧法院工作坊，科隆大学，德国" } },
    { year: 2025, title: { en: "Data Security Protection in Digital Prosecution (Keynote)",
                           zh: "数字检察中的数据安全保护（主旨发言）" },
      venue: { en: "First Mingqin Rule of Law Forum, Anhui University, China",
               zh: "首届鸣磬法治论坛，安徽大学，中国" } },
    { year: 2024, title: "Access to Technology, Access to Justice: China&rsquo;s Artificial Intelligence Adjudication in Criminal Justice",
      venue: { en: "Asian Law and Society Association Annual Meeting, Sungkyunkwan University, South Korea",
               zh: "亚洲法社会学年会，成均馆大学，韩国" } },
    { year: 2024, title: "Constrained Expansion: The Expansion of China&rsquo;s Procuratorial Power Within and Beyond Criminal Justice",
      venue: { en: "Law and Society Association Annual Meeting, Denver, USA",
               zh: "美国法社会学年会，丹佛，美国" } },
    { year: 2023, title: "Something Borrowed and Something Created: The Transplantation of Criminal Corporate Compliance in China",
      venue: { en: "ALSA&ndash;HKCML Conference, City University of Hong Kong, China",
               zh: "ALSA&ndash;HKCML 会议，香港城市大学，中国" } },
  ],

  /* ---- Teaching ------------------------------------------------- */
  teaching: {
    note: { en: "Xinjiang University of Political Science and Law, 2026&ndash;2028.",
            zh: "新疆政法学院，2026&ndash;2028。" },
    courses: [
      { en: "Evidence Law", zh: "证据法" },
      { en: "Criminal Procedure Law", zh: "刑事诉讼法" },
    ],
  },

  /* ---- Experience & education timeline --------------------------- */
  timeline: [
    { kind: "exp", period: "2025 &ndash; present",
      role: { en: "Yat-sen Postdoctoral Fellow", zh: "逸仙博士后" },
      org:  { en: "Sun Yat-sen University, School of Law &middot; Guangzhou", zh: "中山大学法学院 &middot; 广州" },
      note: { en: "Supervisor: Prof. Jinjie Xie", zh: "合作导师 谢进杰教授" } },
    { kind: "exp", period: "2026 &ndash; 2028",
      role: { en: "Visiting Associate Professor", zh: "讲席副教授" },
      org:  { en: "Xinjiang University of Political Science and Law &middot; Tumxuk", zh: "新疆政法学院 &middot; 图木舒克" },
      note: { en: "Courses: Evidence Law; Criminal Procedure Law", zh: "讲授 证据法、刑事诉讼法" } },
    { kind: "exp", period: "2026",
      role: { en: "Digital Humanism Junior Visiting Fellow", zh: "数字人文主义青年访问研究员" },
      org:  { en: "Institute for Human Sciences (IWM) &middot; Vienna", zh: "维也纳人文科学研究所（IWM）&middot; 维也纳" },
      note: { en: "NETIAS member institute (Sep&ndash;Nov 2026)", zh: "欧洲高等研究院网络（NETIAS）成员机构（2026 年 9&ndash;11 月）" } },
    { kind: "exp", period: "2023 &ndash; 2024",
      role: { en: "Visiting Researcher", zh: "访问研究员" },
      org:  { en: "Cornell Law School &middot; Ithaca, NY", zh: "康奈尔大学法学院 &middot; 美国伊萨卡" },
      note: { en: "Advisor: Prof. Yun-Chien Chang", zh: "合作导师 张永健教授" } },
    { kind: "edu", period: "2021 &ndash; 2025",
      role: { en: "Ph.D. in Criminal Procedure Law (Cum Laude)", zh: "法学博士（诉讼法学，优秀毕业生）" },
      org:  { en: "Shanghai Jiao Tong University, KoGuan School of Law", zh: "上海交通大学凯原法学院" },
      note: { en: "Supervisor: Prof. Xifen Lin", zh: "导师 林喜芬教授" } },
    { kind: "edu", period: "2019 &ndash; 2020",
      role: { en: "LL.M. in Arbitration and Dispute Resolution", zh: "法学硕士（仲裁及争议解决）" },
      org:  { en: "City University of Hong Kong, School of Law", zh: "香港城市大学法学院" },
      note: { en: "Supervisor: Dr. Peter C. H. Chan", zh: "导师 Peter C. H. Chan" } },
    { kind: "edu", period: "2015 &ndash; 2019",
      role: { en: "LL.B. in Law", zh: "法学学士" },
      org:  { en: "Chongqing University, School of Law", zh: "重庆大学法学院" },
      note: { en: "Supervisor: Prof. Zhengfa Zi", zh: "导师 自正法教授" } },
  ],

  /* ---- Honors --------------------------------------------------- */
  honors: [
    { year: "2026", en: "Postdoctoral Fellowship Program (Grade C), China Postdoctoral Science Foundation &mdash; national competitive fellowship (GZC20260357)", zh: "中国博士后科学基金博士后创新人才支持计划（C 档，全国竞争性资助，GZC20260357）" },
    { year: "2026", en: "Chen Guangzhong Outstanding Doctoral Dissertation Award in Procedural Law (7th edition)", zh: "第七届陈光中诉讼法学优秀博士学位论文奖" },
    { year: "2025", en: "Outstanding Graduate Award, Shanghai Jiao Tong University", zh: "上海交通大学优秀毕业生" },
    { year: "2024", en: "China-U.S. Scholars Program Grant for Conference Participation", zh: "中美学者项目会议资助奖金" },
    { year: "2023", en: "China Scholarship Council Fund (Joint-PhD Program)", zh: "国家建设高水平大学公派研究生项目奖学金" },
    { year: "2021&ndash;25", en: "Chinese Government Scholarship for Graduate Students", zh: "研究生国家奖学金" },
  ],

  /* ---- Service -------------------------------------------------- */
  service: {
    editorial: [
      { en: "Youth Editorial Board Member, <i>Journal of Zhejiang Gongshang University</i> (inaugural board, 2026&ndash;2029), <i>Science and Technology Management Research</i> (inaugural board, 2026&ndash;2028), and <i>Law, Ethics &amp; Technology</i> (2025&ndash;2028)", zh: "青年编委，《浙江工商大学学报》（首届，2026&ndash;2029）、《科技管理研究》（首届，2026&ndash;2028）、<i>Law, Ethics &amp; Technology</i>（2025&ndash;2028）" },
    ],
    reviewing: {
      en: "Peer reviewer for <i>Law and Society Review</i>, <i>The Chinese Journal of Comparative Law</i>, <i>Applied Economics Letters</i>, <i>Journal of Contemporary Asia</i>, <i>China Information</i>, <i>International Journal of Law, Crime and Justice</i>, <i>Law, Probability and Risk</i>, <i>Humanities &amp; Social Sciences Communications</i>, <i>Frontiers in Psychology</i>, <i>Journal of Knowledge Economy</i>, <i>Journal of Global Information Management</i>, <i>Frontiers in Public Health</i>, <i>Frontiers in Environmental Science</i>, <i>Frontiers in Big Data</i>, <i>Frontiers in Artificial Intelligence</i>, <i>Frontiers in Human Dynamics</i>, <i>Social Sciences &amp; Humanities Open</i>, <i>The Journal of Criminal Law</i>, <i>Law, Ethics and Technology</i>, and <i>Sun Yat-sen University Law Review</i>.",
      zh: "担任 <i>Law and Society Review</i>（SSCI Q1）、<i>The Chinese Journal of Comparative Law</i>（ESCI Q2）、<i>Applied Economics Letters</i>（SSCI Q3）、<i>Journal of Contemporary Asia</i>（SSCI Q1）、<i>China Information</i>（SSCI Q1）、<i>International Journal of Law, Crime and Justice</i>（SSCI Q1）、<i>Law, Probability and Risk</i>（SSCI Q1）、<i>Humanities &amp; Social Sciences Communications</i>（SSCI Q1）、<i>Frontiers in Psychology</i>（SSCI Q1）、<i>Journal of Knowledge Economy</i>（SSCI Q1）、<i>Journal of Global Information Management</i>（SSCI Q1）、<i>Frontiers in Public Health</i>（SSCI Q1）、<i>Frontiers in Environmental Science</i>（SCIE Q1）、<i>Frontiers in Big Data</i>（ESCI Q2）、<i>Frontiers in Artificial Intelligence</i>（ESCI Q1）、<i>Frontiers in Human Dynamics</i>（ESCI）、<i>Social Sciences &amp; Humanities Open</i>（Scopus）、<i>The Journal of Criminal Law</i>（Scopus）、<i>Law, Ethics and Technology</i>（Scopus）、《中山大学法律评论》（CSSCI 集刊）外审专家。",
    },
    memberships: {
      en: "Committee Member, Computational Law Branch, China Computer Federation (CCF) (2026&ndash;present). Member of the American Law and Society Association, the Asian Law and Society Association, the British Society of Legal Scholars, and the European China Law Studies Association.",
      zh: "中国计算机学会（CCF）计算法学分会委员（2026 年至今）；美国法社会学协会、亚洲法社会协会、英国法律学者协会、欧洲中国法协会会员。",
    },
    practice: [
      { en: "Senior Partner, Sichuan Ssanmu Law Firm (2021&ndash;present)", zh: "四川省三目律师事务所高级合伙人（2021 年至今）" },
      { en: "Legal Advisor (Fifth Term), Deyang Municipal Party Committee &amp; Municipal People&rsquo;s Government (2026&ndash;2028)", zh: "德阳市委、市政府法律顾问（第五届，2026&ndash;2028）" },
      { en: "Deputy Director, Foreign-Related Legal Affairs Committee, Deyang Lawyers Association (2026&ndash;present)", zh: "德阳市律师协会涉外委员会副主任委员（2026 年至今）" },
      { en: "Reserve Talent for Foreign-Related Lawyers, Sichuan Province (2025&ndash;present)", zh: "四川省涉外律师后备人才（2025 年至今）" },
    ],
  },

  /* ---- Footer --------------------------------------------------- */
  footerNote: {
    en: "Built as a static site. Content drawn from the author&rsquo;s curriculum vitae.",
    zh: "本站为纯静态页面，内容取自作者的学术简历。",
  },
};

/* ---- UI strings (chrome) ---------------------------------------- */
const I18N = {
  btn: {
    email: { en: "Email",        zh: "邮箱" },
    cvEn:  { en: "CV (English)", zh: "英文简历" },
    cvZh:  { en: "CV (中文)",    zh: "中文简历" },
  },
  // Accessible names for icon-only / stateful controls (updated on toggle).
  a11y: {
    switchLang:   { en: "Switch to Chinese",            zh: "切换到英文" },
    themeToDark:  { en: "Switch to dark mode",          zh: "切换到深色模式" },
    themeToLight: { en: "Switch to light mode",         zh: "切换到浅色模式" },
    openMenu:     { en: "Open menu",                    zh: "打开菜单" },
    closeMenu:    { en: "Close menu",                   zh: "关闭菜单" },
    cvMenu:       { en: "Curriculum Vitae, opens menu", zh: "下载简历，打开菜单" },
    portraitAlt:  { en: "Portrait of Wanqiang Wu",      zh: "吴万强肖像照" },
  },
  head: {
    about:    { en: "About",                     zh: "个人简介" },
    news:     { en: "News",                      zh: "近况" },
    research: { en: "Research Interests",        zh: "研究方向" },
    pubs:     { en: "Publications",              zh: "论文发表" },
    journals: { en: "Journal Articles",          zh: "期刊论文" },
    chapters: { en: "Book Chapters",             zh: "著作章节" },
    working:  { en: "Working Papers",            zh: "在审论文" },
    grants:   { en: "Grants &amp; Projects",     zh: "课题项目" },
    talks:    { en: "Selected Presentations",    zh: "学术报告" },
    teaching: { en: "Teaching",                  zh: "教学" },
    cv:       { en: "Experience &amp; Education", zh: "履历与教育" },
    honors:   { en: "Honors &amp; Awards",       zh: "荣誉奖励" },
    service:  { en: "Service &amp; Practice",     zh: "学术服务与法律实务" },
    contact:  { en: "Contact",                   zh: "联系方式" },
  },
  misc: {
    allYears:    { en: "All",             zh: "全部" },
    cites:       { en: "citations",       zh: "次被引" },
    citeOne:     { en: "citation",        zh: "次被引" },
    editorial:   { en: "Editorial roles", zh: "编辑职务" },
    reviewing:   { en: "Peer review",     zh: "同行评审" },
    memberships: { en: "Memberships",     zh: "学会会员" },
    practice:    { en: "Legal practice &amp; appointments", zh: "法律实务与社会兼职" },
    primaryEmail:{ en: "Email",           zh: "邮箱" },
    altEmail:    { en: "Alternate",       zh: "备用邮箱" },
    affiliation: { en: "Yat-sen Postdoctoral Fellow, Sun Yat-sen University, Guangzhou, China",
                   zh: "中山大学法学院，广州" },
  },
};
