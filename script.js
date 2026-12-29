// 核心音频文件（初始加载）
const coreAudioFiles = [
  // 根音频文件夹
  "audio/beep.mp3",
  "audio/button.m4a",
  "audio/bouncing.m4a",
  "audio/dragging.m4a",
  "audio/success.m4a",
  "audio/bell1.mp3",
  "audio/bell2.mp3",
  "audio/bell3.mp3",
  "audio/fast.mp3",
  "audio/group.mp3",
  "audio/pagebtn.mp3",
  "audio/jcxbroken.m4a",
  "audio/ballwall.mp3",
  "audio/ballball.mp3",
  "audio/ballglasslong.mp3",
  "audio/ballglassshort.mp3",
  "audio/emo.m4a",
  "audio/ua.m4a",
  "audio/ui.m4a",
  "audio/KevinVillecco-Yoshigemia.mp3",
  "audio/open.mp3",
  "audio/close.mp3",
  "audio/relax.mp3",
  "audio/autoopen.mp3",
  "audio/autoclose.mp3",

  // ========== 台球游戏音效 ==========
  "audio/brake.mp3",
  "audio/boom.mp3",
  "audio/cue.mp3",
  "audio/catch.mp3",
  "audio/moonspell.mp3",
  "audio/song.mp3",
  "audio/laugh.mp3",
  "audio/smallcry1.mp3",
  "audio/smallcry2.mp3",
  "audio/smallcry3.mp3",
  "audio/bigcry.mp3",

  // Combo audio files
  "audio/5.mp3",
  "audio/10.mp3",
  "audio/15.mp3",
  "audio/20.mp3",
  "audio/25.mp3",
  "audio/30.mp3",
  "audio/35.mp3",
  "audio/40.mp3",
  "audio/45.mp3",
];

// 水箱场景音频文件（后台加载）
const tankAudioFiles = [
  "audio/water/into1.mp3",
  "audio/water/into2.mp3",
  "audio/water/into3.mp3",
  "audio/water/into4.mp3",
  "audio/water/into5.mp3",
  "audio/water/high1.mp3",
  "audio/water/high2.mp3",
  "audio/water/high3.mp3",
  "audio/water/low1.mp3",
  "audio/water/low2.mp3",
  "audio/water/low3.mp3",
  "audio/water/up1.mp3",
  "audio/water/up2.mp3",
  "audio/water/up3.mp3",
  "audio/water/down1.mp3",
  "audio/water/down2.mp3",
  "audio/water/down3.mp3",
  "audio/water/constant1.mp3",
  "audio/water/constant2.mp3",
  "audio/water/maxuphigh1.mp3",
  "audio/water/maxuphigh2.mp3",
  "audio/water/maxuphigh3.mp3",
  "audio/water/maxuplow1.mp3",
  "audio/water/maxuplow2.mp3",
  "audio/water/maxuplow3.mp3",
  "audio/water/maxdownlow1.mp3",
  "audio/water/maxdownlow2.mp3",
  "audio/water/maxdownlow3.mp3",
  "audio/water/maxdownhigh1.mp3",
  "audio/water/maxdownhigh2.mp3",
  "audio/water/maxdownhigh3.mp3",
];

// 钢琴音乐文件（后台加载，用于困难难度）
const pianoAudioFiles = [
  "audio/music/A3.mp3",
  "audio/music/A4.mp3",
  "audio/music/A5.mp3",
  "audio/music/B3.mp3",
  "audio/music/B4.mp3",
  "audio/music/B5.mp3",
  "audio/music/C3.mp3",
  "audio/music/C4.mp3",
  "audio/music/C5.mp3",
  "audio/music/C6.mp3",
  "audio/music/D3.mp3",
  "audio/music/D4.mp3",
  "audio/music/D5.mp3",
  "audio/music/E3.mp3",
  "audio/music/E4.mp3",
  "audio/music/E5.mp3",
  "audio/music/F3.mp3",
  "audio/music/F4.mp3",
  "audio/music/F5.mp3",
  "audio/music/G3.mp3",
  "audio/music/G4.mp3",
  "audio/music/G5.mp3",
  "audio/music/sA3.mp3",
  "audio/music/sA4.mp3",
  "audio/music/sA5.mp3",
  "audio/music/sC3.mp3",
  "audio/music/sC4.mp3",
  "audio/music/sC5.mp3",
  "audio/music/sD3.mp3",
  "audio/music/sD4.mp3",
  "audio/music/sD5.mp3",
  "audio/music/sF3.mp3",
  "audio/music/sF4.mp3",
  "audio/music/sF5.mp3",
  "audio/music/sG3.mp3",
  "audio/music/sG4.mp3",
  "audio/music/sG5.mp3",
];

const achievementsUnlocked = [
  false, false, false, false,
  false, false, false, false,
  false, false, false, false,
  false, false, false, false,
  false, false, false, false,
  false, false, false, false,
  false, false, false, false,
  false, false, false, false,
  false, false, false, false,
  false, false, false, false,
];

// ========== 每日游戏记录 ==========
// 获取今日日期字符串 (YYYY-MM-DD)
function getTodayDate() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

// 从 localStorage 加载游戏日期记录
function loadPlayDates() {
  const saved = localStorage.getItem("jigsaw_play_dates");
  return saved ? JSON.parse(saved) : [];
}

// 保存今日到游戏日期记录（去重）
function addPlayDate() {
  const dates = loadPlayDates();
  const today = getTodayDate();
  if (!dates.includes(today)) {
    dates.push(today);
    localStorage.setItem("jigsaw_play_dates", JSON.stringify(dates));
  }
  return dates;
}

// 计算连续天数（从今天往前数，每一天必须都有记录）
function getConsecutiveDays() {
  const dates = loadPlayDates();
  if (dates.length === 0) return 0;
  const dateSet = new Set(dates);
  let count = 0;
  const current = new Date();
  current.setHours(0, 0, 0, 0);
  // 如果今天没玩但昨天玩了，从昨天开始算连续；如果今天玩了从今天开始算
  const todayStr = getTodayDate();
  if (!dateSet.has(todayStr)) {
    current.setDate(current.getDate() - 1);
  }
  while (true) {
    const y = current.getFullYear();
    const m = String(current.getMonth() + 1).padStart(2, "0");
    const d = String(current.getDate()).padStart(2, "0");
    if (dateSet.has(`${y}-${m}-${d}`)) {
      count++;
      current.setDate(current.getDate() - 1);
    } else {
      break;
    }
  }
  return count;
}

// 核心音频加载计数
let coreAudioLoadedCount = 0;
let coreAudioTotalCount = coreAudioFiles.length;

// 绘画图片加载计数（后台加载）
let paintingImagesLoadedCount = 0;
let paintingImagesTotalCount = 100;
let paintingImagesLoadingComplete = false;

// 水箱音频加载计数（后台加载）
let tankAudioLoadedCount = 0;
let tankAudioTotalCount = tankAudioFiles.length;
let tankAudioLoadingComplete = false;

// 钢琴音乐加载计数（后台加载，用于困难难度）
let pianoAudioLoadedCount = 0;
let pianoAudioTotalCount = pianoAudioFiles.length;
let pianoAudioLoadingComplete = false;

let loadingComplete = false;

// 手机和平板。iOS 在点击屏幕前不会加载音频，流量也有限，所以不预加载，用到时再取
const isTouchDevice = window.matchMedia("(hover: none) and (pointer: coarse)").matches;

// Paintings image paths (source2) - will be populated dynamically
const paintingImages = [];

// Track if current source2 paintings are all solved
let currentSource2AllSolved = false;

// Track solve time for each puzzle
let puzzleSolveTimes = {}; // puzzle index -> start time
let puzzleFirstDragDone = {}; // puzzle index -> boolean

// Solved paintings storage with difficulty tracking
function getSolvedPaintings() {
  const stored = localStorage.getItem("jigsaw_solved_paintings");
  return stored ? JSON.parse(stored) : {};
}

function addSolvedPainting(imagePath, difficulty, puzzleIdx) {
  const solved = getSolvedPaintings();
  // Extract the number from the path (e.g., "images/paintings/1.jpg" -> "1")
  const match = imagePath.match(/images\/paintings\/(\d+)\.jpg/);
  if (match) {
    const num = match[1];
    // Calculate solve time if available
    const solveTime = puzzleSolveTimes[puzzleIdx] ?
      Math.round(gameNow() - puzzleSolveTimes[puzzleIdx]) : 0;
    // Get max combo (0 if round not confirmed yet)
    const combo = maxComboPerPuzzle[puzzleIdx] ? maxComboPerPuzzle[puzzleIdx] : 0;

    // Only update if this is a higher difficulty than previously recorded, or same difficulty but higher solve time
    // OR same difficulty but higher combo
    const shouldUpdate = !solved[num] ||
      difficulty > solved[num].difficulty ||
      (difficulty === solved[num].difficulty && combo > (solved[num].combo || 0)) ||
      (difficulty === solved[num].difficulty && solveTime < (solved[num].solveTime || 0));

    // Only update if this is a higher difficulty than previously recorded
    if (shouldUpdate) {
      solved[num] = {
        difficulty: difficulty,
        timestamp: Date.now(),
        solveTime: solveTime,
        combo: combo
      };
      localStorage.setItem("jigsaw_solved_paintings", JSON.stringify(solved));
    }
    // Count unique solved paintings for collection achievements
    const solvedCount = Object.keys(solved).length;
    if (solvedCount >= 1) {
      if (!achievementsUnlocked[21]) {
        window.unlockAchievement(22);
      }
    }
    if (solvedCount >= 5) {
      if (!achievementsUnlocked[22]) {
        window.unlockAchievement(23);
      }
    }
    if (solvedCount >= 20) {
      if (!achievementsUnlocked[23]) {
        window.unlockAchievement(24);
      }
    }
    if (solvedCount >= 50) {
      if (!achievementsUnlocked[24]) {
        window.unlockAchievement(25);
      }
    }
    if (solvedCount >= 88) {
      if (!achievementsUnlocked[25]) {
        window.unlockAchievement(26);
      }
    }
    // 成就#39 "八十一难" - 在炼狱难度下完成81幅世界名画 (i=38)
    // 统计所有已记录画作中难度为4（炼狱）的数量
    let purgatoryCount = 0;
    for (const key in solved) {
      if (solved[key].difficulty === 4) {
        purgatoryCount++;
      }
    }
    if (purgatoryCount >= 81) {
      if (!achievementsUnlocked[38]) {
        window.unlockAchievement(39);
      }
    }
  }
}

// Record first drag time for a puzzle
function recordFirstDrag(puzzleIdx) {
  if (!puzzleFirstDragDone[puzzleIdx]) {
    puzzleSolveTimes[puzzleIdx] = gameNow();
    puzzleFirstDragDone[puzzleIdx] = true;
  }
}

// Reset puzzle tracking when starting a new round
function resetPuzzleTracking() {
  puzzleSolveTimes = {};
  puzzleFirstDragDone = {};
}

function isPaintingSolved(imagePath) {
  const solved = getSolvedPaintings();
  const match = imagePath.match(/images\/paintings\/(\d+)\.jpg/);
  return match && solved.hasOwnProperty(match[1]);
}

function getPaintingHighestDifficulty(imagePath) {
  const solved = getSolvedPaintings();
  const match = imagePath.match(/images\/paintings\/(\d+)\.jpg/);
  if (match && solved.hasOwnProperty(match[1])) {
    return solved[match[1]].difficulty;
  }
  return 0;
}

function getPaintingSolveTime(imagePath) {
  const solved = getSolvedPaintings();
  const match = imagePath.match(/images\/paintings\/(\d+)\.jpg/);
  if (match && solved.hasOwnProperty(match[1])) {
    return solved[match[1]].timestamp;
  }
  return 0;
}

// Check if all current source2 paintings are solved
function checkSource2AllSolved() {
  if (currentSource !== 2) return false;
  return imagePaths.every((img) => isPaintingSolved(img));
}

// Get solved count for source2
function getSource2SolvedCount() {
  const solved = getSolvedPaintings();
  return Object.keys(solved).length;
}

// 初始化绘画图片（后台加载，不阻塞主加载流程）
function initPaintingImages() {
  if (isTouchDevice) {
    for (let i = 1; i <= paintingImagesTotalCount; i++) {
      paintingImages.push(`images/paintings/${i}.jpg`);
    }
    paintingImagesLoadedCount = paintingImagesTotalCount;
    updatePaintingLoadingProgress();
    return;
  }
  for (let i = 1; i <= paintingImagesTotalCount; i++) {
    const img = new Image();
    const src = `images/paintings/${i}.jpg`;
    img.src = src;

    img.addEventListener("load", () => {
      paintingImages.push(src);
      paintingImagesLoadedCount++;
      updatePaintingLoadingProgress();
    });

    img.addEventListener("error", () => {
      paintingImages.push(src);
      paintingImagesLoadedCount++;
      updatePaintingLoadingProgress();
    });
  }
}

// 更新绘画图片加载进度
function updatePaintingLoadingProgress() {
  const progress = paintingImagesLoadedCount / paintingImagesTotalCount;
  const percentage = Math.round(progress * 100);

  const source2Btn = document.getElementById("source2");
  const progressBar = document.getElementById("paintingProgressBar");
  const progressText = document.getElementById("paintingProgressText");

  if (progressBar) {
    // 粉色进度条从左向右填充
    progressBar.style.width = percentage + "%";
  }

  if (progressText) {
    progressText.textContent = currentLang === "zh" ? `名画加载中 ${percentage}%` : `Loading masterpieces ${percentage}%`;
  }

  if (progress >= 1 && !paintingImagesLoadingComplete) {
    paintingImagesLoadingComplete = true;
    // 只有在source2已解锁的情况下才启用按钮
    if (source2Btn && source2Unlocked) {
      // 对局进行中（昵称框被锁）不启用，重新开始时再启用
      source2Btn.disabled = document.getElementById("nicknameInput").disabled;
      if (progressText) {
        progressText.textContent = currentLang === "zh" ? "名画就绪" : "Masterpieces ready";
      }
    }
    // 更新按钮样式
    updateSource2ButtonStyle();
  }
}

// 更新source2按钮样式
function updateSource2ButtonStyle() {
  const source2Btn = document.getElementById("source2");
  const progressContainer = document.getElementById("paintingProgressContainer");

  if (source2Btn && progressContainer) {
    if (paintingImagesLoadingComplete) {
      // 加载完成，移除进度条，显示正常按钮样式
      progressContainer.style.display = "none";
      source2Btn.style.opacity = "1";
      source2Btn.style.cursor = "pointer";
    } else {
      // 加载中，显示进度条
      progressContainer.style.display = "flex";
    }
  }
}

// 加载水箱音频（后台加载）
function loadTankAudioFiles() {
  if (isTouchDevice) {
    tankAudioLoadedCount = tankAudioTotalCount;
    updateTankAudioProgress();
    return;
  }
  tankAudioFiles.forEach((src) => {
    const audio = new Audio();
    audio.preload = "auto";
    audio.src = src;

    audio.addEventListener("loadeddata", () => {
      tankAudioLoadedCount++;
      updateTankAudioProgress();
    });

    audio.addEventListener("error", () => {
      tankAudioLoadedCount++;
      updateTankAudioProgress();
    });
  });
}

// 更新水箱音频加载进度
function updateTankAudioProgress() {
  const progress = tankAudioLoadedCount / tankAudioTotalCount;
  const percentage = Math.round(progress * 100);

  const pauseButton = document.getElementById("pauseButton");
  const progressBar = document.getElementById("tankAudioProgressBar");
  const progressText = document.getElementById("tankAudioProgressText");
  const progressContainer = document.getElementById("tankAudioProgressContainer");

  if (progressBar) {
    // 粉色进度条从左向右填充
    progressBar.style.width = percentage + "%";
  }

  if (progressText) {
    progressText.textContent = currentLang === "zh" ? `音效加载中 ${percentage}%` : `Loading sounds ${percentage}%`;
  }

  if (progress >= 1 && !tankAudioLoadingComplete) {
    tankAudioLoadingComplete = true;
    // 启用水箱开始按钮
    if (pauseButton) {
      pauseButton.disabled = false;
      pauseButton.style.opacity = "1";
      pauseButton.style.cursor = "pointer";
      pauseButton.textContent = currentLang === "zh" ? "开始" : "Start";
    }
    // 隐藏进度条容器
    if (progressContainer) {
      progressContainer.style.display = "none";
    }
  }
}

// 加载钢琴音乐（后台加载）
function loadPianoAudioFiles() {
  if (isTouchDevice) {
    pianoAudioLoadedCount = pianoAudioTotalCount;
    updatePianoAudioProgress();
    return;
  }
  pianoAudioFiles.forEach((src) => {
    const audio = new Audio();
    audio.preload = "auto";
    audio.src = src;

    audio.addEventListener("loadeddata", () => {
      pianoAudioLoadedCount++;
      updatePianoAudioProgress();
    });

    audio.addEventListener("error", () => {
      pianoAudioLoadedCount++;
      updatePianoAudioProgress();
    });
  });
}

// 更新钢琴音乐加载进度
function updatePianoAudioProgress() {
  const progress = pianoAudioLoadedCount / pianoAudioTotalCount;
  const percentage = Math.round(progress * 100);

  const difficulty3Btn = document.getElementById("difficulty3");
  const difficulty4Btn = document.getElementById("difficulty4");
  const progressBar = document.getElementById("pianoProgressBar");
  const progressText = document.getElementById("pianoProgressText");
  const progressContainer = document.getElementById("pianoProgressContainer");

  if (progressBar) {
    // 粉色进度条从左向右填充
    progressBar.style.width = percentage + "%";
  }

  if (progressText) {
    progressText.textContent = currentLang === "zh" ? `音乐加载中 ${percentage}%` : `Loading music ${percentage}%`;
  }

  if (progress >= 1 && !pianoAudioLoadingComplete) {
    pianoAudioLoadingComplete = true;
    // 启用困难难度按钮
    if (difficulty3Btn) {
      difficulty3Btn.disabled = false;
      difficulty3Btn.style.opacity = "1";
      difficulty3Btn.style.cursor = "pointer";
    }
    if (progressText) {
      progressText.textContent = currentLang === "zh" ? "音乐就绪" : "Music ready";
      setTimeout(() => {
        if (progressText) progressText.style.display = "none";
      }, 2000);
    }
    if (progressContainer) {
      progressContainer.style.display = "none";
    }
  }
}

function updateLoadingProgress() {
  const progress = coreAudioLoadedCount / coreAudioTotalCount;
  const percentage = Math.round(progress * 100);
  console.log("Loading progress:", percentage);
  const progressBar = document.getElementById("loadingProgress");
  const percentageText = document.getElementById("loadingPercentage");
  const startText = document.getElementById("startText");

  if (progressBar) {
    progressBar.style.width = percentage + "%";
  }
  if (percentageText) {
    percentageText.textContent = percentage + "%";
  }

  if (coreAudioLoadedCount >= coreAudioTotalCount && !loadingComplete) {
    loadingComplete = true;
    completeLoading();
  }
}

function completeLoading() {
  console.log("Reached");
  // Stop loading text toggle
  stopLoadingTextToggle();
  const loadingBar = document.getElementById("loadingBar");
  const startText = document.getElementById("startText");

  if (loadingBar) {
    loadingBar.style.display = "none";
  }
  if (startText) {
    startText.style.display = "flex";
  }
}

function loadCoreAudioFiles() {
  if (isTouchDevice) {
    coreAudioLoadedCount = coreAudioTotalCount;
    updateLoadingProgress();
    return;
  }
  coreAudioFiles.forEach((src) => {
    const audio = new Audio();
    audio.preload = "auto";
    audio.src = src;

    audio.addEventListener("loadeddata", () => {
      coreAudioLoadedCount++;
      updateLoadingProgress();
    });

    audio.addEventListener("error", () => {
      // Even if there's an error, count it as loaded to avoid blocking
      coreAudioLoadedCount++;
      updateLoadingProgress();
    });
  });
}

// Start loading when the DOM is loaded
document.addEventListener("DOMContentLoaded", function () {
  // 初始隐藏startText
  const startText = document.getElementById("startText");
  if (startText) {
    startText.style.display = "none";
  }
  // Start loading text toggle
  startLoadingTextToggle();

  // 初始加载：只加载核心音频
  loadCoreAudioFiles();

  // 后台并行加载：绘画图片、水箱音频和钢琴音乐
  initPaintingImages();
  loadTankAudioFiles();
  loadPianoAudioFiles();
});

// Default image paths (source1)
const defaultImagePaths = [
  "images/eureka.png",
  "images/apple.png",
  "images/hongbao.png",
];

// Current image paths being used
let imagePaths = [...defaultImagePaths];
const audioFiles = ["audio/emo.mp3", "audio/ua.mp3", "audio/ui.mp3"];
let bunClickCount = 0;

let hasFinishedRound = false;

let currentLang = "zh"; // Default language: Chinese

// Loading text toggle variables
let loadingTextIndex = 0;
let loadingTextInterval = null;
const loadingTexts = {
  zh: ["加载中（卡住的话就刷新页面！）……", "初次加载请耐心等候"],
  en: ["loading (if stuck, refresh the page) ...", "patience for first loading"]
};

// Function to start loading text toggle
function startLoadingTextToggle() {
  if (loadingTextInterval) return;
  const loadingElement = document.querySelector("#loadingBar div:first-child");
  console.log(loadingElement);
  if (!loadingElement) return;
  console.log(loadingTexts[currentLang]);

  loadingTextInterval = setInterval(() => {
    loadingTextIndex = (loadingTextIndex + 1) % 2;
    loadingElement.textContent = loadingTexts[currentLang][loadingTextIndex];
  }, 5000);
}

// Function to stop loading text toggle
function stopLoadingTextToggle() {
  if (loadingTextInterval) {
    clearInterval(loadingTextInterval);
    loadingTextInterval = null;
    console.log("Loading text toggle stopped");
  }
}

// Sliding text animation variables
let slidingTrack = null;
let slidingAnimationId = null;
let slidingOffset = 0;
let slidingTextWidth = 0; // Store calculated text width

// Function to get current sliding text content
function getSlidingTextContent() {
  return currentLang === "zh" ? "移山工作室出品" : "Made by Moventertain Studio";
}

// Function to initialize sliding text
function initSlidingText() {
  const container = document.getElementById('slidingTextContainer');
  slidingTrack = document.getElementById('slidingTrack');
  if (!container || !slidingTrack) return;

  // Clear existing content
  slidingTrack.innerHTML = '';
  slidingOffset = 0;

  // Calculate text width and fill the track
  const tempSpan = document.createElement('span');
  tempSpan.className = 'sliding-text';
  tempSpan.textContent = getSlidingTextContent();
  document.body.appendChild(tempSpan);
  slidingTextWidth = tempSpan.offsetWidth + 20; // Include margin
  document.body.removeChild(tempSpan);

  // Fill the track with enough text instances
  const containerWidth = container.offsetWidth;
  const instancesNeeded = Math.ceil(containerWidth / slidingTextWidth) + 2;

  for (let i = 0; i < instancesNeeded; i++) {
    const span = document.createElement('span');
    span.className = 'sliding-text';
    span.textContent = getSlidingTextContent();
    slidingTrack.appendChild(span);
  }

  // Start animation
  startSlidingAnimation();
}

// Function to start sliding animation
function startSlidingAnimation() {
  if (!slidingTrack) return;

  const animate = () => {
    slidingOffset -= 0.5; // Slow speed
    slidingTrack.style.transform = `translateX(${slidingOffset}px)`;

    // Check if we need to add/remove elements
    if (slidingOffset <= -slidingTextWidth) {
      // Remove leftmost element
      if (slidingTrack.firstChild) {
        slidingTrack.removeChild(slidingTrack.firstChild);
      }
      // Add new rightmost element
      const span = document.createElement('span');
      span.className = 'sliding-text';
      span.textContent = getSlidingTextContent();
      slidingTrack.appendChild(span);
      slidingOffset += slidingTextWidth;
    }

    slidingAnimationId = requestAnimationFrame(animate);
  };

  animate();
}

// Function to stop sliding animation
function stopSlidingAnimation() {
  if (slidingAnimationId) {
    cancelAnimationFrame(slidingAnimationId);
    slidingAnimationId = null;
  }
}

// Function to update sliding text based on language
function updateSlidingText() {
  const container = document.getElementById('slidingTextContainer');
  if (!container || !container.classList.contains('visible')) return;

  // Stop current animation
  stopSlidingAnimation();

  // Reinitialize with new language
  initSlidingText();
}

// Door button state management
let source2VisitedCount = 0;
let doorAnimationInterval = null;

function getSource2SolvedCount() {
  const solved = getSolvedPaintings();
  return Object.keys(solved).length;
}

function stopDoorAnimation() {
  if (doorAnimationInterval) {
    clearInterval(doorAnimationInterval);
    doorAnimationInterval = null;
  }
}

function startDoorAnimation(period) {
  stopDoorAnimation();
  let isOpen = false;
  let volume = Math.pow(0.95, (10 * 1000) / period);
  doorAnimationInterval = setInterval(() => {
    isOpen = !isOpen;
    const doorImg = document.getElementById("doorImg");
    if (doorImg) {
      doorImg.src = isOpen ? "images/open.png" : "images/close.png";
      // Play auto open/close audio
      playSFX(isOpen ? "audio/autoopen.mp3" : "audio/autoclose.mp3", volume);
    }
  }, period);
}

function updateDoorButtonState(mode) {
  const solvedCount = getSource2SolvedCount();
  const doorImg = document.getElementById("doorImg");

  // Update visited count to catch up with solved count
  if (source2VisitedCount < solvedCount && mode === "click") {
    source2VisitedCount = solvedCount;
    localStorage.setItem(
      "jigsaw_source2_visited",
      source2VisitedCount.toString(),
    );
  }

  const difference = solvedCount - source2VisitedCount;

  if (difference > 0 && doorImg) {
    // Start animation: period = 10 seconds / difference
    const period = (10 * 1000) / difference; // Minimum 100ms
    startDoorAnimation(period);
  } else {
    // Stop animation and reset to closed state
    stopDoorAnimation();
    if (doorImg) {
      doorImg.src = "images/close.png";
    }
  }
}

// Difficulty settings
let currentDifficulty = 1; // 1: 休闲, 2: 普通, 3: 困难, 4: 炼狱
let difficultySelected = false; // 标记是否已选择难度
let difficulty4Unlocked = false; // 标记难度4是否已解锁
let difficulty3SolvedOnce = false; // 标记难度3是否已解决一次

// Piano note bouncing sound variables
let noteIndex = 0;
let currentSong = [];
let currentSongKey = null; // Track the current song key

// Combo mechanism variables
let maxCombo = 0;
let currentCombo = 0;
let comboLimit = 10000; // 2 seconds combo limit
let lastMergeTime = 0;
let comboAnimations = []; // Track active combo animations
let allTimeMaxCombo = 0; // Track all-time maximum combo
let completedDifficulty = 1; // Track the difficulty of the last completed round
let maxComboPerPuzzle = []; // Track max combo for each puzzle individually  // ADD THIS LINE
let beepInterval = null; // Track beep sound interval
let enableBeepSounds = true; // Toggle for beep sounds
let usedKidMode = false; // Track if kid mode was used during this round
let comboStartTime = 0; // Track the time of first merge for speed achievements

// Get combo text color style based on difficulty
function getComboColorStyle(difficulty) {
  switch (difficulty) {
    case 1:
      return { color: '#cd7f32', textShadow: '2px 2px 4px rgba(0, 0, 0, 0.5), 0 0 10px rgba(205, 127, 50, 0.5)', animation: '' };
    case 2:
      return { color: '#c0c0c0', textShadow: '2px 2px 4px rgba(0, 0, 0, 0.5), 0 0 10px rgba(192, 192, 192, 0.5)', animation: '' };
    case 3:
      return { color: '#ffd700', textShadow: '2px 2px 4px rgba(0, 0, 0, 0.5), 0 0 10px rgba(255, 215, 0, 0.5)', animation: '' };
    case 4:
      return { color: '#5bcffa', textShadow: '2px 2px 4px rgba(0, 0, 0, 0.5), 0 0 15px rgba(91, 207, 250, 0.8)', animation: 'animation: comboFlicker 3s ease-in-out infinite' };
    default:
      return { color: '#ff69b4', textShadow: '2px 2px 4px rgba(0, 0, 0, 0.5)', animation: '' };
  }
}

// Initialize combo at the start of a new round
function initCombo() {
  maxCombo = 0;
  currentCombo = 0;
  lastMergeTime = 0;
  maxComboPerPuzzle = [];
  comboStartTime = 0;
}

// Handle combo when a piece is merged
function handleCombo(puzzleIdx, piece) {
  // Check if the dragged piece has ever been merged before
  // If so, don't increase combo
  if (piece.hasMerged) return;

  const now = gameNow();

  // Mark this piece as having been merged
  piece.hasMerged = true;

  // Check if within combo time limit
  if (now - lastMergeTime <= comboLimit && lastMergeTime > 0) {
    currentCombo++;
    // Update max combo if exceeded
    if (currentCombo > maxCombo) {
      maxCombo = currentCombo;
    }
  } else {
    // Reset combo if time limit exceeded
    currentCombo = 1;
  }
  // Record the start time of first merge for speed achievements
  if (comboStartTime === 0) {
    comboStartTime = now;
  }

  // Update last merge time
  lastMergeTime = now;

  // Update per-puzzle max combo
  if (!maxComboPerPuzzle[puzzleIdx] || currentCombo > maxComboPerPuzzle[puzzleIdx]) {
    maxComboPerPuzzle[puzzleIdx] = currentCombo;
  }

  // Play combo audio when combo reaches multiples of 5
  if (currentCombo % 5 === 0 && currentCombo <= 45) {
    playSFX(`audio/${currentCombo}.mp3`, 0.5);
  }
  // 解锁成就#13 "连击达人" - 首次达成5连击
  if (currentCombo === 5) {
    if (!achievementsUnlocked[12]) {
      window.unlockAchievement(13);
    }
  }
  // 解锁成就#13 "连击达人" - 首次达成10连击
  if (currentCombo === 10) {
    if (!achievementsUnlocked[13]) {
      window.unlockAchievement(14);
    }
  }
  if (currentCombo === 20) {
    if (!achievementsUnlocked[14]) {
      window.unlockAchievement(15);
    }
  }
  if (currentCombo === 35) {
    if (!achievementsUnlocked[15]) {
      window.unlockAchievement(16);
    }
  }
  if (currentCombo === 45) {
    if (!achievementsUnlocked[16]) {
      window.unlockAchievement(17);
    }
  }
  // 解锁手速成就 - 在限定时间内达成特定连击数
  const elapsed = now - comboStartTime;
  // 成就#27 "手速达人" - 10秒内达成5连击
  if (currentCombo === 5 && elapsed <= 10000) {
    if (!achievementsUnlocked[26]) {
      window.unlockAchievement(27);
    }
  }
  // 成就#28 "手速新星" - 30秒内达成10连击
  if (currentCombo === 10 && elapsed <= 30000) {
    if (!achievementsUnlocked[27]) {
      window.unlockAchievement(28);
    }
  }
  // 成就#29 "手速大师" - 90秒内达成20连击
  if (currentCombo === 20 && elapsed <= 90000) {
    if (!achievementsUnlocked[28]) {
      window.unlockAchievement(29);
    }
  }
  // 成就#30 "手速王者" - 200秒内达成35连击
  if (currentCombo === 35 && elapsed <= 200000) {
    if (!achievementsUnlocked[29]) {
      window.unlockAchievement(30);
    }
  }
  // 成就#31 "手速冠军" - 360秒内达成45连击
  if (currentCombo === 45 && elapsed <= 360000) {
    if (!achievementsUnlocked[30]) {
      window.unlockAchievement(31);
    }
  }

  // Show combo text above the merged piece
  showComboText(currentCombo, puzzleIdx, piece);

  // Update combo display on page buttons
  updateComboDisplay();
}

