/* 更改這個檔案以獲取您個人的作品集 */

// 網站相關設定
const settings = {
  isSplash: true, // 如果您不想要啟動畫面，請將此更改為 false。
};

// SEO 相關設定
const seo = {
  title: "Zhen Wang 的作品集",
  description:
    "一位充滿熱情的開發者，致力於開發端到端的產品，開發可持續和可擴展的社會和技術系統以創造影響力。",
  og: {
    title: "Zhen Wang 作品集",
    type: "website",
    url: "http://zhenwang.com/",
  },
};

// 首頁
const greeting = {
  title: "Zhen Wang",
  logo_name: "ZhenWang",
  nickname: "zhen_wang",
  subTitle:
    "一位充滿熱情的開發者，始終致力於開發端到端的產品，開發可持續和可擴展的社會和技術系統以創造影響力。",
  resumeLink:
    "https://drive.google.com/file/d/1bXRknv_h-XI_3CQ3SGPteGODtvEb7YvI/view?usp=sharing",
  portfolio_repository: "https://github.com/zhenwang/masterPortfolio",
  githubProfile: "https://github.com/zhenwang",
};

const socialMediaLinks = [
  {
    name: "Github",
    link: "https://github.com/zhenwang",
    fontAwesomeIcon: "fa-github",
    backgroundColor: "#181717",
  },
  {
    name: "LinkedIn",
    link: "https://www.linkedin.com/in/zhenwang/",
    fontAwesomeIcon: "fa-linkedin-in",
    backgroundColor: "#0077B5",
  },
  {
    name: "YouTube",
    link: "https://youtube.com/c/ZhenWang",
    fontAwesomeIcon: "fa-youtube",
    backgroundColor: "#FF0000",
  },
  {
    name: "Gmail",
    link: "mailto:zhenwang@gmail.com",
    fontAwesomeIcon: "fa-google",
    backgroundColor: "#D14836",
  },
  {
    name: "X-Twitter",
    link: "https://twitter.com/zhenwang",
    fontAwesomeIcon: "fa-x-twitter",
    backgroundColor: "#000000",
  },
  {
    name: "Facebook",
    link: "https://www.facebook.com/zhenwang/",
    fontAwesomeIcon: "fa-facebook-f",
    backgroundColor: "#1877F2",
  },
  {
    name: "Instagram",
    link: "https://www.instagram.com/zhenwang/",
    fontAwesomeIcon: "fa-instagram",
    backgroundColor: "#E4405F",
  },
];

