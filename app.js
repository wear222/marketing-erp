// --- CreativeAgent System State & Logic ---

// 1. Data Models & Constants
const STORAGE_KEY_PROJECTS = "marketing_erp_projects";
const STORAGE_KEY_ACTIVITIES = "marketing_erp_activities";
const STORAGE_KEY_THEME = "marketing_erp_theme";

const FORMATS = {
  VIDEO: {
    name: "影音短片/Reels",
    icon: "fa-solid fa-video",
    stages: [
      {
        id: "v1",
        name: "腳本策略與定位",
        desc: "結合專案 brief 定義內容方向與鉤子 (Hook)",
      },
      {
        id: "v2",
        name: "分鏡與腳本撰寫",
        desc: "AI 生成詳細分鏡畫面描述與旁白逐字稿",
      },
      {
        id: "v3",
        name: "影音拍攝/素材生成",
        desc: "手動上傳影音原始素材或使用 AI 模擬生成片段",
      },
      {
        id: "v4",
        name: "剪輯與音效後製",
        desc: "AI 模擬進行素材合成、上字幕、音效與浮水印處理",
      },
      {
        id: "v5",
        name: "封面與標題設計",
        desc: "選擇視覺模版，設計高點擊率的 Reels 封面",
      },
      {
        id: "v6",
        name: "發布與品質審核",
        desc: "最後成品校對，匯出打包資產或退回修改",
      },
    ],
  },
  CAROUSEL: {
    name: "圖文/懶人包/Carousel",
    icon: "fa-solid fa-images",
    stages: [
      {
        id: "c1",
        name: "企劃與大綱定位",
        desc: "設計圖文懶人包的主題大綱與結構字卡數",
      },
      {
        id: "c2",
        name: "卡片文案撰寫",
        desc: "逐頁撰寫圖文卡片的精準標題與詳細描述",
      },
      {
        id: "c3",
        name: "視覺風格與卡片設計",
        desc: "配置品牌標準配色，AI 渲染或上傳卡片底圖",
      },
      {
        id: "c4",
        name: "封面排版",
        desc: "整合主標題與視覺封面，產出 1:1 或 4:5 規格圖文",
      },
      {
        id: "c5",
        name: "發布與品質審核",
        desc: "最後成品校對，匯出打包資產或退回修改",
      },
    ],
  },
  ARTICLE: {
    name: "文章/部落格/長文",
    icon: "fa-solid fa-file-lines",
    stages: [
      {
        id: "a1",
        name: "SEO 關鍵字與結構企劃",
        desc: "分析主要 SEO 關鍵字與文章 H2/H3 結構",
      },
      {
        id: "a2",
        name: "內文撰寫",
        desc: "AI 基於大綱結構撰寫專業 SEO 行銷文章",
      },
      {
        id: "a3",
        name: "文章配圖選品",
        desc: "產生或上傳適配段落插圖，豐富文章視覺",
      },
      {
        id: "a4",
        name: "排版與校對",
        desc: "段落分明排版，添加粗體、連結與校對錯字",
      },
      {
        id: "a5",
        name: "發布與品質審核",
        desc: "最後成品校對，匯出打包資產或退回修改",
      },
    ],
  },
  SHORT_TEXT: {
    name: "短文字貼文/Threads",
    icon: "fa-solid fa-comment-dots",
    stages: [
      {
        id: "s1",
        name: "鉤子與亮點策略",
        desc: "設計前兩行鉤子文案 (Hook) 吸引使用者停頓",
      },
      {
        id: "s2",
        name: "貼文文案撰寫",
        desc: "撰寫具備高互動性、引導點擊的短文字貼文",
      },
      {
        id: "s3",
        name: "發布與品質審核",
        desc: "最後貼文審查，核對 Hashtags 與打包匯出",
      },
    ],
  },
};

const PLATFORMS = {
  FB: {
    name: "Facebook",
    badge: "fb",
    formats: ["CAROUSEL", "SHORT_TEXT", "ARTICLE"],
  },
  IG: { name: "Instagram", badge: "ig", formats: ["CAROUSEL", "VIDEO"] },
  RED: { name: "小紅書", badge: "red", formats: ["CAROUSEL"] },
  Threads: { name: "Threads", badge: "threads", formats: ["SHORT_TEXT"] },
  YouTube: { name: "YouTube", badge: "youtube", formats: ["VIDEO"] },
  Blog: { name: "Blog", badge: "blog", formats: ["ARTICLE"] },
};

// 2. Mock AI Content Generators (Templates based on user inputs)
const MOCK_SCENARIOS = [
  {
    projectName: "2026 Q3 理財新手入門推廣",
    ta: "25-35 歲小資理財族，渴望累積資產但害怕複雜開戶",
    topic: "小資新手如何低門檻開始第一筆股票投資？",
    painPoints:
      "1. 專業術語太多聽不懂\n2. 線上開戶流程感覺漫長繁瑣\n3. 資金不多害怕虧損",
    coreMessage:
      "理財像買菜一樣簡單，透過 3 個「生活化比喻」說明股票買賣，並指引 3 分鐘內完成線上開戶。",
  },
  {
    projectName: "精品手沖咖啡店夏日特調行銷",
    ta: "22-40 歲白領上班族、生活美學追求者、咖啡愛好者",
    topic: "夏日清晨如何用一杯特調果香冷萃開啟高效一天？",
    painPoints:
      "1. 夏天早晨昏沉沒精神\n2. 市售一般美式咖啡太苦澀\n3. 缺乏儀式感與新鮮感",
    coreMessage:
      "介紹新上市的『夏日微風』柑橘冷萃，用冰滴萃取的細緻水果風味，喚醒沉睡的靈魂，店內打卡買一送一。",
  },
  {
    projectName: "AI 生產力工具「快筆記」爆發力行銷",
    ta: "知識工作者、軟體工程師、專案經理，每天被資訊淹沒者",
    topic: "如何利用 AI 語音筆記，將每日碎片想法自動整理為待辦清單？",
    painPoints:
      "1. 隨時有靈感但來不及記錄就忘記\n2. 語音輸入後整理成文字還是很雜亂\n3. 多平台資訊分散無法同步",
    coreMessage:
      "『快筆記』搭載最新 AI 引擎，支援一鍵錄音，自動過濾廢話並在10秒內生成結構化 Task List，省下 80% 整理時間。",
  },
];

function generateAIPredictions(
  projectName,
  ta,
  topic,
  painPoints,
  coreMessage,
  formatType,
) {
  // Extract key terms safely
  const shortTa = ta.split("，")[0] || ta;
  const cleanedTopic = topic.replace(/[？\?]/g, "");

  // 1. Hooks Generation
  const hooks = [
    {
      id: "hook1",
      tag: "痛點直擊",
      text: `被「${painPoints
        .split("\n")[0]
        .replace(/^\d+[\.\、]/, "")
        .trim()}」困擾太久？這招讓 ${shortTa} 一秒解脫！`,
    },
    {
      id: "hook2",
      tag: "好奇誘惑",
      text: `為什麼 90% 的 ${shortTa} 都不知道這件事？${cleanedTopic} 其實只要三步驟！`,
    },
    {
      id: "hook3",
      tag: "利益吸引",
      text: `省下 80% 時間！手把手教你如何「${coreMessage.split("，")[0] || coreMessage}」，趕快收藏！`,
    },
  ];

  // 2. Drafts Generation based on format
  let scriptHtml = "";
  let copywriting = "";

  if (formatType === "VIDEO") {
    scriptHtml = `[分鏡 1: 開場吸睛]
畫面描述：鏡頭特寫一杯咖啡/一台筆電，快速切換到主角皺眉抓頭的畫面。上方出現動態大字幕。
音效旁白：旁白急促說道：「還在因為${painPoints
      .split("\n")[0]
      .replace(/^\d+[\.\、]/, "")
      .trim()}而卻步嗎？別慌！」

[分鏡 2: 問題闡述]
畫面描述：畫面秀出手機螢幕上的混亂資訊，打上紅色大叉叉，代表新手的焦慮。
音效旁白：「很多人都想${cleanedTopic}，但每次看到那些資訊，就覺得頭大！」

[分鏡 3: 核心方案 (比喻)]
畫面描述：主角拿出一顆蘋果，切換為簡單乾淨的精美動畫，解釋核心邏輯。
音效旁白：「其實，這就像去超市買菜一樣！${coreMessage.split("，")[0] || coreMessage}。」

[分鏡 4: 行動指引 CTA]
畫面描述：主角拿著手機展示快速操作，點擊按鈕，背景灑落綠色成功特效。
音效旁白：「別等了！現在點擊下方連結，3分鐘搞定，開啟你的第一步吧！」`;
  } else if (formatType === "CAROUSEL") {
    copywriting = `卡片 1 (封面)：
【${cleanedTopic}】
小資新手必學！3分鐘解鎖理財密碼 🔑
(標籤: #新手必看 #理財)

卡片 2：
你是不是也常覺得：
「${painPoints
      .split("\n")[0]
      .replace(/^\d+[\.\、]/, "")
      .trim()}」？
別怕，我們聽到了！這篇就是為 ${shortTa} 寫的！

卡片 3：
💡 重點一：股票買賣其實就像「去超市買菜」
不需要複雜的術語，低買高賣就像挑選折價商品。

卡片 4：
💡 重點二：小資金也能滾出大財富
不需要幾十萬，零股交易讓你百元也能當股東！

卡片 5 (封底)：
🚀 準備好了嗎？
立即跟著步驟在線上花 3 分鐘開戶，開始你的第一步！點擊個人檔案連結看詳情！`;
  } else if (formatType === "ARTICLE") {
    copywriting = `# ${cleanedTopic}：給 ${shortTa} 的完整入門指南

在現今通膨的時代，單靠薪水已經不夠。許多 ${shortTa} 都想學習如何 ${cleanedTopic}。然而，許多人往往卡在第一步，覺得「${painPoints
      .split("\n")[0]
      .replace(/^\d+[\.\、]/, "")
      .trim()}」，或者被繁瑣的程序嚇跑。

本文將為你拆解：如何用最簡單、無痛的方式，開始你的第一筆投資。

## 一、理財的本質：其實像超市買菜一樣簡單

我們常被專業的金融術語搞得頭昏腦脹。其實，${coreMessage.split("，")[0] || coreMessage}。

1. **挑選標的**：就像挑選新鮮水果，選擇有商譽、穩定成長的「藍籌股」。
2. **零股交易**：買不起一整箱，那就先買一顆！現在零股交易非常普及，百元台幣即可參與。

## 二、解決痛點：克服對開戶複雜的恐懼

很多人遲遲不行動，是因為「${
      painPoints.split("\n")[1]
        ? painPoints
            .split("\n")[1]
            .replace(/^\d+[\.\、]/, "")
            .trim()
        : "手續太複雜"
    }」。事實上，現在透過手機，準備好雙證件與網路銀行：

* 步驟一：下載證券商 App
* 步驟二：拍照上傳雙證件
* 步驟三：連結扣款銀行備查

這三個步驟在 3 分鐘內即可在線上完成，完全不需要跑臨櫃！

## 三、結論：立刻採取行動

理財的關鍵在於「時間的複利」而非「資金的大小」。現在就點擊註冊，開始你的小額理財計畫吧！`;
  } else {
    // SHORT_TEXT
    copywriting = `🔥 每次想學 ${cleanedTopic}，就被「${painPoints
      .split("\n")[0]
      .replace(/^\d+[\.\、]/, "")
      .trim()}」給勸退嗎？

其實，理財真的沒有你想得那麼難！

用個簡單的生活比喻：買股票就像去超市買菜 🛒
你不需要一次買下一整間超市，買一顆蘋果、一盒牛奶（零股交易）就可以開始了！

👇 ${shortTa} 專屬無痛開戶直達車：
準備好雙證件，3分鐘線上完成，別再讓藉口耽誤你的複利效應！
#新手理財 #小資投資 #超市理論 #開戶只要三分鐘`;
  }

  // 3. Image prompt & mock generated canvas background colors
  const imagePrompt = `A modern, clean, sleek social media graphic with tech/financial icons, neon glowing elements, dark slate blue background, overlay text: "${cleanedTopic}", highly detailed, 4k, marketing style.`;

  // 4. Post-prod log checklist
  const postLogs = [
    `[SYS] 開始載入 AI 多媒體渲染引擎...`,
    `[SYS] 抓取專案參數 (TA: ${shortTa}) 與媒體格式...`,
    `[AI] 正在優化視覺排版與標準品牌配色...`,
    `[AI] 正在執行自動剪輯與防震編譯...`,
    `[AI] 正在注入浮水印標誌與品質檢測元件...`,
    `[SUCCESS] 後製完成！已產出打包格式。`,
  ];

  return { hooks, scriptHtml, copywriting, imagePrompt, postLogs };
}