// Show combo text animation above the merged piece
function showComboText(currentCombo, puzzleIdx, piece) {
  if (currentCombo === 1) return;
  const canvas = canvases[puzzleIdx];
  const rect = canvas.getBoundingClientRect();

  // Calculate position - center of the merged piece on screen
  // const screenX = piece.x;
  // const screenY = piece.y;
  const screenX = rect.left + (piece.x / canvas.width) * rect.width + pieceXSize / 4;
  const screenY = rect.top + (piece.y / canvas.height) * rect.height;

  // Create combo text element
  const comboElement = document.createElement('div');
  comboElement.className = `combo-text difficulty-${currentDifficulty}`;
  comboElement.textContent = 'ComBo!';
  comboElement.style.left = screenX + 'px';
  comboElement.style.top = screenY + 'px';
  comboElement.style.transform = 'translate(-50%, -100%)';
  comboElement.style.opacity = '1';

  document.body.appendChild(comboElement);

  // Add to active animations
  const animationId = Date.now();
  comboAnimations.push({ id: animationId, element: comboElement });

  // Animate opacity from 1 to 0 over comboLimit duration
  const startTime = gameNow();

  // Easing functions for smooth transitions
  const easeOutCubic = t => 1 - Math.pow(1 - t, 3);
  const easeInOutCubic = t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

  const animate = () => {
    const elapsed = gameNow() - startTime;
    const progress = Math.min(elapsed / comboLimit, 1);
    comboElement.style.opacity = (1 - progress).toString();

    // Move text upward
    const riseDistance = 50;
    comboElement.style.top = (screenY - progress * riseDistance) + 'px';

    // Size animation: 
    // First 1/5 of comboLimit: expand from 0.1 to 1 (10% to 100%)
    // Remaining 4/5 of comboLimit: shrink from 1 to 0.5 (100% to 50%)
    let scale;
    const expandPhase = 0.1; // 1/5 of combo limit

    if (progress < expandPhase) {
      // Expansion phase: easeOut for smooth start
      const expandProgress = progress / expandPhase;
      const easedProgress = easeOutCubic(expandProgress);
      scale = 0.1 + easedProgress * 0.9; // from 0.1 to 1
    } else {
      // Shrink phase: easeInOut for smooth start and end
      const shrinkProgress = (progress - expandPhase) / (1 - expandPhase);
      const easedProgress = easeInOutCubic(shrinkProgress);
      scale = 1 - easedProgress * 0.5; // from 1 to 0.5
    }

    comboElement.style.transform = `translate(-50%, -100%) scale(${scale})`;

    if (progress < 1) {
      requestAnimationFrame(animate);
    } else {
      // Remove element and clean up
      comboElement.remove();
      comboAnimations = comboAnimations.filter(a => a.id !== animationId);
    }
  };

  requestAnimationFrame(animate);
}

// Add new variables for combo animation
let comboAnimationFrame = null;
let lastComboUpdateTime = 0;
let flashingButtons = []; // Track all flashing buttons

// Update combo display on the currently active page button
function updateComboDisplay() {
  const activeBtn = document.querySelector('.page-btn.active');
  if (!activeBtn || currentCombo === 0) return;

  // Show combo count on active page button
  showComboOnButton(activeBtn);

  // Start combo animation loop
  startComboAnimation();
}

// Show combo text on a button
function showComboOnButton(btn) {
  btn.classList.add('combo-display');
  btn.classList.remove('combo-flashing');
  // Remove any existing inner text element
  const existingInner = btn.querySelector('.combo-text-inner');
  if (existingInner) {
    btn.removeChild(existingInner);
  }
  // Create inner element for combo text
  const innerText = document.createElement('span');
  innerText.className = 'combo-text-inner';
  innerText.textContent = currentCombo.toString();
  btn.innerHTML = '';
  btn.appendChild(innerText);
  // Remove background image when showing combo
  btn.style.backgroundImage = 'none';
}

// Stop flashing for a specific button
function stopFlashingForButton(btn) {
  btn.classList.remove('combo-flashing');
  btn.classList.remove('combo-display');
  btn.style.animationDuration = '';
  // Remove inner text element
  const innerText = btn.querySelector('.combo-text-inner');
  if (innerText) {
    btn.removeChild(innerText);
  }
  btn.textContent = '';
}

// Restore button image
function restoreButtonImage(btn) {
  btn.style.backgroundImage = '';
  btn.style.color = '';
}

// Clear combo and reset display
function clearCombo() {
  // Update all-time max combo before resetting
  if (maxCombo > allTimeMaxCombo) {
    allTimeMaxCombo = maxCombo;
  }
  currentCombo = 0;
  lastMergeTime = 0;
  cancelAnimationFrame(comboAnimationFrame);
  comboAnimationFrame = null;

  // Stop all flashing buttons
  const allPageBtns = document.querySelectorAll('.page-btn');
  allPageBtns.forEach(btn => {
    stopFlashingForButton(btn);
    restoreButtonImage(btn);
  });

  // updateComboDisplay();

  // Remove all active combo animations
  comboAnimations.forEach(anim => {
    if (anim.element.parentNode) {
      document.body.removeChild(anim.element);
    }
  });
  comboAnimations = [];
}

// Start combo animation
function startComboAnimation() {
  console.log(comboAnimationFrame);
  if (comboAnimationFrame) return;

  let activeBtn = document.querySelector('.page-btn.active');
  if (!activeBtn) return;

  let lastBeepTime = 0;

  const animateCombo = () => {
    // Check if still on active button
    let currentActiveBtn = document.querySelector('.page-btn.active');
    if (currentActiveBtn !== activeBtn) {
      // Button is no longer active, stop animating it
      stopFlashingForButton(activeBtn);
      restoreButtonImage(activeBtn);
      // Start animation on new active button if combo still active
      if (currentActiveBtn && currentCombo > 0) {
        showComboOnButton(currentActiveBtn);
        startComboAnimation();
      }
      activeBtn = currentActiveBtn;
    }

    const elapsed = gameNow() - lastMergeTime;
    const halfLimit = comboLimit / 2; // 5000ms

    if (elapsed >= comboLimit) {
      stopComboAnimation();
      // Play relax sound when combo ends
      playSFX("audio/relax.mp3", 0.3);
      // Restore button image after combo ends
      restoreButtonImage(activeBtn);
      return;
    }

    if (elapsed < halfLimit) {
      // First half: Gradually change color from #ff8fab to #ffb3c2
      const progress = elapsed / halfLimit;
      // #ff8fab -> #ffb3c2
      const r = 255;
      const g = Math.round(137 + progress * (179 - 137)); // 137 -> 179
      const b = Math.round(171 + progress * (194 - 171)); // 171 -> 194
      const innerText = activeBtn.querySelector('.combo-text-inner');
      if (innerText) {
        innerText.style.color = `rgb(${r}, ${g}, ${b})`;
      }
      activeBtn.classList.remove('combo-flashing');
      // Stop beep interval if running
      if (beepInterval) {
        clearInterval(beepInterval);
        beepInterval = null;
      }
    } else {
      // Second half: Black color with flashing
      const innerText = activeBtn.querySelector('.combo-text-inner');
      if (innerText) {
        innerText.style.color = '#000000';
      }
      activeBtn.classList.add('combo-flashing');

      // Calculate flash frequency (1Hz to 5Hz)
      const flashProgress = (elapsed - halfLimit) / halfLimit;
      const frequency = 1 + flashProgress * 4; // 1Hz -> 5Hz
      const period = 1000 / frequency;

      // Update animation duration dynamically on inner text
      const comboTextInner = activeBtn.querySelector('.combo-text-inner');
      if (comboTextInner) {
        comboTextInner.style.animationDuration = `${period / 2}ms`;
      }

      // Play beep sound in sync with each flash
      const currentTime = gameNow();
      if (currentTime - lastBeepTime >= period / 2 && enableBeepSounds) {
        beepSoundVolume = 0.2;
        playSFX("audio/beep.mp3", beepSoundVolume);
        lastBeepTime = currentTime;
      }
    }

    comboAnimationFrame = requestAnimationFrame(animateCombo);
  };

  animateCombo();
}

// Stop combo animation
function stopComboAnimation() {
  if (comboAnimationFrame) {
    cancelAnimationFrame(comboAnimationFrame);
    comboAnimationFrame = null;
  }

  // Stop beep interval
  if (beepInterval) {
    clearInterval(beepInterval);
    beepInterval = null;
  }

  const activeBtn = document.querySelector('.page-btn.active');
  const innerText = activeBtn.querySelector('.combo-text-inner');
  if (activeBtn) {
    activeBtn.classList.remove('combo-flashing');
    activeBtn.style.animationDuration = '';
  }
  activeBtn.removeChild(innerText);
}

// Available songs
const songs = {
  twinkle: [
    "C4",
    "C4",
    "G4",
    "G4",
    "A4",
    "A4",
    "G4",
    "F4",
    "F4",
    "E4",
    "E4",
    "D4",
    "D4",
    "C4",
    "G4",
    "G4",
    "F4",
    "F4",
    "E4",
    "E4",
    "D4",
    "G4",
    "G4",
    "F4",
    "F4",
    "E4",
    "E4",
    "D4",
    "C4",
    "C4",
    "G4",
    "G4",
    "A4",
    "A4",
    "G4",
    "F4",
    "F4",
    "E4",
    "E4",
    "D4",
    "D4",
    "C4",
  ], // Twinkle Twinkle Little Star
  minuet: [
    "D5",
    "G4",
    "A4",
    "B4",
    "C5",
    "D5",
    "G4",
    "G4",
    "E5",
    "C5",
    "D5",
    "E5",
    "sF5",
    "G5",
    "G4",
    "G4",
    "C5",
    "D5",
    "C4",
    "B4",
    "A4",
    "B4",
    "C4",
    "B4",
    "A4",
    "G4",
    "F4",
    "G4",
    "A4",
    "B4",
    "G4",
    "B4",
    "A4",
  ], // Minuets in G major and G minor
  furElise: [
    "E5",
    "sD5",
    "E5",
    "sD5",
    "E5",
    "B4",
    "D5",
    "C5",
    "A4",
    "C4",
    "E4",
    "A4",
    "B4",
    "E4",
    "sG4",
    "B4",
    "C5",
    "E4",
    "E5",
    "sD5",
    "E5",
    "sD5",
    "E5",
    "B4",
    "D5",
    "C5",
    "A4",
    "C4",
    "E4",
    "A4",
    "B4",
    "E4",
    "C5",
    "B4",
    "A4",
  ], // Fur Elise
  entertainer: [
    "D4",
    "sD4",
    "E4",
    "C5",
    "E4",
    "C5",
    "E4",
    "C5",
    "C5",
    "D5",
    "sD5",
    "E5",
    "C5",
    "D5",
    "E5",
    "B4",
    "D5",
    "C5",
    "D5",
    "sD5",
    "E4",
    "C5",
    "E4",
    "C5",
    "E4",
    "C5",
    "A4",
    "G4",
    "sF4",
    "A4",
    "C5",
    "E5",
    "D5",
    "C5",
    "A4",
    "D5",
    "D4",
    "sD4",
    "E4",
    "C5",
    "E4",
    "C5",
    "E4",
    "C5",
    "C5",
    "D5",
    "sD5",
    "E5",
    "C5",
    "D5",
    "E5",
    "B4",
    "D5",
    "C5",
    "C5",
    "D5",
    "E5",
    "C5",
    "D5",
    "E5",
    "C5",
    "D5",
    "C5",
    "E5",
    "C5",
    "D5",
    "E5",
    "C5",
    "D5",
    "C5",
    "E5",
    "C5",
    "D5",
    "E5",
    "B4",
    "D5",
    "C5",
  ], // The Entertainer
  rondoAllaTurca: [
    "B4",
    "A4",
    "sG4",
    "A4",
    "C5",
    "D5",
    "C5",
    "B4",
    "C5",
    "E5",
    "F5",
    "E5",
    "sD5",
    "E5",
    "B5",
    "A5",
    "sG5",
    "A5",
    "B5",
    "A5",
    "sG5",
    "A5",
    "C6",
    "A5",
    "C6",
    "B5",
    "A5",
    "G5",
    "A5",
    "B5",
    "A5",
    "G5",
    "A5",
    "B5",
    "A5",
    "G5",
    "sF5",
    "E5",
    "B4",
    "A4",
    "sG4",
    "A4",
    "C5",
    "D5",
    "C5",
    "B4",
    "C5",
    "E5",
    "F5",
    "E5",
    "sD5",
    "E5",
    "B5",
    "A5",
    "sG5",
    "A5",
    "B5",
    "A5",
    "sG5",
    "A5",
    "C6",
    "A5",
    "C6",
    "B5",
    "A5",
    "G5",
    "A5",
    "B5",
    "A5",
    "G5",
    "A5",
    "B5",
    "A5",
    "G5",
    "sF5",
    "E5",
    "B4",
    "A4",
    "sG4",
    "A4",
    "E5",
    "F5",
    "G5",
    "G5",
    "A4",
    "G4",
    "F4",
    "E4",
    "D4",
    "E4",
    "F4",
    "G4",
    "G4",
    "A4",
    "G4",
    "F4",
    "E4",
    "D4",
    "C4",
    "D4",
    "E4",
    "E4",
    "F4",
    "E4",
    "D4",
    "C4",
    "C4",
    "D4",
    "E4",
    "E4",
    "F4",
    "E4",
    "D4",
    "C4",
    "B4",
    "A4",
    "sG4",
    "A4",
    "C5",
    "D5",
    "C5",
    "B4",
    "C5",
    "E5",
    "F5",
    "E5",
    "sD5",
    "E5",
    "B5",
    "A5",
    "sG5",
    "A5",
    "B5",
    "A5",
    "sG5",
    "A5",
    "C6",
    "A5",
    "B5",
    "C5",
    "B5",
    "A5",
    "sG5",
    "A5",
    "E5",
    "F5",
    "D5",
    "C5",
    "B4",
    "A4",
  ], // Movement 3 (Rondo Alla Turca)
};

// ========== Sticker 管理系统 ==========
const StickerManager = {
    container: null,
    stickerImages: [], // 可用的sticker图片列表
    activeStickers: [], // 当前活跃的sticker
    spawnTimer: null,
    isActive: false,
    
    // 初始化：加载可用的sticker图片
    async init() {
        this.container = document.getElementById('stickerContainer');
        if (!this.container) return;
        
        // 动态探测可用的sticker图片
        this.stickerImages = await this.loadStickerImages();
        console.log(`[Sticker] 已加载 ${this.stickerImages.length} 张sticker图片`);
    },
    
    // 加载sticker图片（尝试加载1-50.png）
    async loadStickerImages() {
        const images = [];
        const maxIndex = 20; // 最多尝试50张
        const testPromises = [];
        
        for (let i = 1; i <= maxIndex; i++) {
            const path = `images/stickers/${i}.png`;
            testPromises.push(
                this.testImage(path).then(exists => {
                    if (exists) images.push(path);
                }).catch(() => {})
            );
        }
        
        await Promise.all(testPromises);
        return images;
    },
    
    // 测试图片是否存在
    testImage(src) {
        return new Promise((resolve, reject) => {
            const img = new Image();
            img.onload = () => resolve(true);
            img.onerror = () => reject(false);
            img.src = src;
        });
    },
    
    // 启动sticker生成
    start() {
        if (this.isActive || this.stickerImages.length === 0) return;
        this.isActive = true;
        
        // 关键：给body添加page2-active类来显示容器
        document.body.classList.add('page2-active');
        
        // 等容器显示后再生成
        setTimeout(() => {
            for (let i = 0; i < 3; i++) {
                setTimeout(() => this.spawnSticker(), i * 200);
            }
        }, 100);
        
        // 定时生成新sticker
        const spawnInterval = 1333;
        this.spawnTimer = setInterval(() => {
            if (this.isActive) {
                this.spawnSticker();
            }
        }, spawnInterval);
    },
    
    // 停止sticker生成并清除所有
    stop() {
        this.isActive = false;
        document.body.classList.remove('page2-active');
        if (this.spawnTimer) {
            clearInterval(this.spawnTimer);
            this.spawnTimer = null;
        }
        // 清除所有活跃的sticker（取消动画帧 + 清理timer + 移除DOM）
        this.activeStickers.forEach(s => {
            if (s.rafId) cancelAnimationFrame(s.rafId);
            s.timers.forEach(t => clearTimeout(t));
            if (s.element?.parentNode) {
                s.element.parentNode.removeChild(s.element);
            }
        });
        this.activeStickers = [];
    },
    
    // 生成单个sticker
    spawnSticker() {
        if (!this.container || this.stickerImages.length === 0) return;
        
        // 使用视口尺寸（容器是fixed全屏的）
        const cw = window.innerWidth;
        const ch = window.innerHeight;
        
        // 创建 wrapper（处理定位、旋转、透明度）
        const wrapper = document.createElement('span');
        wrapper.className = 'sticker-item';
        wrapper.style.opacity = '0';
        
        // 随机大小：60px - 180px
        const size = 60 + Math.random() * 120;
        wrapper.style.width = size + 'px';
        
        // 随机位置
        const x = Math.max(0, Math.random() * (cw - size));
        const y = Math.max(0, Math.random() * (ch - size));
        wrapper.style.left = x + 'px';
        wrapper.style.top = y + 'px';
        
        // 随机旋转：-45度到45度
        const rotation = Math.random() * 90 - 45;
        wrapper.style.transform = `rotate(${rotation}deg)`;
        
        // 创建 img（处理呼吸动画）
        const img = document.createElement('img');
        const randomImage = this.stickerImages[Math.floor(Math.random() * this.stickerImages.length)];
        img.src = randomImage;
        
        wrapper.appendChild(img);
        this.container.appendChild(wrapper);
        
        // 动画参数
        const fadeInDuration = 500 + Math.random() * 500;
        const holdDuration = 2000 + Math.random() * 2000;
        const fadeOutDuration = 500 + Math.random() * 500;
        
        const breathePeriod = 3000 + Math.random() * 1000;
        const breatheAmplitude = 0.04 + Math.random() * 0.02;
        const breathePhase = Math.random() * Math.PI * 2;
        
        const stickerObj = {
            element: wrapper,
            timers: [],
            rafId: null,
            startTime: performance.now()
        };
        this.activeStickers.push(stickerObj);
        
        const animate = (now) => {
            const elapsed = now - stickerObj.startTime;
            const phase = breathePhase + (elapsed / breathePeriod) * Math.PI * 2;
            const s = Math.sin(phase);
            img.style.transform = `scaleX(${1 + s * breatheAmplitude}) scaleY(${1 - s * breatheAmplitude})`;
            stickerObj.rafId = requestAnimationFrame(animate);
        };
        stickerObj.rafId = requestAnimationFrame(animate);
        
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                wrapper.style.transition = `opacity ${fadeInDuration}ms ease-in`;
                wrapper.style.opacity = '1';
            });
        });
        
        const holdTimer = setTimeout(() => {
            if (stickerObj.rafId) {
                cancelAnimationFrame(stickerObj.rafId);
                stickerObj.rafId = null;
            }
            wrapper.style.transition = `opacity ${fadeOutDuration}ms ease-out`;
            wrapper.style.opacity = '0';
            
            const removeTimer = setTimeout(() => {
                if (wrapper.parentNode) {
                    wrapper.parentNode.removeChild(wrapper);
                }
                this.activeStickers = this.activeStickers.filter(s => s !== stickerObj);
            }, fadeOutDuration);
            stickerObj.timers.push(removeTimer);
        }, fadeInDuration + holdDuration);
        stickerObj.timers.push(holdTimer);
    }

};

// 在DOMContentLoaded时初始化sticker
document.addEventListener('DOMContentLoaded', function() {
    StickerManager.init();
});


// Function to select a random song (never the same as previous)
function selectRandomSong() {
  const songKeys = Object.keys(songs);

  // Filter out the current song key if it exists
  const availableKeys = songKeys.filter((key) => key !== currentSongKey);

  // If only one song is available (first time or all others excluded), pick any
  const keysToChooseFrom = availableKeys.length > 0 ? availableKeys : songKeys;

  const randomKey =
    keysToChooseFrom[Math.floor(Math.random() * keysToChooseFrom.length)];
  currentSongKey = randomKey;
  currentSong = songs[randomKey];
  noteIndex = 0;
}

// Image source settings
let currentSource = 1; // 1: 经典三连, 2: 世界名画, 3: 每日一图
let sourceSelected = true; // 默认已选择source1
let source2Unlocked = false; // 标记source2是否已解锁
const difficultySettings = {
  1: { gridSize: 2, speed: 4, lensSize: 600 }, // 2x2, 慢, 大镜头
  2: { gridSize: 3, speed: 6, lensSize: 400 }, // 3x3, 中, 中镜头
  3: { gridSize: 4, speed: 8, lensSize: 300 }, // 4x4, 快, 小镜头
  4: { gridSize: 4, speed: 8, lensSize: 300 }, // 4x4, 炼狱难度
};
let gridSize = difficultySettings[currentDifficulty].gridSize;
const canvasXSize = 1344;
const canvasYSize = 768;
let pieceXSize = canvasXSize / gridSize;
let pieceYSize = canvasYSize / gridSize;

let canvases = [];
let ctxs = [];
let puzzles = [];
let timer = 0,
  timerInterval = null;
let allSolved = [false, false, false];
let nickname = "";
let page5ActiveTimer = 0;
let page5TimerInterval = null;
let page5Active = false;
let currentActivePage = "page1"; // Track current active page

function formatTime(ms) {
  let s = Math.floor(ms / 1000);
  let ms2 = Math.floor((ms % 1000) / 10);
  let min = Math.floor(s / 60);
  s = s % 60;
  return `${min.toString().padStart(2, "0")}:${s
    .toString()
    .padStart(2, "0")}.${ms2.toString().padStart(2, "0")}`;
}

// ========== 游戏时钟 ==========
// 计时、连击、碎片移动都用 gameNow()。暂停时它整体冻结，恢复后从原处继续。
// 每个暂停来源各有一个名字，全部解除后才恢复。
const gamePauseReasons = new Set();
let gameClockFrozenAt = 0;
let gameClockPausedTotal = 0;

function isGamePaused() {
  return gamePauseReasons.size > 0;
}

function gameNow() {
  const real = isGamePaused() ? gameClockFrozenAt : performance.now();
  return real - gameClockPausedTotal;
}

function pauseGame(reason) {
  if (!isGamePaused()) gameClockFrozenAt = performance.now();
  gamePauseReasons.add(reason);
}

function resumeGame(reason) {
  if (!gamePauseReasons.delete(reason) || isGamePaused()) return;
  gameClockPausedTotal += performance.now() - gameClockFrozenAt;
}

// 切到其他标签页时浏览器会停掉碎片动画，时钟也一起停
document.addEventListener("visibilitychange", () => {
  if (document.hidden) pauseGame("hidden");
  else resumeGame("hidden");
});

let timerStartedAt = 0;

// 用真实经过的时间更新 timer（精确到 10ms，与显示一致）
function syncTimer() {
  if (timerInterval === null) return;
  timer = Math.floor((gameNow() - timerStartedAt) / 10) * 10;
  const floatingTimer = document.getElementById("floatingTimer");
  const page6Timer = document.getElementById("page6Timer");
  if (floatingTimer) floatingTimer.textContent = formatTime(timer);
  if (page6Timer) page6Timer.textContent = formatTime(timer);
}

function startTimer() {
  clearInterval(timerInterval);
  timerStartedAt = gameNow();
  timerInterval = setInterval(syncTimer, 10);
  syncTimer();
}

function stopTimer() {
  syncTimer();
  clearInterval(timerInterval);
  timerInterval = null;
}

// Page5 active timer functions
function startPage5Timer() {
  if (page5TimerInterval) {
    clearInterval(page5TimerInterval);
  }
  page5TimerInterval = setInterval(() => {
    if (isGamePaused()) return;
    page5ActiveTimer += 100;
    if (page5ActiveTimer > 30000) {
      // 30 seconds
      showPage5Hint();
    }
  }, 100);
}