const skills = {
  data: [
    {
      title: "資料科學與人工智慧",
      fileName: "DataScienceImg",
      skills: [
        "⚡ 為各種深度學習和統計用例開發高度可擴展的生產級模型",
        "⚡ 具備電腦視覺和自然語言處理（NLP）專案的實務經驗",
        "⚡ 用於動態預測和時間序列分析的複雜定量建模",
      ],
      softwareSkills: [
        {
          skillName: "Tensorflow",
          fontAwesomeClassname: "logos-tensorflow",
          style: { backgroundColor: "transparent" },
        },
        {
          skillName: "Keras",
          fontAwesomeClassname: "simple-icons:keras",
          style: { backgroundColor: "white", color: "#D00000" },
        },
        {
          skillName: "PyTorch",
          fontAwesomeClassname: "logos-pytorch",
          style: { backgroundColor: "transparent" },
        },
        {
          skillName: "Python",
          fontAwesomeClassname: "ion-logo-python",
          style: { backgroundColor: "transparent", color: "#3776AB" },
        },
        { skillName: "Deeplearning", imageSrc: "deeplearning_ai_logo.png" },
      ],
    },
    {
      title: "全端開發",
      fileName: "FullStackImg",
      skills: [
        "⚡ 使用 React-Redux 構建響應式網站前端",
        "⚡ 使用 Flutter, React Native 開發行動應用程式，並使用 Kotlin 獨立開發 Android 應用程式",
        "⚡ 使用 Node, Express 與 Flask 建立應用程式後端",
      ],
      softwareSkills: [
        {
          skillName: "HTML5",
          fontAwesomeClassname: "simple-icons:html5",
          style: { color: "#E34F26" },
        },
        {
          skillName: "CSS3",
          fontAwesomeClassname: "fa-css3",
          style: { color: "#1572B6" },
        },
        {
          skillName: "Sass",
          fontAwesomeClassname: "simple-icons:sass",
          style: { color: "#CC6699" },
        },
        {
          skillName: "JavaScript",
          fontAwesomeClassname: "simple-icons:javascript",
          style: { backgroundColor: "#000000", color: "#F7DF1E" },
        },
        {
          skillName: "ReactJS",
          fontAwesomeClassname: "simple-icons:react",
          style: { color: "#61DAFB" },
        },
        {
          skillName: "NodeJS",
          fontAwesomeClassname: "devicon-plain:nodejs-wordmark",
          style: { color: "#339933" },
        },
        {
          skillName: "NPM",
          fontAwesomeClassname: "simple-icons:npm",
          style: { color: "#CB3837" },
        },
        {
          skillName: "Yarn",
          fontAwesomeClassname: "simple-icons:yarn",
          style: { color: "#2C8EBB" },
        },
        {
          skillName: "Gatsby",
          fontAwesomeClassname: "simple-icons:gatsby",
          style: { color: "#663399" },
        },
        {
          skillName: "Flutter",
          fontAwesomeClassname: "simple-icons:flutter",
          style: { color: "#02569B" },
        },
      ],
    },
    {
      title: "雲端基礎架構",
      fileName: "CloudInfraImg",
      skills: [
        "⚡ 在多個雲端平台上工作的經驗",
        "⚡ 在虛擬機實例上託管和維護網站，並整合資料庫",
        "⚡ 在雲端部署深度學習模型以供行動裝置使用",
        "⚡ 在 GCP 和 AWS 上設定從資料庫到伺服器（或反之）的串流作業",
      ],
      softwareSkills: [
        {
          skillName: "GCP",
          fontAwesomeClassname: "simple-icons:googlecloud",
          style: { color: "#4285F4" },
        },
        {
          skillName: "AWS",
          fontAwesomeClassname: "simple-icons:amazonaws",
          style: { color: "#FF9900" },
        },
        {
          skillName: "Azure",
          fontAwesomeClassname: "simple-icons:microsoftazure",
          style: { color: "#0089D6" },
        },
        {
          skillName: "Firebase",
          fontAwesomeClassname: "simple-icons:firebase",
          style: { color: "#FFCA28" },
        },
        {
          skillName: "PostgreSQL",
          fontAwesomeClassname: "simple-icons:postgresql",
          style: { color: "#336791" },
        },
        {
          skillName: "MongoDB",
          fontAwesomeClassname: "simple-icons:mongodb",
          style: { color: "#47A248" },
        },
        {
          skillName: "Docker",
          fontAwesomeClassname: "simple-icons:docker",
          style: { color: "#1488C6" },
        },
        {
          skillName: "Kubernetes",
          fontAwesomeClassname: "simple-icons:kubernetes",
          style: { color: "#326CE5" },
        },
      ],
    },
    {
      title: "UI/UX 設計",
      fileName: "DesignImg",
      skills: [
        "⚡ 為行動與網路應用程式設計極具吸引力的使用者介面",
        "⚡ 客製化標誌設計並從頭開始建立標誌",
        "⚡ 建立應用程式功能流程，優化使用者體驗",
      ],
      softwareSkills: [
        {
          skillName: "Adobe XD",
          fontAwesomeClassname: "simple-icons:adobexd",
          style: { color: "#FF2BC2" },
        },
        {
          skillName: "Figma",
          fontAwesomeClassname: "simple-icons:figma",
          style: { color: "#F24E1E" },
        },
        {
          skillName: "Adobe Illustrator",
          fontAwesomeClassname: "simple-icons:adobeillustrator",
          style: { color: "#FF7C00" },
        },
        {
          skillName: "Inkscape",
          fontAwesomeClassname: "simple-icons:inkscape",
          style: { color: "#000000" },
        },
      ],
    },
  ],
};