// 3. Application State Object
let state = {
  projects: JSON.parse(localStorage.getItem(STORAGE_KEY_PROJECTS)) || [],
  activities: JSON.parse(localStorage.getItem(STORAGE_KEY_ACTIVITIES)) || [
    {
      id: "act_init",
      type: "system",
      text: "系統初始化完成，等待建立新專案。",
      time: "剛剛",
    },
  ],
  theme: localStorage.getItem(STORAGE_KEY_THEME) || "dark",
  wizard: {
    step: 1,
    selectedPlatforms: [],
    selectedDeliverables: [], // elements: { formatType, targetPlatform, name }
    brief: {
      projectName: "",
      ta: "",
      topic: "",
      painPoints: "",
      coreMessage: "",
    },
  },
  activeStudio: {
    project: null,
    deliverable: null,
    stageIndex: 0,
  },
};

// 4. Utility Functions
function saveState() {
  localStorage.setItem(STORAGE_KEY_PROJECTS, JSON.stringify(state.projects));
  localStorage.setItem(
    STORAGE_KEY_ACTIVITIES,
    JSON.stringify(state.activities),
  );
  localStorage.setItem(STORAGE_KEY_THEME, state.theme);
}

function logActivity(type, text) {
  const newActivity = {
    id: "act_" + Date.now() + "_" + Math.random().toString(36).substr(2, 5),
    type: type,
    text: text,
    time: "剛剛",
  };
  state.activities.unshift(newActivity);
  if (state.activities.length > 50) state.activities.pop(); // keep top 50

  // Also log to the active studio deliverable if present
  if (state.activeStudio && state.activeStudio.deliverable) {
    const deliv = state.activeStudio.deliverable;
    if (!deliv.activities) {
      deliv.activities = [];
    }
    deliv.activities.unshift(newActivity);
  }

  saveState();
  renderActivityFeed();
  renderStudioActivityFeed();
}

function getRelativeTime(timeStr) {
  // Simple mock time representation
  return timeStr;
}

// 5. UI Renderers
function renderKPIs() {
  const kpiActiveProjects = document.getElementById("kpi-active-projects");
  const kpiCompletedDeliverables = document.getElementById(
    "kpi-completed-deliverables",
  );
  const kpiCompletedRatio = document.getElementById("kpi-completed-ratio");
  const kpiAiGenerations = document.getElementById("kpi-ai-generations");
  const kpiOverallProgress = document.getElementById("kpi-overall-progress");

  const circleActive = document.getElementById("kpi-active-projects-circle");
  const circleCompleted = document.getElementById(
    "kpi-completed-deliverables-circle",
  );
  const circleAI = document.getElementById("kpi-ai-generations-circle");
  const circleOverall = document.getElementById("kpi-overall-progress-circle");

  // Calculations
  const activeCount = state.projects.length;
  let totalD = 0;
  let completedD = 0;
  let totalStagesCompleted = 0;
  let totalStagesCount = 0;

  state.projects.forEach((p) => {
    p.deliverables.forEach((d) => {
      totalD++;
      if (d.status === "COMPLETED") {
        completedD++;
        totalStagesCompleted += d.stages.length;
      } else {
        totalStagesCompleted += d.currentStageIndex;
      }
      totalStagesCount += d.stages.length;
    });
  });

  const completionRatio =
    totalD > 0 ? Math.round((completedD / totalD) * 100) : 0;
  const overallProgress =
    totalStagesCount > 0
      ? Math.round((totalStagesCompleted / totalStagesCount) * 100)
      : 0;
  const aiGenerations = totalStagesCompleted * 3 + activeCount * 2;

  // Set values
  if (kpiActiveProjects) kpiActiveProjects.innerText = activeCount;
  if (kpiCompletedDeliverables) kpiCompletedDeliverables.innerText = completedD;
  if (kpiCompletedRatio) kpiCompletedRatio.innerText = `+${completionRatio}%`;
  if (kpiAiGenerations) kpiAiGenerations.innerText = aiGenerations;
  if (kpiOverallProgress) kpiOverallProgress.innerText = `${overallProgress}%`;

  // Set circular offsets (Circumference is 125.6)
  const setCircleProgress = (circle, pct) => {
    if (circle) {
      const offset = 125.6 * (1 - pct / 100);
      circle.style.strokeDashoffset = offset;
    }
  };

  setCircleProgress(
    circleActive,
    activeCount > 0 ? Math.min(activeCount * 20, 100) : 0,
  );
  setCircleProgress(circleCompleted, completionRatio);
  setCircleProgress(
    circleAI,
    aiGenerations > 0 ? Math.min(aiGenerations * 5, 100) : 0,
  );
  setCircleProgress(circleOverall, overallProgress);
}

function renderActivityFeed() {
  const container = document.getElementById("activityFeedContainer");
  if (!container) return;

  if (state.activities.length === 0) {
    container.innerHTML = `<p class="activity-text" style="color: var(--text-subtitle); text-align: center;">尚無動態紀錄</p>`;
    return;
  }

  container.innerHTML = state.activities
    .map((act) => {
      let iconClass = "fa-solid fa-circle-info";
      if (act.type === "strategy") iconClass = "fa-solid fa-lightbulb";
      if (act.type === "script") iconClass = "fa-solid fa-pen-nib";
      if (act.type === "shoot") iconClass = "fa-solid fa-camera-retro";
      if (act.type === "editing") iconClass = "fa-solid fa-wand-magic-sparkles";
      if (act.type === "cover") iconClass = "fa-solid fa-palette";
      if (act.type === "publish") iconClass = "fa-solid fa-circle-check";

      return `
      <div class="activity-item">
        <div class="activity-icon-badge ${act.type}">
          <i class="${iconClass}"></i>
        </div>
        <div class="activity-content">
          <p class="activity-text">${act.text}</p>
          <span class="activity-time">${act.time}</span>
        </div>
      </div>
    `;
    })
    .join("");
}

function renderProjectsList(filterText = "") {
  const container = document.getElementById("projectListContainer");
  if (!container) return;

  const filteredProjects = state.projects.filter(
    (p) =>
      p.projectName.toLowerCase().includes(filterText.toLowerCase()) ||
      p.targetAudience.toLowerCase().includes(filterText.toLowerCase()) ||
      p.topicIssue.toLowerCase().includes(filterText.toLowerCase()),
  );

  if (filteredProjects.length === 0) {
    container.innerHTML = `
      <div class="upload-dragzone" style="cursor: default; padding: 60px 0;">
        <i class="fa-solid fa-magnifying-glass upload-icon" style="font-size: 3rem; color: var(--text-muted)"></i>
        <span class="upload-text">找不到相符的專案</span>
        <span class="upload-subtext">試著更換關鍵字或建立一個新專案！</span>
      </div>
    `;
    return;
  }

  container.innerHTML = filteredProjects
    .map((proj) => {
      // Generate platform badges HTML
      const platformBadges = proj.platforms
        .map((plat) => {
          const plInfo = PLATFORMS[plat];
          return `<span class="platform-badge ${plInfo.badge}">${plInfo.name}</span>`;
        })
        .join(" ");

      // Generate deliverables HTML list
      const deliverablesList = proj.deliverables
        .map((deliv) => {
          const formInfo = FORMATS[deliv.formatType];
          const stageCount = deliv.stages.length;
          const progressPct =
            deliv.status === "COMPLETED"
              ? 100
              : Math.round((deliv.currentStageIndex / stageCount) * 100);

          let stageName = "已發布";
          if (deliv.status !== "COMPLETED") {
            stageName = deliv.stages[deliv.currentStageIndex]
              ? deliv.stages[deliv.currentStageIndex].name
              : "審核發布";
          }

          let iconType = "video";
          if (deliv.formatType === "CAROUSEL") iconType = "carousel";
          if (deliv.formatType === "ARTICLE") iconType = "article";
          if (deliv.formatType === "SHORT_TEXT") iconType = "short_text";

          let statusLabel = "草稿";
          if (deliv.status === "PENDING_ASSET") statusLabel = "待素材確認";
          if (deliv.status === "IN_PROGRESS") statusLabel = "製作中";
          if (deliv.status === "UNDER_REVIEW") statusLabel = "審核中";
          if (deliv.status === "COMPLETED") statusLabel = "已發布";

          return `
        <div class="deliverable-item" onclick="openWorkStudio('${proj.projectId}', '${deliv.deliverableId}')">
          <div class="deliverable-meta">
            <div class="format-icon ${iconType}"><i class="${formInfo.icon}"></i></div>
            <div>
              <span class="deliverable-name">${formInfo.name} - [${deliv.targetPlatform}]</span>
              <div class="deliverable-stage-name">階段：${stageName}</div>
            </div>
          </div>
          <div class="deliverable-status-group">
            <span class="status-badge ${deliv.status.toLowerCase()}">${statusLabel}</span>
            <div class="deliverable-progress">
              <div class="progress-bar-container">
                <div class="progress-bar" style="width: ${progressPct}%;"></div>
              </div>
              <span class="deliverable-progress-text">${progressPct}%</span>
            </div>
          </div>
        </div>
      `;
        })
        .join("");

      return `
      <div class="project-row">
        <div class="project-row-header">
          <div class="project-name-group">
            <span class="project-title">${proj.projectName}</span>
            <span class="deliverable-stage-name">TA: ${proj.targetAudience}</span>
          </div>
          <div class="project-platforms">
            ${platformBadges}
          </div>
        </div>
        <div class="project-deliverables">
          ${deliverablesList}
        </div>
      </div>
    `;
    })
    .join("");
}