function stopPage5Timer() {
  if (page5TimerInterval) {
    clearInterval(page5TimerInterval);
    page5TimerInterval = null;
  }
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load image: ${src}`));
    img.src = src;
  });
}

class Piece {
  constructor(img, sx, sy, x, y, idx, puzzleIdx) {
    this.img = img;
    this.sx = sx;
    this.sy = sy;
    this.x = x + canvasXSize / 2;
    this.y = y + canvasYSize / 2;
    this.vx = 0;
    this.vy = 0;
    this.group = [this];
    this.idx = idx;
    this.dragging = false;
    this.offsetX = 0;
    this.offsetY = 0;
    this.puzzleIdx = puzzleIdx;
    this.hasMerged = false; // Track if this piece has ever been merged
    // Size animation properties
    this.size = 1.0;
    this.targetSize = 1.0;
    this.sizeSpeed = 0;
    this.animationStartTime = 0;
    this.animationDuration = 0;
    this.originalVx = 0;
    this.originalVy = 0;
    // Breathing effect properties (only for apple and hongbao puzzles)
    if (puzzleIdx === 1 || puzzleIdx === 2) {
      this.alpha = 1;
      this.period = 5000 + Math.random() * 5000; // 2-5 seconds
      this.phase = Math.random() * Math.PI * 2;
      this.time = 0;
    } else {
      this.alpha = 1;
    }
    // Decay oscillation properties (triggered by boundary hits)
    this.oscStart = 0;
    this.oscDecay = 0;
    this.oscFreq = 0;
    this.oscAmp = 0;
    this.oscPhaseX = 0;
    this.oscPhaseY = 0;
  }
  draw(ctx) {
    // Calculate oscillation offset (disabled in kid mode)
    let oscDx = 0, oscDy = 0;
    const inKidMode = window.isKidMode && window.isKidMode();
    if (!inKidMode && this.oscStart > 0) {
      const t = gameNow() - this.oscStart;
      const envelope = Math.exp(-t * this.oscDecay);
      if (envelope > 0.01) {
        oscDx = this.oscAmp * envelope * Math.sin(t * this.oscFreq + this.oscPhaseX);
        oscDy = this.oscAmp * envelope * Math.cos(t * this.oscFreq + this.oscPhaseY);
      }
    }
    ctx.globalAlpha = this.alpha;
    ctx.drawImage(
      this.img,
      this.sx,
      this.sy,
      pieceXSize,
      pieceYSize,
      this.x + oscDx - (pieceXSize * (this.size - 1)) / 2,
      this.y + oscDy - (pieceYSize * (this.size - 1)) / 2,
      pieceXSize * this.size,
      pieceYSize * this.size,
    );
    ctx.globalAlpha = 1;
  }
  contains(mx, my) {
    return (
      mx >= this.x &&
      mx < this.x + pieceXSize &&
      my >= this.y &&
      my < this.y + pieceYSize
    );
  }
}

// 每幅拼图最近一次准备的 Promise，开局前要等它们完成
const puzzleSetupPromises = [];

function setupPuzzle(canvas, ctx, imgPath, puzzleIdx) {
  const promise = buildPuzzle(imgPath, puzzleIdx, () => puzzleSetupPromises[puzzleIdx] === promise);
  puzzleSetupPromises[puzzleIdx] = promise;
  promise.catch((e) => console.error(e));
  return promise;
}

async function buildPuzzle(imgPath, puzzleIdx, isLatest) {
  const img = await loadImage(imgPath);
  // 等图期间又换了难度或图包：丢弃这次过期的结果
  if (!isLatest()) return;
  let pieces = [];
  for (let row = 0; row < gridSize; row++) {
    for (let col = 0; col < gridSize; col++) {
      pieces.push(
        new Piece(
          img,
          col * pieceXSize,
          row * pieceYSize,
          col * pieceXSize,
          row * pieceYSize,
          row * gridSize + col,
          puzzleIdx,
        ),
      );
    }
  }
  puzzles[puzzleIdx] = {
    pieces,
    img,
    started: false,
    solved: false,
    lastFrameTime: 0,
    draggingPiece: null,
    offsetX: 0,
    offsetY: 0,
    mouseX: 0,
    mouseY: 0,
    mouseOver: false,
    touch: false,
    boundaryHighlight: false,
    mergeHighlight: false,
    animationInProgress: false,
    animationTimeout: null,
  };
  drawPuzzle(puzzleIdx);
}

function drawPuzzle(idx) {
  const {
    pieces,
    mouseX,
    mouseY,
    mouseOver,
    boundaryHighlight,
    mergeHighlight,
  } = puzzles[idx];
  ctxs[idx].clearRect(0, 0, canvasXSize * 2, canvasYSize * 2);

  // Draw boundary
  if (mergeHighlight) {
    ctxs[idx].strokeStyle = "#c7ffc7ff";
    ctxs[idx].lineWidth = 40000;
  } else if (boundaryHighlight) {
    ctxs[idx].strokeStyle = "#ffb3c2";
    ctxs[idx].lineWidth = 40;
  } else {
    ctxs[idx].strokeStyle = "#000000";
    ctxs[idx].lineWidth = 2;
  }
  ctxs[idx].strokeRect(0, 0, canvasXSize * 2, canvasYSize * 2);

  // Lens parameters (only for hongbao puzzle)
  const isHongbao = idx === 2;
  // 手指会挡住小透镜，触屏时至少占画面宽度的 28%
  const lensDiameter = Math.max(
    difficultySettings[currentDifficulty].lensSize,
    puzzles[idx].touch ? canvasXSize * 2 * 0.28 : 0,
  );
  const lensRadius = lensDiameter / 2;

  // Check if in kid mode (disable covering layer for hongbao puzzle)
  const isKidMode = window.isKidMode && window.isKidMode();

  // If it's the hongbao puzzle, puzzle is started, mouse is over, no animation in progress, and not in kid mode, draw with lens effect
  if (
    isHongbao &&
    puzzles[idx].started &&
    mouseOver &&
    !puzzles[idx].animationInProgress &&
    !isKidMode
  ) {
    // Draw white blanket first
    ctxs[idx].fillStyle = "white";
    ctxs[idx].fillRect(0, 0, canvasXSize * 2, canvasYSize * 2);

    // Create clipping path for the circular hole
    ctxs[idx].save();
    ctxs[idx].beginPath();
    ctxs[idx].arc(mouseX, mouseY, lensRadius, 0, Math.PI * 2);
    ctxs[idx].clip();

    // Draw all pieces inside the clipping path (visible through the hole)
    for (const piece of pieces) {
      piece.draw(ctxs[idx]);
    }

    // Restore context
    ctxs[idx].restore();

    // Draw border around the hole
    if (mergeHighlight) {
      ctxs[idx].strokeStyle = "#00ff00";
      ctxs[idx].lineWidth = 40;
    } else if (boundaryHighlight) {
      ctxs[idx].strokeStyle = "#ffb3c2";
      ctxs[idx].lineWidth = 40;
    } else {
      ctxs[idx].strokeStyle = "black";
      ctxs[idx].lineWidth = 2;
    }
    ctxs[idx].beginPath();
    ctxs[idx].arc(mouseX, mouseY, lensRadius, 0, Math.PI * 2);
    ctxs[idx].stroke();
  } else {
    // Not hongbao, mouse not over, animation in progress, or kid mode - draw all pieces normally
    for (const piece of pieces) {
      piece.draw(ctxs[idx]);
    }
  }
}

function scatterPieces(idx) {
  const { pieces } = puzzles[idx];
  const speed = difficultySettings[currentDifficulty].speed;
  for (const piece of pieces) {
    piece.x = Math.random() * (2 * canvasXSize - pieceXSize);
    piece.y = Math.random() * (2 * canvasYSize - pieceYSize);
    piece.vx = (Math.random() - 0.5) * speed;
    piece.vy = (Math.random() - 0.5) * speed;
  }
}

function animatePuzzle(idx) {
  if (!puzzles[idx].started) return;
  if (isGamePaused()) {
    requestAnimationFrame(() => animatePuzzle(idx));
    return;
  }
  const { pieces } = puzzles[idx];
  const currentTime = gameNow();
  // 速度以 60Hz 的一帧为单位，按真实时间换算；上限 100ms，避免卡顿后瞬移
  const frames =
    Math.min(currentTime - puzzles[idx].lastFrameTime, 100) / (1000 / 60);
  puzzles[idx].lastFrameTime = currentTime;
  let boundaryHit = false;

  for (const piece of pieces) {
    if (piece.dragging) continue;

    // Handle size animation
    if (piece.animationStartTime > 0) {
      const elapsed = currentTime - piece.animationStartTime;
      if (elapsed < piece.animationDuration) {
        // Calculate size based on animation progress
        const progress = elapsed / piece.animationDuration;
        if (piece.targetSize > 1.0) {
          // Expanding phase
          piece.size = 1.0 + (piece.targetSize - 1.0) * progress;
          // Slow down speed during expansion
          piece.vx = piece.originalVx * 0.5;
          piece.vy = piece.originalVy * 0.5;
        } else {
          // Shrinking phase
          piece.size = piece.targetSize - (piece.targetSize - 1.0) * progress;
          // Restore original speed during shrinking
          piece.vx = piece.originalVx;
          piece.vy = piece.originalVy;
        }
      } else {
        // Animation complete
        piece.size = piece.targetSize;
        piece.animationStartTime = 0;
        // Restore original speed
        piece.vx = piece.originalVx;
        piece.vy = piece.originalVy;
      }
    }

    // Bounce
    piece.x += piece.vx * frames;
    piece.y += piece.vy * frames;
    if (piece.x < 0 || piece.x > 2 * canvasXSize - pieceXSize) {
      piece.vx *= -1;
      piece.x = Math.max(0, Math.min(piece.x, 2 * canvasXSize - pieceXSize));
      // Bounce as a bulk
      piece.group.forEach((groupPiece) => {
        if (groupPiece != piece) {
          groupPiece.vx *= -1;
          groupPiece.x =
            piece.x + ((groupPiece.idx - piece.idx) % gridSize) * pieceXSize;
        }
      });
      // Shrink and expand on boundary hit
      piece.group.forEach((groupPiece) => {
        groupPiece.size = 0.95;
        setTimeout(() => {
          groupPiece.size = 1.0;
        }, 50);
      });
      boundaryHit = true;
    }
    if (piece.y < 0 || piece.y > 2 * canvasYSize - pieceYSize) {
      piece.vy *= -1;
      piece.y = Math.max(0, Math.min(piece.y, 2 * canvasYSize - pieceYSize));
      piece.group.forEach((groupPiece) => {
        if (groupPiece != piece) {
          groupPiece.vy *= -1;
          groupPiece.y =
            piece.y +
            Math.floor((groupPiece.idx - piece.idx) / gridSize) * pieceYSize;
        }
      });
      // Shrink and expand on boundary hit
      piece.group.forEach((groupPiece) => {
        groupPiece.size = 0.95;
        setTimeout(() => {
          groupPiece.size = 1.0;
        }, 50);
      });
      boundaryHit = true;
    }
    // Breathing effect for apple and hongbao puzzles (disabled in kid mode)
    if (!window.isKidMode || !window.isKidMode()) {
      if (piece.puzzleIdx === 1 || piece.puzzleIdx === 2) {
        if (piece.group.length === 1) {
          // Only breathe if piece is not connected
          piece.time = currentTime;
          piece.alpha =
            0.5 +
            0.5 *
            Math.sin((piece.time / piece.period) * Math.PI * 2 + piece.phase);
        } else {
          // Stop breathing once connected
          piece.alpha = 1;
        }
      }
    } else {
      // In kid mode, ensure alpha is always 1
      piece.alpha = 1;
    }
  }

  // Handle boundary highlight and sound
  if (boundaryHit) {
    const inKidMode = window.isKidMode && window.isKidMode();
    const now = gameNow();
    const boundaryMargin = pieceXSize * 0.6; // threshold: ~半块碎片大小
    for (const p of pieces) {
      if (p.dragging) continue;
      if (inKidMode) {
        // 小孩模式：立即清除所有震荡状态
        p.oscStart = 0;
        p.oscAmp = 0;
        continue;
      }
      // Skip if already oscillating (don't keep resetting)
      if (p.oscStart > 0 && now - p.oscStart < 300) continue;
      // Check if this piece is NOT near any boundary
      const nearLeft = p.x < boundaryMargin;
      const nearRight = p.x > 2 * canvasXSize - pieceXSize - boundaryMargin;
      const nearTop = p.y < boundaryMargin;
      const nearBottom = p.y > 2 * canvasYSize - pieceYSize - boundaryMargin;
      if (!nearLeft && !nearRight && !nearTop && !nearBottom) {
        // 按难度缩放震荡参数：难度越高，震荡越剧烈
        const diffAmp = 0.5 + currentDifficulty * 0.4;   // 幅度系数
        const diffFreq = 0.7 + currentDifficulty * 0.2;   // 频率系数
        const diffDecay = 0.8 + currentDifficulty * 0.3; // 衰减系数
        p.oscStart = now;
        p.oscDecay = (0.006 + Math.random() * 0.008) * diffDecay;
        p.oscFreq = (0.012 + Math.random() * 0.02) * diffFreq;
        p.oscAmp = (12 + Math.random() * 14) * diffAmp;
        p.oscPhaseX = Math.random() * Math.PI * 2;
        p.oscPhaseY = Math.random() * Math.PI * 2;
      }
    }

    // Check if this puzzle's page is currently active
    const expectedPageId = "page" + (3 + idx);
    if (currentActivePage === expectedPageId) {
      // Play bouncing sound
      if (currentDifficulty > 2 && currentSong.length > 0) {
        // Play piano note for higher difficulties
        const noteName = currentSong[noteIndex % currentSong.length];
        playSFX(`audio/music/${noteName}.mp3`, 0.5);
        noteIndex++;
      } else {
        // Original bouncing sound for difficulty 1
        playSFX("audio/bouncing.m4a", 1);
      }
    }

    puzzles[idx].boundaryHighlight = true;
    // Reset highlight after 300ms
    setTimeout(() => {
      if (puzzles[idx]) {
        puzzles[idx].boundaryHighlight = false;
        drawPuzzle(idx);
      }
    }, 100);
  }

  drawPuzzle(idx);
  if (!puzzles[idx].solved) requestAnimationFrame(() => animatePuzzle(idx));
}

function onMouseDown(idx, e) {
  if (!puzzles[idx].started) return;
  const rect = canvases[idx].getBoundingClientRect();
  const mx = (e.clientX - rect.left) * (canvases[idx].width / rect.width);
  const my = (e.clientY - rect.top) * (canvases[idx].height / rect.height);
  puzzles[idx].mouseX = mx;
  puzzles[idx].mouseY = my;
  puzzles[idx].mouseOver = true;
  const { pieces } = puzzles[idx];
  for (let i = pieces.length - 1; i >= 0; i--) {
    const piece = pieces[i];
    if (piece.contains(mx, my)) {
      // Record first drag time for solve time tracking
      recordFirstDrag(idx);
      // Play dragging sound
      playSFX("audio/dragging.m4a", 0.2);
      piece.dragging = true;
      puzzles[idx].draggingPiece = piece;
      piece.group.forEach((groupPiece) => {
        if (groupPiece != piece) {
          groupPiece.group = groupPiece.group.filter((gp) => gp !== piece);
        } else {
          piece.group = [piece];
        }
      });
      piece.offsetX = mx - piece.x;
      piece.offsetY = my - piece.y;

      // Shrink to 0.9 immediately when dragging starts
      piece.size = 0.95;
      // Automatically expand back to 1.0 after 0.3 seconds
      setTimeout(() => {
        if (piece.dragging) {
          piece.size = 1.0;
        }
      }, 100); // 0.3 seconds

      // Change cursor to grabbing hand
      canvases[idx].style.cursor = 'grabbing';

      // Bring to front
      pieces.splice(i, 1);
      pieces.push(piece);
      break;
    }
  }
}
function onMouseMove(idx, e) {
  const rect = canvases[idx].getBoundingClientRect();
  const mx = (e.clientX - rect.left) * (canvases[idx].width / rect.width);
  const my = (e.clientY - rect.top) * (canvases[idx].height / rect.height);
  puzzles[idx].mouseX = mx;
  puzzles[idx].mouseY = my;
  puzzles[idx].mouseOver = true;
  const piece = puzzles[idx].draggingPiece;
  if (piece) {
    piece.x = mx - piece.offsetX;
    piece.y = my - piece.offsetY;
  }
  drawPuzzle(idx);
}
function onMouseUp(idx, e) {
  const rect = canvases[idx].getBoundingClientRect();
  const mx = (e.clientX - rect.left) * (canvases[idx].width / rect.width);
  const my = (e.clientY - rect.top) * (canvases[idx].height / rect.height);
  puzzles[idx].mouseX = mx;
  puzzles[idx].mouseY = my;
  const piece = puzzles[idx].draggingPiece;
  if (piece) {
    piece.dragging = false;
    puzzles[idx].draggingPiece = null;

    // Restore cursor to default
    canvases[idx].style.cursor = 'default';

    // Store original velocity before trying to merge
    const originalVx = piece.vx;
    const originalVy = piece.vy;

    // Snap logic
    tryMerge(idx, piece);

    // Check if piece was NOT merged (still has original group size of 1)
    if (piece.group.length === 1 && currentDifficulty === 4) {
      // Change direction randomly and accelerate to 1.2x speed
      const speedMultiplier = 1.2;
      const newSpeed =
        Math.sqrt(originalVx * originalVx + originalVy * originalVy) *
        speedMultiplier;

      // Generate random angle for new direction
      const angle = Math.random() * Math.PI * 2;

      // Calculate new velocity components
      piece.vx = Math.cos(angle) * newSpeed;
      piece.vy = Math.sin(angle) * newSpeed;
    }

    drawPuzzle(idx);
    checkSolved(idx);
  }
}

function tryMerge(idx, piece) {
  const { pieces } = puzzles[idx];
  let merged = false;
  for (const other of pieces) {
    if (other === piece) continue;
    // If adjacent in original grid
    const dx = (other.idx % gridSize) - (piece.idx % gridSize);
    const dy =
      Math.floor(other.idx / gridSize) - Math.floor(piece.idx / gridSize);
    if (Math.abs(dx) + Math.abs(dy) === 1) {
      // If close enough in current position - distance depends on difficulty
      const mergeDistance = currentDifficulty === 1 ? 60 :
        currentDifficulty === 2 ? 50 :
          currentDifficulty === 3 ? 40 : 30;
      if (
        Math.abs(other.x - piece.x - dx * pieceXSize) < mergeDistance &&
        Math.abs(other.y - piece.y - dy * pieceYSize) < mergeDistance
      ) {
        // Merge: align positions
        piece.x = other.x - dx * pieceXSize;
        piece.y = other.y - dy * pieceYSize;
        // Merge: align velocities
        other.vx = 0;
        other.vy = 0;
        piece.vx = 0;
        piece.vy = 0;
        // Merge groups
        piece.group = piece.group.concat(other.group);
        other.group.forEach((groupPiece) => {
          groupPiece.group = piece.group;
        });
        merged = true;
        // Check if kid mode is active during merge
        if (window.isKidMode && window.isKidMode()) {
          usedKidMode = true;
        }
      }
    }
  }
  if (merged) {
    // Play success sound
    if (!achievementsUnlocked[1]) {
      window.unlockAchievement(2);
    }

    playSFX("audio/success.m4a", 0.2);

    // Handle combo
    handleCombo(idx, piece);

    // Trigger merge highlight
    puzzles[idx].mergeHighlight = true;
    // Reset highlight after 500ms
    setTimeout(() => {
      if (puzzles[idx]) {
        puzzles[idx].mergeHighlight = false;
        drawPuzzle(idx);
      }
    }, 500);

    // Set animation in progress flag
    puzzles[idx].animationInProgress = true;
    // Clear any existing timeout
    if (puzzles[idx].animationTimeout) {
      clearTimeout(puzzles[idx].animationTimeout);
    }
    // Reset flag after animation period (400ms total)
    puzzles[idx].animationTimeout = setTimeout(() => {
      if (puzzles[idx]) {
        puzzles[idx].animationInProgress = false;
        drawPuzzle(idx);
      }
    }, 400);

    // Animate all independent unmerged pieces
    const independentPieces = pieces.filter((p) => p.group.length === 1);
    const currentTime = gameNow();

    independentPieces.forEach((piece) => {
      // Store original velocity
      piece.originalVx = piece.vx;
      piece.originalVy = piece.vy;

      // Start expansion animation (1 second)
      piece.targetSize = 1.1;
      piece.animationStartTime = currentTime;
      piece.animationDuration = 300;

      // Schedule shrink animation (0.1 second) after expansion
      setTimeout(() => {
        if (piece && piece.group.length === 1) {
          // Only shrink if still independent
          piece.targetSize = 1.0;
          piece.animationStartTime = gameNow();
          piece.animationDuration = 100;
        }
      }, 300);
    });
  }
}

function showPage5Hint() {
  let page5Hint = document.getElementById("page5Hint");
  if (!page5Hint) {
    // Create the hint element if it doesn't exist
    page5Hint = document.createElement("div");
    page5Hint.id = "page5Hint";
    page5Hint.style.textAlign = "center";
    page5Hint.style.marginTop = "20px";
    page5Hint.style.fontSize = "24px";
    page5Hint.style.color = "#000000";
    page5Hint.style.fontWeight = "bold";
    const page5 = document.getElementById("page5");
    if (page5) {
      page5.appendChild(page5Hint);
    }
  }
  page5Hint.textContent = window.getTranslatedText(
    isTouchDevice ? "松开手指，啥都能看见~！" : "鼠标挪出来，啥都能看见~！",
  );
  page5Hint.style.display = "block";
}

function solvedScroll() {
  syncTimer();
  if (allSolved.every(Boolean)) {
    // 播放group.mp3
    playSFX("audio/group.mp3");
    if (currentDifficulty === 3 && !difficulty3SolvedOnce) {
      difficulty3SolvedOnce = true;
      // 解锁难度4
      difficulty4Unlocked = true;
      const difficulty4Btn = document.getElementById("difficulty4");
      if (difficulty4Btn) {
        // 重新开始时由 setRoundFormEnabled 启用
        difficulty4Btn.style.opacity = "1";
        difficulty4Btn.style.cursor = "pointer";
      }
    }
    // 解锁source2（在任何难度下完成所有拼图都解锁source2）
    if (!source2Unlocked) {
      source2Unlocked = true;
      if (!achievementsUnlocked[4]) {
        window.unlockAchievement(5);
      }
    }
    // 解锁成就#12 "小孩毕业" - 使用小孩模式完成一局
    if (usedKidMode) {
      if (!achievementsUnlocked[11]) {
        window.unlockAchievement(12);
      }
    }
    // 解锁成就#18 "三破茅庐" - 休闲难度下首次完成所有三幅拼图
    if (currentDifficulty === 1) {
      if (!achievementsUnlocked[17]) {
        window.unlockAchievement(18);
      }
    }
    // 解锁成就#19 "普通玩家" - 普通难度下首次完成所有三幅拼图
    if (currentDifficulty === 2) {
      if (!achievementsUnlocked[18]) {
        window.unlockAchievement(19);
      }
    }
    // 解锁成就#20 "音乐精灵" - 困难难度下首次完成所有三幅拼图
    if (currentDifficulty === 3) {
      if (!achievementsUnlocked[19]) {
        window.unlockAchievement(20);
      }
    }
    // 解锁成就#21 "过鬼门关" - 炼狱难度下首次完成所有三幅拼图
    if (currentDifficulty === 4) {
      if (!achievementsUnlocked[20]) {
        window.unlockAchievement(21);
      }
    }
    // 解锁限时成就 - 根据难度在限定时间内完成一局
    // 成就#32 "休游果断" - 休闲难度下30秒内完成一局 (i=31)
    if (currentDifficulty === 1 && timer <= 30000) {
      if (!achievementsUnlocked[31]) {
        window.unlockAchievement(32);
      }
    }
    // 成就#33 "普渡众生" - 普通难度下1分钟内完成一局 (i=32)
    if (currentDifficulty === 2 && timer <= 60000) {
      if (!achievementsUnlocked[32]) {
        window.unlockAchievement(33);
      }
    }
    // 成就#34 "困境造神" - 困难难度下3分钟内完成一局 (i=33)
    if (currentDifficulty === 3 && timer <= 180000) {
      if (!achievementsUnlocked[33]) {
        window.unlockAchievement(34);
      }
    }
    // 成就#35 "炼狱修魂" - 炼狱难度下3分钟内完成一局 (i=34)
    if (currentDifficulty === 4 && timer <= 180000) {
      if (!achievementsUnlocked[34]) {
        window.unlockAchievement(35);
      }
    }
    stopTimer();
    // 记录今日游戏日期并检查连续天数成就
    addPlayDate();
    const consecutiveDays = getConsecutiveDays();
    console.log(consecutiveDays);
    // 成就#36 "三天打鱼" - 连续3天每天完成至少一局游戏 (i=35)
    if (consecutiveDays >= 3) {
      if (!achievementsUnlocked[35]) {
        window.unlockAchievement(36);
      }
    }
    // 成就#37 "上班一样" - 连续5天每天完成至少一局游戏 (i=36)
    if (consecutiveDays >= 5) {
      if (!achievementsUnlocked[36]) {
        window.unlockAchievement(37);
      }
    }
    // 成就#38 "全勤玩家" - 连续7天每天完成至少一局游戏 (i=37)
    if (consecutiveDays >= 7) {
      if (!achievementsUnlocked[37]) {
        window.unlockAchievement(38);
      }
    }
    // 自动滚动到结果页
    const resultPage = document.getElementById("page6");
    if (resultPage)
      resultPage.scrollIntoView({ behavior: "smooth", block: "start" });
    // 显示恭喜文字
    const congratulationsText = document.getElementById("congratulationsText");
    if (congratulationsText) {
      congratulationsText.innerHTML = "<h2>恭  喜</h2>";
    }
    // 激活页面6按钮并停用其他按钮
    try {
      const allBtns = document.querySelectorAll(".page-btn");
      allBtns.forEach((b) => b.classList.remove("active"));
      const activeBtn = document.querySelector(".page-btn[data-page='page6']");
      if (activeBtn) {
        activeBtn.classList.add("active");
        activeBtn.classList.add("has-been-active");
      }
    } catch (e) {
      // ignore if DOM structure is different
    }
    // 自动保存成绩并进入可再来一局的状态
    finishRound();
  } else {
    // 播放fast.mp3
    playSFX("audio/fast.mp3");
    // If not all solved, scroll to the first unsolved puzzle (frontest unsolved)
    scrollToFirstUnsolved();
  }
}

function createTextElement(tag, text) {
  const el = document.createElement(tag);
  el.textContent = text;
  return el;
}

// ========== 关前提示 ==========
// 每种拼图第一次出现时，用一句话加小动画说明玩法；显示期间游戏暂停
const LEVEL_INTRO_KEY = "jigsaw_level_intro_seen";
const levelIntros = [
  {
    zh: ["会动的拼图", "碎片会到处飘。按住它，拖到相邻的碎片旁边就会自动吸住。10 秒内再拼上一块，就是连击！"],
    en: ["Moving Puzzle", "Pieces drift around. Hold one and drag it next to its neighbour to snap it in. Snap another within 10 seconds for a combo!"],
  },
  {
    zh: ["隐身拼图", "没拼上的碎片会忽隐忽现。趁它现身时抓住，拼上之后就不再消失。"],
    en: ["Invisible Puzzle", "Loose pieces fade in and out. Grab them while you can see them. Once joined, they stay visible."],
  },
  {
    zh: ["透镜拼图", isTouchDevice
      ? "手指按住画面时，只看得见圆圈里的部分。松开手指，就能看到全部。"
      : "鼠标在画面上时，只看得见圆圈里的部分。把鼠标移出画面，就能看到全部。"],
    en: ["Lens Puzzle", isTouchDevice
      ? "While your finger is down you only see inside the circle. Lift it to see everything."
      : "With the mouse on the board you only see inside the circle. Move it off the board to see everything."],
  },
];

function showLevelIntro(idx) {
  // 小孩模式下没有隐身和透镜，不提示
  if (idx > 0 && window.isKidMode && window.isKidMode()) return;
  if (timerInterval === null || allSolved[idx]) return;
  if (document.getElementById("levelIntro")) return;
  const seen = JSON.parse(localStorage.getItem(LEVEL_INTRO_KEY) || "[]");
  if (seen.includes(idx)) return;

  const [title, text] = levelIntros[idx][currentLang];
  const overlay = document.createElement("div");
  overlay.id = "levelIntro";
  overlay.className = "level-intro";
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-label", title);

  const demo = document.createElement("div");
  demo.className = `intro-demo intro-demo-${idx + 1}`;
  demo.style.setProperty("--intro-img", `url("${defaultImagePaths[idx]}")`);
  demo.innerHTML = '<div class="intro-view"><i class="intro-tile left"></i><i class="intro-tile right"></i></div><b class="intro-lens"></b>';

  const card = document.createElement("div");
  card.className = "level-intro-card";
  const okBtn = createTextElement("button", currentLang === "zh" ? "知道了，开拼！" : "Got it!");
  card.append(createTextElement("h2", title), demo, createTextElement("p", text), okBtn);
  overlay.appendChild(card);
  document.body.appendChild(overlay);
  pauseGame("intro");

  const close = () => {
    overlay.remove();
    document.removeEventListener("keydown", onKey, true);
    localStorage.setItem(LEVEL_INTRO_KEY, JSON.stringify([...seen, idx]));
    resumeGame("intro");
  };
  const onKey = (e) => {
    if (!["Enter", "Space", "Escape"].includes(e.code)) return;
    e.preventDefault();
    e.stopPropagation();
    if (!e.repeat) close();
  };
  document.addEventListener("keydown", onKey, true);
  okBtn.addEventListener("click", close);
  okBtn.focus({ preventScroll: true });
}

// ========== 每日一图 ==========
// 所有玩家同一天是同一张图，按本地日期零点更换，100 天内不重复
const DAILY_KEY = "jigsaw_daily";
let dailyRoundDate = ""; // 本局开始时的日期，跨零点时成绩仍记在开始那天

function getDailyPainting() {
  const d = new Date();
  const dayNumber = Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000;
  return `images/paintings/${((dayNumber * 37) % 100) + 1}.jpg`; // 37 与 100 互质
}

// 当天各难度的最快用时 { "难度-是否小孩模式": 秒 }
function getDailyBests() {
  const saved = JSON.parse(localStorage.getItem(DAILY_KEY) || "{}");
  return saved.date === getTodayDate() ? saved.bests : {};
}

function saveDailyResult(record) {
  if (dailyRoundDate !== getTodayDate()) return;
  const bests = getDailyBests();
  const key = `${record.difficulty}-${record.kidMode}`;
  bests[key] = Math.min(record.time, bests[key] ?? Infinity);
  localStorage.setItem(DAILY_KEY, JSON.stringify({ date: dailyRoundDate, bests }));
}

function renderDailyInfo() {
  const el = document.getElementById("dailyInfo");
  el.innerHTML = "";
  if (currentSource !== 3) return;
  const zh = currentLang === "zh";
  const { name } = getPaintingInfo(imagePaths[0], currentLang);
  el.append(createTextElement("div", zh
    ? `今日主题：${name}。同一张图，三种玩法，零点换新`
    : `Today: ${name}. One picture, three ways to play, new at midnight`));

  const levels = zh ? ["休闲", "普通", "困难", "炼狱"] : ["easy", "medium", "hard", "HELL"];
  const bests = Object.entries(getDailyBests()).sort().map(([key, time]) => {
    const [level, kid] = key.split("-");
    const kidText = kid === "true" ? (zh ? "（小孩）" : " (Kid)") : "";
    return `${levels[level - 1]}${kidText} ${time.toFixed(2)}${zh ? " 秒" : "s"}`;
  });
  if (bests.length > 0) {
    el.append(createTextElement("div", (zh ? "✓ 今日已完成：" : "✓ Done today: ") + bests.join(" · ")));
  }
}

// ========== 本局结果 ==========
let lastRoundResult = null; // { status, images, record, nickname, daily, date }，重新开始后清空

function renderRoundResult() {
  const statusEl = document.getElementById("saveStatus");
  const gallery = document.getElementById("roundGallery");
  const statusTexts = {
    best: { zh: "🎉 新纪录！成绩已自动保存", en: "🎉 New record! Score saved" },
    saved: { zh: "✓ 成绩已自动保存", en: "✓ Score saved" },
    outside: { zh: "这次没进你的前 5 名，再来！", en: "Not in your top 5 this time, go again!" },
  };
  gallery.innerHTML = "";
  document.getElementById("shareBtn").disabled = !lastRoundResult;
  statusEl.textContent = lastRoundResult ? statusTexts[lastRoundResult.status][currentLang] : "";
  if (!lastRoundResult) return;

  // 每日一图三关是同一张，只显示一次
  new Set(lastRoundResult.images).forEach((src) => {
    const info = getPaintingInfo(src, currentLang);
    if (!info) return;
    const card = document.createElement("div");
    card.className = "round-card";
    const img = document.createElement("img");
    img.src = src;
    img.alt = info.name;
    card.append(img, createTextElement("strong", info.name), createTextElement("span", info.quip));
    gallery.appendChild(card);
  });
}

// 完成一局后的收尾，在 DOMContentLoaded 里赋值
let finishRound = null;

// Function to handle the first puzzle solved effects
function handleSolvedEffects(idx) {
  // Disable all buttons during the effect
  const allPageButtons = document.querySelectorAll(".page-btn");
  allPageButtons.forEach((button) => {
    button.disabled = true;
    button.style.pointerEvents = "none";
  });

  // Create overlay for darkening background
  const overlay = document.createElement("div");
  overlay.id = "puzzle-solved-overlay";
  overlay.style.position = "fixed";
  overlay.style.top = "0";
  overlay.style.left = "0";
  overlay.style.width = "100%";
  overlay.style.height = "100%";
  overlay.style.backgroundColor = "rgba(0, 0, 0, 0.9)"; // 90% dark
  overlay.style.zIndex = "9998";
  overlay.style.opacity = "0";
  document.body.appendChild(overlay);

  // Fade in overlay
  setTimeout(() => {
    overlay.style.transition = "opacity 0.3s ease";
    overlay.style.opacity = "1";
  }, 10);

  // Create eureka image element
  const showImg = document.createElement("img");
  showImg.src = imagePaths[idx];
  showImg.style.position = "fixed";
  showImg.style.bottom = "0px"; // Start from bottom
  showImg.style.left = "50%";
  showImg.style.transform = "translateX(-50%)";
  showImg.style.zIndex = "9999";
  showImg.style.maxWidth = "60vw";
  showImg.style.maxHeight = "60vh";
  showImg.style.opacity = "0";
  document.body.appendChild(showImg);

  // 名画图包：在图下方显示风格名和旦妹点评
  const info = getPaintingInfo(imagePaths[idx], currentLang);
  if (info) {
    const caption = document.createElement("div");
    caption.className = "solved-caption";
    caption.append(createTextElement("strong", info.name), createTextElement("span", info.quip));
    overlay.appendChild(caption);
  }

  playSFX(`audio/solved${idx + 1}.mp3`);

  // 过场动画期间冻结计时、连击和碎片
  pauseGame("celebration");

  // Animate eureka image from bottom to center
  setTimeout(() => {
    showImg.style.transition =
      "all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)"; // Quick bounce effect
    showImg.style.bottom = "50%";
    showImg.style.transform = "translate(-50%, 50%)";
    showImg.style.opacity = "1";
  }, 50);

  // After 3 seconds, move to top and fade out
  setTimeout(() => {
    showImg.style.transition =
      "all 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275)";
    showImg.style.bottom = "100%";
    showImg.style.transform = "translate(-50%, 60%)";
    showImg.style.opacity = "0";
  }, 3000);

  // After eureka disappears, play turn.mp3 and restore everything
  setTimeout(() => {
    // Remove overlay
    overlay.style.transition = "opacity 0.5s ease";
    overlay.style.opacity = "0";

    // Re-enable buttons after fade out completes
    setTimeout(() => {
      overlay.remove();
      showImg.remove();

      allPageButtons.forEach((button) => {
        button.disabled = false;
        button.style.pointerEvents = "auto";
      });

      resumeGame("celebration");
      solvedScroll();

      // Play turn.mp3
      playSFX("audio/turn.mp3");
    }, 500);
  }, 3800);
}

function checkSolved(idx) {
  const { pieces } = puzzles[idx];
  if (pieces.every((p) => p.group === pieces[0].group)) {
    if (!achievementsUnlocked[2]) {
      window.unlockAchievement(3);
    }
    // Unlock achievement #10 "追光逐影" - first time solving the invisible puzzle (second puzzle)
    if (idx === 1) {
      if (!achievementsUnlocked[9]) {
        window.unlockAchievement(10);
      }
    }

    if (idx === 2) {
      if (!achievementsUnlocked[10]) {
        window.unlockAchievement(11);
      }
    }

    puzzles[idx].solved = true;
    allSolved[idx] = true;

    // Change song when any puzzle is solved (difficulty > 2)
    if (currentDifficulty > 2 && !allSolved.every(Boolean)) {
      selectRandomSong();
    }

    // Record solved painting (world paintings or daily picture)
    if (currentSource !== 1 && imagePaths[idx]) {
      addSolvedPainting(imagePaths[idx], currentDifficulty, idx);
    }

    // Play bell sound for the solved puzzle
    if (hasFinishedRound) {
      playSFX(`audio/bell${idx + 1}.mp3`);
    }

    if (!hasFinishedRound) handleSolvedEffects(idx);
    else solvedScroll();

    updateDoorButtonState("empty");
  }
}

// Scroll to the first unsolved puzzle (assumes puzzles 0..N map to pages 3..(3+N-1))
function scrollToFirstUnsolved() {
  if (!puzzles || puzzles.length === 0) return;
  const firstUnsolvedIdx = puzzles.findIndex((p) => !p || !p.solved);
  if (firstUnsolvedIdx === -1) return;

  const targetPageId = "page" + (3 + firstUnsolvedIdx);
  const targetPage = document.getElementById(targetPageId);
  if (targetPage) {
    targetPage.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  showLevelIntro(firstUnsolvedIdx);

  // update navigation buttons (if present)
  try {
    const allBtns = document.querySelectorAll(".page-btn");
    allBtns.forEach((b) => b.classList.remove("active"));
    const activeBtn = document.querySelector(
      `.page-btn[data-page="${targetPageId}"]`,
    );
    if (activeBtn) {
      activeBtn.classList.add("active");
      activeBtn.classList.add("has-been-active");
    }
  } catch (e) {
    // ignore if DOM structure is different
  }

  // ensure floating controls are visible for puzzle pages
  const floatingControls = document.getElementById("floatingControls");
  if (floatingControls) floatingControls.style.display = "flex";
}

// 排行相关（作者挑战线：作者本人的固定成绩，不是联网排行）
const globalBests = [{ nickname: "阿见", time: 25.23, difficulty: 1, combo: 7 }];

function updatePersonalList() {
  let records = JSON.parse(localStorage.getItem("jigsaw_records") || "{}");
  let list = records[nickname] || [];
  const ol = document.getElementById("personalList");
  if (!ol) return;
  ol.innerHTML = "";

  // Get translated texts
  const getText =
    window.getTranslatedText ||
    function (k) {
      return k;
    };
  const kidText = getText("小孩");
  const adultText = getText("大人");
  const timeUnit = getText("秒");
  const easyText = getText("休闲");
  const mediumText = getText("普通");
  const hardText = getText("困难");
  const hellText = getText("炼狱");

  list.forEach((record, i) => {
    const li = document.createElement("li");
    const difficultyText =
      record.difficulty === 1
        ? easyText
        : record.difficulty === 2
          ? mediumText
          : record.difficulty === 3
            ? hardText
            : hellText;
    const comboText = record.combo > 0 ? `, ${record.combo} ComBo` : '';
    const kidModeText = record.kidMode ? kidText : adultText;
    li.textContent = `${nickname}(${kidModeText}):${record.time.toFixed(2)} ${timeUnit} (${difficultyText}${comboText})`;
    ol.appendChild(li);
  });
}
function updateGlobalList() {
  const ol = document.getElementById("globalList");
  if (!ol) return;
  ol.innerHTML = "";

  // Get translated texts
  const getText =
    window.getTranslatedText ||
    function (k) {
      return k;
    };
  const kidText = getText("小孩");
  const adultText = getText("大人");
  const timeUnit = getText("秒");
  const easyText = getText("休闲");
  const mediumText = getText("普通");
  const hardText = getText("困难");
  const hellText = getText("炼狱");

  globalBests.slice(0, 5).forEach((item, i) => {
    const li = document.createElement("li");
    const difficultyText =
      item.difficulty === 1
        ? easyText
        : item.difficulty === 2
          ? mediumText
          : item.difficulty === 3
            ? hardText
            : hellText;
    const comboText = item.combo > 0 ? `, ${item.combo} ComBo` : '';
    const kidModeText = item.kidMode ? kidText : adultText;
    li.textContent = `${item.nickname}(${kidModeText}):${item.time.toFixed(2)} ${timeUnit} (${difficultyText}${comboText})`;
    ol.appendChild(li);
  });
}

document.addEventListener("DOMContentLoaded", function () {
  // 从已保存的成就恢复解锁状态：#5 = 名画图包，#20 = 通关困难（解锁炼狱）
  const savedAchievements = JSON.parse(
    localStorage.getItem("jigsaw_unlocked_achievements") || "[]",
  );
  source2Unlocked = savedAchievements.includes(5);
  difficulty4Unlocked = savedAchievements.includes(20);
  difficulty3SolvedOnce = difficulty4Unlocked;

  // DOM 元素
  canvases = [
    document.getElementById("jigsaw1"),
    document.getElementById("jigsaw2"),
    document.getElementById("jigsaw3"),
  ];
  ctxs = canvases.map((c) => c.getContext("2d"));

  const pagesContainer = document.getElementById("pagesContainer");
  const pageNav = document.getElementById("pageNav");
  const pageBtns = document.querySelectorAll(".page-btn");
  const startText = document.getElementById("startText");
  const pages = document.querySelectorAll(".page");
  const startBtn = document.getElementById("startBtn");
  const nicknameInput = document.getElementById("nicknameInput");
  const floatingControls = document.getElementById("floatingControls");
  const stopBtn = document.getElementById("stopBtn");
  const restartBtnFloat = document.getElementById("restartBtnFloat");
  const restartBtn = document.getElementById("restartBtn");
  const topBtn = document.getElementById("topBtn");
  const bunImg = document.getElementById("bun-img");

  // Floating Door Button functionality
  const floatingDoorBtn = document.getElementById("floatingDoorBtn");
  const doorImg = document.getElementById("doorImg");

  // Initialize source2 visited count from localStorage
  source2VisitedCount =
    parseInt(localStorage.getItem("jigsaw_source2_visited")) || 0;

  if (floatingDoorBtn && doorImg) {
    floatingDoorBtn.addEventListener("mouseenter", function () {
      stopDoorAnimation();
      doorImg.src = "images/open.png";
      // Play open.mp3 on mouseenter
      playSFX("audio/open.mp3");
    });
    floatingDoorBtn.addEventListener("mouseleave", function () {
      updateDoorButtonState("empty");
      // Play close.mp3 on mouseleave
      playSFX("audio/close.mp3");
    });
    floatingDoorBtn.addEventListener("click", function () {
      // Update door button state after click
      updateDoorButtonState("click");

      // Open collection portal page
      window.open("collection.html", "_blank");
    });

    // Initialize door button state
    updateDoorButtonState("empty");
  }

  // Difficulty buttons event listeners
  const difficulty1Btn = document.getElementById("difficulty1");
  const difficulty2Btn = document.getElementById("difficulty2");
  const difficulty3Btn = document.getElementById("difficulty3");
  const difficulty4Btn = document.getElementById("difficulty4");
  difficulty4Btn.disabled = true;

  difficulty1Btn.addEventListener("click", () => setDifficulty(1));
  difficulty2Btn.addEventListener("click", () => setDifficulty(2));
  difficulty3Btn.addEventListener("click", () => setDifficulty(3));
  difficulty4Btn.addEventListener("click", () => setDifficulty(4));

  // Source buttons event listeners
  const source1Btn = document.getElementById("source1");
  const source2Btn = document.getElementById("source2");
  const source3Btn = document.getElementById("source3");
  source2Btn.disabled = true;

  document.getElementById("shareBtn").addEventListener("click", () => {
    if (lastRoundResult) openShareCard(lastRoundResult);
  });

  source1Btn.addEventListener("click", () => setSource(1));
  source2Btn.addEventListener("click", () => setSource(2));
  source3Btn.addEventListener("click", () => setSource(3));

  function setSource(source) {
    if (source === 2 && !source2Unlocked) return;

    const previousSource = currentSource;
    currentSource = source;
    sourceSelected = true;

    // Update image paths based on source
    if (source === 1) {
      imagePaths = [...defaultImagePaths];
    } else if (source === 2) {
      // Keep the current 3 paintings if this pack was already selected
      if (previousSource !== 2) {
        imagePaths = selectRandomPaintings();
      }
    } else {
      imagePaths = Array(3).fill(getDailyPainting());
    }
    renderDailyInfo();

    // Re-setup puzzles with new images
    setupAllPuzzles();

    // Update button styles
    [source1Btn, source2Btn, source3Btn].forEach((btn, idx) => {
      btn.classList.toggle("selected", idx + 1 === source);
    });

    // Check if start button should be enabled
    checkStartButtonEnabled();
  }

  function setupAllPuzzles() {
    for (let i = 0; i < imagePaths.length; i++) {
      if (puzzles[i]) {
        puzzles[i].started = false;
        puzzles[i].solved = false;
      }
      setupPuzzle(canvases[i], ctxs[i], imagePaths[i], i);
    }
  }

  // 启用或锁定注册页的昵称、难度和图包
  function setRoundFormEnabled(enabled) {
    nicknameInput.disabled = !enabled;
    [difficulty1Btn, difficulty2Btn, difficulty3Btn, source1Btn, source3Btn].forEach((btn) => {
      btn.disabled = !enabled;
    });
    difficulty4Btn.disabled = !(enabled && difficulty4Unlocked);
    source2Btn.disabled = !(
      enabled && source2Unlocked && paintingImagesLoadingComplete
    );
  }

  function checkStartButtonEnabled() {
    const hasNickname = nicknameInput.value.trim() !== "";
    startBtn.disabled = !(hasNickname && difficultySelected && sourceSelected);
  }

  // Nickname input event listener
  nicknameInput.addEventListener("input", function () {
    checkStartButtonEnabled();
  });

  // 随机选择3张绘画图片
  // If forceNew is true, select only paintings that can be challenged at current difficulty
  function selectRandomPaintings(forceNew = true) {
    let sourceArray = paintingImages;

    if (forceNew) {
      // Filter paintings that can be selected at current difficulty
      // Can select if: not solved yet, or current difficulty > highest recorded difficulty
      const available = paintingImages.filter((img) => {
        const highestDifficulty = getPaintingHighestDifficulty(img);
        return highestDifficulty === 0 || currentDifficulty > highestDifficulty;
      });
      // If no available paintings (all already solved at this difficulty or higher), use all paintings
      sourceArray = available.length > 0 ? available : paintingImages;
    }

    const shuffled = [...sourceArray].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, 3);
  }

  // 初始化拼图（3个）
  for (let i = 0; i < imagePaths.length; i++) {
    // 鼠标和触屏共用指针事件；多指时只认第一根手指
    const canvas = canvases[i];
    const onPointer = (type, handler) => {
      canvas.addEventListener(type, (e) => {
        if (!e.isPrimary || !puzzles[i]) return;
        puzzles[i].touch = e.pointerType === "touch";
        handler(e);
      });
    };
    const onLeave = (e) => {
      puzzles[i].mouseOver = false;
      onMouseUp(i, e);
      drawPuzzle(i);
    };
    onPointer("pointerenter", (e) => onMouseMove(i, e));
    onPointer("pointerdown", (e) => onMouseDown(i, e));
    onPointer("pointermove", (e) => onMouseMove(i, e));
    onPointer("pointerup", (e) => onMouseUp(i, e));
    onPointer("pointerleave", onLeave);
    onPointer("pointercancel", onLeave);
    setupPuzzle(canvases[i], ctxs[i], imagePaths[i], i);
  }

  // 启用鼠标滚轮滚动所有页面
  // 阻止滚动直到加载完成和首次完成一局
  function handleScroll(e) {
    if (!loadingComplete || !hasFinishedRound) {
      e.preventDefault();
      return false;
    }
  }
  function handleSpaceKey(e) {
    if (e.code === "Space") {
      if (!loadingComplete || !hasFinishedRound) {
        e.preventDefault();
        return false;
      }
    }
  }
  // Add scroll blocking event listener initially
  pagesContainer.addEventListener("wheel", handleScroll, { passive: false });
  pagesContainer.addEventListener("touchmove", handleScroll, { passive: false });
  document.addEventListener("keydown", handleSpaceKey);

  function removeScrollBlock() {
    pagesContainer.removeEventListener("wheel", handleScroll);
    document.removeEventListener("keydown", handleSpaceKey);
  }
  // 首次按键：显示导航并跳到第二页
  function onFirstKey(e) {
    if (!loadingComplete) return; // until loading complete

    const startText = document.getElementById("startText");
    const pageNav = document.getElementById("pageNav");
    const pageBtns = document.querySelectorAll(".page-btn");

    if (startText && !startText.style.display.includes("none")) {
      startText.textContent = window.getTranslatedText
        ? window.getTranslatedText("本页有惊喜")
        : "本页有惊喜"; // Change the text
      pageNav.style.display = "flex";
      const secondPage = document.getElementById("page2");
      if (secondPage) {
        secondPage.scrollIntoView({ behavior: "smooth", block: "start" });
        pageBtns.forEach((btn) => {
          btn.classList.remove("active");
          if (btn.dataset.page === "page2") {
            btn.classList.add("active");
            btn.classList.add("has-been-active"); // 标记为已激活过
          }
        });
      }
      // // Toggle music when first key is pressed
      // if (toggleMusicFunction) {
      //   toggleMusicFunction();
      // }

      // Play turn.mp3 audio when first key is pressed
      playSFX("audio/turn.mp3");

      document.removeEventListener("keydown", onFirstKey);
      document.removeEventListener("click", onFirstClick);
    }
  }
  document.addEventListener("keydown", onFirstKey);

  // 点击首页空白处也能开始（首页的旦妹图标有自己的彩蛋，不算）
  function onFirstClick(e) {
    if (e.target.closest("#page1") && !e.target.closest(".top-images-container")) onFirstKey(e);
  }
  document.addEventListener("click", onFirstClick);

  // 手机转屏后，重新对齐到当前页
  window.addEventListener("layoutrotated", () => {
    setTimeout(() => {
      const activeBtn = document.querySelector(".page-btn.active");
      document.getElementById(activeBtn.dataset.page).scrollIntoView({ behavior: "instant", block: "start" });
    }, 300);
  });

  // 分页按钮跳转
  pageBtns.forEach((btn) => {
    // 添加悬停事件播放音频
    btn.addEventListener("mouseenter", function () {
      if (!hasFinishedRound) return;
      const pageBtnAudio = new Audio("audio/pagebtn.mp3");
      pageBtnAudio.currentTime = 0;
      playSFX("audio/pagebtn.mp3", 0.3);
    });

    btn.addEventListener("click", function () {
      if (!loadingComplete || !hasFinishedRound) return;
      const targetPageId = this.dataset.page;
      const targetPage = document.getElementById(targetPageId);
      if (targetPage) {
        if (targetPageId == "page1") {
          window.scrollTo({ top: 0, behavior: "instant" });
          document.documentElement.scrollTop = 0;
          document.body.scrollTop = 0;
          const pagesContainer = document.getElementById("pagesContainer");
          if (pagesContainer) pagesContainer.scrollTop = 0;
        } else {
          targetPage.scrollIntoView({ behavior: "smooth", block: "start" });
        }
        pageBtns.forEach((b) => b.classList.remove("active"));
        this.classList.add("active");
        this.classList.add("has-been-active"); // 标记为已激活过
        currentActivePage = targetPageId; // Update current active page
        const puzzleIdx = ["page3", "page4", "page5"].indexOf(targetPageId);
        if (puzzleIdx !== -1) showLevelIntro(puzzleIdx);
        // Sticker management for page2
        if (targetPageId === 'page2') {
            StickerManager.start();
        } else {
            StickerManager.stop();
        }
      }
      // Handle page5 active state
      if (targetPageId === "page5" && !page5Active) {
        page5Active = true;
        startPage5Timer();
      } else if (targetPageId !== "page5" && page5Active) {
        page5Active = false;
        stopPage5Timer();
      }
    });
  });

  // 监听滚动更新当前页面并控制浮动控件显隐（只在 page3-5 显示）
  let scrollTimeout;
  let lastScrollTop = 0;
  let isScrollingDown = false;
  let scrollDirectionTimeout;

  pagesContainer.addEventListener("scroll", function () {
    // Detect scroll direction
    const currentScrollTop = pagesContainer.scrollTop;
    isScrollingDown = currentScrollTop > lastScrollTop;
    lastScrollTop = currentScrollTop;

    // Update congratulations text based on scroll direction
    updateCongratulationsTextOnScroll(isScrollingDown);

    // Clear previous direction timeout and set new one
    clearTimeout(scrollDirectionTimeout);
    scrollDirectionTimeout = setTimeout(() => {
      // When scrolling stops, show combo text again
      updateCongratulationsTextOnScroll(false);
    }, 200);

    clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(() => {
      let currentPageId = "page1";
      const activeBtn = Array.from(pageBtns).find((btn) =>
        btn.classList.contains("active"),
      );
      currentPageId = activeBtn ? activeBtn.dataset.page : "page1";
      currentActivePage = currentPageId; // Update current active page

      // Sticker management for page2
      if (currentPageId === 'page2') {
          StickerManager.start();
      } else {
          StickerManager.stop();
      }

      // Check scroll position - hide when near top or bottom
      const isNearTop = pagesContainer.scrollTop < 100;
      const isNearBottom = pagesContainer.scrollTop > pagesContainer.scrollHeight - pagesContainer.clientHeight - 100;

      // Show or hide floating controls based on the current page and scroll position
      if (
        ["page2", "page3", "page4", "page5", "page6"].includes(currentPageId) &&
        !isNearTop &&
        !isNearBottom
      ) {
        floatingControls.style.display = "flex";
      } else {
        floatingControls.style.display = "none";
      }
      // Handle page5 active state
      if (currentPageId === "page5" && !page5Active) {
        page5Active = true;
        startPage5Timer();
      } else if (currentPageId !== "page5" && page5Active) {
        page5Active = false;
        stopPage5Timer();
      }
      // Sync page6 timer with floating timer when on page6
      if (currentPageId === "page6") {
        const page6Timer = document.getElementById("page6Timer");
        if (page6Timer) {
          page6Timer.textContent = formatTime(timer);
        }
      }
    }, 100);
  });

  let congratsAnimating = false; // 结算动画期间不改写文字

  // Update congratulations text based on scroll direction
  function updateCongratulationsTextOnScroll(scrollingDown) {
    const congratulationsText = document.getElementById("congratulationsText");
    if (!congratulationsText || !hasFinishedRound || congratsAnimating) return;

    const h2 = congratulationsText.querySelector("h2");
    if (!h2) return;

    // Check if current text is combo text (contains "Combo!")
    const isComboText = h2.textContent.includes("ComBo!");

    if (scrollingDown && isComboText) {
      // Show "往下有惊喜" when scrolling down
      congratulationsText.innerHTML =
        currentLang === "zh"
          ? "<h2 style='color: #000000; text-shadow: none;'>往下有惊喜</h2>"
          : "<h2 style='color: #000000; text-shadow: none;'>surprise below</h2>";
    } else if (!scrollingDown && !isComboText) {
      // Show combo text when scrolling stops or scrolling up
      const comboColorStyle = getComboColorStyle(completedDifficulty);
      congratulationsText.innerHTML = `<h2 style="color: ${comboColorStyle.color}; text-shadow: ${comboColorStyle.textShadow}; ${comboColorStyle.animation};">${allTimeMaxCombo} ComBo!</h2>`;
    }
  }

  // 显示音效与浮动文字（保留）

  bunImg.addEventListener("mousedown", function () {
    this.classList.add("shrink");
  });
  bunImg.addEventListener("mouseup", function () {
    this.classList.remove("shrink");
  });
  bunImg.addEventListener("mouseleave", function () {
    this.classList.remove("shrink");
  });

  function showFloatingText(options = {}) {
    // Default style parameters
    const {
      text = "Hello!",
      fontSize = "24px",
      color = "#ff69b4",
      fontWeight = "bold",
      duration = 1200,
      riseDistance = 60,
      leftOffset = 0,
      topOffset = -40,
      zIndex = 1000,
      fontFamily = "'CustomFont', Arial, sans-serif",
      letterSpacing = "2px",
      textShadow = "0 2px 8px rgba(0,0,0,0.2)",
    } = options;

    const bunRect = bunImg.getBoundingClientRect();
    const container = document.body;

    const floating = document.createElement("div");
    floating.textContent = text;
    floating.style.position = "fixed";
    floating.style.left = `${bunRect.left + bunRect.width / 2 + leftOffset}px`;
    floating.style.top = `${bunRect.top + topOffset}px`;
    floating.style.transform = "translateX(-50%)";
    floating.style.fontSize = fontSize;
    floating.style.color = color;
    floating.style.fontWeight = fontWeight;
    floating.style.fontFamily = fontFamily;
    floating.style.letterSpacing = letterSpacing;
    floating.style.textShadow = textShadow;
    floating.style.opacity = "1";
    floating.style.zIndex = zIndex;
    floating.style.pointerEvents = "none";
    container.appendChild(floating);

    // Animate
    let start = null;
    function animate(ts) {
      if (!start) start = ts;
      const progress = ts - start;
      const percent = Math.min(progress / duration, 1);
      floating.style.top = `${bunRect.top + topOffset - percent * riseDistance
        }px`;
      floating.style.opacity = `${1 - percent}`;
      if (percent < 1) {
        requestAnimationFrame(animate);
      } else {
        container.removeChild(floating);
      }
    }
    requestAnimationFrame(animate);
  }

  // Array to track flying side instances
  const flyingSides = [];

  // Function to create a flying side.png
  function createFlyingSide() {
    // Create the image element
    const sideImg = document.createElement("img");
    sideImg.src = "images/side.png";
    sideImg.style.position = "fixed";
    sideImg.style.left = "-50px";
    sideImg.style.top = "50%";
    sideImg.style.transform = "translateY(-50%)";
    sideImg.style.zIndex = "999";
    sideImg.style.cursor = "pointer";
    sideImg.style.transition = "none";
    document.body.appendChild(sideImg);

    // Unified starting height (middle of screen)
    const startY = window.innerHeight * 0.5;

    // Random number of sin wave components (1-5)
    const numWaves = Math.floor(Math.random() * 5) + 1;

    // Generate wave parameters with total amplitude constraint
    const maxTotalAmplitude = window.innerHeight * 0.3; // 30% of screen height
    const waves = [];
    let totalAmplitude = 0;

    for (let i = 0; i < numWaves; i++) {
      const remainingAmplitude = maxTotalAmplitude - totalAmplitude;
      const amplitude = remainingAmplitude * Math.random();
      const frequency = 0.5 + Math.random() * 2; // Random frequency 0.5-2.5
      const phase = Math.random() * Math.PI * 2; // Random phase

      waves.push({ amplitude, frequency, phase });
      totalAmplitude += amplitude;
    }

    // Size vibration parameters (independent from track)
    const sizeWaves = [];
    const numSizeWaves = Math.floor(Math.random() * 3) + 1;
    for (let i = 0; i < numSizeWaves; i++) {
      sizeWaves.push({
        amplitude: 0.1 + Math.random() * 0.2, // 10-30% size variation
        frequency: 1 + Math.random() * 3, // 1-4 Hz
        phase: Math.random() * Math.PI * 2,
      });
    }

    // Animation variables
    let startTime = null;
    const duration = 3000 + Math.random() * 2000; // 3-5 seconds to cross screen
    const baseSize = 40 + Math.random() * 20; // 40-60px base size

    // Store instance data
    const instance = {
      img: sideImg,
      startTime,
      duration,
      startY,
      waves,
      sizeWaves,
      baseSize,
      animationId: null,
    };

    flyingSides.push(instance);

    // Click handler to vanish
    sideImg.addEventListener("click", function () {
      vanishFlyingSide(instance);
    });

    // Animation function
    function animate(timestamp) {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = elapsed / duration;

      if (progress >= 1) {
        // Remove when animation completes
        removeFlyingSide(instance);
        return;
      }

      // Calculate X position (left to right)
      const x = progress * window.innerWidth - 50; // Start off-screen left

      // Calculate Y position using combined sin waves
      let yOffset = 0;
      waves.forEach((wave) => {
        yOffset += wave.amplitude * Math.sin(wave.frequency * progress * Math.PI * 2 + wave.phase);
      });
      const y = startY + yOffset;

      // Calculate size using size waves
      let sizeScale = 1;
      sizeWaves.forEach((wave) => {
        sizeScale += wave.amplitude * Math.sin(wave.frequency * elapsed / 1000 * Math.PI * 2 + wave.phase);
      });
      const size = baseSize * sizeScale;

      // Update position and size
      sideImg.style.left = `${x}px`;
      sideImg.style.top = `${y}px`;
      sideImg.style.width = `${size}px`;
      sideImg.style.height = "auto";
      sideImg.style.transform = "translateY(-50%)";

      instance.animationId = requestAnimationFrame(animate);
    }

    instance.animationId = requestAnimationFrame(animate);
  }

  // Remove flying side instance
  function removeFlyingSide(instance) {
    if (instance.animationId) {
      cancelAnimationFrame(instance.animationId);
    }
    if (instance.img && instance.img.parentNode) {
      instance.img.parentNode.removeChild(instance.img);
    }
    const index = flyingSides.indexOf(instance);
    if (index > -1) {
      flyingSides.splice(index, 1);
    }
  }

  // Vanish with combo-like animation
  function vanishFlyingSide(instance) {
    // Play jcxbroken sound
    playSFX("audio/jcxbroken.m4a");

    // Stop the flying animation
    if (instance.animationId) {
      cancelAnimationFrame(instance.animationId);
    }

    // Randomly change to front.png or back.png
    const newImage = Math.random() > 0.5 ? "images/front.png" : "images/back.png";
    instance.img.src = newImage;

    // Calculate the shortest period from track wave components
    // Period = 1/frequency, so shortest period = 1/max_frequency
    const maxFrequency = Math.max(...instance.waves.map(w => w.frequency));
    const shortestPeriod = (1 / maxFrequency) * 1000; // Convert to milliseconds
    const animationDuration = shortestPeriod; // Use shortest period as duration

    // Get current position and size
    const currentRect = instance.img.getBoundingClientRect();
    const currentX = currentRect.left;
    const currentY = currentRect.top;
    const currentWidth = currentRect.width;

    // Animation parameters (similar to combo text)
    const expandScale = 1.8; // Expand to 180%
    const floatUpDistance = 60; // Float upward by 60px

    // Start animation
    let startTime = null;

    function comboAnimate(timestamp) {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / animationDuration, 1);

      // Easing function (ease out)
      const easedProgress = 1 - Math.pow(1 - progress, 3);

      // Calculate scale: expand then shrink
      let scale;
      if (progress < 0.3) {
        // Expand phase (0-30%)
        scale = 1 + (expandScale - 1) * (progress / 0.3);
      } else {
        // Shrink phase (30%-100%)
        scale = expandScale - (expandScale - 0) * ((progress - 0.3) / 0.7);
      }

      // Calculate Y position: float upward
      const y = currentY - easedProgress * floatUpDistance;

      // Calculate opacity: fade out at the end
      const opacity = progress < 0.7 ? 1 : 1 - ((progress - 0.7) / 0.3);

      // Update the image
      instance.img.style.left = `${currentX}px`;
      instance.img.style.top = `${y}px`;
      instance.img.style.width = `${currentWidth * scale}px`;
      instance.img.style.height = "auto";
      instance.img.style.opacity = `${opacity}`;
      instance.img.style.transform = "translateY(-50%)";

      if (progress < 1) {
        requestAnimationFrame(comboAnimate);
      } else {
        removeFlyingSide(instance);
      }
    }

    requestAnimationFrame(comboAnimate);
  }

  // Replace the existing bunImg click event listener with this one
  bunImg.addEventListener("click", function () {
    // Unlock achievement #8 "我爱旦妹" - first time clicking the bun image
    if (!achievementsUnlocked[7]) {
      window.unlockAchievement(8);
    }

    bunClickCount++;

    // Get the left-bottom image element
    const leftBottomImg = document.querySelector(".left-bottom-img");

    // Play random audio from existing files
    const randomIndex = Math.floor(Math.random() * audioFiles.length);
    playSFX(audioFiles[randomIndex]);
    // Return to pink.png
    if (leftBottomImg) {
      leftBottomImg.src = "images/pink.png";
    }
    // }

    showFloatingText({
      text: "功德+1",
      fontSize: "28px",
      color: "#000000",
      fontWeight: "bold",
      duration: 1500,
      riseDistance: 80,
      topOffset: -50,
      fontFamily: "'CustomFont', Microsoft YaHei, sans-serif",
      // textShadow: "0 4px 12px rgba(0,0,0,0.3)",
    });

    // Spawn flying side.png
    createFlyingSide();
  });

  // 昵称处理
  nickname = localStorage.getItem("jigsaw_nickname") || "";
  nicknameInput.value = nickname || "";

  function setDifficulty(level) {
    currentDifficulty = level;
    gridSize = difficultySettings[level].gridSize;
    pieceXSize = canvasXSize / gridSize;
    pieceYSize = canvasYSize / gridSize;
    difficultySelected = true;

    // Re-setup puzzles with new difficulty
    setupAllPuzzles();

    // Update button styles
    [difficulty1Btn, difficulty2Btn, difficulty3Btn, difficulty4Btn].forEach(
      (btn, idx) => {
        btn.classList.toggle("selected", idx + 1 === level);
      },
    );

    // Check if start button should be enabled
    checkStartButtonEnabled();
  }

  // Start：在注册页点击，开始所有拼图并跳到 page3，显示浮动控件
  startBtn.onclick = async function () {
    // Unlock achievement #1 "初出茅庐" - first time registering and starting a game
    if (!achievementsUnlocked[0]) {
      window.unlockAchievement(1);
    }
    // Save nickname when start button is clicked
    nickname = nicknameInput.value.trim();
    localStorage.setItem("jigsaw_nickname", nickname);
    updatePersonalList();

    if (!difficultySelected) return alert("请选择难度!");
    if (!sourceSelected) return alert("请选择图包!");
    // Unlock achievement #9 "耳朵享福" - hearing piano music in hard difficulty
    if (currentDifficulty === 3) {
      if (!achievementsUnlocked[8]) {
        window.unlockAchievement(9);
      }
    }
    selectRandomSong();

    // Initialize combo for new round
    initCombo();
    // Reset puzzle tracking for solve time
    resetPuzzleTracking();
    // Reset kid mode tracking
    usedKidMode = false;

    if (currentDifficulty > 1) noteIndex = 0;

    // 先锁住表单，避免等待图片时又改了选项
    setRoundFormEnabled(false);
    startBtn.disabled = true;
    restartBtn.disabled = true;
    restartBtnFloat.disabled = true;
    topBtn.disabled = true;

    // For source2: if all current paintings are solved, select new unsolved ones
    if (currentSource === 2 && imagePaths.every((img) => isPaintingSolved(img))) {
      imagePaths = selectRandomPaintings(true);
      setupAllPuzzles();
    }

    if (currentSource === 3) {
      // 页面开着过了零点：换成新一天的图
      dailyRoundDate = getTodayDate();
      if (imagePaths[0] !== getDailyPainting()) {
        imagePaths = Array(3).fill(getDailyPainting());
        setupAllPuzzles();
      }
    }

    // 图片全部就绪后才开局
    try {
      await Promise.all(puzzleSetupPromises);
    } catch (e) {
      setupAllPuzzles(); // 重新加载，供下次点击开始时使用
      setRoundFormEnabled(true);
      checkStartButtonEnabled();
      updateOptionsButtonImage(false);
      alert(currentLang === "zh" ? "图片加载失败，请再点一次开始" : "Images failed to load, please press start again");
      return;
    }

    stopBtn.disabled = false;
    allSolved = [false, false, false];
    for (let i = 0; i < imagePaths.length; i++) {
      puzzles[i].started = true;
      puzzles[i].solved = false;
      puzzles[i].lastFrameTime = gameNow();
      scatterPieces(i);
      animatePuzzle(i);
    }
    startTimer();
    showLevelIntro(0);
    // 跳到第3页
    const page3 = document.getElementById("page3");
    if (page3) page3.scrollIntoView({ behavior: "smooth", block: "start" });
    // 显示浮动控件
    pageBtns.forEach((btn) => {
      btn.classList.remove("active");
      if (btn.dataset.page === "page3") {
        btn.classList.add("active");
        btn.classList.add("has-been-active"); // 标记为已激活过
      }
    });
    floatingControls.style.display = "flex";
  };

  // Stop：停止计时与动画（重置为初始未开始状态）
  stopBtn.onclick = function () {
    stopBtn.disabled = true;
    restartBtn.disabled = false;
    restartBtnFloat.disabled = false;
    restartBtn.classList.add("active");
    restartBtnFloat.classList.add("active");

    updateOptionsButtonImage(false);

    // Clear combo when game stops
    clearCombo();
    // Enable difficulty buttons when game stops
    [difficulty1Btn, difficulty2Btn, difficulty3Btn, difficulty4Btn].forEach(
      (btn) => {
        btn.disabled = true;
      },
    );
    // Enable source buttons when game stops
    source1Btn.disabled = true;
    source2Btn.disabled = true;
    stopTimer();
    stopPage5Timer();
    page5Active = false;
    page5ActiveTimer = 0;
    // Clear the hint text
    const page5Hint = document.getElementById("page5Hint");
    if (page5Hint) {
      page5Hint.style.display = "none";
    }
    // 将每个拼图重置（重新绘制初始状态）
    for (let i = 0; i < imagePaths.length; i++) {
      puzzles[i].started = false;
      puzzles[i].solved = false;
      setupPuzzle(canvases[i], ctxs[i], imagePaths[i], i);
    }
  };

  // 重启（页面底部/浮动重启共用）
  function doRestart() {
    lastRoundResult = null;
    renderRoundResult();
    renderDailyInfo();
    stopBtn.disabled = true;
    restartBtn.disabled = true;
    restartBtnFloat.disabled = true;
    startBtn.disabled = false;
    checkStartButtonEnabled();

    // Switch options button image to option.png when game restarts
    updateOptionsButtonImage(false);

    // Clear combo when game restarts
    clearCombo();
    setRoundFormEnabled(true);
    // Set default difficulty
    stopTimer();
    stopPage5Timer();
    page5Active = false;
    page5ActiveTimer = 0;
    // Clear the hint text
    const page5Hint = document.getElementById("page5Hint");
    if (page5Hint) {
      page5Hint.style.display = "none";
    }
    allSolved = [false, false, false];
    for (let i = 0; i < imagePaths.length; i++) {
      puzzles[i].started = false;
      puzzles[i].solved = false;
      setupPuzzle(canvases[i], ctxs[i], imagePaths[i], i);
    }
    // Scroll to second page and update nav state
    const secondPage = document.getElementById("page2");
    if (secondPage) {
      secondPage.scrollIntoView({ behavior: "smooth", block: "start" });
      if (pageNav) pageNav.style.display = "flex";
      pageBtns.forEach((b) => b.classList.remove("active"));
      const btn = Array.from(pageBtns).find((b) => b.dataset.page === "page2");
      if (btn) {
        btn.classList.add("active");
        btn.classList.add("has-been-active"); // 标记为已激活过
      }
    }
    // 重置为 "往下有惊喜" 当重启按钮被点击
    const congratulationsText = document.getElementById("congratulationsText");
    if (congratulationsText) {
      congratulationsText.innerHTML =
        currentLang === "zh"
          ? "<h2>往下有惊喜</h2>"
          : "<h2>surprise below</h2>";
    }
  }

  restartBtn.onclick = doRestart;
  restartBtnFloat.onclick = doRestart;

  // 完成一局：自动保存成绩并更新排行
  finishRound = function () {
    if (!achievementsUnlocked[3]) {
      window.unlockAchievement(4);
    }
    // Play confirmation sound
    const confirmAudio = new Audio("audio/confirm.mp3");
    confirmAudio.currentTime = 0;
    playSFX("audio/confirm.mp3", 0.5);

    // 首次完成一局：解锁滚动和分页导航
    if (!hasFinishedRound) {
      hasFinishedRound = true;
      removeScrollBlock();
      // Show sliding text after the first finished round
      const slidingTextContainer = document.getElementById(
        "slidingTextContainer",
      );
      if (slidingTextContainer) {
        slidingTextContainer.classList.add("visible");
        initSlidingText();
      }
    }

    // 标记page6按钮为已激活过
    const page6Btn = Array.from(pageBtns).find(
      (btn) => btn.dataset.page === "page6",
    );
    if (page6Btn) {
      page6Btn.classList.add("has-been-active");
    }

    updateOptionsButtonImage(false);

    // use timer (ms) convert to seconds
    const record = {
      time: timer / 1000,
      difficulty: currentDifficulty,
      combo: maxCombo,
      kidMode: usedKidMode,
    };
    const records = JSON.parse(localStorage.getItem("jigsaw_records") || "{}");
    const list = [...(records[nickname] || []), record]
      .sort((a, b) => a.time - b.time)
      .slice(0, 5);
    records[nickname] = list;
    localStorage.setItem("jigsaw_records", JSON.stringify(records));
    updatePersonalList();
    updateGlobalList();
    if (currentSource === 3) {
      saveDailyResult(record);
      renderDailyInfo();
    }
    lastRoundResult = {
      status: list[0] === record ? "best" : list.includes(record) ? "saved" : "outside",
      images: [...imagePaths],
      record,
      nickname,
      daily: currentSource === 3,
      date: currentSource === 3 ? dailyRoundDate : getTodayDate(),
    };
    renderRoundResult();
    clearCombo();
    stopBtn.disabled = true;
    restartBtn.disabled = false;
    restartBtnFloat.disabled = false;
    restartBtn.classList.add("active");
    restartBtnFloat.classList.add("active");
    topBtn.disabled = false;
    // Replace congratulations text with particles.gif using absolute positioning
    const congratulationsText = document.getElementById("congratulationsText");
    if (congratulationsText) {
      congratsAnimating = true;
      completedDifficulty = currentDifficulty;

      // Add relative positioning to the container
      congratulationsText.style.position = "relative";

      // Create gif element and position it absolutely over the text
      const gifElement = document.createElement("img");
      gifElement.src = "images/particles.gif";
      gifElement.alt = "Particles";
      gifElement.style.position = "absolute";
      gifElement.style.top = "0";
      gifElement.style.left = "0";
      gifElement.style.width = "100%";
      gifElement.style.height = "100%";
      gifElement.style.objectFit = "contain";
      gifElement.style.zIndex = "10";

      // Hide the original text temporarily
      const h2 = congratulationsText.querySelector("h2");
      if (h2) {
        h2.style.opacity = "0";
      }

      // Add the gif to the container
      congratulationsText.appendChild(gifElement);

      // After the gif plays once (assuming ~3 seconds), restore the text
      setTimeout(() => {
        congratsAnimating = false;
        // Remove the gif
        if (gifElement.parentNode) {
          gifElement.parentNode.removeChild(gifElement);
        }

        // Update all-time max combo
        if (maxCombo > allTimeMaxCombo) {
          allTimeMaxCombo = maxCombo;
        }

        // Display "xx Combo!" with difficulty-based color
        const comboColorStyle = getComboColorStyle(completedDifficulty);
        congratulationsText.innerHTML = `<h2 style="color: ${comboColorStyle.color}; text-shadow: ${comboColorStyle.textShadow}; ${comboColorStyle.animation};">${allTimeMaxCombo} ComBo!</h2>`;

        // Reset positioning
        congratulationsText.style.position = "";

        // Ensure no unwanted animations are applied
        const h2 = congratulationsText.querySelector("h2");
        if (h2) {
          h2.classList.remove("congrats-animate", "color-dancing");
        }
      }, 2200); // gif 约 1.4 秒，加上滚动到结果页的时间
    }
  };

  // top 按钮回首页
  topBtn.onclick = function () {
    window.scrollTo({ top: 0, behavior: "instant" });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    const pagesContainer = document.getElementById("pagesContainer");
    if (pagesContainer) pagesContainer.scrollTop = 0;
    pageBtns.forEach((btn) => {
      btn.classList.remove("active");
    });
    const firstPageBtn = Array.from(pageBtns).find(
      (btn) => btn.dataset.page === "page1",
    );
    if (firstPageBtn) {
      firstPageBtn.classList.add("active");
      firstPageBtn.classList.add("has-been-active"); // 标记为已激活过
    }

    // Handle page5 active state
    if (page5Active) {
      page5Active = false;
      stopPage5Timer();
    }
  };

  // 初始按钮状态
  checkStartButtonEnabled();
  stopBtn.disabled = true;
  restartBtn.disabled = true;
  restartBtnFloat.disabled = true;
  setRoundFormEnabled(true);
  if (difficulty4Unlocked) {
    difficulty4Btn.style.opacity = "1";
    difficulty4Btn.style.cursor = "pointer";
  }
  // Set default difficulty and source
  setDifficulty(1);
  setSource(1);
  updatePersonalList();
  updateGlobalList();
});

// Color random walk animation function
function startColorRandomWalk(element) {
  // Define base colors (black, red, orange, yellow, white)
  const colors = [
    // { r: 0, g: 0, b: 0 },     // black
    { r: 255, g: 0, b: 0 }, // red
    { r: 255, g: 165, b: 0 }, // orange
    { r: 255, g: 255, b: 0 }, // yellow
    { r: 255, g: 255, b: 255 }, // white
  ];

  // Initialize random weights for each color
  let weights = colors.map(() => Math.random());

  // Normalize weights to sum to 1
  const normalizeWeights = () => {
    const sum = weights.reduce((a, b) => a + b, 0);
    weights = weights.map((w) => w / sum);
  };

  normalizeWeights();

  // Animation loop
  const animate = () => {
    // Randomly adjust weights in small increments
    weights = weights.map((w) => {
      // Small random adjustment (-0.05 to 0.05)
      let adjustment = (Math.random() - 0.5) * 0.1;
      return Math.max(0, Math.min(1, w + adjustment));
    });

    normalizeWeights();

    // Calculate weighted average color
    let r = 0,
      g = 0,
      b = 0;
    colors.forEach((color, index) => {
      r += color.r * weights[index];
      g += color.g * weights[index];
      b += color.b * weights[index];
    });

    // Convert to hex color
    const toHex = (num) => {
      const hex = Math.round(num).toString(16);
      return hex.length === 1 ? "0" + hex : hex;
    };

    const hexColor = `#${toHex(r)}${toHex(g)}${toHex(b)}`;

    // Apply color to element
    element.style.color = hexColor;

    // Continue animation
    requestAnimationFrame(animate);
  };

  // Start animation
  animate();
}
// ...existing code...