// 教育背景
const competitiveSites = {
  competitiveSites: [
    {
      siteName: "LeetCode",
      iconifyClassname: "simple-icons:leetcode",
      style: { color: "#F79F1B" },
      profileLink: "https://leetcode.com/zhenwang/",
    },
    {
      siteName: "HackerRank",
      iconifyClassname: "simple-icons:hackerrank",
      style: { color: "#2EC866" },
      profileLink: "https://www.hackerrank.com/zhenwang",
    },
    {
      siteName: "Codechef",
      iconifyClassname: "simple-icons:codechef",
      style: { color: "#5B4638" },
      profileLink: "https://www.codechef.com/users/zhenwang",
    },
    {
      siteName: "Codeforces",
      iconifyClassname: "simple-icons:codeforces",
      style: { color: "#1F8ACB" },
      profileLink: "http://codeforces.com/profile/zhenwang",
    },
    {
      siteName: "Hackerearth",
      iconifyClassname: "simple-icons:hackerearth",
      style: { color: "#323754" },
      profileLink: "https://www.hackerearth.com/@zhenwang",
    },
    {
      siteName: "Kaggle",
      iconifyClassname: "simple-icons:kaggle",
      style: { color: "#20BEFF" },
      profileLink: "https://www.kaggle.com/zhenwang",
    },
  ],
};

const degrees = {
  degrees: [
    {
      title: "國立台灣大學",
      subtitle: "資訊工程學士",
      logo_path: "iiitk_logo.png",
      alt_name: "NTU",
      duration: "2016 - 2020",
      descriptions: [
        "⚡ 我學習了基礎軟體工程科目，如資料結構、演算法、資料庫管理系統、作業系統、計算機結構、人工智慧等。",
        "⚡ 此外，我還修讀了深度學習、資料科學、雲端運算和全端開發的課程。",
        "⚡ 我獲得了頒發給全校前10%學生的獎學金。因學業成績持續優異，我也獲得了校長頒發的獎項。",
      ],
      website_link: "https://www.ntu.edu.tw/",
    },
    {
      title: "史丹佛大學",
      subtitle: "資訊科學碩士",
      logo_path: "iu_logo.png",
      alt_name: "Stanford University",
      duration: "2021 - 2023",
      descriptions: [
        "⚡ 我修讀了多門與人工智慧相關的課程，包含可解釋的人工智慧、圖形機器學習、電腦視覺等。",
        "⚡ 此外，我也擔任研究助理。作為工作的一部分，我研究並創造了圖機器學習與網路科學的新演算法。",
        "⚡ 在大學期間，我也參與了多媒體部門的工作。我參與了一些紀錄片和訪談的製作。",
      ],
      website_link: "https://www.stanford.edu/",
    },
  ],
};