// 6. Project Setup Wizard Step Management
function updateWizardStepUI() {
  const currentStep = state.wizard.step;

  // Update progress bar
  const pct = ((currentStep - 1) / 4) * 100;
  const progressLine = document.getElementById("wizardProgressLine");
  if (progressLine) progressLine.style.width = `${pct}%`;

  // Update step nodes
  document.querySelectorAll(".wizard-step-node").forEach((node) => {
    const stepNum = parseInt(node.getAttribute("data-step"));
    node.classList.remove("active", "completed");
    if (stepNum === currentStep) {
      node.classList.add("active");
    } else if (stepNum < currentStep) {
      node.classList.add("completed");
    }
  });

  // Update panels visibility
  document.querySelectorAll(".wizard-step-panel").forEach((panel) => {
    panel.classList.remove("active");
  });
  const activePanel = document.getElementById(`wizard-step-${currentStep}`);
  if (activePanel) activePanel.classList.add("active");

  // Handle footer buttons states
  const backBtn = document.getElementById("wizardBackBtn");
  const nextBtn = document.getElementById("wizardNextBtn");

  if (backBtn) backBtn.disabled = currentStep === 1;

  if (nextBtn) {
    if (currentStep === 5) {
      nextBtn.innerHTML = `啟動專案工作流 <i class="fa-solid fa-circle-play"></i>`;
    } else {
      nextBtn.innerHTML = `下一步 <i class="fa-solid fa-chevron-right"></i>`;
    }
  }

  // Pre-requisite step rendering
  if (currentStep === 2) {
    renderStep2Formats();
  } else if (currentStep === 3) {
    renderStep3WorkflowPreview();
  } else if (currentStep === 5) {
    renderStep5AssetMatrix();
  }
}

// Step 1 helper to toggle platforms
function initStep1Events() {
  document.querySelectorAll(".selection-card[data-value]").forEach((card) => {
    card.addEventListener("click", () => {
      const platform = card.getAttribute("data-value");
      card.classList.toggle("selected");

      const index = state.wizard.selectedPlatforms.indexOf(platform);
      if (index > -1) {
        state.wizard.selectedPlatforms.splice(index, 1);
      } else {
        state.wizard.selectedPlatforms.push(platform);
      }
    });
  });
}