// ------------------------------------------------------------------

var canvas1 = document.getElementById("myCanvas1");
var gl = canvas1.getContext("webgl");
canvas1.width = parseInt(getComputedStyle(canvas1).width, 10);
canvas1.height = parseInt(getComputedStyle(canvas1).height, 10);

canvas1.focus();

var simAspectRatio = canvas1.width / canvas1.height;
var simHeight = 3.0;
var simWidth = simHeight * simAspectRatio; // Maintain aspect ratio

var cScaleX = canvas1.width / simWidth;
var cScaleY = canvas1.height / simHeight;

var U_FIELD = 0;
var V_FIELD = 1;

var FLUID_CELL = 0;
var AIR_CELL = 1;
var SOLID_CELL = 2;

var cnt = 0;

function clamp(x, min, max) {
  if (x < min) return min;
  else if (x > max) return max;
  else return x;
}

// ----------------- start of simulator ------------------------------

class FlipFluid {
  constructor(density, width, height, spacing, particleRadius, maxParticles) {
    this.density = density;
    this.fNumX = Math.floor(width / spacing) + 1;
    this.fNumY = Math.floor(height / spacing) + 1;
    this.h = Math.max(width / this.fNumX, height / this.fNumY);
    this.fInvSpacing = 1.0 / this.h;
    this.fNumCells = this.fNumX * this.fNumY;

    this.u = new Float32Array(this.fNumCells);
    this.v = new Float32Array(this.fNumCells);
    this.du = new Float32Array(this.fNumCells);
    this.dv = new Float32Array(this.fNumCells);
    this.prevU = new Float32Array(this.fNumCells);
    this.prevV = new Float32Array(this.fNumCells);
    this.p = new Float32Array(this.fNumCells);
    this.s = new Float32Array(this.fNumCells);
    this.cellType = new Int32Array(this.fNumCells);
    this.cellColor = new Float32Array(3 * this.fNumCells);

    this.maxParticles = maxParticles;
    this.particlePos = new Float32Array(2 * this.maxParticles);
    this.particleColor = new Float32Array(3 * this.maxParticles);
    // for (var i = 0; i < this.maxParticles; i++)
    //   this.particleColor[3 * i + 2] = 1.0;

    this.particleVel = new Float32Array(2 * this.maxParticles);
    this.particleDensity = new Float32Array(this.fNumCells);
    this.particleRestDensity = 0.0;

    this.particleRadius = particleRadius;
    this.pInvSpacing = 1.0 / (2.2 * particleRadius);
    this.pNumX = Math.floor(width * this.pInvSpacing) + 1;
    this.pNumY = Math.floor(height * this.pInvSpacing) + 1;
    this.pNumCells = this.pNumX * this.pNumY;

    this.numCellParticles = new Int32Array(this.pNumCells);
    this.firstCellParticle = new Int32Array(this.pNumCells + 1);
    this.cellParticleIds = new Int32Array(maxParticles);
    this.numParticles = 0;
  }