const certifications = {
  certifications: [
    {
      title: "機器學習 (Machine Learning)",
      subtitle: "- Andrew Ng",
      logo_path: "stanford_logo.png",
      certificate_link: "",
      alt_name: "Stanford University",
      color_code: "#8C151599",
    },
    {
      title: "深度學習 (Deep Learning)",
      subtitle: "- Andrew Ng",
      logo_path: "deeplearning_ai_logo.png",
      certificate_link: "",
      alt_name: "deeplearning.ai",
      color_code: "#00000099",
    },
    {
      title: "GCP 上的機器學習",
      subtitle: "- GCP Training",
      logo_path: "google_logo.png",
      certificate_link: "",
      alt_name: "Google",
      color_code: "#0C9D5899",
    },
    {
      title: "資料科學 (Data Science)",
      subtitle: "- Alex Aklson",
      logo_path: "ibm_logo.png",
      certificate_link: "",
      alt_name: "IBM",
      color_code: "#1F70C199",
    },
    {
      title: "巨量資料 (Big Data)",
      subtitle: "- Kim Akers",
      logo_path: "microsoft_logo.png",
      certificate_link: "",
      alt_name: "Microsoft",
      color_code: "#D83B0199",
    },
    {
      title: "進階資料科學",
      subtitle: "- Romeo Kienzler",
      logo_path: "ibm_logo.png",
      certificate_link: "",
      alt_name: "IBM",
      color_code: "#1F70C199",
    },
    {
      title: "GCP 上的進階機器學習",
      subtitle: "- GCP Training",
      logo_path: "google_logo.png",
      certificate_link: "",
      alt_name: "Google",
      color_code: "#0C9D5899",
    },
    {
      title: "Tensorflow 深度學習",
      subtitle: "- Laurence Moroney",
      logo_path: "deeplearning_ai_logo.png",
      certificate_link: "",
      alt_name: "deeplearning.ai",
      color_code: "#00000099",
    },
    {
      title: "全端開發",
      subtitle: "- Jogesh Muppala",
      logo_path: "coursera_logo.png",
      certificate_link: "",
      alt_name: "Coursera",
      color_code: "#2A73CC",
    },
    {
      title: "GCP 上的 Kubernetes",
      subtitle: "- Qwiklabs",
      logo_path: "gcp_logo.png",
      certificate_link: "",
      alt_name: "GCP",
      color_code: "#4285F499",
    },
    {
      title: "密碼學",
      subtitle: "- Saurabh Mukhopadhyay",
      logo_path: "nptel_logo.png",
      certificate_link: "",
      alt_name: "NPTEL",
      color_code: "#FFBB0099",
    },
    {
      title: "雲端架構",
      subtitle: "- Qwiklabs",
      logo_path: "gcp_logo.png",
      certificate_link: "",
      alt_name: "GCP",
      color_code: "#4285F499",
    },
  ],
};