// Step 2 Formats population based on platforms
function renderStep2Formats() {
  const container = document.getElementById("formatCardsContainer");
  if (!container) return;

  if (state.wizard.selectedPlatforms.length === 0) {
    container.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 40px; color: var(--text-subtitle);">
        <i class="fa-solid fa-triangle-exclamation" style="font-size: 2.5rem; margin-bottom: 12px;"></i>
        <p>請先返回第一步選擇至少一個發布平台！</p>
      </div>
    `;
    return;
  }

  // Clear previous formats list and collect distinct available formats
  container.innerHTML = "";
  const addedFormats = new Set(); // store 'platform_formatType'

  state.wizard.selectedPlatforms.forEach((plat) => {
    const plInfo = PLATFORMS[plat];
    plInfo.formats.forEach((fType) => {
      const fInfo = FORMATS[fType];
      const key = `${plat}_${fType}`;

      // Determine if selected previously
      const isSelected = state.wizard.selectedDeliverables.some(
        (item) => item.targetPlatform === plat && item.formatType === fType,
      );

      const card = document.createElement("div");
      card.className = `selection-card ${fType.toLowerCase()} ${isSelected ? "selected" : ""}`;
      card.setAttribute("data-platform", plat);
      card.setAttribute("data-format", fType);

      let badgeClass = PLATFORMS[plat].badge;

      card.innerHTML = `
        <div class="selection-card-icon"><i class="${fInfo.icon}"></i></div>
        <span class="selection-card-title">${fInfo.name}</span>
        <span class="selection-card-desc" style="font-size: 0.7rem; opacity: 0.8;">平台：<span class="platform-badge ${badgeClass}">${plInfo.name}</span></span>
        <div class="card-checkmark"><i class="fa-solid fa-check"></i></div>
      `;

      card.addEventListener("click", () => {
        card.classList.toggle("selected");
        const isSel = card.classList.contains("selected");

        if (isSel) {
          state.wizard.selectedDeliverables.push({
            formatType: fType,
            targetPlatform: plat,
            name: `${fInfo.name} (${plInfo.name})`,
          });
        } else {
          state.wizard.selectedDeliverables =
            state.wizard.selectedDeliverables.filter(
              (item) =>
                !(item.targetPlatform === plat && item.formatType === fType),
            );
        }
      });

      container.appendChild(card);
    });
  });
}

// Step 3 Workflow Pipelines visualization
function renderStep3WorkflowPreview() {
  const container = document.getElementById("workflowPreviewContainer");
  if (!container) return;

  if (state.wizard.selectedDeliverables.length === 0) {
    container.innerHTML = `
      <div style="text-align: center; padding: 40px; color: var(--text-subtitle);">
        <i class="fa-solid fa-triangle-exclamation" style="font-size: 2.5rem; margin-bottom: 12px;"></i>
        <p>請先返回第二步選擇至少一個成品型態！</p>
      </div>
    `;
    return;
  }

  container.innerHTML = state.wizard.selectedDeliverables
    .map((deliv) => {
      const fInfo = FORMATS[deliv.formatType];
      const stagesList = fInfo.stages.map((stg, sIdx) => {
        return `
        <div style="display: flex; flex-direction: column; align-items: center; gap: 4px; flex: 1;">
          <div style="width: 28px; height: 28px; border-radius: 50%; border: 1px solid var(--border-color); background-color: var(--bg-card); display: flex; align-items: center; justify-content: center; font-size: 0.75rem; font-weight: 700; color: var(--text-subtitle);">
            ${sIdx + 1}
          </div>
          <span style="font-size: 0.7rem; font-weight: 600; text-align: center; color: var(--text-secondary); width: 80px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;" title="${stg.name}">
            ${stg.name}
          </span>
        </div>
      `;
      }).join(`
      <div style="height: 1px; background-color: var(--border-color); flex: 1; align-self: flex-start; margin-top: 14px;"></div>
    `);

      return `
      <div class="workspace-card" style="display: flex; flex-direction: column; gap: 12px; padding: 16px;">
        <div style="display: flex; justify-content: space-between; align-items: center;">
          <span style="font-weight: 600; font-size: 0.9rem; display: flex; align-items: center; gap: 8px;">
            <i class="${fInfo.icon}" style="color: var(--color-primary)"></i>
            ${deliv.name}
          </span>
          <span class="status-badge in_progress" style="font-size: 0.65rem; padding: 2px 6px;">自動生成工作流</span>
        </div>
        <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 8px; overflow-x: auto; padding: 10px 0;">
          ${stagesList}
        </div>
      </div>
    `;
    })
    .join("");
}

// Step 5 Asset matrix requirements confirmation page
function renderStep5AssetMatrix() {
  const tbody = document.getElementById("assetMatrixTableBody");
  if (!tbody) return;

  if (state.wizard.selectedDeliverables.length === 0) {
    tbody.innerHTML = `<tr><td colspan="4" style="text-align: center; color: var(--text-subtitle);">無資料</td></tr>`;
    return;
  }

  // Populate row elements
  let rowsHtml = "";

  // For mock purpose, we will generate the asset lists using standard guidelines
  // e.g. for Video, Carousel, Article, Short text
  const projName =
    document.getElementById("projectNameInput").value || "未命名行銷專案";
  const ta = document.getElementById("taInput").value || "";
  const topic = document.getElementById("topicInput").value || "";
  const painPoints = document.getElementById("painPointInput").value || "";
  const coreMessage = document.getElementById("coreMessageInput").value || "";

  state.wizard.selectedDeliverables.forEach((deliv) => {
    const fInfo = FORMATS[deliv.formatType];
    const predictions = generateAIPredictions(
      projName,
      ta,
      topic,
      painPoints,
      coreMessage,
      deliv.formatType,
    );

    // Let's list a few key stages for assets setup
    // Stage 1: Strategy
    rowsHtml += `
      <tr>
        <td style="font-weight: 600;">${deliv.name}<br><span style="font-size: 0.75rem; color: var(--text-subtitle);">1. 策略與定位</span></td>
        <td>企劃參數 (TA、痛點、核心主題)、行銷主軸規格</td>
        <td>內容策略卡、Hook 鉤子方案表、定位分析</td>
        <td><span class="asset-status-pill generated">AI 自動產出</span></td>
      </tr>
    `;

    // Stage 2: Scripting
    rowsHtml += `
      <tr>
        <td style="font-weight: 600;">${deliv.name}<br><span style="font-size: 0.75rem; color: var(--text-subtitle);">2. 腳本/文案撰寫</span></td>
        <td>選定之 Hook 切入策略、發布平台限制字數與語氣規格</td>
        <td>${deliv.formatType === "VIDEO" ? "畫面與旁白對照腳本稿" : "社群發布文案初稿"}、CTA 引導設計</td>
        <td><span class="asset-status-pill generated">AI 自動產出</span></td>
      </tr>
    `;

    // Stage 3: Raw visual asset
    let inputDesc = "腳本分鏡表、道具清單、原始錄音影檔或品牌高解析去背圖";
    let outputDesc = "原始影片剪輯檔 (.mp4)、產品高清背景圖 (.png)";
    let statusPill = `<span class="asset-status-pill required">等待上傳/生圖</span>`;

    if (deliv.formatType === "SHORT_TEXT") {
      inputDesc = "無必備圖片，可視需要加入配圖";
      outputDesc = "純文字排版格式";
      statusPill = `<span class="asset-status-pill generated">無須素材</span>`;
    }

    rowsHtml += `
      <tr>
        <td style="font-weight: 600;">${deliv.name}<br><span style="font-size: 0.75rem; color: var(--text-subtitle);">3. 素材生成/拍攝</span></td>
        <td>${inputDesc}</td>
        <td>${outputDesc}</td>
        <td>${statusPill}</td>
      </tr>
    `;
  });

  tbody.innerHTML = rowsHtml;
}

// 7. Navigation Control (Tab switching)
function switchPageTab(targetSectionId) {
  document.querySelectorAll(".page-section").forEach((section) => {
    section.classList.remove("active");
  });

  const target = document.getElementById(targetSectionId);
  if (target) target.classList.add("active");

  // Update sidebar menu active state
  document.querySelectorAll(".menu-item-link").forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("data-target") === targetSectionId) {
      link.classList.add("active");
    }
  });

  // If entering dashboard, refresh lists and stats
  if (targetSectionId === "dashboard-section") {
    renderKPIs();
    renderProjectsList();
    renderActivityFeed();
  }
}

// 8. Launch Project Flow
function launchProject() {
  const projName = document.getElementById("projectNameInput").value.trim();
  const ta = document.getElementById("taInput").value.trim();
  const topic = document.getElementById("topicInput").value.trim();
  const painPoints = document.getElementById("painPointInput").value.trim();
  const coreMessage = document.getElementById("coreMessageInput").value.trim();

  // Basic validation
  if (!projName || !ta || !topic || !painPoints || !coreMessage) {
    alert("請完整填寫第四步的所有企劃參數欄位！");
    return;
  }

  if (state.wizard.selectedDeliverables.length === 0) {
    alert("請返回第二步選擇至少一個成品型態！");
    return;
  }

  // Build project deliverables stages list
  const deliverables = state.wizard.selectedDeliverables.map((deliv, idx) => {
    const fInfo = FORMATS[deliv.formatType];
    const predictions = generateAIPredictions(
      projName,
      ta,
      topic,
      painPoints,
      coreMessage,
      deliv.formatType,
    );

    // Build specific stages runtime data
    const stages = fInfo.stages.map((stg, sIdx) => {
      // Mock pre-filled or empty details based on stage types
      let stageData = {
        stageId: stg.id,
        stageName: stg.name,
        isCompleted: false,
        requiredAssets: [],
      };

      // Load templates data into appropriate stages
      if (sIdx === 0) {
        stageData.aiSuggestions = predictions.hooks;
        stageData.selectedHookId = null; // to be chosen
      } else if (sIdx === 1) {
        stageData.aiCopyDraft =
          deliv.formatType === "VIDEO"
            ? predictions.scriptHtml
            : predictions.copywriting;
      } else if (sIdx === 2) {
        stageData.imagePrompt = predictions.imagePrompt;
        stageData.files = []; // manual upload or generated images
        stageData.useAIGeneration = true; // default toggle
      } else if (sIdx === 3 && deliv.formatType === "VIDEO") {
        stageData.postLogs = predictions.postLogs;
      } else if (sIdx === 4 && deliv.formatType !== "SHORT_TEXT") {
        stageData.selectedTemplate = "minimalist";
        stageData.coverTitle = topic;
      }

      return stageData;
    });

    return {
      deliverableId: "deliv_" + Date.now() + "_" + idx,
      formatType: deliv.formatType,
      targetPlatform: deliv.targetPlatform,
      name: deliv.name,
      currentStageIndex: 0,
      status: "PENDING_ASSET", // start at pending asset stage
      stages: stages,
      activities: [
        {
          id:
            "act_" + Date.now() + "_" + Math.random().toString(36).substr(2, 5),
          type: "system",
          text: `成品工作流自動建立完成，平台為 <strong>${PLATFORMS[deliv.targetPlatform].name}</strong>。`,
          time: "剛剛",
        },
      ],
    };
  });

  // Create Project Object
  const newProject = {
    projectId: "proj_" + Date.now(),
    projectName: projName,
    platforms: [...state.wizard.selectedPlatforms],
    targetAudience: ta,
    topicIssue: topic,
    painPoint: painPoints,
    coreMessage: coreMessage,
    deliverables: deliverables,
  };

  state.projects.unshift(newProject);
  logActivity(
    "system",
    `建立了新企劃專案：<strong>${projName}</strong>，已自動指派 ${deliverables.length} 個成品工作流。`,
  );

  // Clear wizard state
  state.wizard = {
    step: 1,
    selectedPlatforms: [],
    selectedDeliverables: [],
    brief: {
      projectName: "",
      ta: "",
      topic: "",
      painPoints: "",
      coreMessage: "",
    },
  };

  // Reset Wizard Fields in DOM
  document.getElementById("projectNameInput").value = "";
  document.getElementById("taInput").value = "";
  document.getElementById("topicInput").value = "";
  document.getElementById("painPointInput").value = "";
  document.getElementById("coreMessageInput").value = "";
  document
    .querySelectorAll(".selection-card.selected")
    .forEach((c) => c.classList.remove("selected"));

  saveState();
  switchPageTab("dashboard-section");
}

// 9. Work Studio Modal & Interactive Stage Workspace
function openWorkStudio(projectId, deliverableId) {
  const project = state.projects.find((p) => p.projectId === projectId);
  if (!project) return;
  const deliverable = project.deliverables.find(
    (d) => d.deliverableId === deliverableId,
  );
  if (!deliverable) return;

  state.activeStudio.project = project;
  state.activeStudio.deliverable = deliverable;
  state.activeStudio.stageIndex =
    deliverable.status === "COMPLETED"
      ? deliverable.stages.length - 1
      : deliverable.currentStageIndex;

  // Show Modal
  const modal = document.getElementById("studioModalOverlay");
  if (modal) modal.classList.add("active");

  // Fill Header details
  const title = document.getElementById("studioDeliverableTitle");
  const projSubtitle = document.getElementById("studioProjectSubtitle");
  const formatIcon = document.getElementById("studioFormatIcon");

  const fInfo = FORMATS[deliverable.formatType];

  if (title)
    title.innerText = `${fInfo.name} 創作工作室 - [${deliverable.targetPlatform}]`;
  if (projSubtitle) projSubtitle.innerText = `專案名稱：${project.projectName}`;

  if (formatIcon) {
    formatIcon.className = `format-icon ${deliverable.formatType.toLowerCase()}`;
    formatIcon.innerHTML = `<i class="${fInfo.icon}"></i>`;
  }

  // Render Studio sidebar stage connection nodes
  renderStudioSidebar();
  // Render Studio active stage panel workspace content
  renderActiveStageWorkspace();
  // Render Studio activity feed
  renderStudioActivityFeed();
}

function closeWorkStudio() {
  const modal = document.getElementById("studioModalOverlay");
  if (modal) modal.classList.remove("active");

  state.activeStudio.project = null;
  state.activeStudio.deliverable = null;
  state.activeStudio.stageIndex = 0;

  // Refresh lists & stats on dashboard
  renderKPIs();
  renderProjectsList();
}

function renderStudioSidebar() {
  const container = document.getElementById("studioPipelineList");
  if (!container) return;

  const deliverable = state.activeStudio.deliverable;
  const currentIdx =
    deliverable.status === "COMPLETED"
      ? deliverable.stages.length - 1
      : deliverable.currentStageIndex;
  const activeIdx = state.activeStudio.stageIndex;

  container.innerHTML = deliverable.stages
    .map((stg, idx) => {
      let stateClass = "locked";
      if (idx === activeIdx) {
        stateClass = "active";
      } else if (idx < currentIdx || deliverable.status === "COMPLETED") {
        stateClass = "completed";
      } else if (idx === currentIdx) {
        stateClass = "in_progress";
      }

      let statusCheck = "";
      if (stateClass === "completed") {
        statusCheck = '<i class="fa-solid fa-circle-check"></i>';
      }

      // Check if this stage has a rejection
      let rejectBadge = "";
      if (
        deliverable.rollbackInfo &&
        idx === deliverable.rollbackInfo.stageIndex
      ) {
        stateClass += " rejected-node";
        rejectBadge = `<span class="studio-reject-badge"><i class="fa-solid fa-triangle-exclamation"></i> 退件</span>`;
      }

      return `
      <div class="pipeline-item ${stateClass}" onclick="switchStudioStage(${idx})">
        <div class="pipeline-dot"></div>
        <span class="pipeline-label">${idx + 1}. ${stg.stageName}</span>
        ${rejectBadge || statusCheck}
      </div>
    `;
    })
    .join("");
}

function renderStudioActivityFeed() {
  const container = document.getElementById("studioActivityFeed");
  if (!container) return;

  const deliverable = state.activeStudio.deliverable;
  if (!deliverable) {
    container.innerHTML = "";
    return;
  }

  const activities = deliverable.activities || [];
  if (activities.length === 0) {
    container.innerHTML = `
      <div style="text-align: center; font-size: 0.7rem; color: var(--text-muted); padding: 12px 0;">
        尚無歷史動態紀錄
      </div>
    `;
    return;
  }

  container.innerHTML = activities
    .map((act) => {
      let iconClass = "fa-solid fa-circle-info";
      if (act.type === "strategy") iconClass = "fa-solid fa-lightbulb";
      if (act.type === "script") iconClass = "fa-solid fa-pen-nib";
      if (act.type === "shoot") iconClass = "fa-solid fa-camera-retro";
      if (act.type === "editing") iconClass = "fa-solid fa-wand-magic-sparkles";
      if (act.type === "cover") iconClass = "fa-solid fa-palette";
      if (act.type === "publish") iconClass = "fa-solid fa-circle-check";

      return `
        <div class="studio-activity-item">
          <div class="studio-activity-badge ${act.type}">
            <i class="${iconClass}"></i>
          </div>
          <div class="studio-activity-content">
            <p class="studio-activity-text">${act.text}</p>
            <span class="studio-activity-time">${act.time}</span>
          </div>
        </div>
      `;
    })
    .join("");
}

function switchStudioStage(idx) {
  const deliverable = state.activeStudio.deliverable;
  const currentIdx =
    deliverable.status === "COMPLETED"
      ? deliverable.stages.length - 1
      : deliverable.currentStageIndex;

  // Allow clicking completed stages, current stage, but not locked stages
  if (idx <= currentIdx || deliverable.status === "COMPLETED") {
    state.activeStudio.stageIndex = idx;
    renderStudioSidebar();
    renderActiveStageWorkspace();
  }
}

// Generate active stage panel workspace layout & forms
function renderActiveStageWorkspace() {
  const project = state.activeStudio.project;
  const deliverable = state.activeStudio.deliverable;
  const stageIdx = state.activeStudio.stageIndex;
  const stageData = deliverable.stages[stageIdx];

  const wTitle = document.getElementById("workspaceStageTitle");
  const wDesc = document.getElementById("workspaceStageDesc");
  const interactionContainer = document.getElementById(
    "workspaceInteractionContainer",
  );

  if (wTitle) wTitle.innerText = `${stageIdx + 1}. ${stageData.stageName}`;
  if (wDesc)
    wDesc.innerText = FORMATS[deliverable.formatType].stages[stageIdx].desc;

  // Render Reject warning card
  const rejectContainer = document.getElementById(
    "workspaceRejectInfoContainer",
  );
  if (rejectContainer) {
    rejectContainer.innerHTML = ""; // default clear
    if (
      deliverable.rollbackInfo &&
      stageIdx === deliverable.rollbackInfo.stageIndex
    ) {
      const info = deliverable.rollbackInfo;
      let assetHtml = "";
      if (info.rejectedAsset) {
        assetHtml = `
          <div class="reject-field">
            <span class="reject-field-label">${info.rejectedAsset.label}</span>
            <div class="reject-field-asset">${info.rejectedAsset.value}</div>
          </div>
        `;
      }
      rejectContainer.innerHTML = `
        <div class="reject-workspace-card">
          <div class="reject-card-header">
            <i class="fa-solid fa-circle-exclamation"></i>
            <span>退件修正中</span>
          </div>
          <div class="reject-card-body">
            <div class="reject-field">
              <span class="reject-field-label">退件原因：</span>
              <span class="reject-field-value">${info.reason}</span>
            </div>
            ${assetHtml}
          </div>
        </div>
      `;
    }
  }

  if (!interactionContainer) return;
  interactionContainer.innerHTML = ""; // clear

  // Determine stage layout based on deliverable and index
  const format = deliverable.formatType;

  // Navigation button states
  const prevBtn = document.getElementById("studioPrevStageBtn");
  const nextBtn = document.getElementById("studioNextStageBtn");

  if (prevBtn) prevBtn.disabled = stageIdx === 0;

  if (nextBtn) {
    const isLastStage = stageIdx === deliverable.stages.length - 1;
    if (isLastStage) {
      nextBtn.innerHTML = `審核通過並發布 <i class="fa-solid fa-circle-check"></i>`;
    } else {
      nextBtn.innerHTML = `確認並前進下一階段 <i class="fa-solid fa-chevron-right"></i>`;
    }
    // Disable next if the user hasn't finished the stage criteria
    nextBtn.disabled = false;
  }

  // --- RENDERING DETAIL LOGICS ---

  // 1. Stage 1: Strategy, Hook, Keywords selection
  if (stageIdx === 0) {
    let strategyHtml = `
      <div style="display: flex; flex-direction: column; gap: 16px;">
        <div class="workspace-card">
          <span class="form-label">企劃核心 Brief 參考</span>
          <p style="font-size: 0.85rem; line-height: 1.5; color: var(--text-secondary); margin-top: 8px;">
            <strong>主題議題：</strong>${project.topicIssue}<br>
            <strong>核心訴求：</strong>${project.coreMessage}
          </p>
        </div>
        
        <div>
          <span class="form-label" style="display: block; margin-bottom: 10px;">請挑選一個由 AI 優化生成的切入鉤子 (Hooks)</span>
          <div class="hook-option-list">
    `;

    stageData.aiSuggestions.forEach((h) => {
      const isSelected = stageData.selectedHookId === h.id;
      strategyHtml += `
        <div class="hook-option-card ${isSelected ? "selected" : ""}" onclick="selectStudioHook('${h.id}')">
          <span class="hook-tag">${h.tag}</span>
          <p class="hook-text">${h.text}</p>
        </div>
      `;
    });

    strategyHtml += `
          </div>
        </div>
      </div>
    `;

    interactionContainer.innerHTML = strategyHtml;
  }

  // 2. Stage 2: Copywriting / Script Writing
  else if (stageIdx === 1) {
    const hookObj =
      deliverable.stages[0].aiSuggestions.find(
        (h) => h.id === deliverable.stages[0].selectedHookId,
      ) || deliverable.stages[0].aiSuggestions[0];

    let copyHtml = `
      <div style="display: flex; flex-direction: column; gap: 16px;">
        <div class="workspace-card" style="padding: 12px 16px;">
          <span class="form-label" style="font-size: 0.75rem;">選定之 Hook 切入點</span>
          <p style="font-size: 0.85rem; font-weight: 600; color: var(--text-primary); margin-top: 4px;">「${hookObj ? hookObj.text : ""}」</p>
        </div>
    `;

    if (format === "VIDEO") {
      copyHtml += `
        <div class="script-layout-grid">
          <div class="script-column">
            <span class="script-column-title">分鏡腳本/畫面提示詞 (可直接修改編輯)</span>
            <textarea class="script-editor-box" id="scriptDraftArea" onchange="updateStudioCopyText()">${stageData.aiCopyDraft}</textarea>
          </div>
          <div class="script-column">
            <span class="script-column-title">AI 即時優化小建議</span>
            <div class="workspace-card" style="background-color: var(--bg-input); height: 100%; font-size: 0.8rem; line-height: 1.6; color: var(--text-secondary);">
              <ul style="padding-left: 16px; display: flex; flex-direction: column; gap: 10px;">
                <li><strong>畫面語氣</strong>：採用第一人稱，節奏急促，字卡停留時間建議小於 1.5 秒。</li>
                <li><strong>視覺指引</strong>：使用大膽配色，並將核心關鍵字用亮黃色凸顯。</li>
                <li><strong>音樂風格</strong>：建議搭配帶有強烈節奏鼓點的 Low-Fi 或電子感 BGM。</li>
              </ul>
              <button class="autofill-btn" style="margin-top: 20px; width: 100%; justify-content: center;" onclick="triggerStudioRewrite()">
                <i class="fa-solid fa-wand-magic-sparkles"></i> <span>AI 重新優化腳本</span>
              </button>
            </div>
          </div>
        </div>
      `;
    } else {
      copyHtml += `
        <div class="script-layout-grid" style="grid-template-columns: 1.5fr 1fr;">
          <div class="script-column">
            <span class="script-column-title">文案草稿 (可直接修改編輯)</span>
            <textarea class="script-editor-box" id="scriptDraftArea" style="min-height: 250px;" onchange="updateStudioCopyText()">${stageData.aiCopyDraft}</textarea>
          </div>
          <div class="script-column">
            <span class="script-column-title">AI 優化建議 & 設定</span>
            <div class="workspace-card" style="background-color: var(--bg-input); height: 100%; font-size: 0.8rem; line-height: 1.6; color: var(--text-secondary); display: flex; flex-direction: column; gap: 12px;">
              <div>
                <strong>建議字數：</strong> 200 - 400 字<br>
                <strong>語氣設定：</strong> 親切、專業、大眾化比喻
              </div>
              <div style="border-top: 1px solid var(--border-color); padding-top: 10px;">
                <strong> Hashtags 推薦：</strong><br>
                #行銷科技 #社群經理 #小資理財 #自動化工作流
              </div>
              <button class="autofill-btn" style="margin-top: auto; width: 100%; justify-content: center;" onclick="triggerStudioRewrite()">
                <i class="fa-solid fa-wand-magic-sparkles"></i> <span>AI 重新優化文案</span>
              </button>
            </div>
          </div>
        </div>
      `;
    }

    copyHtml += `</div>`;
    interactionContainer.innerHTML = copyHtml;
  }

  // 3. Stage 3: Footage & Raw Assets generation / Upload
  else if (stageIdx === 2) {
    let modeHtml = `
      <div style="display: flex; flex-direction: column; gap: 16px;">
        <div class="toggle-tab-group">
          <button class="toggle-tab-btn ${stageData.useAIGeneration ? "active" : ""}" onclick="toggleStudioUploadMode(true)">AI 自動生成素材</button>
          <button class="toggle-tab-btn ${!stageData.useAIGeneration ? "active" : ""}" onclick="toggleStudioUploadMode(false)">手動上傳素材</button>
        </div>
    `;

    if (stageData.useAIGeneration) {
      const generatedImage = stageData.files.find((f) => f.isAIGenerated);

      modeHtml += `
        <div class="generation-panel active" id="aiGenPanel">
          <div class="ai-generate-workspace">
            <span class="form-label">AI 影像生成提示詞 (Prompts)</span>
            <div class="prompt-viewer">${stageData.imagePrompt}</div>
            
            <button class="primary-btn" style="align-self: flex-start; background: var(--gradient-accent);" onclick="generateStudioImage()">
              <i class="fa-solid fa-wand-magic-sparkles"></i> <span>AI 渲染圖像素材</span>
            </button>
            
            <div class="preview-canvas-container">
              <div class="preview-canvas ${format === "VIDEO" ? "reels" : format === "ARTICLE" ? "article" : ""}" id="canvasPreview">
                ${
                  generatedImage
                    ? `
                  <div class="canvas-glow-bg" style="background-image: ${generatedImage.url}"></div>
                  <div class="canvas-logo-badge">${deliverable.targetPlatform}</div>
                  <div class="canvas-overlay-text">${generatedImage.textOverlay}</div>
                `
                    : `
                  <i class="fa-solid fa-image" style="font-size: 3rem; color: var(--text-muted); z-index: 2;"></i>
                  <span style="font-size: 0.8rem; color: var(--text-subtitle); margin-top: 12px; z-index: 2;">尚未生成 AI 預覽圖像</span>
                `
                }
              </div>
            </div>
          </div>
        </div>
      `;
    } else {
      modeHtml += `
        <div class="generation-panel active" id="manualUploadPanel">
          <div class="upload-dragzone" onclick="triggerStudioFileUpload()">
            <i class="fa-solid fa-cloud-arrow-up upload-icon"></i>
            <span class="upload-text">點擊或拖放檔案至此處上傳</span>
            <span class="upload-subtext">支援圖片 (.png, .jpg) 或影片 (.mp4) 格式，單一檔案上限 50MB</span>
            <input type="file" id="studioHiddenFileInput" style="display: none;" onchange="handleStudioFileUploaded(this)">
          </div>
          
          <div class="uploaded-files-list">
            <span class="form-label" style="font-size: 0.75rem;">已上傳的專案素材</span>
            <div id="uploadedFilesContainer">
              ${
                stageData.files
                  .filter((f) => !f.isAIGenerated)
                  .map(
                    (f) => `
                <div class="uploaded-file-item">
                  <div class="uploaded-file-meta">
                    <i class="fa-solid fa-file-image"></i>
                    <span>${f.name} (${(f.size / 1024 / 1024).toFixed(2)} MB)</span>
                  </div>
                  <button class="delete-file-btn" onclick="deleteStudioFile('${f.name}')">
                    <i class="fa-solid fa-trash-can"></i>
                  </button>
                </div>
              `,
                  )
                  .join("") ||
                `<div style="text-align: center; font-size: 0.8rem; color: var(--text-subtitle); padding: 12px;">尚未上傳任何素材</div>`
              }
            </div>
          </div>
        </div>
      `;
    }

    modeHtml += `</div>`;
    interactionContainer.innerHTML = modeHtml;
  }

  // 4. Stage 4: Editing & compilation (Only for Video, Carousel, Article)
  else if (stageIdx === 3 && format !== "SHORT_TEXT") {
    let stage4Html = `
      <div style="display: flex; flex-direction: column; gap: 16px;">
        <div class="workspace-card" style="display: flex; flex-direction: column; gap: 12px;">
          <span class="form-label">後製合成日誌 (Post-Production Logs)</span>
          <div class="postprod-log-container" id="postProdLogContainer">
    `;

    // Render logs
    if (stageData.postLogs) {
      stageData.postLogs.forEach((log) => {
        let typeClass = "system";
        if (log.startsWith("[SUCCESS]")) typeClass = "success";
        if (log.startsWith("[AI]")) typeClass = "progress";
        stage4Html += `<div class="log-line ${typeClass}">${log}</div>`;
      });
    }

    stage4Html += `
          </div>
        </div>
        
        <div class="workspace-card" style="font-size: 0.85rem; line-height: 1.6; color: var(--text-secondary);">
          <h4 style="color: var(--text-primary); font-size: 0.95rem; margin-bottom: 8px; font-weight: 600;">AI 自動整合處理完成</h4>
          <p>系統已自動將您前一步驟的素材與腳本進行排版與字幕渲染校對。確認無誤後即可前進下一步設計封面。</p>
        </div>
      </div>
    `;

    interactionContainer.innerHTML = stage4Html;
  }

  // 5. Stage 5: Cover Design / Cover layout (Only for Video, Carousel, Article)
  else if (stageIdx === 4 && format !== "SHORT_TEXT") {
    const selectedTemplate = stageData.selectedTemplate || "minimalist";

    let coverHtml = `
      <div class="script-layout-grid" style="grid-template-columns: 1fr 1.2fr;">
        <div class="script-column">
          <span class="script-column-title">模版與封面字設定</span>
          
          <span class="form-label" style="font-size: 0.75rem; margin-top: 8px;">選擇排版風格</span>
          <div class="template-grid">
            <div class="template-card ${selectedTemplate === "minimalist" ? "selected" : ""}" onclick="selectStudioCoverTemplate('minimalist')">極簡商務</div>
            <div class="template-card ${selectedTemplate === "cyber" ? "selected" : ""}" onclick="selectStudioCoverTemplate('cyber')">霓虹賽博</div>
            <div class="template-card ${selectedTemplate === "bold" ? "selected" : ""}" onclick="selectStudioCoverTemplate('bold')">大膽撞色</div>
          </div>

          <div class="form-group">
            <label class="form-label" for="coverTitleInput" style="font-size: 0.75rem;">封面標題文案</label>
            <input type="text" class="form-input" id="coverTitleInput" value="${stageData.coverTitle}" oninput="updateStudioCoverTitle(this.value)">
          </div>
        </div>

        <div class="script-column" style="align-items: center; justify-content: center;">
          <span class="script-column-title" style="width: 100%;">成品封面預覽</span>
          <div class="preview-canvas-container" style="margin-top: 20px;">
            <div class="preview-canvas ${format === "VIDEO" ? "reels" : format === "ARTICLE" ? "article" : ""}" id="coverCanvasPreview" style="background: ${getCoverBgGradient(selectedTemplate)};">
              <div class="canvas-logo-badge">${deliverable.targetPlatform}</div>
              <div class="canvas-overlay-text" style="font-family: var(--font-title); font-size: ${format === "VIDEO" ? "1rem" : "1.3rem"}; ${getCoverTextStyle(selectedTemplate)}">${stageData.coverTitle}</div>
            </div>
          </div>
        </div>
      </div>
    `;

    interactionContainer.innerHTML = coverHtml;
  }

  // 6. Stage 6 (or 3 for Short Text): Publish & Review
  else {
    const isShortText = format === "SHORT_TEXT";
    const draftText = deliverable.stages[1].aiCopyDraft;
    const coverText = !isShortText ? deliverable.stages[4].coverTitle : "";
    const tempStyle = !isShortText
      ? deliverable.stages[4].selectedTemplate
      : "";

    // Collect available rollback options (all stages except this one)
    let rollbackOptions = deliverable.stages
      .map((stg, sIdx) => {
        if (sIdx < stageIdx) {
          return `<option value="${sIdx}">階段 ${sIdx + 1}: ${stg.stageName}</option>`;
        }
        return "";
      })
      .join("");

    let reviewHtml = `
      <div class="publish-preview-grid">
        <div class="publish-metadata-pane">
          <div class="metadata-item">
            <span class="metadata-label">發布平台</span>
            <span class="metadata-value" style="display: flex; align-items: center; gap: 8px;">
              <span class="platform-badge ${PLATFORMS[deliverable.targetPlatform].badge}">${PLATFORMS[deliverable.targetPlatform].name}</span>
            </span>
          </div>
          
          <div class="metadata-item">
            <span class="metadata-label">行銷受眾定位 (TA)</span>
            <p style="font-size: 0.8rem; color: var(--text-secondary); line-height: 1.4;">${project.targetAudience}</p>
          </div>

          <div class="metadata-item">
            <span class="metadata-label">推薦標籤 (Hashtags)</span>
            <span class="metadata-value">#${project.projectName.replace(/\s+/g, "")} #行銷ERP #AI智慧工作流</span>
          </div>

          <button class="secondary-btn" style="width: 100%; margin-top: 12px; justify-content: center; display: flex; align-items: center; gap: 8px;" onclick="downloadStudioAssetPackage()">
            <i class="fa-solid fa-file-arrow-down"></i> <span>匯出打包資產包 (.TXT)</span>
          </button>
        </div>

        <div style="display: flex; flex-direction: column; gap: 16px;">
          <div class="workspace-card" style="background-color: var(--bg-input);">
            <span class="form-label" style="font-size: 0.75rem; margin-bottom: 6px; display: block;">社群發布文案與內容預覽</span>
            <p style="white-space: pre-wrap; font-size: 0.85rem; line-height: 1.6; color: var(--text-primary); max-height: 200px; overflow-y: auto; padding: 10px; background-color: rgba(0,0,0,0.2); border-radius: 6px;">${draftText}</p>
          </div>
    `;

    if (!isShortText) {
      reviewHtml += `
        <div class="workspace-card" style="display: flex; align-items: center; gap: 16px; background-color: var(--bg-input);">
          <div class="preview-canvas ${format === "VIDEO" ? "reels" : format === "ARTICLE" ? "article" : ""}" style="width: 80px; height: 80px; flex-shrink: 0; background: ${getCoverBgGradient(tempStyle)}; font-size: 0.5rem; justify-content: center;">
            <div class="canvas-overlay-text" style="font-size: 0.4rem; padding: 4px; ${getCoverTextStyle(tempStyle)}">${coverText}</div>
          </div>
          <div>
            <span class="form-label" style="font-size: 0.75rem;">審核封面圖</span>
            <p style="font-size: 0.8rem; color: var(--text-secondary); margin-top: 4px;">風格：${tempStyle === "minimalist" ? "極簡商務" : tempStyle === "cyber" ? "霓虹賽博" : "大膽撞色"}</p>
          </div>
        </div>
      `;
    }

    reviewHtml += `
          <!-- Rollback controls -->
          <div class="rollback-container">
            <select class="rollback-select" id="rollbackStageSelect">
              ${rollbackOptions}
            </select>
            <button class="danger-btn" onclick="triggerStudioRollback()">退回重做</button>
          </div>
        </div>
      </div>
    `;

    interactionContainer.innerHTML = reviewHtml;
  }
}

// Helpers for cover templates rendering
function getCoverBgGradient(templateStyle) {
  if (templateStyle === "cyber")
    return "linear-gradient(135deg, #1e1b4b, #311042)";
  if (templateStyle === "bold")
    return "linear-gradient(135deg, #f59e0b, #ec4899)";
  return "linear-gradient(135deg, #0f172a, #1e293b)"; // minimalist
}

function getCoverTextStyle(templateStyle) {
  if (templateStyle === "cyber")
    return "color: #38bdf8; text-shadow: 0 0 10px #3b82f6, 0 0 20px #8b5cf6; font-style: italic;";
  if (templateStyle === "bold")
    return "color: #ffffff; text-shadow: 2px 2px 0px #000000; font-weight: 900;";
  return "color: #f1f5f9; font-weight: 300; border-bottom: 2px solid #3b82f6;"; // minimalist
}

// Action operations inside active stage
function selectStudioHook(hookId) {
  const deliverable = state.activeStudio.deliverable;
  deliverable.stages[0].selectedHookId = hookId;

  // Re-render strategy panel
  renderActiveStageWorkspace();
}

function updateStudioCopyText() {
  const area = document.getElementById("scriptDraftArea");
  if (area) {
    state.activeStudio.deliverable.stages[1].aiCopyDraft = area.value;
  }
}

function triggerStudioRewrite() {
  const loader = document.getElementById("aiProcessingOverlay");
  const loaderText = document.getElementById("aiProcessingText");
  const deliverable = state.activeStudio.deliverable;
  const project = state.activeStudio.project;

  if (loader && loaderText) {
    loaderText.innerText = "AI正在重新編譯文案與優化語氣...";
    loader.style.display = "flex";
  }

  // Simulate AI delay
  setTimeout(() => {
    // Generate new predictions with slightly modified templates
    const predictions = generateAIPredictions(
      project.projectName,
      project.targetAudience,
      project.topicIssue,
      project.painPoint,
      project.coreMessage,
      deliverable.formatType,
    );

    // Add slightly modified text block
    let newDraft =
      deliverable.formatType === "VIDEO"
        ? predictions.scriptHtml
        : predictions.copywriting;
    newDraft += `\n\n【AI 重新編譯優化版】\n感謝收看！請不要忘記按讚、訂閱加分享！`;

    deliverable.stages[1].aiCopyDraft = newDraft;

    if (loader) loader.style.display = "none";
    logActivity(
      "script",
      `AI 重新生成優化了成品 <strong>${deliverable.name}</strong> 的文案。`,
    );
    renderActiveStageWorkspace();
  }, 1000);
}

function toggleStudioUploadMode(useAI) {
  state.activeStudio.deliverable.stages[2].useAIGeneration = useAI;
  renderActiveStageWorkspace();
}

function generateStudioImage() {
  const loader = document.getElementById("aiProcessingOverlay");
  const loaderText = document.getElementById("aiProcessingText");
  const deliverable = state.activeStudio.deliverable;
  const project = state.activeStudio.project;

  if (loader && loaderText) {
    loaderText.innerText = "AI 正在分析提示詞並繪製影像插圖...";
    loader.style.display = "flex";
  }

  setTimeout(() => {
    // Save generated image mock object
    const generated = {
      isAIGenerated: true,
      name: "ai_rendered_asset.png",
      // We will generate a nice styled mockup background using random high quality gradients
      url: "linear-gradient(135deg, #111827, #1f2937)",
      textOverlay: project.topicIssue.replace(/[？\?]/g, ""),
    };

    // Store in stages files list
    state.activeStudio.deliverable.stages[2].files = [generated];

    if (loader) loader.style.display = "none";
    logActivity(
      "editing",
      `AI 自動繪圖引擎為 <strong>${deliverable.name}</strong> 生成了視覺底圖素材。`,
    );
    renderActiveStageWorkspace();
  }, 1200);
}

function triggerStudioFileUpload() {
  const fileInput = document.getElementById("studioHiddenFileInput");
  if (fileInput) fileInput.click();
}

function handleStudioFileUploaded(input) {
  if (input.files && input.files[0]) {
    const file = input.files[0];
    const newFile = {
      isAIGenerated: false,
      name: file.name,
      size: file.size,
      url: "",
    };

    state.activeStudio.deliverable.stages[2].files.push(newFile);
    logActivity(
      "shoot",
      `手動上傳了素材檔案 <strong>${file.name}</strong> 到成品專案。`,
    );
    renderActiveStageWorkspace();
  }
}

function deleteStudioFile(fileName) {
  state.activeStudio.deliverable.stages[2].files =
    state.activeStudio.deliverable.stages[2].files.filter(
      (f) => f.name !== fileName,
    );
  renderActiveStageWorkspace();
}

function selectStudioCoverTemplate(template) {
  state.activeStudio.deliverable.stages[4].selectedTemplate = template;
  renderActiveStageWorkspace();
}

function updateStudioCoverTitle(value) {
  state.activeStudio.deliverable.stages[4].coverTitle = value;
  // Live update canvas text
  const previewText = document.querySelector(
    "#coverCanvasPreview .canvas-overlay-text",
  );
  if (previewText) previewText.innerText = value;
}

// Complete current stage and advance stage index
function advanceStudioStage() {
  const project = state.activeStudio.project;
  const deliverable = state.activeStudio.deliverable;
  const stageIdx = state.activeStudio.stageIndex;

  const isLastStage = stageIdx === deliverable.stages.length - 1;

  if (isLastStage) {
    // Mark completed
    deliverable.status = "COMPLETED";
    deliverable.currentStageIndex = deliverable.stages.length - 1;
    logActivity(
      "publish",
      `成品已正式審核通過並打包匯出：<strong>${deliverable.name}</strong> (${project.projectName})。`,
    );
    saveState();
    closeWorkStudio();
    return;
  }

  // Basic validations per stage before forwarding
  if (stageIdx === 0 && !deliverable.stages[0].selectedHookId) {
    // Auto select first hook if none chosen
    deliverable.stages[0].selectedHookId =
      deliverable.stages[0].aiSuggestions[0].id;
  }

  if (
    stageIdx === 2 &&
    deliverable.stages[2].files.length === 0 &&
    deliverable.formatType !== "SHORT_TEXT"
  ) {
    alert(
      "此成品在此階段需要至少一個影像/影片素材，請先點擊生成 AI 素材或手動上傳！",
    );
    return;
  }

  // If going to Stage 4 (Editing/Post prod), trigger a mock rendering step
  if (stageIdx === 2 && deliverable.formatType !== "SHORT_TEXT") {
    const loader = document.getElementById("aiProcessingOverlay");
    const loaderText = document.getElementById("aiProcessingText");
    if (loader) {
      loaderText.innerText = "AI後製渲染引擎正在組合影音素材與字幕排版...";
      loader.style.display = "flex";
    }

    setTimeout(() => {
      if (loader) loader.style.display = "none";
      proceedStageIndex();
    }, 1200);
  } else {
    proceedStageIndex();
  }

  function proceedStageIndex() {
    // Clear rollbackInfo if we are advancing from the rejected stage
    if (
      deliverable.rollbackInfo &&
      deliverable.rollbackInfo.stageIndex === stageIdx
    ) {
      deliverable.rollbackInfo = null;
    }

    // Advance current stage pointer
    deliverable.stages[stageIdx].isCompleted = true;
    if (deliverable.currentStageIndex === stageIdx) {
      deliverable.currentStageIndex++;
      deliverable.status = "IN_PROGRESS";
      if (deliverable.currentStageIndex === deliverable.stages.length - 1) {
        deliverable.status = "UNDER_REVIEW"; // last stage is review
      }
    }

    state.activeStudio.stageIndex++;
    logActivity(
      "system",
      `成品 <strong>${deliverable.name}</strong> 已推進至階段：<strong>${deliverable.stages[state.activeStudio.stageIndex].stageName}</strong>。`,
    );

    saveState();
    renderStudioSidebar();
    renderActiveStageWorkspace();
  }
}

function retreatStudioStage() {
  if (state.activeStudio.stageIndex > 0) {
    state.activeStudio.stageIndex--;
    renderStudioSidebar();
    renderActiveStageWorkspace();
  }
}

// Rollback deliverable workflow state to a previous stage
function captureStageAsset(deliverable, stageIdx) {
  const format = deliverable.formatType;
  switch (stageIdx) {
    case 0: {
      // 策略與定位
      const hookObj =
        deliverable.stages[0].aiSuggestions.find(
          (h) => h.id === deliverable.stages[0].selectedHookId,
        ) || deliverable.stages[0].aiSuggestions[0];
      return {
        label: "被退回的內容策略定位：",
        value: hookObj ? `[${hookObj.tag}] ${hookObj.text}` : "未選擇",
      };
    }
    case 1: {
      // 腳本/文案撰寫
      return {
        label: "被退回的文案/分鏡腳本：",
        value: deliverable.stages[1].aiCopyDraft || "無內容",
      };
    }
    case 2: {
      // 素材生成/拍攝
      if (format === "SHORT_TEXT") {
        return {
          label: "素材明細：",
          value: "純文字貼文，無影像素材",
        };
      }
      const files = deliverable.stages[2].files || [];
      const fileList =
        files
          .map((f) => {
            if (f.isAIGenerated) {
              return `[AI 影像生成]\n提示詞: "${deliverable.stages[2].imagePrompt || ""}"`;
            } else {
              return `[手動上傳] 檔案: ${f.name} (${(f.size / 1024 / 1024).toFixed(2)} MB)`;
            }
          })
          .join("\n\n") || "尚未上傳或生成素材";
      return {
        label: "被退回的影音/圖文素材：",
        value: fileList,
      };
    }
    case 3: {
      // 剪輯與音效
      return {
        label: "後製狀態：",
        value: "已執行 AI 後製合成處理",
      };
    }
    case 4: {
      // 視覺/封面設計
      const coverTitle = deliverable.stages[4].coverTitle || "";
      const template = deliverable.stages[4].selectedTemplate || "minimalist";
      const styleName =
        template === "minimalist"
          ? "極簡商務"
          : template === "cyber"
            ? "霓虹賽博"
            : "大膽撞色";
      return {
        label: "被退回的封面設計：",
        value: `封面主標題: "${coverTitle}"\n排版風格: ${styleName}`,
      };
    }
    default:
      return null;
  }
}

function triggerStudioRollback() {
  const select = document.getElementById("rollbackStageSelect");
  if (!select) return;

  const targetIdx = parseInt(select.value);
  const deliverable = state.activeStudio.deliverable;
  const project = state.activeStudio.project;

  const confirmRollback = confirm(
    `確定要將成品「${deliverable.name}」退回至【${deliverable.stages[targetIdx].stageName}】重新製作嗎？這將會重置之後階段的所有設定。`,
  );

  if (confirmRollback) {
    const reason = prompt("請輸入退回此成品的修正意見/原因：");
    if (reason === null) return; // 使用者點選取消
    const trimmedReason = reason.trim();
    if (!trimmedReason) {
      alert("必須輸入退回原因才能執行退回！");
      return;
    }

    // 備份退回階段的舊素材
    const rejectedAsset = captureStageAsset(deliverable, targetIdx);
    deliverable.rollbackInfo = {
      stageIndex: targetIdx,
      reason: trimmedReason,
      rejectedAsset: rejectedAsset,
    };

    // Reset stages progress
    deliverable.currentStageIndex = targetIdx;

    // 狀態機同步邏輯：
    // 1. 若退回到最開始 (Stage 1) 或是非 SHORT_TEXT 且退回至 Stage 3 (素材生成) 或更早，則狀態重設為 PENDING_ASSET (待素材)
    // 2. 同時，若退回至 Stage 3 以前，則清空 Stage 3 的上傳/生成素材以防不一致
    if (targetIdx === 0) {
      deliverable.status = "PENDING_ASSET";
    } else if (deliverable.formatType !== "SHORT_TEXT" && targetIdx <= 2) {
      deliverable.status = "PENDING_ASSET";
      if (deliverable.stages[2]) {
        deliverable.stages[2].files = [];
      }
    } else {
      deliverable.status = "IN_PROGRESS";
    }

    for (let i = targetIdx; i < deliverable.stages.length; i++) {
      deliverable.stages[i].isCompleted = false;
    }

    state.activeStudio.stageIndex = targetIdx;
    logActivity(
      "system",
      `❗ 成品 <strong>${deliverable.name}</strong> 已被退回至階段：<strong>${deliverable.stages[targetIdx].stageName}</strong>。退回原因：${trimmedReason}`,
    );

    saveState();
    renderStudioSidebar();
    renderActiveStageWorkspace();
  }
}

// Download final assets compilation bundle (.txt package)
function downloadStudioAssetPackage() {
  const project = state.activeStudio.project;
  const deliverable = state.activeStudio.deliverable;
  const isShortText = deliverable.formatType === "SHORT_TEXT";

  const hookObj =
    deliverable.stages[0].aiSuggestions.find(
      (h) => h.id === deliverable.stages[0].selectedHookId,
    ) || deliverable.stages[0].aiSuggestions[0];
  const draftText = deliverable.stages[1].aiCopyDraft;
  const coverText = !isShortText ? deliverable.stages[4].coverTitle : "無";
  const tempStyle = !isShortText
    ? deliverable.stages[4].selectedTemplate
    : "無";

  // Construct text file content
  let fileContent = `=====================================================
多平台社群內容成品生成與工作流管理系統 - 發布資產包
=====================================================
專案名稱：${project.projectName}
目標受眾 (TA)：${project.targetAudience}
主軸議題：${project.topicIssue}
核心發布平台：${deliverable.targetPlatform}
成品型態：${FORMATS[deliverable.formatType].name}

-----------------------------------------------------
【階段 1】內容策略定位
選定 Hook 切入點：[${hookObj ? hookObj.tag : ""}] ${hookObj ? hookObj.text : ""}

-----------------------------------------------------
【階段 2】社群文案與分鏡旁白逐字稿
${draftText}

-----------------------------------------------------
【階段 3 & 4】影音/圖文素材明細
配圖數量/影片規格：1
素材生成模式：${deliverable.stages[2].useAIGeneration ? "AI 自動生圖提示詞渲染" : "手動上傳"}
視覺生圖提示詞 (Prompts)：
${deliverable.stages[2].imagePrompt || "無"}

-----------------------------------------------------
【階段 5】成品封面與版面設定
封面主標題：${coverText}
採用排版風格：${tempStyle === "minimalist" ? "極簡商務" : tempStyle === "cyber" ? "霓虹賽博" : "大膽撞色"}

-----------------------------------------------------
【階段 6】發布準備雜湊標記 (Hashtags)
#${project.projectName.replace(/\s+/g, "")} #行銷ERP #AI智慧工作流 #社群經營
=====================================================
匯出時間：${new Date().toLocaleString()}
系統版權所有 © 2026 CreativeAgent Studio
`;

  // Create file download trigger
  const blob = new Blob([fileContent], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `發布資產包_${project.projectName}_${deliverable.targetPlatform}.txt`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

// 10. Event Bindings & Init
document.addEventListener("DOMContentLoaded", () => {
  // Navigation tabs switches
  document
    .getElementById("nav-dashboard")
    .addEventListener("click", () => switchPageTab("dashboard-section"));
  document
    .getElementById("nav-create-project")
    .addEventListener("click", () => {
      state.wizard.step = 1;
      updateWizardStepUI();
      switchPageTab("create-project-section");
    });
  document
    .getElementById("quickCreateProjectBtn")
    .addEventListener("click", () => {
      state.wizard.step = 1;
      updateWizardStepUI();
      switchPageTab("create-project-section");
    });
  document
    .getElementById("cancelWizardBtn")
    .addEventListener("click", () => switchPageTab("dashboard-section"));

  // Sidebar collapse toggle
  const sidebar = document.getElementById("sidebar");
  const collapseBtn = document.getElementById("collapseBtn");
  if (collapseBtn && sidebar) {
    collapseBtn.addEventListener("click", () => {
      sidebar.classList.toggle("collapsed");
      const icon = collapseBtn.querySelector("i");
      if (sidebar.classList.contains("collapsed")) {
        icon.className = "fa-solid fa-chevron-right";
      } else {
        icon.className = "fa-solid fa-chevron-left";
      }
    });
  }

  // Clear system data reset button
  document.getElementById("nav-clear-data").addEventListener("click", () => {
    if (confirm("確定要清空所有專案、活動紀錄，將系統恢復至初始化狀態嗎？")) {
      localStorage.removeItem(STORAGE_KEY_PROJECTS);
      localStorage.removeItem(STORAGE_KEY_ACTIVITIES);
      state.projects = [];
      state.activities = [
        {
          id: "act_init",
          type: "system",
          text: "系統資料已重設，已恢復至初始化狀態。",
          time: "剛剛",
        },
      ];
      saveState();
      switchPageTab("dashboard-section");
    }
  });

  // Light/Dark Theme toggle
  const themeBtn = document.getElementById("themeToggleBtn");
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const html = document.documentElement;
      const icon = themeBtn.querySelector("i");
      if (html.getAttribute("data-theme") === "dark") {
        html.setAttribute("data-theme", "light");
        icon.className = "fa-solid fa-sun";
        state.theme = "light";
      } else {
        html.setAttribute("data-theme", "dark");
        icon.className = "fa-solid fa-moon";
        state.theme = "dark";
      }
      saveState();
    });

    // Apply saved theme
    const html = document.documentElement;
    const icon = themeBtn.querySelector("i");
    if (state.theme === "light") {
      html.setAttribute("data-theme", "light");
      icon.className = "fa-solid fa-sun";
    } else {
      html.setAttribute("data-theme", "dark");
      icon.className = "fa-solid fa-moon";
    }
  }

  // Initialize Wizard Step 1 platforms card selections
  initStep1Events();

  // Wizard flow controls
  const nextBtn = document.getElementById("wizardNextBtn");
  const backBtn = document.getElementById("wizardBackBtn");

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      const currentStep = state.wizard.step;

      if (currentStep === 1) {
        if (state.wizard.selectedPlatforms.length === 0) {
          alert("請至少勾選一個發布平台！");
          return;
        }
        state.wizard.step = 2;
        updateWizardStepUI();
      } else if (currentStep === 2) {
        if (state.wizard.selectedDeliverables.length === 0) {
          alert("請至少勾選一個成品型態！");
          return;
        }
        state.wizard.step = 3;
        updateWizardStepUI();
      } else if (currentStep === 3) {
        state.wizard.step = 4;
        updateWizardStepUI();
      } else if (currentStep === 4) {
        const projName = document
          .getElementById("projectNameInput")
          .value.trim();
        const ta = document.getElementById("taInput").value.trim();
        const topic = document.getElementById("topicInput").value.trim();
        const painPoints = document
          .getElementById("painPointInput")
          .value.trim();
        const coreMessage = document
          .getElementById("coreMessageInput")
          .value.trim();

        if (!projName || !ta || !topic || !painPoints || !coreMessage) {
          alert("請填寫所有標註 * 的必填欄位！");
          return;
        }
        state.wizard.step = 5;
        updateWizardStepUI();
      } else if (currentStep === 5) {
        launchProject();
      }
    });
  }

  if (backBtn) {
    backBtn.addEventListener("click", () => {
      if (state.wizard.step > 1) {
        state.wizard.step--;
        updateWizardStepUI();
      }
    });
  }

  // Autofill brief template button
  const autofillBtn = document.getElementById("autofillBriefBtn");
  if (autofillBtn) {
    autofillBtn.addEventListener("click", () => {
      const scenario =
        MOCK_SCENARIOS[Math.floor(Math.random() * MOCK_SCENARIOS.length)];

      document.getElementById("projectNameInput").value = scenario.projectName;
      document.getElementById("taInput").value = scenario.ta;
      document.getElementById("topicInput").value = scenario.topic;
      document.getElementById("painPointInput").value = scenario.painPoints;
      document.getElementById("coreMessageInput").value = scenario.coreMessage;

      logActivity(
        "system",
        `AI 自動為您填寫了專案範本：<strong>${scenario.projectName}</strong>。`,
      );
    });
  }

  // Project search box on Dashboard
  const searchInput = document.getElementById("projectSearchInput");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      renderProjectsList(e.target.value);
    });
  }

  // Work Studio stage navigation controls
  const studioPrevBtn = document.getElementById("studioPrevStageBtn");
  const studioNextBtn = document.getElementById("studioNextStageBtn");
  const closeStudioBtn = document.getElementById("closeStudioBtn");

  if (studioPrevBtn)
    studioPrevBtn.addEventListener("click", retreatStudioStage);
  if (studioNextBtn)
    studioNextBtn.addEventListener("click", advanceStudioStage);
  if (closeStudioBtn) closeStudioBtn.addEventListener("click", closeWorkStudio);

  // Initial tab loading
  switchPageTab("dashboard-section");
});