  integrateParticles(dt, gravity) {
    for (var i = 0; i < this.numParticles; i++) {
      this.particleVel[2 * i + 1] += dt * gravity;
      this.particlePos[2 * i] += this.particleVel[2 * i] * dt;
      this.particlePos[2 * i + 1] += this.particleVel[2 * i + 1] * dt;
    }
  }

  pushParticlesApart(numIters) {
    var colorDiffusionCoeff = 0.001;
    this.numCellParticles.fill(0);

    for (var i = 0; i < this.numParticles; i++) {
      var x = this.particlePos[2 * i];
      var y = this.particlePos[2 * i + 1];
      var xi = clamp(Math.floor(x * this.pInvSpacing), 0, this.pNumX - 1);
      var yi = clamp(Math.floor(y * this.pInvSpacing), 0, this.pNumY - 1);
      var cellNr = xi * this.pNumY + yi;
      this.numCellParticles[cellNr]++;
    }

    var first = 0;
    for (var i = 0; i < this.pNumCells; i++) {
      first += this.numCellParticles[i];
      this.firstCellParticle[i] = first;
    }
    this.firstCellParticle[this.pNumCells] = first;

    for (var i = 0; i < this.numParticles; i++) {
      var x = this.particlePos[2 * i];
      var y = this.particlePos[2 * i + 1];
      var xi = clamp(Math.floor(x * this.pInvSpacing), 0, this.pNumX - 1);
      var yi = clamp(Math.floor(y * this.pInvSpacing), 0, this.pNumY - 1);
      var cellNr = xi * this.pNumY + yi;
      this.firstCellParticle[cellNr]--;
      this.cellParticleIds[this.firstCellParticle[cellNr]] = i;
    }

    var minDist = 2.0 * this.particleRadius;
    var minDist2 = minDist * minDist;

    for (var iter = 0; iter < numIters; iter++) {
      for (var i = 0; i < this.numParticles; i++) {
        var px = this.particlePos[2 * i];
        var py = this.particlePos[2 * i + 1];
        var pxi = Math.floor(px * this.pInvSpacing);
        var pyi = Math.floor(py * this.pInvSpacing);
        var x0 = Math.max(pxi - 1, 0);
        var y0 = Math.max(pyi - 1, 0);
        var x1 = Math.min(pxi + 1, this.pNumX - 1);
        var y1 = Math.min(pyi + 1, this.pNumY - 1);

        for (var xi = x0; xi <= x1; xi++) {
          for (var yi = y0; yi <= y1; yi++) {
            var cellNr = xi * this.pNumY + yi;
            var first = this.firstCellParticle[cellNr];
            var last = this.firstCellParticle[cellNr + 1];
            for (var j = first; j < last; j++) {
              var id = this.cellParticleIds[j];
              if (id == i) continue;
              var qx = this.particlePos[2 * id];
              var qy = this.particlePos[2 * id + 1];

              var dx = qx - px;
              var dy = qy - py;
              var d2 = dx * dx + dy * dy;
              if (d2 > minDist2 || d2 == 0.0) continue;
              var d = Math.sqrt(d2);
              var s = (0.5 * (minDist - d)) / d;
              dx *= s;
              dy *= s;
              this.particlePos[2 * i] -= dx;
              this.particlePos[2 * i + 1] -= dy;
              this.particlePos[2 * id] += dx;
              this.particlePos[2 * id + 1] += dy;

              for (var k = 0; k < 3; k++) {
                var color0 = this.particleColor[3 * i + k];
                var color1 = this.particleColor[3 * id + k];
                var color = (color0 + color1) * 0.5;
                this.particleColor[3 * i + k] =
                  color0 + (color - color0) * colorDiffusionCoeff;
                this.particleColor[3 * id + k] =
                  color1 + (color - color1) * colorDiffusionCoeff;
              }
            }
          }
        }
      }
    }
  }

  handleParticleCollisions(
    obstacleX,
    obstacleY,
    obstacleRadius,
    obsVx,
    obsVy,
    obsOmega,
  ) {
    var h = 1.0 / this.fInvSpacing;
    var r = this.particleRadius;
    var minDist = obstacleRadius + r;
    var minDist2 = minDist * minDist;

    var minX = h + r;
    var maxX = (this.fNumX - 1) * h - r;
    var minY = h + r;
    var maxY = (this.fNumY - 1) * h - r;

    // Viscosity parameters
    var viscosity = scene.viscosity; // Dynamic viscosity

    for (var i = 0; i < this.numParticles; i++) {
      var x = this.particlePos[2 * i];
      var y = this.particlePos[2 * i + 1];
      var dx = x - obstacleX;
      var dy = y - obstacleY;
      var d2 = dx * dx + dy * dy;

      if (d2 < minDist2) {
        var d = Math.sqrt(d2);
        var s = (minDist - d) / d;
        this.particlePos[2 * i] += dx * s;
        this.particlePos[2 * i + 1] += dy * s;

        // Calculate obstacle's linear velocity at the contact point
        // (due to rotation: v = ω × r)
        var obsRotVx = -obsOmega * dy;
        var obsRotVy = obsOmega * dx;

        // Total obstacle velocity at contact point
        var totalObsVx = obsVx + obsRotVx;
        var totalObsVy = obsVy + obsRotVy;

        // Two way coupling: Particles inherit obstacle velocity at boundary
        // but with viscous damping based on relative velocity
        var particleVx = this.particleVel[2 * i];
        var particleVy = this.particleVel[2 * i + 1];

        // Calculate relative velocity
        var relVx = particleVx - totalObsVx;
        var relVy = particleVy - totalObsVy;

        // Calculate normal vector
        var nx = dx / d;
        var ny = dy / d;

        // Calculate tangential vector
        var tx = -ny;
        var ty = nx;

        // Decompose relative velocity into normal and tangential components
        var relVn = relVx * nx + relVy * ny;
        var relVt = relVx * tx + relVy * ty;

        // Apply normal velocity (inelastic collision)
        var normalVelX = totalObsVx + nx * relVn * 0.1; // Some restitution
        var normalVelY = totalObsVy + ny * relVn * 0.1;

        // Apply tangential velocity with viscous damping
        var tangentialVelX =
          totalObsVx + tx * relVt * Math.exp(-viscosity * 10);
        var tangentialVelY =
          totalObsVy + ty * relVt * Math.exp(-viscosity * 10);

        // Combine normal and tangential components
        this.particleVel[2 * i] = normalVelX + tangentialVelX - totalObsVx;
        this.particleVel[2 * i + 1] = normalVelY + tangentialVelY - totalObsVy;
      }

      var damping = 0.5;
      if (x < minX) {
        x = minX;
        this.particleVel[2 * i] = 0.0;
        this.particleVel[2 * i + 1] *= damping;
      }
      if (x > maxX) {
        x = maxX;
        this.particleVel[2 * i] = 0.0;
        this.particleVel[2 * i + 1] *= damping;
      }
      if (y < minY) {
        y = minY;
        this.particleVel[2 * i + 1] = 0.0;
        this.particleVel[2 * i] *= damping;
      }
      if (y > maxY) {
        y = maxY;
        this.particleVel[2 * i + 1] = 0.0;
        this.particleVel[2 * i] *= damping;
      }
      this.particlePos[2 * i] = x;
      this.particlePos[2 * i + 1] = y;
    }
  }

  updateParticleDensity() {
    var n = this.fNumY;
    var h = this.h;
    var h1 = this.fInvSpacing;
    var h2 = 0.5 * h;
    var d = this.particleDensity;
    d.fill(0.0);

    for (var i = 0; i < this.numParticles; i++) {
      var x = this.particlePos[2 * i];
      var y = this.particlePos[2 * i + 1];
      x = clamp(x, h, (this.fNumX - 1) * h);
      y = clamp(y, h, (this.fNumY - 1) * h);

      var x0 = Math.floor((x - h2) * h1);
      var tx = (x - h2 - x0 * h) * h1;
      var x1 = Math.min(x0 + 1, this.fNumX - 2);

      var y0 = Math.floor((y - h2) * h1);
      var ty = (y - h2 - y0 * h) * h1;
      var y1 = Math.min(y0 + 1, this.fNumY - 2);

      var sx = 1.0 - tx;
      var sy = 1.0 - ty;

      if (x0 < this.fNumX && y0 < this.fNumY) d[x0 * n + y0] += sx * sy;
      if (x1 < this.fNumX && y0 < this.fNumY) d[x1 * n + y0] += tx * sy;
      if (x1 < this.fNumX && y1 < this.fNumY) d[x1 * n + y1] += tx * ty;
      if (x0 < this.fNumX && y1 < this.fNumY) d[x0 * n + y1] += sx * ty;
    }

    if (this.particleRestDensity == 0.0) {
      var sum = 0.0;
      var numFluidCells = 0;
      for (var i = 0; i < this.fNumCells; i++) {
        if (this.cellType[i] == FLUID_CELL) {
          sum += d[i];
          numFluidCells++;
        }
      }
      if (numFluidCells > 0) this.particleRestDensity = sum / numFluidCells;
    }
  }

  transferVelocities(toGrid, flipRatio) {
    var n = this.fNumY;
    var h = this.h;
    var h1 = this.fInvSpacing;
    var h2 = 0.5 * h;

    if (toGrid) {
      this.prevU.set(this.u);
      this.prevV.set(this.v);
      this.du.fill(0.0);
      this.dv.fill(0.0);
      this.u.fill(0.0);
      this.v.fill(0.0);

      for (var i = 0; i < this.fNumCells; i++)
        this.cellType[i] = this.s[i] == 0.0 ? SOLID_CELL : AIR_CELL;

      for (var i = 0; i < this.numParticles; i++) {
        var x = this.particlePos[2 * i];
        var y = this.particlePos[2 * i + 1];
        var xi = clamp(Math.floor(x * h1), 0, this.fNumX - 1);
        var yi = clamp(Math.floor(y * h1), 0, this.fNumY - 1);
        var cellNr = xi * n + yi;
        if (this.cellType[cellNr] == AIR_CELL)
          this.cellType[cellNr] = FLUID_CELL;
      }
    }

    for (var component = 0; component < 2; component++) {
      var dx = component == 0 ? 0.0 : h2;
      var dy = component == 0 ? h2 : 0.0;
      var f = component == 0 ? this.u : this.v;
      var prevF = component == 0 ? this.prevU : this.prevV;
      var d = component == 0 ? this.du : this.dv;

      for (var i = 0; i < this.numParticles; i++) {
        var x = this.particlePos[2 * i];
        var y = this.particlePos[2 * i + 1];
        x = clamp(x, h, (this.fNumX - 1) * h);
        y = clamp(y, h, (this.fNumY - 1) * h);

        var x0 = Math.min(Math.floor((x - dx) * h1), this.fNumX - 2);
        var tx = (x - dx - x0 * h) * h1;
        var x1 = Math.min(x0 + 1, this.fNumX - 2);

        var y0 = Math.min(Math.floor((y - dy) * h1), this.fNumY - 2);
        var ty = (y - dy - y0 * h) * h1;
        var y1 = Math.min(y0 + 1, this.fNumY - 2);

        var sx = 1.0 - tx;
        var sy = 1.0 - ty;

        var d0 = sx * sy;
        var d1 = tx * sy;
        var d2 = tx * ty;
        var d3 = sx * ty;

        var nr0 = x0 * n + y0;
        var nr1 = x1 * n + y0;
        var nr2 = x1 * n + y1;
        var nr3 = x0 * n + y1;

        if (toGrid) {
          var pv = this.particleVel[2 * i + component];
          f[nr0] += pv * d0;
          d[nr0] += d0;
          f[nr1] += pv * d1;
          d[nr1] += d1;
          f[nr2] += pv * d2;
          d[nr2] += d2;
          f[nr3] += pv * d3;
          d[nr3] += d3;
        } else {
          var offset = component == 0 ? n : 1;
          var valid0 =
            this.cellType[nr0] != AIR_CELL ||
              this.cellType[nr0 - offset] != AIR_CELL
              ? 1.0
              : 0.0;
          var valid1 =
            this.cellType[nr1] != AIR_CELL ||
              this.cellType[nr1 - offset] != AIR_CELL
              ? 1.0
              : 0.0;
          var valid2 =
            this.cellType[nr2] != AIR_CELL ||
              this.cellType[nr2 - offset] != AIR_CELL
              ? 1.0
              : 0.0;
          var valid3 =
            this.cellType[nr3] != AIR_CELL ||
              this.cellType[nr3 - offset] != AIR_CELL
              ? 1.0
              : 0.0;

          var v = this.particleVel[2 * i + component];
          var d_val = valid0 * d0 + valid1 * d1 + valid2 * d2 + valid3 * d3;

          if (d_val > 0.0) {
            var picV =
              (valid0 * d0 * f[nr0] +
                valid1 * d1 * f[nr1] +
                valid2 * d2 * f[nr2] +
                valid3 * d3 * f[nr3]) /
              d_val;
            var corr =
              (valid0 * d0 * (f[nr0] - prevF[nr0]) +
                valid1 * d1 * (f[nr1] - prevF[nr1]) +
                valid2 * d2 * (f[nr2] - prevF[nr2]) +
                valid3 * d3 * (f[nr3] - prevF[nr3])) /
              d_val;
            var flipV = v + corr;
            this.particleVel[2 * i + component] =
              (1.0 - flipRatio) * picV + flipRatio * flipV;
          }
        }
      }

      if (toGrid) {
        for (var i = 0; i < f.length; i++) {
          if (d[i] > 0.0) f[i] /= d[i];
        }
        // Restore solid cells
        for (var i = 0; i < this.fNumX; i++) {
          for (var j = 0; j < this.fNumY; j++) {
            var solid = this.cellType[i * n + j] == SOLID_CELL;
            if (
              solid ||
              (i > 0 && this.cellType[(i - 1) * n + j] == SOLID_CELL)
            )
              this.u[i * n + j] = this.prevU[i * n + j];
            if (solid || (j > 0 && this.cellType[i * n + j - 1] == SOLID_CELL))
              this.v[i * n + j] = this.prevV[i * n + j];
          }
        }
      }
    }
  }

  solveIncompressibility(numIters, dt, overRelaxation, compensateDrift) {
    this.p.fill(0.0);
    this.prevU.set(this.u);
    this.prevV.set(this.v);

    var n = this.fNumY;
    var cp = (this.density * this.h) / dt;

    for (var iter = 0; iter < numIters; iter++) {
      for (var i = 1; i < this.fNumX - 1; i++) {
        for (var j = 1; j < this.fNumY - 1; j++) {
          if (this.cellType[i * n + j] != FLUID_CELL) continue;

          var center = i * n + j;
          var left = (i - 1) * n + j;
          var right = (i + 1) * n + j;
          var bottom = i * n + j - 1;
          var top = i * n + j + 1;

          var sx0 = this.s[left];
          var sx1 = this.s[right];
          var sy0 = this.s[bottom];
          var sy1 = this.s[top];
          var s = sx0 + sx1 + sy0 + sy1; //
          if (s == 0.0) continue;

          var div =
            this.u[right] - this.u[center] + this.v[top] - this.v[center];

          if (this.particleRestDensity > 0.0 && compensateDrift) {
            var k = 1.0;
            var compression =
              this.particleDensity[i * n + j] - this.particleRestDensity;
            if (compression > 0.0) div = div - k * compression;
          }

          var p = -div / s;
          p *= overRelaxation;

          // Store pressure for buoyancy calculation
          this.p[center] += cp * p;

          this.u[center] -= sx0 * p;
          this.u[right] += sx1 * p;
          this.v[center] -= sy0 * p;
          this.v[top] += sy1 * p;
        }
      }
    }
  }

  // --- NEW: Calculate the force exerted by the fluid on the obstacle ---
  calculateFluidForces(obsX, obsY, obsVx, obsVy, obsRadius) {
    let fx = 0.0;
    let fy = 0.0;
    let torque = 0.0;
    let n = this.fNumY;
    let h = this.h;

    // Viscosity parameters
    let viscosity = scene.viscosity; // Dynamic viscosity
    let obstacleAngularVel = scene.obstacleOmega; // Obstacle's angular velocity

    // Reset collision count at the start of each frame
    waterCollisionCount = 0;
    relativeVelocitySum = 0;

    for (let i = 1; i < this.fNumX - 1; i++) {
      for (let j = 1; j < this.fNumY - 1; j++) {
        if (this.cellType[i * n + j] === FLUID_CELL) {
          let dx = (i + 0.5) * h - obsX;
          let dy = (j + 0.5) * h - obsY;
          let dist = Math.sqrt(dx * dx + dy * dy);

          // If fluid cell is exactly at the boundary of the obstacle
          if (dist < obsRadius + h && dist > obsRadius - h) {
            // Increment collision count for this frame
            waterCollisionCount++;

            let pressure = this.p[i * n + j];
            // Normal vector pointing from obstacle to fluid
            let nx = dx / dist;
            let ny = dy / dist;

            // Force is pressure pushing inward against the obstacle
            // We scale down the raw pressure heavily here for stability in 2D
            let scale = 0.005 * h;
            let forceX = -pressure * nx * scale;
            let forceY = -pressure * ny * scale;
            fx += forceX;
            fy += forceY;

            // Calculate torque (r × F)
            torque -= dx * forceY - dy * forceX;

            // --- NEW: Viscous forces for torque ---
            // Get fluid velocity at this cell
            let fluidVelX = this.u[i * n + j];
            let fluidVelY = this.v[i * n + j];

            // Calculate obstacle's linear velocity at the contact point
            // (due to rotation: v = ω × r)
            let obstacleVelX = obsVx + obstacleAngularVel * dy;
            let obstacleVelY = obsVy - obstacleAngularVel * dx;

            // Calculate relative velocity
            let relVelX = fluidVelX - obstacleVelX;
            let relVelY = fluidVelY - obstacleVelY;

            // Calculate tangential velocity (perpendicular to normal)
            let tangentX = -ny; // Tangential vector
            let tangentY = nx;
            let tangentialVel = relVelX * tangentX + relVelY * tangentY;
            relativeVelocitySum += Math.abs(tangentialVel);

            // Calculate viscous force (proportional to tangential velocity)
            let viscousForceMagnitude =
              viscosity * Math.abs(tangentialVel) * scale * 100;
            let viscousForceX =
              Math.sign(relVelX) * Math.abs(tangentX) * viscousForceMagnitude;
            let viscousForceY =
              Math.sign(relVelY) * Math.abs(tangentY) * viscousForceMagnitude;

            // Add viscous force to total force
            fx += viscousForceX;
            fy += viscousForceY;

            // Calculate torque from viscous force
            torque -= dx * viscousForceY - dy * viscousForceX;
          }

          // --- NEW: Kinematic bouncing for deeply penetrating particles ---
          if (dist <= obsRadius - h && dist > 0.0) {
            let penetrationDepth = obsRadius - h - dist;
            let nx = dx / dist; // Normal pointing from obstacle to fluid
            let ny = dy / dist;

            // Spring-like repulsive force (Hooke's law)
            let springConstant = 50.0; // Adjust for desired stiffness
            let bounceForce = springConstant * penetrationDepth;

            // Add velocity-based damping
            let cellVelX = this.u[i * n + j];
            let cellVelY = this.v[i * n + j];
            let relativeVel = cellVelX * nx + cellVelY * ny;
            let dampingCoeff = 0.5;
            let dampingForce = dampingCoeff * relativeVel;

            // Total repulsive force
            let totalForce = bounceForce + dampingForce;
            let forceX = totalForce * nx;
            let forceY = totalForce * ny;
            fx += forceX;
            fy += forceY;

            // Calculate torque (r × F)
            torque -= dx * forceY - dy * forceX;
          }

          // --- Handle center case (dist == 0) ---
          if (dist === 0.0) {
            // Particle exactly at obstacle center, apply upward force
            fy += 10.0; // Arbitrary upward push
          }
        }
      }
    }

    waterCollisionIncrement = waterCollisionCount - lastWaterCollisionCount;
    lastWaterCollisionCount = waterCollisionCount;

    // Check if we should play a water collision sound
    const currentTime = Date.now();
    if (
      waterCollisionIncrement >= waterCollisionThreshold &&
      currentTime - lastWaterCollisionTime > waterCollisionCooldown
    ) {
      playWaterObstacleSound(waterCollisionIncrement);
      lastWaterCollisionTime = currentTime;
    }

    // Check if we should play a splash sound based on relative velocity
    playSplashSound(relativeVelocitySum);

    return { x: fx, y: fy, torque: torque };
  }

  updateParticleColors() {
    var h1 = this.fInvSpacing;
    // Get current target color from scene
    var colorMode = scene.colorMode || 0;
    const TARGET_R = scene.targetColors[colorMode].r;
    const TARGET_G = scene.targetColors[colorMode].g;
    const TARGET_B = scene.targetColors[colorMode].b;

    // Color for sparse particles
    const SPARSE_R = 0.8;
    const SPARSE_G = 0.8;
    const SPARSE_B = 1.0;
    for (var i = 0; i < this.numParticles; i++) {
      var s = 0.01;
      // Gradually shift towards target sky blue for dense particles
      this.particleColor[3 * i] = clamp(
        this.particleColor[3 * i] + (TARGET_R - this.particleColor[3 * i]) * s,
        0.0,
        1.0,
      );
      this.particleColor[3 * i + 1] = clamp(
        this.particleColor[3 * i + 1] +
        (TARGET_G - this.particleColor[3 * i + 1]) * s,
        0.0,
        1.0,
      );
      this.particleColor[3 * i + 2] = clamp(
        this.particleColor[3 * i + 2] +
        (TARGET_B - this.particleColor[3 * i + 2]) * s,
        0.0,
        1.0,
      );

      var x = this.particlePos[2 * i];
      var y = this.particlePos[2 * i + 1];
      var xi = clamp(Math.floor(x * h1), 1, this.fNumX - 1);
      var yi = clamp(Math.floor(y * h1), 1, this.fNumY - 1);
      var cellNr = xi * this.fNumY + yi;

      var d0 = this.particleRestDensity;
      if (d0 > 0.0) {
        var relDensity = this.particleDensity[cellNr] / d0;
        if (relDensity < 0.7) {
          //   var s_val = 0.8;
          //   this.particleColor[3 * i] = s_val;
          //   this.particleColor[3 * i + 1] = s_val;
          //   this.particleColor[3 * i + 2] = 1.0;
          this.particleColor[3 * i] = SPARSE_R;
          this.particleColor[3 * i + 1] = SPARSE_G;
          this.particleColor[3 * i + 2] = SPARSE_B;
        }
      }
    }
  }

  setSciColor(cellNr, val, minVal, maxVal) {
    val = Math.min(Math.max(val, minVal), maxVal - 0.0001);
    var d = maxVal - minVal;
    val = d == 0.0 ? 0.5 : (val - minVal) / d;
    var m = 0.25;
    var num = Math.floor(val / m);
    var s = (val - num * m) / m;
    var r, g, b;
    switch (num) {
      case 0:
        r = 0.0;
        g = s;
        b = 1.0;
        break;
      case 1:
        r = 0.0;
        g = 1.0;
        b = 1.0 - s;
        break;
      case 2:
        r = s;
        g = 1.0;
        b = 0.0;
        break;
      case 3:
        r = 1.0;
        g = 1.0 - s;
        b = 0.0;
        break;
    }
    this.cellColor[3 * cellNr] = r;
    this.cellColor[3 * cellNr + 1] = g;
    this.cellColor[3 * cellNr + 2] = b;
  }

  updateCellColors() {
    this.cellColor.fill(0.0);
    for (var i = 0; i < this.fNumCells; i++) {
      if (this.cellType[i] == SOLID_CELL) {
        this.cellColor[3 * i] = 0.5;
        this.cellColor[3 * i + 1] = 0.5;
        this.cellColor[3 * i + 2] = 0.5;
      } else if (this.cellType[i] == FLUID_CELL) {
        var d = this.particleDensity[i];
        if (this.particleRestDensity > 0.0) d /= this.particleRestDensity;
        this.setSciColor(i, d, 0.0, 2.0);
      }
    }
  }
}

var scene = {
  gravity: -9.81,
  viscosity: 0.5,
  dt: 1.0 / 120.0,
  flipRatio: 0.9,
  numPressureIters: 50,
  numParticleIters: 2,
  overRelaxation: 1.9,
  compensateDrift: true,
  separateParticles: true,

  // Dynamic Obstacle Physics Settings
  obstacleX: 0.5,
  obstacleY: 1.0,
  obstacleVx: 0.0,
  obstacleVy: 0.0,
  obstacleRadius: 0.15,
  obstacleMass: 0.3, // High mass required for stability against pressure spikes
  obstacleAng: 0.0, // Angular position (radians)
  obstacleOmega: 0.0, // Angular velocity (radians/s)
  obstacleInertia: 0.0, // Moment of inertia
  isDynamic: true,

  // Force mode settings
  forceMode: false,
  mouseX: 0,
  mouseY: 0,
  mouseDown: false,
  forceMagnitude: 10.0,
  minDistance: 1,
  maxDistance: 5,

  paused: true,
  showParticles: true,
  showGrid: false,
  fluid: null,

  // Color cycling settings
  colorMode: 0, // 0: original sky blue, 1: dark blue, 2: dark gray
  targetColors: [
    { r: 135 / 256, g: 206 / 256, b: 235 / 256 }, // Original sky blue
    { r: 11 / 256, g: 61 / 256, b: 146 / 256 }, // Dark blue
    { r: 20 / 256, g: 20 / 256, b: 20 / 256 }, // Dark gray
  ],
};