// 經歷
const experience = {
  title: "工作經歷",
  subtitle: "工作、實習與志工經歷",
  description:
    "我曾與許多初創公司合作過，擔任機器學習和深度學習開發者、設計師及軟體架構師。我也曾在一些知名公司主要擔任 AI 開發人員。我熱愛組織活動，這也是我作為代表參與許多開源社群的原因。",
  header_image_path: "experience.svg",
  sections: [
    {
      title: "工作",
      work: true,
      experiences: [
        {
          title: "機器學習工程師",
          company: "TikTok Inc.",
          company_url: "https://www.tiktok.com/en/",
          logo_path: "tiktok_logo.png",
          duration: "2023年6月 - 至今",
          location: "美國加州聖荷西",
          description:
            "改進 TikTok 核心產品上的廣告排序模型。具備 DeepFM、Wide & deep learning 等雙塔架構建模經驗。負責大型語言模型 (LLM) 預訓練及大型多模態模型 (LMM) 微調策略。",
          color: "#000000",
        },
        {
          title: "副理 AI 工程師",
          company: "Legato Health Technology",
          company_url: "https://legatohealthtech.com/",
          logo_path: "legato_logo.png",
          duration: "2020年6月 - 2021年8月",
          location: "印度海德拉巴",
          description:
            "我負責醫療保健產品的自動化工作。專案涉及流程改進自動化並顯著提升利潤。我目前正在從事癌症存活與復發預測的相關工作。我們的目標是建立一個可擴展的 AI 系統，並盡可能減少對醫生的依賴。",
          color: "#0879bf",
        },
        {
          title: "Android 與機器學習開發者",
          company: "Muffito Incorporation",
          company_url: "https://www.linkedin.com/company/muffito-inc/about/",
          logo_path: "muffito_logo.png",
          duration: "2018年5月 - 2018年10月",
          location: "印度浦那",
          description:
            "我建立了一個完整的 Android 應用程式，用於定位您周圍的酒吧與飲料店。我也實作了人臉偵測以及從圖像提取文字的演算法。我參與團隊為公司建立行動端及網頁應用的完整軟體架構與管理後台。",
          color: "#9b1578",
        },
        {
          title: "Android 開發者",
          company: "FreeCopy Pvt. Ltd.",
          company_url: "https://www.linkedin.com/company/freecopy/about/",
          logo_path: "freecopy_logo.png",
          duration: "2017年11月 - 2017年12月",
          location: "印度阿默達巴德",
          description:
            "FreeCopy 是一家源自印度管理學院的新創公司。我將整個應用程式的整合從 Google 更改為 Firebase。我學習了如 Retrofit、Eventbus 等高效的資料通訊方式，也體驗了真實的新創環境。我學習了從使用者角度出發的 UI 設計思維。",
          color: "#fc1f20",
        },
      ],
    },
    {
      title: "實習",
      experiences: [
        {
          title: "機器學習實習生",
          company: "TikTok Inc.",
          company_url: "https://www.tiktok.com/en/",
          logo_path: "tiktok_logo.png",
          duration: "2022年5月 - 2022年8月",
          location: "美國舊金山",
          description:
            "在後端推薦系統上建立新功能，特別是針對影響全球數億使用者的廣告的排名演算法。透過替訓練步驟執行硬樣本資料重播，來改善線上和離線的內容排名演算法。",
          color: "#000000",
        },
        {
          title: "資料科學研究實習生",
          company: "Delhivery Pvt. Ltd.",
          company_url: "https://www.delhivery.com/",
          logo_path: "delhivery_logo.png",
          duration: "2019年5月 - 2019年9月",
          location: "印度古爾岡",
          description:
            "我參與了基於歷史數據預測運費費率的專案。有兩個目標：(1)建立一個預測引擎來預測每日運費。(2)在模型中嵌入能夠解釋不同地區和地點季節性運費波動的特徵。我深入研究深度學習模型與統計方法的結合以提出解決方案。實習結束時，我利用 Kafka stream、ElasticSearch 與 PostgreSQL 成功將模型部署在 AWS EC2 上。",
          color: "#ee3c26",
        },
        {
          title: "資料科學實習生",
          company: "Intel Indexer LLC",
          company_url:
            "https://opencorporates.com/companies/us_dc/EXTUID_4170286",
          logo_path: "intel_logo.jpg",
          duration: "2018年11月 - 2018年12月",
          location: "遠端工作",
          description:
            "這是一家金融解決方案公司。我為公司製作了一個監督式學習模型，可以對32家公司的股票價格數據進行時間序列分析。我建立了 LSTM 神經網絡模型，並使用32家公司過去兩年的數據進行訓練。此模型也用於股市預測。",
          color: "#0071C5",
        },
      ],
    },
    {
      title: "志工經歷",
      experiences: [
        {
          title: "Google Explore ML 輔導員",
          company: "Google",
          company_url: "https://about.google/",
          logo_path: "google_logo.png",
          duration: "2019年6月 - 2020年4月",
          location: "印度海德拉巴",
          description:
            "Explore Machine Learning (ML) 是一項由 Google 贊助的計畫，旨在幫助大學生入門機器學習。該課程提供3個軌道的 ML 內容（初階、中階、高階），並依賴大學生輔導員對校園內的學生進行培訓，並在該計畫下建立開源專案。",
          color: "#4285F4",
        },
        {
          title: "微軟學生大使",
          company: "Microsoft",
          company_url: "https://www.microsoft.com/",
          logo_path: "microsoft_logo.png",
          duration: "2019年8月 - 2020年5月",
          location: "印度海德拉巴",
          description:
            "微軟學生大使（Microsoft Student Partner）是一項針對大學生的計畫，旨在引導大家認識並在專案和新創公司中使用雲端（特別是 Azure）工具。在該計畫中，我組織了實作工作坊和研討會，教授學生雲端運算概念。",
          color: "#D83B01",
        },
        {
          title: "Mozilla 校園隊長",
          company: "Mozilla",
          company_url: "https://www.mozilla.org/",
          logo_path: "mozilla_logo.png",
          duration: "2019年10月 - 2020年5月",
          location: "印度卡努爾",
          description:
            "我在這個計畫中的責任是為學校及城市建立開源環境。我們針對卡努爾市民所提出的問題舉辦了多次黑客松。我們也建立了自己的大學開源社群。該社群的 GitHub 頁面為 dsc_iiitdmk。",
          color: "#000000",
        },
        {
          title: "開發者學生社團成員",
          company: "DSC IIITDM Kurnool",
          company_url:
            "https://www.linkedin.com/company/developer-students-club-iiitdm-kurnool",
          logo_path: "dsc_logo.png",
          duration: "2018年1月 - 2020年5月",
          location: "印度卡努爾",
          description:
            "我們在大學建立了一個運作良好的開發者社團，該社團與 Google 開發者直接相關。身為社團成員，我們開發了許多跨學科的專案。我們舉辦了 Android 應用程式開發、Flutter 和 React JS 的研討會和活動。",
          color: "#0C9D58",
        },
        {
          title: "開發者計畫成員",
          company: "Github",
          company_url: "https://github.com/",
          logo_path: "github_logo.png",
          duration: "2019年7月 - 至今",
          location: "遠端工作",
          description:
            "我積極參與許多開源專案的貢獻。我為諸如 Tensorflow、Uber、Facebook、Google、Scikit-learn、Kiwix、Sympy、Python、NVLabs、Fossasia、Netrack、Keras 等組織的專案做出了貢獻。這些貢獻包​​括錯誤修復、功能請求和為專案編寫文件。",
          color: "#181717",
        },
      ],
    },
  ],
};

// 專案
const projectsHeader = {
  title: "專案作品",
  description:
    "我的專案使用了各種最新的技術工具。我最豐富的經驗是建立資料科學專案，並使用雲端基礎架構將它們部署到網路應用程式中。",
  avatar_image_path: "projects_image.svg",
};

const publicationsHeader = {
  title: "發表的文章",
  description: "這是我發表的一些文章、部落格及研究成果。",
  avatar_image_path: "projects_image.svg",
};

const publications = {
  data: [
    {
      id: "neuro-symbolic-sudoku-solver",
      name: "神經符號數獨求解器 (Neuro-Symbolic Sudoku Solver)",
      createdAt: "2023-07-02T00:00:00Z",
      description: "發表於 KDD KiML 2023 的論文",
      url: "https://arxiv.org/abs/2307.00653",
    },
    {
      id: "mdp-diffusion",
      name: "MDP擴散模型 (MDP-Diffusion)",
      createdAt: "2023-09-19T00:00:00Z",
      description: "發表於 Paperspace 的部落格文章",
      url: "https://blog.paperspace.com/mdp-diffusion/",
    },
    {
      id: "consistency-models",
      name: "一致性模型 (Consistency Models)",
      createdAt: "2023-10-12T00:00:00Z",
      description: "發表於 Paperspace 的部落格文章",
      url: "https://blog.paperspace.com/consistency-models/",
    },
  ],
};

// 聯絡方式
const contactPageData = {
  contactSection: {
    title: "聯絡我",
    profile_image_path: "animated_ashutosh.png",
    description:
      "我幾乎在所有的社群媒體上都很活躍。您可以傳訊息給我，我會在24小時內回覆。我可以在機器學習、人工智慧、React、Android、雲端及開源開發方面幫助您。",
  },
  blogSection: {
    title: "部落格",
    subtitle: "我喜歡記錄我在職業生涯中一些心得體會，以及分享一些技術知識。",
    link: "https://blogs.zhenwang.com/",
    avatar_image_path: "blogs_image.svg",
  },
  addressSection: {
    title: "地址",
    subtitle: "Saratoga Ave, San Jose, CA, USA 95129",
    locality: "San Jose",
    country: "USA",
    region: "California",
    postalCode: "95129",
    streetAddress: "Saratoga Avenue",
    avatar_image_path: "address_image.svg",
    location_map_link: "https://maps.app.goo.gl/NvYZqa34Wye4tpS17",
  },
  phoneSection: {
    title: "",
    subtitle: "",
  },
};

export {
  settings,
  seo,
  greeting,
  socialMediaLinks,
  skills,
  competitiveSites,
  degrees,
  certifications,
  experience,
  projectsHeader,
  publicationsHeader,
  publications,
  contactPageData,
};