// ===== Force Effect Visual State =====
var forceEffectCanvas = null;
var forceEffectCtx = null;
var forceShrinkCircles = [];
var forceExpandCircles = [];
var lastShrinkSpawnTime = 0;
var forceMousePixelX = 0;
var forceMousePixelY = 0;
var forceMouseActive = false;

function initForceEffectOverlay() {
  if (forceEffectCanvas) return;
  forceEffectCanvas = document.createElement('canvas');
  forceEffectCanvas.id = 'forceEffectOverlay';
  forceEffectCanvas.style.position = 'absolute';
  forceEffectCanvas.style.pointerEvents = 'none';
  forceEffectCanvas.style.zIndex = '5';
  forceEffectCanvas.style.display = 'none';
  // 覆盖全局 canvas 样式中的黑色边框
  forceEffectCanvas.style.border = 'none';
  forceEffectCanvas.style.width = canvas1.width + 'px';
  forceEffectCanvas.style.height = canvas1.height + 'px';
  var parent = canvas1.parentElement;
  var parentPos = window.getComputedStyle(parent).position;
  if (parentPos === 'static') parent.style.position = 'relative';
  parent.appendChild(forceEffectCanvas);
  forceEffectCtx = forceEffectCanvas.getContext('2d');
  updateForceEffectOverlayPosition();
}


function updateForceEffectOverlayPosition() {
  if (!forceEffectCanvas) return;
  forceEffectCanvas.style.left = canvas1.offsetLeft + 'px';
  forceEffectCanvas.style.top = canvas1.offsetTop + 'px';
  forceEffectCanvas.style.width = canvas1.offsetWidth + 'px';
  forceEffectCanvas.style.height = canvas1.offsetHeight + 'px';
  forceEffectCanvas.width = canvas1.width;
  forceEffectCanvas.height = canvas1.height;
}

function showForceEffectOverlay() {
  initForceEffectOverlay();
  if (forceEffectCanvas) {
    updateForceEffectOverlayPosition();
    forceEffectCanvas.style.display = 'block';
  }
}

function hideForceEffectOverlay() {
  if (forceEffectCanvas) {
    forceEffectCanvas.style.display = 'none';
  }
  forceShrinkCircles = [];
  forceExpandCircles = [];
}


function drawForceEffects() {
  if (!forceEffectCtx) return;
  var ctx = forceEffectCtx;
  var now = performance.now();
  ctx.clearRect(0, 0, forceEffectCanvas.width, forceEffectCanvas.height);

  // --- Shrinking circles (mouse held, spawned every 1 second) ---
  for (var i = forceShrinkCircles.length - 1; i >= 0; i--) {
    var c = forceShrinkCircles[i];
    var elapsed = now - c.startTime;
    var progress = elapsed / c.duration;
    if (progress >= 1) { forceShrinkCircles.splice(i, 1); continue; }

    // Center follows mouse
    c.centerX = forceMousePixelX;
    c.centerY = forceMousePixelY;

    // Radius shrinks from start to end
    c.currentRadius = c.startRadius + (c.endRadius - c.startRadius) * progress;

    // Line width: thin (1px) to thick (18px)
    var lineWidth = 1 + progress * 17;

    // Draw ring: opacity decreases from outside to inside
    // Outer edge transparent, inner edge opaque
    var innerR = Math.max(1, c.currentRadius - lineWidth);
    var grad = ctx.createRadialGradient(
      c.centerX, c.centerY, innerR,
      c.centerX, c.centerY, c.currentRadius
    );
    grad.addColorStop(0.0, 'rgba(255, 105, 180, 0.95)');
    grad.addColorStop(0.7, 'rgba(255, 105, 180, 0.4)');
    grad.addColorStop(1.0, 'rgba(255, 105, 180, 0.0)');

    ctx.beginPath();
    ctx.arc(c.centerX, c.centerY, c.currentRadius, 0, Math.PI * 2);
    ctx.strokeStyle = grad;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
  }

  // --- Expanding circles (mouse released) ---
  for (var i = forceExpandCircles.length - 1; i >= 0; i--) {
    var c2 = forceExpandCircles[i];
    var elapsed2 = now - c2.startTime;
    var progress2 = elapsed2 / c2.duration;
    if (progress2 >= 1) { forceExpandCircles.splice(i, 1); continue; }

    c2.currentRadius = c2.startRadius + (c2.maxRadius - c2.startRadius) * progress2;

    // Fade out as it expands
    var alpha = Math.pow(1 - progress2, 1.5);

    // Gradient ring: bright at inner, fading outward
    var grad2 = ctx.createRadialGradient(
      c2.centerX, c2.centerY, Math.max(1, c2.currentRadius - 12),
      c2.centerX, c2.centerY, c2.currentRadius
    );
    grad2.addColorStop(0.0, 'rgba(255, 182, 193, ' + alpha + ')');
    grad2.addColorStop(0.5, 'rgba(255, 105, 180, ' + alpha * 0.6 + ')');
    grad2.addColorStop(1.0, 'rgba(255, 20, 147, 0.0)');

    ctx.beginPath();
    ctx.arc(c2.centerX, c2.centerY, c2.currentRadius, 0, Math.PI * 2);
    ctx.strokeStyle = grad2;
    ctx.lineWidth = 8;
    ctx.stroke();

    // Inner glow ring
    ctx.beginPath();
    ctx.arc(c2.centerX, c2.centerY, c2.currentRadius * 0.92, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255, 255, 255, ' + alpha * 0.3 + ')';
    ctx.lineWidth = 2;
    ctx.stroke();
  }
}

var forceInAudio = new Audio('audio/water/forcein.mp3');
var forceOutAudio = new Audio('audio/water/forceout.mp3');
forceInAudio.preload = 'auto';
forceOutAudio.preload = 'auto';

function playForceInSound() {
  try {
    forceInAudio.currentTime = 0;
    forceInAudio.volume = tankVolume * 2.0;
    forceInAudio.play().catch(function () { });
  } catch (e) { }
}

function playForceOutSound() {
  try {
    forceOutAudio.currentTime = 0;
    forceOutAudio.volume = tankVolume * 2.0;
    forceOutAudio.play().catch(function () { });
  } catch (e) { }
}

function spawnShrinkCircle() {
  forceShrinkCircles.push({
    centerX: forceMousePixelX,
    centerY: forceMousePixelY,
    startRadius: 220,
    endRadius: 8,
    duration: 1000,
    startTime: performance.now(),
    currentRadius: 220
  });
  playForceInSound();
}

function spawnExpandCircle() {
  forceExpandCircles.push({
    centerX: forceMousePixelX,
    centerY: forceMousePixelY,
    startRadius: 15,
    maxRadius: 520,
    duration: 900,
    startTime: performance.now(),
    currentRadius: 15
  });
  playForceOutSound();
}


function setupSceneTank() {
  var res = 100;
  var tankHeight = 1.0 * simHeight;
  var tankWidth = 1.0 * simWidth;
  var h = tankHeight / res;
  var density = 1000.0;

  var relWaterHeight = 0.6;
  var relWaterWidth = 0.5;

  var r = 0.3 * h;
  var dx = 2.0 * r;
  var dy = (Math.sqrt(3.0) / 2.0) * dx;

  var numX = Math.floor((relWaterWidth * tankWidth - 2.0 * h - 2.0 * r) / dx);
  var numY = Math.floor((relWaterHeight * tankHeight - 2.0 * h - 2.0 * r) / dy);
  var maxParticles = numX * numY;

  f = scene.fluid = new FlipFluid(
    density,
    tankWidth,
    tankHeight,
    h,
    r,
    maxParticles,
  );

  f.numParticles = numX * numY;
  var p = 0;
  for (var i = 0; i < numX; i++) {
    for (var j = 0; j < numY; j++) {
      f.particlePos[p++] = h + r + dx * i + (j % 2 == 0 ? 0.0 : r);
      f.particlePos[p++] = h + r + dy * j;
    }
  }

  var n = f.fNumY;
  for (var i = 0; i < f.fNumX; i++) {
    for (var j = 0; j < f.fNumY; j++) {
      var s = 1.0;
      if (i == 0 || i == f.fNumX - 1 || j == 0) s = 0.0;
      f.s[i * n + j] = s;
    }
  }

  // Calculate moment of inertia for a solid sphere: I = (1/2) * m * r^2
  scene.obstacleInertia =
    0.5 * scene.obstacleMass * scene.obstacleRadius * scene.obstacleRadius;

  updateObstacleGrid();
}

// Handle wall collisions for the obstacle in tank scene with rotational dynamics
function handleObstacleWallCollision() {
  var friction = 0.5; // 摩擦系数
  var restitution = 0.8; //  restitution coefficient
  var normalAdjustment = 2.0; //  法向调整系数
  var invMass = 1.0 / scene.obstacleMass;
  var invInertia = 1.0 / scene.obstacleInertia; //  moment of inertia inverse
  var radius = scene.obstacleRadius;
  var h = scene.fluid.h;

  // 左墙碰撞
  if (scene.obstacleX < radius + h) {
    scene.obstacleX = radius + h;

    // 计算碰撞点速度
    var contactPoint = { x: h, y: scene.obstacleY };
    var r = {
      x: contactPoint.x - scene.obstacleX,
      y: contactPoint.y - scene.obstacleY,
    };
    var rotVel = {
      x: scene.obstacleOmega * r.y,
      y: -scene.obstacleOmega * r.x,
    };
    var contactVel = {
      x: scene.obstacleVx + rotVel.x,
      y: scene.obstacleVy + rotVel.y,
    };

    // 法向和切向方向
    var normal = { x: 1, y: 0 };
    var tangent = { x: 0, y: 1 };

    // 相对速度分量
    var normalVel = contactVel.x * normal.x + contactVel.y * normal.y;
    var tangentVel = contactVel.x * tangent.x + contactVel.y * tangent.y;

    // 法向冲量
    var impulseNormal =
      (-(1 + restitution) * normalVel) /
      (invMass + invInertia * radius * radius);

    // 应用法向冲量
    scene.obstacleVx += normalAdjustment * impulseNormal * normal.x * invMass;
    scene.obstacleVy += normalAdjustment * impulseNormal * normal.y * invMass;
    // scene.obstacleOmega -= impulseNormal * radius * invInertia;

    // 播放碰撞音效
    playBallGlassSound(normalVel);

    // 切向冲量（摩擦力）
    if (Math.abs(tangentVel) > 0.001) {
      var impulseTangent = -friction * impulseNormal * Math.sign(tangentVel);
      scene.obstacleVx += impulseTangent * tangent.x * invMass;
      scene.obstacleVy += impulseTangent * tangent.y * invMass;
      scene.obstacleOmega -= impulseTangent * radius * invInertia;
    }
  }

  // 右墙碰撞
  if (scene.obstacleX > simWidth - radius - h) {
    scene.obstacleX = simWidth - radius - h;

    var contactPoint = { x: simWidth - h, y: scene.obstacleY };
    var r = {
      x: contactPoint.x - scene.obstacleX,
      y: contactPoint.y - scene.obstacleY,
    };
    var rotVel = {
      x: scene.obstacleOmega * r.y,
      y: -scene.obstacleOmega * r.x,
    };
    var contactVel = {
      x: scene.obstacleVx + rotVel.x,
      y: scene.obstacleVy + rotVel.y,
    };

    var normal = { x: -1, y: 0 };
    var tangent = { x: 0, y: 1 };

    var normalVel = contactVel.x * normal.x + contactVel.y * normal.y;
    var tangentVel = contactVel.x * tangent.x + contactVel.y * tangent.y;

    var impulseNormal =
      (-(1 + restitution) * normalVel) /
      (invMass + invInertia * radius * radius);

    scene.obstacleVx += normalAdjustment * impulseNormal * normal.x * invMass;
    scene.obstacleVy += normalAdjustment * impulseNormal * normal.y * invMass;
    // scene.obstacleOmega -= impulseNormal * radius * invInertia;

    // 播放碰撞音效
    playBallGlassSound(normalVel);

    if (Math.abs(tangentVel) > 0.001) {
      var impulseTangent = -friction * impulseNormal * Math.sign(tangentVel);
      scene.obstacleVx += impulseTangent * tangent.x * invMass;
      scene.obstacleVy += impulseTangent * tangent.y * invMass;
      scene.obstacleOmega += impulseTangent * radius * invInertia;
    }
  }

  // 地面碰撞
  if (scene.obstacleY < radius + h) {
    scene.obstacleY = radius + h;

    var contactPoint = { x: scene.obstacleX, y: h };
    var r = {
      x: contactPoint.x - scene.obstacleX,
      y: contactPoint.y - scene.obstacleY,
    };
    var rotVel = {
      x: scene.obstacleOmega * r.y,
      y: -scene.obstacleOmega * r.x,
    };
    var contactVel = {
      x: scene.obstacleVx + rotVel.x,
      y: scene.obstacleVy + rotVel.y,
    };

    var normal = { x: 0, y: 1 };
    var tangent = { x: 1, y: 0 };

    var normalVel = contactVel.x * normal.x + contactVel.y * normal.y;
    var tangentVel = contactVel.x * tangent.x + contactVel.y * tangent.y;

    var impulseNormal =
      (-(1 + restitution) * normalVel) /
      (invMass + invInertia * radius * radius);

    scene.obstacleVx += normalAdjustment * impulseNormal * normal.x * invMass;
    scene.obstacleVy += normalAdjustment * impulseNormal * normal.y * invMass;
    // scene.obstacleOmega -= impulseNormal * radius * invInertia;

    // 播放碰撞音效
    playBallGlassSound(normalVel);

    if (Math.abs(tangentVel) > 0.001) {
      var impulseTangent = -friction * impulseNormal * Math.sign(tangentVel);
      scene.obstacleVx += impulseTangent * tangent.x * invMass;
      scene.obstacleVy += impulseTangent * tangent.y * invMass;
      scene.obstacleOmega += impulseTangent * radius * invInertia;
    }
  }
}

function updateObstaclePhysics(dt) {
  if (scene.isDynamic && !mouseDown) {
    // 1. Gravity (only when force mode is disabled)
    if (!scene.forceMode) {
      scene.obstacleVy += scene.gravity * dt;
    }

    // 2. Fluid Forces (Buoyancy/Pressure Integration)
    let fluidForces = scene.fluid.calculateFluidForces(
      scene.obstacleX,
      scene.obstacleY,
      scene.obstacleVx,
      scene.obstacleVy,
      scene.obstacleRadius,
    );
    scene.obstacleVx += (fluidForces.x / scene.obstacleMass) * dt;
    scene.obstacleVy += (fluidForces.y / scene.obstacleMass) * dt;

    // 3. Rotational dynamics (torque)
    if (scene.obstacleInertia > 0) {
      scene.obstacleOmega += (fluidForces.torque / scene.obstacleInertia) * dt;
      // Damping for angular velocity
      // scene.obstacleOmega *= 0.98;
    }

    // 4. Drag / Damping
    scene.obstacleVx *= 0.99;
    scene.obstacleVy *= 0.99;

    // 5. Integration
    scene.obstacleX += scene.obstacleVx * dt;
    scene.obstacleY += scene.obstacleVy * dt;
    scene.obstacleAng += scene.obstacleOmega * dt;

    // 6. Floor/Wall Collision with rotational dynamics
    handleObstacleWallCollision();
  }
  updateObstacleGrid();
}

function updateObstacleGrid() {
  var f = scene.fluid;
  var n = f.fNumY;
  var r = scene.obstacleRadius;

  // Reset grid
  for (var i = 1; i < f.fNumX - 1; i++) {
    for (var j = 1; j < f.fNumY - 1; j++) {
      f.s[i * n + j] = 1.0;
    }
  }

  for (var i = 1; i < f.fNumX - 2; i++) {
    for (var j = 1; j < f.fNumY - 2; j++) {
      var dx = (i + 0.5) * f.h - scene.obstacleX;
      var dy = (j + 0.5) * f.h - scene.obstacleY;

      if (dx * dx + dy * dy < r * r) {
        f.s[i * n + j] = 0.0;
        f.u[i * n + j] = scene.obstacleVx;
        f.u[(i + 1) * n + j] = scene.obstacleVx;
        f.v[i * n + j] = scene.obstacleVy;
        f.v[i * n + j + 1] = scene.obstacleVy;
      }
    }
  }
}

const pointVertexShader = `
		attribute vec2 attrPosition;
		attribute vec3 attrColor;
		uniform vec2 domainSize;
		uniform float pointSize;
		uniform float drawDisk;
		varying vec3 fragColor;
		varying float fragDrawDisk;
		void main() {
			vec4 screenTransform = vec4(2.0 / domainSize.x, 2.0 / domainSize.y, -1.0, -1.0);
			gl_Position = vec4(attrPosition * screenTransform.xy + screenTransform.zw, 0.0, 1.0);
			gl_PointSize = pointSize;
			fragColor = attrColor;
			fragDrawDisk = drawDisk;
		}`;

const pointFragmentShader = `
		precision mediump float;
		varying vec3 fragColor;
		varying float fragDrawDisk;
		void main() {
			if (fragDrawDisk == 1.0) {
				float rx = 0.5 - gl_PointCoord.x;
				float ry = 0.5 - gl_PointCoord.y;
				float r2 = rx * rx + ry * ry;
				if (r2 > 0.25) discard;
			}
			gl_FragColor = vec4(fragColor, 1.0);
		}`;

// Update the mesh vertex shader to include texture coordinates
const meshVertexShader = `
		attribute vec2 attrPosition;
		attribute vec2 attrTexCoord;
		uniform vec2 domainSize;
		uniform vec2 translation;
		uniform float scale;
		uniform float rotation;
		varying vec2 fragTexCoord;
		void main() {
			// Apply rotation
			float cosRot = cos(rotation);
			float sinRot = sin(rotation);
			vec2 rotatedPos = vec2(
				attrPosition.x * cosRot - attrPosition.y * sinRot,
				attrPosition.x * sinRot + attrPosition.y * cosRot
			);
			
			// Use texture coordinates directly (no rotation needed for now)
			// The texture is already mapped correctly to the disk
			vec2 v = translation + rotatedPos * scale;
			vec4 screenTransform = vec4(2.0 / domainSize.x, 2.0 / domainSize.y, -1.0, -1.0);
			gl_Position = vec4(v * screenTransform.xy + screenTransform.zw, 0.0, 1.0);
			fragTexCoord = attrTexCoord;
		}`;

// Update the mesh fragment shader to use texture instead of color
const meshFragmentShader = `
		precision mediump float;
		varying vec2 fragTexCoord;
		uniform sampler2D texture;
		void main() { gl_FragColor = texture2D(texture, fragTexCoord); }`;

function createShader(gl, vsSource, fsSource) {
  const vsShader = gl.createShader(gl.VERTEX_SHADER);
  gl.shaderSource(vsShader, vsSource);
  gl.compileShader(vsShader);
  const fsShader = gl.createShader(gl.FRAGMENT_SHADER);
  gl.shaderSource(fsShader, fsSource);
  gl.compileShader(fsShader);
  var shader = gl.createProgram();
  gl.attachShader(shader, vsShader);
  gl.attachShader(shader, fsShader);
  gl.linkProgram(shader);
  return shader;
}

var pointShader = null;
var meshShader = null;
var pointVertexBuffer = null;
var pointColorBuffer = null;
var gridVertBuffer = null;
var gridColorBuffer = null;
var diskVertBuffer = null;
var diskIdBuffer = null;
// Add new variables for texture handling
var diskTexCoordBuffer = null;
var obstacleTexture = null;

function drawTank() {
  gl.clearColor(1.0, 1.0, 1.0, 1.0);
  gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
  gl.viewport(0, 0, gl.canvas.width, gl.canvas.height);

  if (pointShader == null)
    pointShader = createShader(gl, pointVertexShader, pointFragmentShader);
  if (meshShader == null)
    meshShader = createShader(gl, meshVertexShader, meshFragmentShader);

  if (gridVertBuffer == null) {
    var f = scene.fluid;
    gridVertBuffer = gl.createBuffer();
    var cellCenters = new Float32Array(2 * f.fNumCells);
    var p = 0;
    for (var i = 0; i < f.fNumX; i++) {
      for (var j = 0; j < f.fNumY; j++) {
        cellCenters[p++] = (i + 0.5) * f.h;
        cellCenters[p++] = (j + 0.5) * f.h;
      }
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, gridVertBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, cellCenters, gl.DYNAMIC_DRAW);
    gl.bindBuffer(gl.ARRAY_BUFFER, null);
  }

  if (gridColorBuffer == null) gridColorBuffer = gl.createBuffer();

  if (scene.showGrid) {
    var pointSize = ((0.9 * scene.fluid.h) / simWidth) * canvas1.width;
    gl.useProgram(pointShader);
    // In drawTank(), update the domainSize uniform
    gl.uniform2f(
      gl.getUniformLocation(pointShader, "domainSize"),
      simWidth,
      simHeight,
    );
    gl.uniform1f(gl.getUniformLocation(pointShader, "pointSize"), pointSize);
    gl.uniform1f(gl.getUniformLocation(pointShader, "drawDisk"), 0.0);

    gl.bindBuffer(gl.ARRAY_BUFFER, gridVertBuffer);
    var posLoc = gl.getAttribLocation(pointShader, "attrPosition");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    gl.bindBuffer(gl.ARRAY_BUFFER, gridColorBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, scene.fluid.cellColor, gl.DYNAMIC_DRAW);
    var colorLoc = gl.getAttribLocation(pointShader, "attrColor");
    gl.enableVertexAttribArray(colorLoc);
    gl.vertexAttribPointer(colorLoc, 3, gl.FLOAT, false, 0, 0);

    gl.drawArrays(gl.POINTS, 0, scene.fluid.fNumCells);
    gl.disableVertexAttribArray(posLoc);
    gl.disableVertexAttribArray(colorLoc);
  }

  if (scene.showParticles) {
    var pointSize =
      ((2.0 * scene.fluid.particleRadius) / simWidth) * canvas1.width;
    gl.useProgram(pointShader);
    gl.uniform2f(
      gl.getUniformLocation(pointShader, "domainSize"),
      simWidth,
      simHeight,
    );
    gl.uniform1f(gl.getUniformLocation(pointShader, "pointSize"), pointSize);
    gl.uniform1f(gl.getUniformLocation(pointShader, "drawDisk"), 1.0);

    if (pointVertexBuffer == null) pointVertexBuffer = gl.createBuffer();
    if (pointColorBuffer == null) pointColorBuffer = gl.createBuffer();

    gl.bindBuffer(gl.ARRAY_BUFFER, pointVertexBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, scene.fluid.particlePos, gl.DYNAMIC_DRAW);
    var posLoc = gl.getAttribLocation(pointShader, "attrPosition");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    gl.bindBuffer(gl.ARRAY_BUFFER, pointColorBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, scene.fluid.particleColor, gl.DYNAMIC_DRAW);
    var colorLoc = gl.getAttribLocation(pointShader, "attrColor");
    gl.enableVertexAttribArray(colorLoc);
    gl.vertexAttribPointer(colorLoc, 3, gl.FLOAT, false, 0, 0);

    gl.drawArrays(gl.POINTS, 0, scene.fluid.numParticles);
    gl.disableVertexAttribArray(posLoc);
    gl.disableVertexAttribArray(colorLoc);
  }

  // Update the disk buffer creation to include texture coordinates
  var numSegs = 50;
  if (diskVertBuffer == null) {
    diskVertBuffer = gl.createBuffer();
    var dphi = (2.0 * Math.PI) / numSegs;
    var diskVerts = new Float32Array(2 * numSegs + 2);
    var p = 0;
    diskVerts[p++] = 0.0;
    diskVerts[p++] = 0.0;
    for (var i = 0; i < numSegs; i++) {
      diskVerts[p++] = Math.cos(i * dphi);
      diskVerts[p++] = Math.sin(i * dphi);
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, diskVertBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, diskVerts, gl.DYNAMIC_DRAW);

    // Create texture coordinates for the disk
    diskTexCoordBuffer = gl.createBuffer();
    var diskTexCoords = new Float32Array(2 * numSegs + 2);
    p = 0;
    diskTexCoords[p++] = 0.5;
    diskTexCoords[p++] = 0.5;
    for (var i = 0; i < numSegs; i++) {
      diskTexCoords[p++] = (Math.cos(i * dphi) + 1.0) / 2.0;
      diskTexCoords[p++] = (Math.sin(i * dphi) + 1.0) / 2.0;
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, diskTexCoordBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, diskTexCoords, gl.DYNAMIC_DRAW);

    diskIdBuffer = gl.createBuffer();
    var diskIds = new Uint16Array(3 * numSegs);
    p = 0;
    for (var i = 0; i < numSegs; i++) {
      diskIds[p++] = 0;
      diskIds[p++] = 1 + i;
      diskIds[p++] = 1 + ((i + 1) % numSegs);
    }
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, diskIdBuffer);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, diskIds, gl.DYNAMIC_DRAW);
  }

  // Load the obstacle texture if not already loaded
  if (obstacleTexture == null) {
    obstacleTexture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, obstacleTexture);
    // Set default texture while loading
    gl.texImage2D(
      gl.TEXTURE_2D,
      0,
      gl.RGBA,
      1,
      1,
      0,
      gl.RGBA,
      gl.UNSIGNED_BYTE,
      new Uint8Array([255, 255, 255, 255]),
    );
    // Load the actual texture
    var img = new Image();
    // img.crossOrigin = "anonymous";
    img.onload = function () {
      gl.bindTexture(gl.TEXTURE_2D, obstacleTexture);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    };
    img.src = "images/bun_white.png";
  }

  // Update the rendering code to use the texture
  gl.useProgram(meshShader);
  gl.uniform2f(
    gl.getUniformLocation(meshShader, "domainSize"),
    simWidth,
    simHeight,
  );
  gl.uniform2f(
    gl.getUniformLocation(meshShader, "translation"),
    scene.obstacleX,
    scene.obstacleY,
  );
  gl.uniform1f(
    gl.getUniformLocation(meshShader, "scale"),
    scene.obstacleRadius,
  );
  gl.uniform1f(
    gl.getUniformLocation(meshShader, "rotation"),
    scene.obstacleAng,
  );

  // Bind the texture
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, obstacleTexture);
  gl.uniform1i(gl.getUniformLocation(meshShader, "texture"), 0);

  // Set up vertex attributes
  posLoc = gl.getAttribLocation(meshShader, "attrPosition");
  gl.enableVertexAttribArray(posLoc);
  gl.bindBuffer(gl.ARRAY_BUFFER, diskVertBuffer);
  gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

  // Set up texture coordinate attribute
  var texCoordLoc = gl.getAttribLocation(meshShader, "attrTexCoord");
  gl.enableVertexAttribArray(texCoordLoc);
  gl.bindBuffer(gl.ARRAY_BUFFER, diskTexCoordBuffer);
  gl.vertexAttribPointer(texCoordLoc, 2, gl.FLOAT, false, 0, 0);

  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, diskIdBuffer);
  gl.drawElements(gl.TRIANGLES, 3 * numSegs, gl.UNSIGNED_SHORT, 0);
  gl.disableVertexAttribArray(posLoc);
  gl.disableVertexAttribArray(texCoordLoc);
}

var mouseDown = false;

function startDrag(x, y) {
  if (scene.forceMode) return;
  let bounds = canvas1.getBoundingClientRect();
  let mx = x - bounds.left - canvas1.clientLeft;
  let my = y - bounds.top - canvas1.clientTop;
  mouseDown = true;
  canvas1.style.cursor = 'grabbing';
  scene.obstacleX = mx / cScaleX;
  scene.obstacleY = (canvas1.height - my) / cScaleY; // Flip Y for WebGL
  scene.obstacleVx = 0.0;
  scene.obstacleVy = 0.0;
}

function drag(x, y) {
  if (scene.forceMode) return;
  if (mouseDown) {
    let bounds = canvas1.getBoundingClientRect();
    let mx = x - bounds.left - canvas1.clientLeft;
    let my = y - bounds.top - canvas1.clientTop;

    let newX = mx / cScaleX;
    let newY = (canvas1.height - my) / cScaleY;

    // Kinematic velocity calculation while dragging
    scene.obstacleVx = (newX - scene.obstacleX) / scene.dt;
    scene.obstacleVy = (newY - scene.obstacleY) / scene.dt;

    scene.obstacleX = newX;
    scene.obstacleY = newY;
  }
}

function endDrag() {
  mouseDown = false;
  canvas1.style.cursor = 'grab';
}

// Water obstacle collision tracking
var waterCollisionCount = 0;
var lastWaterCollisionCount = 0;
var waterCollisionIncrement = 0;
var lastWaterCollisionTime = 0;
// Tank volume control
let tankVolume = 0.5;

const waterCollisionThreshold = 5; // Minimum collisions to trigger sound
const waterCollisionCooldown = 0; // ms between sounds

// Function to play water obstacle collision sound
function playWaterObstacleSound(collisionIntensity) {
  // Randomly select one of the water collision sounds
  const soundIndex = Math.floor(Math.random() * 5) + 1;
  const soundFile = `audio/water/into${soundIndex}.mp3`;

  // Calculate volume based on collision intensity
  const volume = Math.min(Math.pow(collisionIntensity * 0.05, 1.0), 1.0);

  const waterAudio = waterObstacleAudioPool.getAudio(soundFile);
  waterAudio.currentTime = 0;
  waterAudio.volume = volume * tankVolume;
  waterAudio.playbackRate = 0.5 + Math.random() * 1; // Slight pitch variation
  waterAudio.play().catch((e) => console.log("Audio play failed:", e));
}

// Splash sound tracking
var relativeVelocitySum = 0.0;
var lastSplashTime = 0;
const splashCooldown = 100; // ms between splash sounds
const splashLowThreshold = 50; // Threshold for low splash sound
const splashHighThreshold = 200; // Threshold for high splash sound

// Function to play splash sound based on velocity
function playSplashSound(velocitySum) {
  // if (!soundEnabled) return;

  const currentTime = Date.now();
  if (currentTime - lastSplashTime < splashCooldown) return;

  // Randomly select one of the water collision sounds
  const soundIndex = Math.floor(Math.random() * 3) + 1;

  let soundFile;
  if (velocitySum >= splashHighThreshold) {
    soundFile = `audio/water/high${soundIndex}.mp3`;
  } else if (velocitySum >= splashLowThreshold) {
    soundFile = `audio/water/low${soundIndex}.mp3`;
  } else {
    return; // Not enough velocity for splash
  }

  const splashAudio = waterObstacleAudioPool.getAudio(soundFile);
  splashAudio.currentTime = 0;
  // Calculate volume based on velocity sum
  const volume = Math.min(Math.pow(velocitySum * 0.005, 0.7), 1.0);
  splashAudio.volume = volume * tankVolume;
  splashAudio.playbackRate = 0.9 + Math.random() * 0.2; // Slight pitch variation
  splashAudio.play().catch((e) => console.log("Audio play failed:", e));

  lastSplashTime = currentTime;
}

// Wave sound tracking
var avgAbsoluteVelocity = 0.0;
var prevAvgAbsoluteVelocity = 0;
var velocityChange = 0.0;
var lastWaveTime = 0;
var lastConstantTime = 0;
const waveSoundCooldown = 500; // ms between wave sounds
const constantSoundCooldown = 500; // ms between constant sounds
const waveUpThreshold = 0.05; // Positive threshold for up sound
const waveDownThreshold = -0.02; // Negative threshold for down sound
const constantSoundThreshold = 0.1; // Threshold for constant sound trigger

// Function to play wave sound based on velocity change
function playWaveSound(velocityChange) {
  var currentTime = Date.now();
  if (currentTime - lastWaveTime >= waveSoundCooldown) {
    // Randomly select one of the wave sound sounds
    const soundIndex = Math.floor(Math.random() * 3) + 1;

    let soundFile;
    if (velocityChange > waveUpThreshold) {
      soundFile = `audio/water/up${soundIndex}.mp3`;
    } else if (velocityChange <= waveDownThreshold) {
      soundFile = `audio/water/down${soundIndex}.mp3`;
    } else {
      return; // Not enough velocity change for wave sound
    }

    const waveAudio = waterWaveAudioPool.getAudio(soundFile);
    waveAudio.currentTime = 0;
    // Calculate volume based on velocity change magnitude
    const volume = Math.min(
      velocityChange > 0 ? velocityChange * 10 : -velocityChange * 25,
      1.0,
    );
    waveAudio.volume = volume * tankVolume;
    waveAudio.playbackRate = 0.9 + Math.random() * 0.2; // Slight pitch variation
    waveAudio.play().catch((e) => console.log("Audio play failed:", e));
    lastWaveTime = currentTime;
  }
}

// Function to play wave sound based on velocity change
function playConstantSound(velocity) {
  var currentTime = Date.now();
  if (currentTime - lastConstantTime >= constantSoundCooldown) {
    // Randomly select one of the constant sound sounds
    const soundIndex = Math.floor(Math.random() * 2) + 1;

    let soundFile;
    if (velocity > constantSoundThreshold) {
      soundFile = `audio/water/constant${soundIndex}.mp3`;
    } else {
      return; // Not enough velocity change for wave sound
    }

    const waveAudio = waterWaveAudioPool.getAudio(soundFile);
    waveAudio.currentTime = 0;
    // Calculate volume based on velocity change magnitude
    const volume = Math.min(Math.pow(velocity * 0.5, 1.5), 1.0);
    waveAudio.volume = volume * tankVolume;
    waveAudio.playbackRate = 0.9 + Math.random() * 0.2; // Slight pitch variation
    waveAudio.play().catch((e) => console.log("Audio play failed:", e));
    lastConstantTime = currentTime;
  }
}

// Spray sound tracking
var sprayCount = 0;
var lastSprayCount = 0;
var sprayIncrement = 0;
var lastSprayTime = 0;
const sprayUpThresholdLow = 20; // Positive threshold for up sound
const sprayUpThresholdHigh = 200; // Positive threshold for up sound high
const sprayDownThresholdLow = -20; // Negative threshold for down sound
const sprayDownThresholdHigh = -200; // Negative threshold for down sound sound high
const sprayCooldown = 500; // ms between sounds

// Function to play water obstacle collision sound
function playSpraySound(sprayIntensity) {
  const currentTime = Date.now();
  if (currentTime - lastSprayTime > sprayCooldown) {
    const soundIndex = Math.floor(Math.random() * 3) + 1;

    let soundFile;
    if (sprayIntensity > sprayUpThresholdHigh) {
      soundFile = `audio/water/maxuphigh${soundIndex}.mp3`;
    } else if (sprayIntensity > sprayUpThresholdLow) {
      soundFile = `audio/water/maxuplow${soundIndex}.mp3`;
    } else if (sprayIntensity < sprayDownThresholdLow) {
      soundFile = `audio/water/maxdownlow${soundIndex}.mp3`;
    } else if (sprayIntensity < sprayDownThresholdHigh) {
      soundFile = `audio/water/maxdownhigh${soundIndex}.mp3`;
    } else {
      return; // Not enough velocity change for spray sound
    }

    // Calculate volume based on collision intensity
    const volume = Math.min(
      Math.pow(
        sprayIntensity > 0 ? sprayIntensity * 0.001 : -sprayIntensity * 0.001,
        0.2,
      ),
      1.0,
    );

    const sprayAudio = sprayAudioPool.getAudio(soundFile);
    sprayAudio.currentTime = 0;
    sprayAudio.volume = volume * tankVolume;
    sprayAudio.playbackRate = 0.5 + Math.random() * 1; // Slight pitch variation
    sprayAudio.play().catch((e) => console.log("Audio play failed:", e));
  }
}

// 鼠标和触屏共用指针事件；多指时只认第一根手指
function onTankPointer(type, handler) {
  canvas1.addEventListener(type, (event) => {
    if (event.isPrimary) handler(event);
  });
}
onTankPointer("pointerdown", (event) => startDrag(event.clientX, event.clientY));
onTankPointer("pointermove", (event) => {
  if (!scene.forceMode && !mouseDown) canvas1.style.cursor = "grab";
  drag(event.clientX, event.clientY);
});
onTankPointer("pointerup", endDrag);
onTankPointer("pointerleave", () => { if (mouseDown) endDrag(); });

function togglePause() {
  if (!achievementsUnlocked[5]) {
    window.unlockAchievement(6);
  }
  var button = document.getElementById("pauseButton");
  scene.paused = !scene.paused;
  button.innerHTML = scene.paused
    ? window.getTranslatedText
      ? window.getTranslatedText("继续")
      : "继续"
    : window.getTranslatedText
      ? window.getTranslatedText("暂停")
      : "暂停";

  // Switch options button image based on pause state
  updateOptionsButtonImage(!scene.paused);
}

document.addEventListener("DOMContentLoaded", function () {
  const pauseBtn = document.getElementById("pauseButton");
  const dragHint = document.getElementById("dragHint");
  const dragHint2 = document.getElementById("dragHint2");

  if (pauseBtn && dragHint) {
    // Initial check - use visibility instead of display
    const pauseTextZh = "暂停";
    const pauseTextEn = window.getTranslatedText
      ? window.getTranslatedText("暂停")
      : "暂停";
    dragHint.style.visibility =
      pauseBtn.textContent.trim() === pauseTextZh ||
        pauseBtn.textContent.trim() === pauseTextEn
        ? "visible"
        : "hidden";

    // Observe text content changes
    const observer = new MutationObserver(() => {
      dragHint.style.visibility =
        pauseBtn.textContent.trim() === pauseTextZh ||
          pauseBtn.textContent.trim() === pauseTextEn
          ? "visible"
          : "hidden";
    });

    observer.observe(pauseBtn, {
      characterData: true,
      subtree: true,
      childList: true,
    });
  }
  if (pauseBtn && dragHint2) {
    // Initial check - use visibility instead of display
    const pauseTextZh2 = "暂停";
    const pauseTextEn2 = window.getTranslatedText
      ? window.getTranslatedText("暂停")
      : "暂停";
    dragHint2.style.visibility =
      pauseBtn.textContent.trim() === pauseTextZh2 ||
        pauseBtn.textContent.trim() === pauseTextEn2
        ? "visible"
        : "hidden";

    // Observe text content changes
    const observer = new MutationObserver(() => {
      dragHint2.style.visibility =
        pauseBtn.textContent.trim() === pauseTextZh2 ||
          pauseBtn.textContent.trim() === pauseTextEn2
          ? "visible"
          : "hidden";
    });

    observer.observe(pauseBtn, {
      characterData: true,
      subtree: true,
      childList: true,
    });
  }
});

// Global variable to hold the toggleMusic function
let toggleMusicFunction = null;

// Global audio references
let bgmAudio = null;

// Global volume settings
let globalBgmVolume = 0.5;
let globalSfxVolume = 0.5;

// Centralized function to play SFX with global volume
// 触屏设备用 Web Audio 播放音效：iOS 不允许 <audio> 在非点击时发声，
// 而碎片撞墙的琴声不是由点击触发的
let sfxContext = null;
const sfxBuffers = new Map();

function playTouchSFX(src, volume) {
  if (!sfxContext || sfxContext.state !== "running") return;
  if (!sfxBuffers.has(src)) {
    const buffer = fetch(src)
      .then((res) => res.arrayBuffer())
      .then((data) => sfxContext.decodeAudioData(data));
    buffer.catch(() => sfxBuffers.delete(src)); // 下次再试
    sfxBuffers.set(src, buffer);
  }
  sfxBuffers.get(src).then((buffer) => {
    const source = sfxContext.createBufferSource();
    const gain = sfxContext.createGain();
    source.buffer = buffer;
    gain.gain.value = volume;
    source.connect(gain).connect(sfxContext.destination);
    source.start();
  }).catch((e) => console.log("SFX play failed:", e));
}

if (isTouchDevice) {
  // 必须在点击时启用；切到后台再回来也要重新启用
  const unlock = () => {
    sfxContext ||= new (window.AudioContext || window.webkitAudioContext)();
    if (sfxContext.state !== "running") sfxContext.resume();
  };
  document.addEventListener("touchend", unlock, true);
  document.addEventListener("click", unlock, true);
}

function playSFX(src, baseVolume = 1) {
  if (isTouchDevice) {
    playTouchSFX(src, baseVolume * globalSfxVolume);
    return;
  }
  const audio = new Audio(src);
  audio.currentTime = 0;
  audio.volume = baseVolume * globalSfxVolume;
  audio.play().catch((e) => console.log("SFX play failed:", e));
}

// Function to set SFX volume globally
function setSfxVolume(volume) {
  globalSfxVolume = Math.max(0, Math.min(1, volume));
}

// Function to set BGM volume globally
function setBgmVolume(volume) {
  globalBgmVolume = Math.max(0, Math.min(1, volume));
  if (bgmAudio) {
    bgmAudio.volume = globalBgmVolume;
  }
  // Sync victory BGM
  if (typeof victoryBgm !== 'undefined' && victoryBgm) {
    victoryBgm.volume = globalBgmVolume;
  }
  // Sync moon spell BGM
  if (typeof moonSpellBgm !== 'undefined' && moonSpellBgm) {
    moonSpellBgm.volume = globalBgmVolume;
  }
  // Sync catch BGM
  if (typeof catchBgm !== 'undefined' && catchBgm) {
    catchBgm.volume = globalBgmVolume;
  }
}


// Floating Music Button Functionality
document.addEventListener("DOMContentLoaded", function () {
  const musicBtn = document.getElementById("floatingMusicBtn");
  const textContainer = document.querySelector(".music-text-container");
  const musicText = document.querySelector(".music-text");
  let audio = null;
  let isPlaying = false;
  let animationFrameId = null;
  let scrollPosition = 0;
  let scrollDirection = 1;
  let scrollSpeed = 0.5;

  // Preload button sound
  const buttonSound = new Audio("audio/button.m4a");

  // Initialize audio element
  function initAudio() {
    audio = new Audio("audio/KevinVillecco-Yoshigemia.mp3");
    audio.volume = globalBgmVolume;
    audio.loop = true;
    // Store reference globally
    bgmAudio = audio;
  }

  // Attract attention animation for music button
  function startAttentionAnimation() {
    if (!isPlaying && musicBtn) {
      // Animation: expand and shrink twice in 1 second
      musicBtn.classList.add("attention");
      setTimeout(() => {
        musicBtn.classList.remove("attention");
        // Schedule next animation in 10 seconds
        attentionInterval = setTimeout(startAttentionAnimation, 10000);
      }, 1000);
    }
  }

  // Start attention animation
  let attentionInterval = setTimeout(startAttentionAnimation, 1000);

  // Toggle music play/pause
  function toggleMusic() {
    if (!audio) {
      initAudio();
    }

    if (isPlaying) {
      audio.pause();
      musicBtn.classList.remove("playing");
      textContainer.classList.remove("scrolling");
      cancelAnimationFrame(animationFrameId);
    } else {
      audio.play();
      musicBtn.classList.add("playing");
      startScrolling();
      // Stop attention animation when music starts
      if (attentionInterval) {
        clearTimeout(attentionInterval);
        attentionInterval = null;
      }
      musicBtn.classList.remove("attention");
    }
    isPlaying = !isPlaying;
  }

  // Start scrolling animation
  function startScrolling() {
    const textWidth = musicText.offsetWidth;
    const containerWidth = textContainer.offsetWidth;

    function animate() {
      if (scrollDirection === 1) {
        // Scroll left
        scrollPosition += scrollSpeed;
        if (scrollPosition >= textWidth - 0.5 * containerWidth) {
          scrollDirection = -1;
        }
      } else {
        // Scroll right
        scrollPosition -= scrollSpeed;
        if (scrollPosition <= -0.5 * containerWidth) {
          scrollDirection = 1;
        }
      }

      musicText.style.transform = `translateX(-${scrollPosition}px)`;
      animationFrameId = requestAnimationFrame(animate);
    }

    animationFrameId = requestAnimationFrame(animate);
  }

  // Add click event listener
  if (musicBtn) {
    musicBtn.addEventListener("click", toggleMusic);

    // Hover preview: show puzzle image on mouseenter, hide on mouseleave
    const previewOverlay = document.getElementById("hoverPreviewOverlay");
    const previewImage = document.getElementById("hoverPreviewImage");

    // Map active page to canvas index and image path
    function getCurrentPuzzleImage() {
      const pageToCanvasIndex = {
        "page3": 0,
        "page4": 1,
        "page5": 2
      };

      // Get current active page
      const activeBtn = document.querySelector('.page-btn.active');
      const currentPageId = activeBtn ? activeBtn.dataset.page : currentActivePage;

      // For puzzle pages, show corresponding puzzle image
      if (pageToCanvasIndex[currentPageId] !== undefined) {
        const canvasIdx = pageToCanvasIndex[currentPageId];
        return imagePaths[canvasIdx] || null;
      }

      // For non-puzzle pages (home, register, results), show the first puzzle image
      return null;
    }

    function drawPuzzleGrid(img, overlay) {
      const canvas = document.getElementById("hoverPreviewCanvas");
      if (!canvas || !img) return;

      // 关键：用图片的 clientWidth/clientHeight（实际渲染尺寸）
      const w = img.clientWidth;
      const h = img.clientHeight;

      if (w === 0 || h === 0) return;

      // Canvas 像素尺寸 = CSS 尺寸 * 设备像素比（高清屏）
      const dpr = window.devicePixelRatio || 1;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";
      canvas.style.left = "0px";
      canvas.style.top = "0px";

      const ctx = canvas.getContext("2d");
      ctx.scale(dpr, dpr); // 缩放以匹配高清屏
      ctx.clearRect(0, 0, w, h);

      const gridSize = difficultySettings[currentDifficulty].gridSize;

      // Colors: page3=black, page4=pink, page5=white
      const pageColors = {
        "page3": "#000000",
        "page4": "#ff8fab",
        "page5": "#ffffff"
      };

      const activeBtn = document.querySelector('.page-btn.active');
      const currentPageId = activeBtn ? activeBtn.dataset.page : currentActivePage;
      const color = pageColors[currentPageId] || "#000000";

      // Set line style
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      ctx.setLineDash([10, 6]);

      // Draw vertical divider lines (gridSize-1 条)
      for (let i = 1; i < gridSize; i++) {
        const x = (w / gridSize) * i;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }

      // Draw horizontal divider lines (gridSize-1 条)
      for (let i = 1; i < gridSize; i++) {
        const y = (h / gridSize) * i;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }
    }





    musicBtn.addEventListener("mouseenter", function () {
      const imageSrc = getCurrentPuzzleImage();
      if (imageSrc && previewImage && previewOverlay) {
        previewImage.src = imageSrc;
        previewOverlay.classList.add("visible");

        // Draw grid lines after image loads
        previewImage.onload = function () {
          drawPuzzleGrid(previewImage, previewOverlay);
        };
        // If already loaded, draw immediately
        if (previewImage.complete) {
          drawPuzzleGrid(previewImage, previewOverlay);
        }
      }
    });

    function hidePreview() {
      if (previewOverlay) {
        previewOverlay.classList.remove("visible");
        // Clear canvas
        const canvas = document.getElementById("hoverPreviewCanvas");
        if (canvas) {
          const ctx = canvas.getContext("2d");
          ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
      }
    }
    musicBtn.addEventListener("mouseleave", hidePreview);
    // 触屏没有“移开鼠标”，点其他任意位置就关闭
    document.addEventListener("pointerdown", (e) => {
      if (e.pointerType === "touch" && !musicBtn.contains(e.target)) hidePreview();
    }, true);

  }
  // Add click event listeners to all other buttons (except page buttons)
  const buttons = document.querySelectorAll("button");
  buttons.forEach((button) => {
    // Skip music button, page buttons, and buttons inside volume controls
    const isVolumeControl = button.closest(".volume-control") !== null;
    const isOptionsWindow = button.closest(".options-window") !== null;
    if (
      button.id !== "floatingMusicBtn" &&
      !button.classList.contains("page-btn") &&
      !isVolumeControl &&
      !isOptionsWindow
    ) {
      button.addEventListener("click", function () {
        // Play button sound
        buttonSound.currentTime = 0; // Reset sound to start
        buttonSound.volume = globalSfxVolume;
        buttonSound.play();
      });
    }
  });

  // Make toggleMusic available globally
  toggleMusicFunction = toggleMusic;
});

// Floating Options Button Functionality
document.addEventListener("DOMContentLoaded", function () {
  const optionsBtn = document.getElementById("floatingOptionsBtn");
  const optionsWindow = document.getElementById("optionsWindow");
  const optionsOverlay = document.getElementById("optionsOverlay");
  const closeOptionsBtn = document.getElementById("closeOptionsBtn");
  const bgmVolumeSlider = document.getElementById("bgmVolumeSlider");
  const sfxVolumeSlider = document.getElementById("sfxVolumeSlider");
  const bgmVolumeValue = bgmVolumeSlider?.nextElementSibling;
  const sfxVolumeValue = sfxVolumeSlider?.nextElementSibling;
  const noBeepsCheckbox = document.getElementById("noBeepsCheckbox");

  // 指引提示框相关
  const optionsHintBubble = document.getElementById("optionsHintBubble");
  const OPTIONS_HINT_SEEN_KEY = "options_hint_seen";

  // 检查是否已经看过指引
  function hasSeenOptionsHint() {
    return localStorage.getItem(OPTIONS_HINT_SEEN_KEY) === "true";
  }

  // 显示指引提示框
  function showOptionsHint() {
    if (optionsHintBubble && !hasSeenOptionsHint()) {
      optionsHintBubble.classList.remove("hidden");
    }
  }

  // 隐藏指引提示框并保存状态
  function hideOptionsHint() {
    if (optionsHintBubble) {
      optionsHintBubble.classList.add("hidden");
      localStorage.setItem(OPTIONS_HINT_SEEN_KEY, "true");
    }
  }

  // 初始化：如果没看过就显示提示
  if (!hasSeenOptionsHint()) {
    showOptionsHint();
  }

  // Update volume display
  function updateVolumeDisplay(slider, valueElement) {
    const volume = parseFloat(slider.value);
    valueElement.textContent = Math.round(volume * 100) + "%";
  }

  // Open options window
  function openOptionsWindow() {
    optionsWindow.style.display = "block";
    optionsOverlay.style.display = "block";

    pauseGame("options");

    // Disable mouse interactions outside the window
    document.body.style.pointerEvents = "none";
    optionsWindow.style.pointerEvents = "auto";
    optionsOverlay.style.pointerEvents = "auto";
    optionsBtn.style.pointerEvents = "none";
  }

  // Close options window
  function closeOptionsWindow() {
    optionsWindow.style.display = "none";
    optionsOverlay.style.display = "none";

    resumeGame("options");

    // Restore mouse interactions
    document.body.style.pointerEvents = "auto";
    optionsBtn.style.pointerEvents = "auto";
  }

  // Function to update options button image
  window.updateOptionsButtonImage = function (isPausedState) {
    const btnImg = optionsBtn.querySelector("img");
    if (btnImg) {
      btnImg.src = isPausedState ? "images/pause.png" : "images/option.png";
    }
  }

  // Listen for start button click to change to pause icon
  const startBtn = document.getElementById("startBtn");
  startBtn?.addEventListener("click", function () {
    updateOptionsButtonImage(true);
  });

  // BGM volume change handler
  bgmVolumeSlider?.addEventListener("input", function () {
    const volume = parseFloat(this.value);
    updateVolumeDisplay(this, bgmVolumeValue);
    setBgmVolume(volume);
  });

  // SFX volume change handler
  sfxVolumeSlider?.addEventListener("input", function () {
    const volume = parseFloat(this.value);
    updateVolumeDisplay(this, sfxVolumeValue);
    setSfxVolume(volume);
  });

  // Event listeners
  optionsBtn?.addEventListener("click", function () {
    // 点击选项按钮时隐藏提示框
    hideOptionsHint();
    openOptionsWindow();
  });
  closeOptionsBtn?.addEventListener("click", closeOptionsWindow);
  optionsOverlay?.addEventListener("click", closeOptionsWindow);

  // Beep toggle checkbox
  noBeepsCheckbox?.addEventListener("change", function () {
    enableBeepSounds = !this.checked;
  });

  // Guide button - open guide.html in new tab
  const guideBtn = document.getElementById("guideBtn");
  guideBtn?.addEventListener("click", function () {
    window.open("guide.html", "_blank");
  });

  // Initialize volume displays
  if (bgmVolumeSlider && bgmVolumeValue) {
    updateVolumeDisplay(bgmVolumeSlider, bgmVolumeValue);
  }
  if (sfxVolumeSlider && sfxVolumeValue) {
    updateVolumeDisplay(sfxVolumeSlider, sfxVolumeValue);
  }
});

// Floating Achievements Button Functionality
document.addEventListener("DOMContentLoaded", function () {
  const achieveBtn = document.getElementById("floatingAchieveBtn");
  const achieveWindow = document.getElementById("achieveWindow");
  const achieveOverlay = document.getElementById("achieveOverlay");
  const closeAchieveBtn = document.getElementById("closeAchieveBtn");
  const achieveGrid = document.getElementById("achieveGrid");

  // Achievements list (40 achievements) total count 286
  const achievements = [
    { id: 1, title: "初出茅庐", titleEn: "Rookie", desc: "完成第一次注册并开始游戏", descEn: "Complete registration and start your first game", count: 0 },
    { id: 2, title: "第一滴血", titleEn: "First Blood", desc: "成功将两块拼图碎片合并在一起", descEn: "Successfully merge two puzzle pieces together", count: 1 },
    { id: 3, title: "小试牛刀", titleEn: "Trial Run", desc: "完成任意难度的第一幅拼图", descEn: "Complete your first puzzle at any difficulty", count: 1 },
    { id: 4, title: "青葱岁月", titleEn: "Memory Lane", desc: "首次保存个人成绩", descEn: "Save your personal score for the first time", count: 1 },
    { id: 5, title: "名画解锁", titleEn: "Masterpieces Unlocked", desc: "解锁世界名画图包", descEn: "Unlock the World Masterpieces pack", count: 1 },
    { id: 6, title: "初见彩蛋", titleEn: "Easter Egg", desc: "首次玩浴池游戏", descEn: "Play the pool game for the first time", count: 2 },
    { id: 7, title: "你也台球", titleEn: "Billiards Try", desc: "首次玩台球游戏", descEn: "Play the billiards game for the first time", count: 2 },
    { id: 8, title: "我爱旦妹", titleEn: "I Love Danmei", desc: "首次发现旦妹可以玩", descEn: "Discover that Danmei can be played with", count: 2 },
    { id: 9, title: "耳朵享福", titleEn: "Sweet Ears", desc: "听到困难难度的钢琴背景音乐", descEn: "Listen to the piano BGM on Hard difficulty", count: 1 },
    { id: 10, title: "追光逐影", titleEn: "Chase the Shadow", desc: "首次完成一次隐身拼图", descEn: "Complete an invisible puzzle for the first time", count: 1 },
    { id: 11, title: "看破皮囊", titleEn: "See Through", desc: "首次完成一次透镜拼图", descEn: "Complete a lens puzzle for the first time", count: 1 },
    { id: 12, title: "小孩毕业", titleEn: "Kid Graduates", desc: "使用小孩模式完成一局", descEn: "Finish a round using Kid Mode", count: 1 },
    { id: 13, title: "连击达人", titleEn: "Combo Master", desc: "达成5连击（Combo）", descEn: "Reach a 5x combo", count: 1 },
    { id: 14, title: "连击新星", titleEn: "Combo Rising Star", desc: "达成10连击（Combo）", descEn: "Reach a 10x combo", count: 2 },
    { id: 15, title: "连击大师", titleEn: "Combo Champion", desc: "达成20连击（Combo）", descEn: "Reach a 20x combo", count: 3 },
    { id: 16, title: "连击王者", titleEn: "Combo King", desc: "达成35连击（Combo）", descEn: "Reach a 35x combo", count: 4 },
    { id: 17, title: "连击冠军", titleEn: "Combo Legend", desc: "达成45连击（最高连击）", descEn: "Reach a 45x combo (max combo)", count: 5 },
    { id: 18, title: "三破茅庐", titleEn: "Three Cleared", desc: "在休闲难度下首次完成所有三幅拼图", descEn: "Complete all 3 puzzles on Easy difficulty", count: 2 },
    { id: 19, title: "普通玩家", titleEn: "Regular Player", desc: "在普通难度下首次完成所有三幅拼图", descEn: "Complete all 3 puzzles on Medium difficulty", count: 4 },
    { id: 20, title: "音乐精灵", titleEn: "Music Sprite", desc: "在困难难度下首次完成所有三幅拼图", descEn: "Complete all 3 puzzles on Hard difficulty", count: 6 },
    { id: 21, title: "过鬼门关", titleEn: "Hell Survivor", desc: "在炼狱难度下首次完成所有三幅拼图", descEn: "Complete all 3 puzzles on HELL difficulty", count: 8 },
    { id: 22, title: "鉴赏家", titleEn: "Connoisseur", desc: "收集1幅世界名画拼图", descEn: "Collect 1 World Masterpiece puzzle", count: 1 },
    { id: 23, title: "收藏家", titleEn: "Collector", desc: "收集5幅不同的世界名画", descEn: "Collect 5 different World Masterpieces", count: 2 },
    { id: 24, title: "陈列家", titleEn: "Curator", desc: "收集20幅不同的世界名画", descEn: "Collect 20 different World Masterpieces", count: 10 },
    { id: 25, title: "博物家", titleEn: "Museum Keeper", desc: "收集50幅不同的世界名画", descEn: "Collect 50 different World Masterpieces", count: 25 },
    { id: 26, title: "持矿家", titleEn: "Art Tycoon", desc: "收集88幅不同的世界名画", descEn: "Collect 88 different World Masterpieces", count: 50 },
    { id: 27, title: "手速达人", titleEn: "Speed Master", desc: "在10秒内达成5连击", descEn: "Reach a 5x combo within 10 seconds", count: 1 },
    { id: 28, title: "手速新星", titleEn: "Speed Rising Star", desc: "在30秒内达成10连击", descEn: "Reach a 10x combo within 30 seconds", count: 2 },
    { id: 29, title: "手速大师", titleEn: "Speed Champion", desc: "在90秒内达成20连击", descEn: "Reach a 20x combo within 90 seconds", count: 4 },
    { id: 30, title: "手速王者", titleEn: "Speed King", desc: "在200秒内达成35连击", descEn: "Reach a 35x combo within 200 seconds", count: 7 },
    { id: 31, title: "手速冠军", titleEn: "Speed Legend", desc: "在360秒内达成45连击", descEn: "Reach a 45x combo within 360 seconds", count: 9 },
    { id: 32, title: "休游果断", titleEn: "Easy Does It", desc: "在休闲难度下30秒内完成一局", descEn: "Finish a round within 30 seconds on Easy", count: 1 },
    { id: 33, title: "普渡众生", titleEn: "For All", desc: "在普通难度下1分钟内完成一局", descEn: "Finish a round within 1 minute on Medium", count: 4 },
    { id: 34, title: "困境造神", titleEn: "Hardcore God", desc: "在困难难度下3分钟内完成一局", descEn: "Finish a round within 3 minutes on Hard", count: 9 },
    { id: 35, title: "炼狱修魂", titleEn: "Soul Forged", desc: "在炼狱难度下3分钟内完成一局", descEn: "Finish a round within 3 minutes on HELL", count: 16 },
    { id: 36, title: "三天打鱼", titleEn: "3-Day Streak", desc: "连续3天每天完成至少一局游戏", descEn: "Play at least one round for 3 consecutive days", count: 3 },
    { id: 37, title: "上班一样", titleEn: "Workaholic", desc: "连续5天每天完成至少一局游戏", descEn: "Play at least one round for 5 consecutive days", count: 5 },
    { id: 38, title: "全勤玩家", titleEn: "Full Attendance", desc: "连续7天每天完成至少一局游戏", descEn: "Play at least one round for 7 consecutive days", count: 7 },
    { id: 39, title: "八十一难", titleEn: "81 Tribulations", desc: "在炼狱难度下完成81幅世界名画", descEn: "Complete 81 World Masterpieces on HELL difficulty", count: 81 },
    { id: 40, title: "我，拼图侠", titleEn: "I, Puzzle Hero", desc: "解锁其他所有成就", descEn: "Unlock all other achievements", count: 0 }
  ];

  // Snapshot original counts for reset recovery
  const originalCounts = achievements.map(a => a.count);

  // Load unlocked achievements from localStorage
  function loadUnlockedAchievements() {
    const saved = localStorage.getItem("jigsaw_unlocked_achievements");
    return saved ? JSON.parse(saved) : [];
  }

  // Save unlocked achievements to localStorage
  function saveUnlockedAchievements(unlocked) {
    localStorage.setItem("jigsaw_unlocked_achievements", JSON.stringify(unlocked));
  }

  // Get current unlocked achievements
  let unlockedAchievements = loadUnlockedAchievements();
  // Sync achievementsUnlocked boolean array from localStorage on load
  for (let i = 0; i < achievementsUnlocked.length; i++) {
    if (unlockedAchievements.includes(i + 1)) {
      achievementsUnlocked[i] = true;
    }
  }

  // Achievement animation state
  let achieveAnimRunning = false;
  let achieveAnimTimeout = null;
  let achieveCollectedSum = 0;
  let achieveVisitedIds = new Set();

  // Render achievements grid
  function renderAchievements() {
    achieveGrid.innerHTML = "";

    achievements.forEach((achievement) => {
      const isUnlocked = unlockedAchievements.includes(achievement.id);
      const item = document.createElement("div");
      item.className = `achieve-item ${isUnlocked ? "unlocked" : "locked"}`;
      item.setAttribute("data-achieve-id", achievement.id);
      const titleText = currentLang === "en" && achievement.titleEn ? achievement.titleEn : achievement.title;
      const descText = currentLang === "en" && achievement.descEn ? achievement.descEn : achievement.desc;
      item.innerHTML = `
        <div class="item-bun-counter">
          <img src="images/bun_white.png" alt="bun" class="item-bun-icon">
          <span class="item-bun-count">${achievement.count || 0}</span>
        </div>
        <div class="achieve-title-text">${titleText}</div>
        <div class="achieve-desc">${descText}</div>
      `;

      if (isUnlocked) {
        item.addEventListener("click", () => {
          if (achieveAnimRunning) return;
          const allItems = achieveGrid.querySelectorAll(".achieve-item.unlocked");
          const currentIndex = Array.from(allItems).indexOf(item);
          if (currentIndex === -1) return;
          achieveCollectedSum = 0;
          achieveVisitedIds = new Set();
          const firstAchieveId = parseInt(item.dataset.achieveId);
          const firstAchieve = achievements.find(a => a.id === firstAchieveId);
          if (firstAchieve) {
            achieveCollectedSum += firstAchieve.count;
            achieveVisitedIds.add(firstAchieveId);
            firstAchieve.count = 0;
            const countEl = item.querySelector(".item-bun-count");
            if (countEl) countEl.textContent = "0";
          }
          startAchieveAnimation(allItems, currentIndex, allItems.length);
        });
      } else {
        // Locked achievement: play block sound on click
        item.addEventListener("click", () => {
          const blockAudio = new Audio("audio/block.mp3");
          blockAudio.currentTime = 0;
          playAudioWithVolume(blockAudio, 0.5);
        });
      }

      achieveGrid.appendChild(item);
    });
  }

  // Find a valid unlocked neighbor in the 4-column grid
  function getAchieveNeighbor(allItems, currentIndex) {
    const total = allItems.length;
    const cols = 4;
    const row = Math.floor(currentIndex / cols);
    const col = currentIndex % cols;

    const directions = [
      { dr: -1, dc: 0 },  // up
      { dr: 1, dc: 0 },   // down
      { dr: 0, dc: -1 },  // left
      { dr: 0, dc: 1 }    // right
    ];

    // Shuffle directions to pick randomly
    for (let i = directions.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [directions[i], directions[j]] = [directions[j], directions[i]];
    }

    for (const dir of directions) {
      const newRow = row + dir.dr;
      const newCol = col + dir.dc;
      if (newRow < 0 || newCol < 0 || newCol >= cols) continue;
      const newIndex = newRow * cols + newCol;
      if (newIndex >= 0 && newIndex < total) {
        return newIndex;
      }
    }

    return -1;
  }

  // Start the achievement pass-the-torch animation
  function startAchieveAnimation(allItems, currentIndex, x) {
    if (x < 1 || currentIndex < 0 || currentIndex >= allItems.length) {
      achieveAnimRunning = false;
      return;
    }

    achieveAnimRunning = true;

    // Collect count from this achievement
    const achieveId = parseInt(allItems[currentIndex].dataset.achieveId);
    if (achieveId && !achieveVisitedIds.has(achieveId)) {
      const achieve = achievements.find(a => a.id === achieveId);
      if (achieve) {
        achieveCollectedSum += achieve.count;
        achieveVisitedIds.add(achieveId);
        achieve.count = 0;
        const countEl = allItems[currentIndex].querySelector(".item-bun-count");
        if (countEl) countEl.textContent = "0";
      }
    }

    const passingAudio = new Audio("audio/passing.mp3");
    passingAudio.currentTime = 0;
    playAudioWithVolume(passingAudio, 0.6);

    allItems[currentIndex].classList.add("highlight");

    const duration = (1 / x) * 1000;

    achieveAnimTimeout = setTimeout(() => {
      allItems[currentIndex].classList.remove("highlight");

      const newX = x - 1;

      if (newX <= 1) {
        if (newX === 1) {
          const nextIndex = getAchieveNeighbor(allItems, currentIndex);
          if (nextIndex >= 0) {
            startAchieveAnimation(allItems, nextIndex, 1);
          } else {
            achieveAnimRunning = false;
            animateCountUp(achieveCollectedSum);
          }
        } else {
          achieveAnimRunning = false;
          const dingAudio = new Audio("audio/ding.mp3");
          dingAudio.currentTime = 0;
          playAudioWithVolume(dingAudio, 0.6);
          animateCountUp(achieveCollectedSum);
        }
        return;
      }

      const nextIndex = getAchieveNeighbor(allItems, currentIndex);
      if (nextIndex >= 0) {
        startAchieveAnimation(allItems, nextIndex, newX);
      } else {
        achieveAnimRunning = false;
      }
    }, duration);
  }

  // Animate header bun counter from current to current + targetSum
  function animateCountUp(targetSum) {
    if (targetSum <= 0) return;
    const headerBunCount = document.getElementById("headerBunCount");
    const headerBunIcon = document.querySelector(".achieve-bun-counter .bun-icon");
    if (!headerBunCount) return;
    let current = parseInt(headerBunCount.textContent) || 0;
    const target = current + targetSum;

    function step() {
      if (current >= target) {
        updateAchieveBadge();
        return;
      }
      current++;
      headerBunCount.textContent = current;
      headerBunCount.classList.add("pulse");
      if (headerBunIcon) headerBunIcon.classList.add("pulse");
      setTimeout(() => {
        headerBunCount.classList.remove("pulse");
        if (headerBunIcon) headerBunIcon.classList.remove("pulse");
      }, 50);
      setTimeout(step, 100);
    }
    step();
  }

  // Update the red badge on the achievement button showing uncollected count
  function updateAchieveBadge() {
    const badge = document.getElementById("achieveBadge");
    if (!badge) return;

    // Calculate total initial count for all unlocked achievements
    let totalInitial = 0;
    for (const id of unlockedAchievements) {
      const idx = id - 1;
      if (idx >= 0 && idx < originalCounts.length) {
        totalInitial += originalCounts[idx];
      }
    }

    // Get header bun count (already collected)
    const headerBunCountEl = document.getElementById("headerBunCount");
    const collected = headerBunCountEl ? parseInt(headerBunCountEl.textContent) || 0 : 0;

    const remaining = totalInitial - collected;

    if (remaining <= 0) {
      badge.classList.add("badge-hidden");
    } else {
      badge.classList.remove("badge-hidden");
      badge.textContent = remaining > 99 ? "99+" : remaining;
    }
  }

  // Open achievements window
  function openAchieveWindow() {
    renderAchievements();
    achieveWindow.style.display = "block";
    achieveOverlay.style.display = "block";
    pauseGame("achievements");
    document.body.style.pointerEvents = "none";
    achieveWindow.style.pointerEvents = "auto";
    achieveOverlay.style.pointerEvents = "auto";
    achieveBtn.style.pointerEvents = "none";
  }

  // Close achievements window
  function closeAchieveWindow() {
    achieveWindow.style.display = "none";
    achieveOverlay.style.display = "none";
    resumeGame("achievements");
    document.body.style.pointerEvents = "auto";
    achieveBtn.style.pointerEvents = "auto";
  }

  // Event listeners
  achieveBtn?.addEventListener("click", openAchieveWindow);
  closeAchieveBtn?.addEventListener("click", closeAchieveWindow);
  achieveOverlay?.addEventListener("click", closeAchieveWindow);
  document.getElementById("shopBtn")?.addEventListener("click", function () {
    window.open("shop.html", "_blank");
  });

  // 解锁弹窗：最多同时显示 3 条，其余排队
  const toastBox = document.createElement("div");
  toastBox.className = "achieve-toasts";
  toastBox.setAttribute("role", "status");
  document.body.appendChild(toastBox);
  const toastQueue = [];

  function showNextToast() {
    if (toastQueue.length === 0 || toastBox.children.length >= 3) return;
    const item = achievements[toastQueue.shift() - 1];
    const isEn = currentLang === "en";
    const toast = document.createElement("div");
    toast.className = "achieve-toast";
    const icon = document.createElement("img");
    icon.src = "images/achieve.png";
    icon.alt = "";
    const text = document.createElement("div");
    text.append(
      createTextElement("small", isEn ? "Achievement unlocked" : "解锁成就"),
      createTextElement("strong", isEn ? item.titleEn : item.title),
      createTextElement("span", isEn ? item.descEn : item.desc),
    );
    toast.append(icon, text);
    toastBox.appendChild(toast);
    setTimeout(() => {
      toast.remove();
      showNextToast();
    }, 4000);
  }

  function queueToast(achievementId) {
    toastQueue.push(achievementId);
    showNextToast();
  }

  // Function to unlock an achievement
  window.unlockAchievement = function (achievementId) {
    if (!unlockedAchievements.includes(achievementId)) {
      unlockedAchievements.push(achievementId);
      // Update the boolean array tracking too
      if (achievementId >= 1 && achievementId <= achievementsUnlocked.length) {
        achievementsUnlocked[achievementId - 1] = true;
      }
      saveUnlockedAchievements(unlockedAchievements);
      queueToast(achievementId);
      // Check if all other achievements are now unlocked -> unlock #40 "我，拼图侠" (i=39)
      if (achievementId !== 40 && !achievementsUnlocked[39]) {
        // Check if achievements 1-39 are all unlocked
        let allOthersUnlocked = true;
        for (let id = 1; id <= 39; id++) {
          if (!unlockedAchievements.includes(id)) {
            allOthersUnlocked = false;
            break;
          }
        }
        if (allOthersUnlocked) {
          unlockedAchievements.push(40);
          achievementsUnlocked[39] = true;
          saveUnlockedAchievements(unlockedAchievements);
          queueToast(40);
        }
      }
      // Refresh the display if window is open
      if (achieveWindow.style.display === "block") {
        renderAchievements();
      }
      // Update the red badge
      updateAchieveBadge();
    }
  };

  // Function to check if an achievement is unlocked
  window.isAchievementUnlocked = function (achievementId) {
    return unlockedAchievements.includes(achievementId);
  };

  // Make renderAchievements globally accessible for language switching
  window.renderAchievements = renderAchievements;

  // Also update window title when language changes
  const achieveTitleEl = document.querySelector(".achieve-title");
  if (achieveTitleEl) {
    achieveTitleEl.textContent = currentLang === "en" ? "Achievements" : "成就列表";
  }

  // Initial badge update
  updateAchieveBadge();
});

// Helper function to play audio with SFX volume
function playAudioWithVolume(audio, volume = 1) {
  audio.volume = volume * (window.sfxVolume || 0.5);
  audio.play().catch((e) => console.log("Audio play failed:", e));
}

// Floating Language Switch Button Functionality
document.addEventListener("DOMContentLoaded", function () {
  const langBtn = document.getElementById("floatingLangBtn");

  // Translation mapping with element selectors
  const translationElements = [
    // Page 1 - Home
    {
      selector: "#startText",
      zh: "按任意键或点击屏幕开始",
      en: "press any key or tap to start",
    },
    {
      selector: "#loadingBar div:first-child",
      zh: "加载中（卡住的话就刷新页面！）……",
      en: "loading (if stuck, refresh the page) ...",
    },

    // Page 2 - Registration
    {
      selector: "#page2 .text-row p:first-child",
      zh: "拼 图 侠 注 册 页",
      en: "Puzzle Hero Registration",
    },
    {
      selector: "#page2 .text-row p:last-child",
      zh: "榜上有名，只是时间问题",
      en: "fame is just a matter of time",
    },
    {
      selector: "#nicknameInput",
      zh: "输入昵称",
      en: "enter nickname",
      attr: "placeholder",
    },
    {
      selector: ".difficulty-settings p",
      zh: "选择难度：",
      en: "select difficulty:",
    },
    { selector: ".source-settings p", zh: "选择图包：", en: "select source:" },
    { selector: "#difficulty1", zh: "休闲", en: "easy" },
    { selector: "#difficulty2", zh: "普通", en: "medium" },
    { selector: "#difficulty3", zh: "困难", en: "hard" },
    { selector: "#difficulty4", zh: "炼狱", en: "HELL" },
    { selector: "#startBtn", zh: "点我开始！", en: "start!" },
    { selector: "#rotateHint", zh: "手机横过来，画面更大", en: "turn your phone sideways for a bigger board" },
    { selector: "#minigameHint", zh: "旦妹的浴池和台球，请把手机横过来玩", en: "turn your phone sideways to play the pool and billiards" },
    { selector: "#source1", zh: "经典三连", en: "classic triple" },
    { selector: "#source2", zh: "世界名画", en: "masterpieces" },
    { selector: "#source3", zh: "每日一图", en: "daily picture" },
    { selector: "#shareBtn", zh: "分享成绩图", en: "share result" },

    // Page 3 - Puzzle 1
    {
      selector: "#page3Title",
      zh: "会动的拼图怎么不算 动 作 游 戏 呢",
      en: "a moving puzzle is totally an action game",
    },

    // Page 4 - Puzzle 2
    {
      selector: "#page4Title",
      zh: "防止你胜利的秘诀在于 隐身",
      en: "the secret to prevent your victory is invisibility",
    },

    // Page 5 - Puzzle 3
    {
      selector: "#page5Title",
      zh: "你只能在最近最近的位置找到我！",
      en: "you can only find me at the closest position!",
    },

    // Page 6 - Results & Ranking
    {
      selector: "#page6 h2:first-child",
      zh: "结果与排名",
      en: "Results & Ranking",
    },
    { selector: "#restartBtn", zh: "再来一局", en: "play again" },
    { selector: "#topBtn", zh: "回到首页", en: "back to home" },
    {
      selector: ".personal-ranking h3",
      zh: "个人历史成绩",
      en: "personal history",
    },
    { selector: ".global-ranking h3", zh: "作者挑战线", en: "author's time to beat" },
    {
      selector: "#congratulationsText h2",
      zh: "往下有惊喜",
      en: "surprise below",
    },
    { selector: "#pauseButton", zh: "开始", en: "start" },
    {
      selector: '[onclick="toggleForce()"]',
      zh: "原力同在",
      en: "may the Force be with you",
    },
    {
      selector: '[onclick="toggleColor()"]',
      zh: "换个颜色",
      en: "change color",
    },
    { selector: 'label[for="tankVolumeSlider"]', zh: "音量", en: "volume" },
    { selector: "#dragHint", zh: "试着鼠标拽一下我", en: "try dragging me" },
    { selector: '[onclick="setupSceneGravity()"]', zh: "重来", en: "reset" },
    {
      selector: '[onclick="toggleGravity()"]',
      zh: "取消重力",
      en: "toggle gravity",
    },
    {
      selector: '[onclick="toggleSound()"]',
      zh: "来点动静",
      en: "toggle sound",
    },
    {
      selector: '[onclick="toggleBilliards()"]',
      zh: "试下壁纸",
      en: "try wallpaper",
    },
    { selector: "#dragHint2", zh: "试着鼠标拽一下我", en: "try dragging me" },

    // Add these entries in the translationElements array
    {
      selector: "#tankTitle",
      attr: "src",
      zh: "images/tubzh.png",
      en: "images/tuben.png"
    },
    {
      selector: "#gravityTitle",
      attr: "src",
      zh: "images/billiardzh.png",
      en: "images/billiarden.png"
    },

    // Floating controls (拼图页)
    { selector: "#stopBtn", zh: "停止", en: "stop" },
    { selector: "#restartBtnFloat", zh: "重新开始", en: "restart" },

    // Floating kid mode button
    { selector: "#floatingKidBtn", zh: "小孩内桌", en: "Kid Mode" },

    // Footer
    { selector: ".footer-link", zh: "隐私政策", en: "Privacy Policy" },
    { selector: ".wechat-text", zh: "微信公众号", en: "Wechat Official Account" },

    // Achievements window
    { selector: ".achieve-title", zh: "成就列表", en: "Achievements" },
    { selector: ".achieve-header-btns .reset-achieve-btn", zh: "重置所有成就", en: "Reset All" },

    // Options window (settings panel)
    { selector: "#optionsWindow .options-title", zh: "设置", en: "Settings" },
    { selector: 'label[for="bgmVolumeSlider"]', zh: "BGM 音量", en: "BGM Volume" },
    { selector: 'label[for="sfxVolumeSlider"]', zh: "音效音量", en: "SFX Volume" },
    { selector: "#noBeepsLabel", zh: "别哔哔", en: "No Beeps" },

    // Star billiards & guide buttons
    { selector: "#starBilliardsBtn", zh: "星际台球", en: "Star Billiards" },
    { selector: "#guideBtn", zh: "游戏指引", en: "Game Guide" },
    { selector: "#optionsHintBubble .options-hint-text", zh: "游戏指引在这里！", en: "Game guide here!" },
    { selector: "#floatingOptionsBtn", zh: "选项", en: "Options", attr: "title" },
    { selector: "#floatingDoorBtn", zh: "收集门", en: "Collection Portal", attr: "title" },
    { selector: "#floatingAchieveBtn", zh: "成就列表", en: "Achievements", attr: "title" },

  ];


  // Dynamic text translations (used in functions)
  const dynamicTexts = {
    // Page 5 hint
    "鼠标挪出来，啥都能看见~！": "Move mouse out to see everything!",
    "松开手指，啥都能看见~！": "Lift your finger to see everything!",

    // Time unit
    秒: "sec",

    // Kid mode text
    小孩: "Kid",
    大人: "Adult",

    // Difficulty levels
    休闲: "easy",
    普通: "medium",
    困难: "hard",
    炼狱: "HELL",

    // Dynamic start text
    本页有惊喜: "this page has surprises",

    // Tank scene
    继续: "resume",
    暂停: "pause",
    青花瓷: "Blue Porcelain",
    水墨画: "Ink Painting",
    游泳池: "Swimming Pool",
    原力同在: "may the FORCE be with you",
    原力散去: "FORCE dissipates",

    // Gravity scene
    开启重力: "enable gravity",
    取消重力: "disable gravity",
    来点动静: "make sound",
    安静一下: "mute sound",
    来张壁纸: "add wallpaper",
    不要壁纸: "remove wallpaper",

    来张壁纸: "add wallpaper",
    不要壁纸: "remove wallpaper",

    // Star billiards button
    星际台球: "Star Billiards",
    退出星际: "Exit Star Mode",
  };

  // Function to toggle language
  function toggleLanguage() {
    if (currentLang === "zh") {
      // Switch to English
      currentLang = "en";
      langBtn.textContent = "中文";
      localStorage.setItem("preferredLang", "en");
      translatePage(currentLang);
    } else {
      // Switch to Chinese
      currentLang = "zh";
      langBtn.textContent = "EN";
      localStorage.setItem("preferredLang", "zh");
      translatePage(currentLang);
    }

    // Update loading text when language changes
    const loadingElement = document.querySelector("#loadingBar div:first-child");
    if (loadingElement && loadingElement.style.display !== "none") {
      loadingElement.textContent = loadingTexts[currentLang][loadingTextIndex];
    }

    // Update sliding text with new language
    updateSlidingText();

    // Update kid mode button text based on current language
    const kidBtn = document.getElementById("floatingKidBtn");
    if (kidBtn && typeof window.isKidMode === "function") {
      const isKid = window.isKidMode();
      kidBtn.textContent = isKid
        ? currentLang === "zh"
          ? "大人内桌"
          : "Adult Mode"
        : currentLang === "zh"
          ? "小孩内桌"
          : "Kid Mode";
    }

    renderRoundResult();
    renderDailyInfo();

    // Re-render records with new language
    if (typeof updatePersonalList === "function") {
      updatePersonalList();
    }
    if (typeof updateGlobalList === "function") {
      updateGlobalList();
    }

    // Update sliding text
    updateSlidingText();

    // Update navigation button images using dynamic CSS injection
    updateNavImages(currentLang);

    // Re-render achievements window if open
    const achieveWindow = document.getElementById("achieveWindow");
    if (achieveWindow && achieveWindow.style.display === "block") {
      if (typeof window.renderAchievements === "function") {
        window.renderAchievements();
      }
    }

    // Update star billiards button text
    const starBtn = document.getElementById("starBilliardsBtn");
    if (starBtn && typeof physicsScene !== 'undefined') {
      const inStarMode = physicsScene.starBilliardsMode;
      starBtn.textContent = inStarMode
        ? (window.getTranslatedText ? window.getTranslatedText("退出星际") : "退出星际")
        : (window.getTranslatedText ? window.getTranslatedText("星际台球") : "星际台球");
    }

    // Note: Language preference is not saved to localStorage
  }

  // Function to update navigation button images
  function updateNavImages(lang) {
    // Remove existing style element if it exists
    const existingStyle = document.getElementById("nav-lang-style");
    if (existingStyle) {
      existingStyle.remove();
    }

    // Create new style element
    const style = document.createElement("style");
    style.id = "nav-lang-style";

    if (lang === "en") {
      style.textContent = `
        .page-nav .page-btn:nth-child(2).active,
        .page-nav .page-btn:nth-child(2).has-been-active {
          background: url('images/b2en.png') no-repeat center center !important;
          background-size: 110% !important;
        }
        .page-nav .page-btn:nth-child(6).active,
        .page-nav .page-btn:nth-child(6).has-been-active {
          background: url('images/b6en.png') no-repeat center center !important;
          background-size: 110% !important;
        }
      `;
    } else {
      style.textContent = `
        .page-nav .page-btn:nth-child(2).active,
        .page-nav .page-btn:nth-child(2).has-been-active {
          background: url('images/b2.png') no-repeat center center !important;
          background-size: 110% !important;
        }
        .page-nav .page-btn:nth-child(6).active,
        .page-nav .page-btn:nth-child(6).has-been-active {
          background: url('images/b6.png') no-repeat center center !important;
          background-size: 110% !important;
        }
      `;
    }

    document.head.appendChild(style);
  }

  // Function to translate the page
  function translatePage(targetLang) {
    translationElements.forEach((item) => {
      const element = document.querySelector(item.selector);
      if (element) {
        const text = targetLang === "en" ? item.en : item.zh;
        if (item.attr) {
          element.setAttribute(item.attr, text);
        } else {
          element.textContent = text;
        }
      }
    });

    // Update document language attribute
    document.documentElement.lang = targetLang;
  }

  // Initialize language: follow saved preference, default Chinese
  const savedLang = localStorage.getItem("preferredLang");
  if (savedLang === "en") {
    currentLang = "en";
    langBtn.textContent = "中文";
    translatePage("en");
  } else {
    currentLang = "zh";
    langBtn.textContent = "EN";
  }


  // Add click event listener
  if (langBtn) {
    langBtn.addEventListener("click", toggleLanguage);
  }

  // Helper function to get translated text
  function getText(key) {
    if (currentLang === "en" && dynamicTexts[key]) {
      return dynamicTexts[key];
    }
    return key;
  }

  // Make functions available globally
  window.toggleLanguage = toggleLanguage;
  window.getCurrentLang = function () {
    return currentLang;
  };
  window.getTranslatedText = getText;

  window.updateSlidingText = window.updateSlidingText;
});

// Floating Kid Mode Button Functionality
document.addEventListener("DOMContentLoaded", function () {
  const kidBtn = document.getElementById("floatingKidBtn");
  let isKidMode = false;

  // 暴露到 window，使所有 window.isKidMode() 调用生效
  window.isKidMode = function () { return isKidMode; };

  // Function to toggle kid mode
  function toggleKidMode() {
    isKidMode = !isKidMode;

    if (isKidMode) {
      // Switch to kid mode
      kidBtn.textContent = currentLang === "zh" ? "大人内桌" : "Adult Mode";
    } else {
      // Switch back to normal mode
      kidBtn.textContent = currentLang === "zh" ? "小孩内桌" : "Kid Mode";
    }
  }

  // Add click event listener
  if (kidBtn) {
    kidBtn.addEventListener("click", toggleKidMode);
  }

  // Make renderAchievements globally accessible for language switching
  // (Defined inside the achievements DOMContentLoaded block below)
});

// Note: Translation is now handled directly in the language switch functionality above

// Add this function to calculate average absolute velocity
function calculateVelocity() {
  let totalAbsoluteVelocity = 0;
  let currentSprayCount = 0;
  for (let i = 0; i < scene.fluid.numParticles; i++) {
    const vx = scene.fluid.particleVel[2 * i];
    const vy = scene.fluid.particleVel[2 * i + 1];
    const speed = Math.sqrt(vx * vx + vy * vy);
    totalAbsoluteVelocity += speed;
    if (speed > 1) {
      currentSprayCount++;
    }
  }

  sprayCount = currentSprayCount;
  avgAbsoluteVelocity = totalAbsoluteVelocity / scene.fluid.numParticles;
}

function applyForceToParticles() {
  if (!scene.forceMode || !scene.mouseDown) return;

  var f = scene.fluid;
  var dx, dy, distance, force, fx, fy;

  for (var i = 0; i < f.numParticles; i++) {
    var px = f.particlePos[2 * i];
    var py = f.particlePos[2 * i + 1];

    dx = scene.mouseX - px;
    dy = scene.mouseY - py;
    distance = Math.sqrt(dx * dx + dy * dy);

    if (distance > 0 && distance < scene.maxDistance) {
      // Calculate force magnitude: constant within minDistance, then 1/distance
      if (distance < scene.minDistance) {
        force = scene.forceMagnitude;
      } else {
        force = scene.forceMagnitude * (scene.minDistance / distance);
      }

      // Normalize direction
      fx = (dx / distance) * force;
      fy = (dy / distance) * force;

      // Apply force to particle velocity
      f.particleVel[2 * i] += fx * scene.dt;
      f.particleVel[2 * i + 1] += fy * scene.dt;
    }
  }
}

function applyForceToObstacle() {
  if (!scene.forceMode || !scene.mouseDown) return;

  var dx = scene.mouseX - scene.obstacleX;
  var dy = scene.mouseY - scene.obstacleY;
  var distance = Math.sqrt(dx * dx + dy * dy);

  if (distance > 0 && distance < scene.maxDistance) {
    // Calculate force magnitude: constant within minDistance, then 1/distance
    var force;
    if (distance < scene.minDistance) {
      force = scene.forceMagnitude;
    } else {
      force = scene.forceMagnitude * (scene.minDistance / distance);
    }

    // Normalize direction
    var fx = (dx / distance) * force;
    var fy = (dy / distance) * force;

    // Apply force to obstacle
    scene.obstacleVx += (fx / scene.obstacleMass) * scene.dt;
    scene.obstacleVy += (fy / scene.obstacleMass) * scene.dt;
  }
}

function simulateTank() {
  if (!scene.paused) {
    var sdt = scene.dt;

    // Apply force mode if enabled
    if (scene.forceMode) {
      applyForceToParticles();
      applyForceToObstacle();
    }

    // Add the obstacle physics right before integrating the fluid step
    updateObstaclePhysics(sdt);

    // Use zero gravity when force mode is enabled
    var gravity = scene.forceMode ? 0 : scene.gravity;
    scene.fluid.integrateParticles(sdt, gravity);
    if (scene.separateParticles)
      scene.fluid.pushParticlesApart(scene.numParticleIters);
    scene.fluid.handleParticleCollisions(
      scene.obstacleX,
      scene.obstacleY,
      scene.obstacleRadius,
      scene.obstacleVx,
      scene.obstacleVy,
      scene.obstacleOmega,
    );
    scene.fluid.transferVelocities(true, scene.flipRatio);
    scene.fluid.updateParticleDensity();
    scene.fluid.solveIncompressibility(
      scene.numPressureIters,
      sdt,
      scene.overRelaxation,
      scene.compensateDrift,
    );
    scene.fluid.transferVelocities(false, scene.flipRatio);
    scene.fluid.updateParticleColors();
    scene.fluid.updateCellColors();

    // Calculate average absolute velocity and check for wave sounds
    calculateVelocity();
    playConstantSound(avgAbsoluteVelocity);
    velocityChange = avgAbsoluteVelocity - prevAvgAbsoluteVelocity;
    playWaveSound(velocityChange);
    prevAvgAbsoluteVelocity = avgAbsoluteVelocity;
    sprayIncrement = sprayCount - lastSprayCount;
    playSpraySound(sprayIncrement);
    lastSprayCount = sprayCount;
  }
}

// 台球游戏代码已移至 billiards.js

// Audio pool for water obstacle collision sounds
const waterObstacleAudioPool = {
  audioObjects: [],
  maxPoolSize: 10,

  getAudio(soundFile) {
    // Create a new audio object if pool is not full
    if (this.audioObjects.length < this.maxPoolSize) {
      const newAudio = new Audio(soundFile);
      this.audioObjects.push(newAudio);
      return newAudio;
    }

    // If all are playing, create a new one anyway (temporary fix)
    const newAudio = new Audio(soundFile);
    this.audioObjects.push(newAudio);
    // Remove oldest if pool exceeds max size
    if (this.audioObjects.length > this.maxPoolSize) {
      this.audioObjects.shift();
    }
    return newAudio;
  },
};

// Audio pool for water wave sounds
const waterWaveAudioPool = {
  audioObjects: [],
  maxPoolSize: 10,

  getAudio(soundFile) {
    // Create a new audio object if pool is not full
    if (this.audioObjects.length < this.maxPoolSize) {
      const newAudio = new Audio(soundFile);
      this.audioObjects.push(newAudio);
      return newAudio;
    }

    // If all are playing, create a new one anyway (temporary fix)
    const newAudio = new Audio(soundFile);
    this.audioObjects.push(newAudio);
    // Remove oldest if pool exceeds max size
    if (this.audioObjects.length > this.maxPoolSize) {
      this.audioObjects.shift();
    }
    return newAudio;
  },
};

// Audio pool for spray sounds
const sprayAudioPool = {
  audioObjects: [],
  maxPoolSize: 10,

  getAudio(soundFile) {
    // Create a new audio object if pool is not full
    if (this.audioObjects.length < this.maxPoolSize) {
      const newAudio = new Audio(soundFile);
      this.audioObjects.push(newAudio);
      return newAudio;
    }

    // If all are playing, create a new one anyway
    const newAudio = new Audio(soundFile);
    this.audioObjects.push(newAudio);
    // Remove oldest if pool exceeds max size
    if (this.audioObjects.length > this.maxPoolSize) {
      this.audioObjects.shift();
    }
    return newAudio;
  },
};

function toggleForce() {
  scene.forceMode = !scene.forceMode;
  if (scene.forceMode) {
    showForceEffectOverlay();
  } else {
    hideForceEffectOverlay();
  }
  var button = document.querySelector('button[onclick="toggleForce()"]');
  if (button) {
    button.textContent = scene.forceMode
      ? window.getTranslatedText
        ? window.getTranslatedText("原力散去")
        : "原力散去"
      : window.getTranslatedText
        ? window.getTranslatedText("原力同在")
        : "原力同在";
  }
}

function toggleColor() {
  // Cycle through color modes: 0 → 1 → 2 → 0
  scene.colorMode = (scene.colorMode + 1) % scene.targetColors.length;

  // Update button text to show current color mode
  var button = document.querySelector('button[onclick="toggleColor()"]');
  if (button) {
    var colorNames = [
      window.getTranslatedText ? window.getTranslatedText("游泳池") : "游泳池",
      window.getTranslatedText ? window.getTranslatedText("青花瓷") : "青花瓷",
      window.getTranslatedText ? window.getTranslatedText("水墨画") : "水墨画",
    ];
    button.textContent =
      colorNames[scene.colorMode] ||
      (window.getTranslatedText
        ? window.getTranslatedText("换个颜色")
        : "换个颜色");
  }
}

function handleTankMouseDown(e) {
  if (!scene.forceMode) return;

  var rect = canvas1.getBoundingClientRect();
  var mx = e.x - rect.left - canvas1.clientLeft;
  var my = e.y - rect.top - canvas1.clientTop;

  scene.mouseX = mx / cScaleX;
  scene.mouseY = (canvas1.height - my) / cScaleY;
  scene.mouseDown = true;

  // Store pixel coordinates for force effects
  forceMousePixelX = mx;
  forceMousePixelY = my;
  forceMouseActive = true;

  // Spawn first shrinking circle immediately
  initForceEffectOverlay();
  showForceEffectOverlay();
  spawnShrinkCircle();
  lastShrinkSpawnTime = performance.now();
}


function handleTankMouseMove(e) {
  if (!scene.forceMode || !scene.mouseDown) return;

  var rect = canvas1.getBoundingClientRect();
  var mx = e.x - rect.left - canvas1.clientLeft;
  var my = e.y - rect.top - canvas1.clientTop;

  scene.mouseX = mx / cScaleX;
  scene.mouseY = (canvas1.height - my) / cScaleY;

  // Update pixel coordinates for force effects (center follows mouse)
  forceMousePixelX = mx;
  forceMousePixelY = my;
}


function applyExplosionForce() {
  if (!scene.forceMode) return;

  var explosionForce = scene.forceMagnitude * 100;

  var f = scene.fluid;
  var dx, dy, distance, force, fx, fy;

  // Apply explosion force to particles
  for (var i = 0; i < f.numParticles; i++) {
    var px = f.particlePos[2 * i];
    var py = f.particlePos[2 * i + 1];

    // Direction away from mouse
    dx = px - scene.mouseX;
    dy = py - scene.mouseY;
    distance = Math.sqrt(dx * dx + dy * dy);

    if (distance > 0 && distance < scene.maxDistance) {
      // Calculate force magnitude: 10x the attraction force
      if (distance < scene.minDistance) {
        force = explosionForce;
      } else {
        force = explosionForce * (scene.minDistance / distance);
      }

      // Normalize direction
      fx = (dx / distance) * force;
      fy = (dy / distance) * force;

      // Apply force to particle velocity
      f.particleVel[2 * i] += fx * scene.dt;
      f.particleVel[2 * i + 1] += fy * scene.dt;
    }
  }

  // Apply explosion force to obstacle
  dx = scene.obstacleX - scene.mouseX;
  dy = scene.obstacleY - scene.mouseY;
  distance = Math.sqrt(dx * dx + dy * dy);

  if (distance > 0 && distance < scene.maxDistance) {
    // Calculate force magnitude: 10x the attraction force
    if (distance < scene.minDistance) {
      force = scene.forceMagnitude * 10;
    } else {
      force = scene.forceMagnitude * 10 * (scene.minDistance / distance);
    }

    // Normalize direction
    fx = (dx / distance) * force;
    fy = (dy / distance) * force;

    // Apply force to obstacle
    scene.obstacleVx += (fx / scene.obstacleMass) * scene.dt;
    scene.obstacleVy += (fy / scene.obstacleMass) * scene.dt;
  }
}

function handleTankMouseUp(e) {
  if (!scene.forceMode) return;
  // Apply explosion force when mouse is released
  applyExplosionForce();
  scene.mouseDown = false;

  // Spawn expanding circle from mouse position
  if (forceMouseActive) {
    spawnExpandCircle();
    forceMouseActive = false;
  }
}


function updateTank() {
  simulateTank();
  drawTank();

  // Spawn shrinking circles every 1 second while mouse is held
  if (scene.forceMode && scene.mouseDown && forceMouseActive) {
    var now = performance.now();
    if (now - lastShrinkSpawnTime >= 1000) {
      spawnShrinkCircle();
      lastShrinkSpawnTime = now;
    }
  }

  // Draw force effects (circles) on overlay canvas
  drawForceEffects();

  requestAnimationFrame(updateTank);
}


// Add mouse event listeners for force mode
onTankPointer("pointerdown", handleTankMouseDown);
onTankPointer("pointermove", handleTankMouseMove);
onTankPointer("pointerup", handleTankMouseUp);
onTankPointer("pointerleave", function (e) {
  if (!scene.forceMode) return;
  scene.mouseDown = false;
  forceMouseActive = false;
});

setupSceneTank();
initForceEffectOverlay();
updateTank();

window.addEventListener('resize', function () {
  if (scene.forceMode) {
    updateForceEffectOverlayPosition();
  }
});


// Tank volume slider event listener
const tankVolumeSlider = document.getElementById("tankVolumeSlider");
if (tankVolumeSlider) {
  tankVolumeSlider.addEventListener("input", function () {
    tankVolume = parseFloat(this.value);
  });
}

// (updateGravity and startup calls moved to billiards.js)