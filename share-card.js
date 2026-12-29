// 分享成绩图：用 canvas 在本地生成，不上传任何数据
(function () {
  const WIDTH = 1080;
  const MARGIN = 60;
  const FONT = "CustomFont, 'Microsoft YaHei', sans-serif";
  const TEXT = {
    zh: {
      title: "旦妹的拼图游戏", daily: "每日一图", time: "用时", combo: "最高连击", difficulty: "难度",
      levels: ["休闲", "普通", "困难", "炼狱"], kid: "小孩模式", unit: "秒", done: (n) => `${n} 拼完啦！`,
      follow: "扫码关注公众号", save: "保存图片", copy: "复制图片", copied: "已复制", copyFail: "复制失败，请用保存",
      close: "关闭", hold: "长按图片保存或转发", manual: "当前打开方式不支持保存，请直接截图", fail: "图片生成失败，请再试一次",
    },
    en: {
      title: "Danmei's Puzzle Game", daily: "Daily Picture", time: "Time", combo: "Max combo", difficulty: "Difficulty",
      levels: ["Easy", "Medium", "Hard", "HELL"], kid: "Kid Mode", unit: "s", done: (n) => `${n} finished!`,
      follow: "Follow us on WeChat", save: "Save image", copy: "Copy image", copied: "Copied", copyFail: "Copy failed, please save",
      close: "Close", hold: "Press and hold the image to save", manual: "Saving isn't available here, please take a screenshot", fail: "Couldn't create the image, please try again",
    },
  };

  function drawRounded(ctx, img, x, y, w, h) {
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 20);
    ctx.clip();
    ctx.drawImage(img, x, y, w, h);
    ctx.restore();
  }

  // 文字过长时缩小字号
  function drawText(ctx, text, x, y, size, maxWidth, color, align) {
    ctx.fillStyle = color;
    ctx.textAlign = align || "center";
    do {
      ctx.font = `${size}px ${FONT}`;
      size -= 2;
    } while (ctx.measureText(text).width > maxWidth && size > 16);
    ctx.fillText(text, x, y);
  }

  // result: { record, nickname, images, daily, date }
  async function drawShareCard(result, lang) {
    const t = TEXT[lang];
    const { record } = result;
    const sources = [...new Set(result.images)];
    const [images, qr] = await Promise.all([
      Promise.all(sources.map(loadImage)),
      loadImage("images/gzh.jpg"),
      document.fonts.load(`40px CustomFont`, t.title),
    ]);

    const full = WIDTH - MARGIN * 2;
    const ratio = canvasYSize / canvasXSize;
    const gap = 20;
    const bigH = Math.round(full * ratio);
    const smallW = (full - gap) / 2;
    const smallH = Math.round(smallW * ratio);
    const info = sources.length === 1 ? getPaintingInfo(sources[0], lang) : null;
    const imagesH = bigH + (images.length > 1 ? gap + smallH : 0);
    const captionH = info ? 130 : 0;
    const statsY = 250 + imagesH + captionH;

    const canvas = document.createElement("canvas");
    canvas.width = WIDTH;
    canvas.height = statsY + 500;
    const ctx = canvas.getContext("2d");
    const bg = ctx.createLinearGradient(0, 0, 0, canvas.height);
    bg.addColorStop(0, "#fff5f8");
    bg.addColorStop(1, "#ffd3dd");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, WIDTH, canvas.height);

    const mid = WIDTH / 2;
    drawText(ctx, result.daily ? `${t.title} · ${t.daily}` : t.title, mid, 110, 56, full, "#000000");
    drawText(ctx, t.done(result.nickname), mid, 190, 42, full, "#a8324f");

    images.forEach((img, i) => {
      if (i === 0) drawRounded(ctx, img, MARGIN, 230, full, bigH);
      else drawRounded(ctx, img, MARGIN + (i - 1) * (smallW + gap), 230 + bigH + gap, smallW, smallH);
    });
    if (info) {
      drawText(ctx, info.name, mid, 230 + imagesH + 65, 44, full, "#000000");
      drawText(ctx, info.quip, mid, 230 + imagesH + 115, 32, full, "#555555");
    }

    drawText(ctx, `${record.time.toFixed(2)} ${t.unit}`, mid, statsY + 120, 110, full, "#000000");
    const level = t.levels[record.difficulty - 1] + (record.kidMode ? ` (${t.kid})` : "");
    drawText(ctx, `${t.difficulty}: ${level}    ${t.combo}: ${record.combo}`, mid, statsY + 195, 38, full, "#a8324f");

    const qrSize = 200;
    const footerY = statsY + 245;
    drawRounded(ctx, qr, MARGIN, footerY, qrSize, qrSize);
    const textX = MARGIN + qrSize + 36;
    drawText(ctx, t.follow, textX, footerY + 90, 38, full - qrSize - 36, "#000000", "left");
    drawText(ctx, result.date, textX, footerY + 145, 30, full - qrSize - 36, "#555555", "left");
    return canvas;
  }

  function toBlob(canvas) {
    return new Promise((resolve, reject) => {
      // 直接双击打开网页（file://）时浏览器禁止导出，会抛出 SecurityError
      canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("toBlob failed"))), "image/png");
    });
  }

  window.openShareCard = async function (result) {
    if (document.getElementById("shareOverlay")) return;
    const lang = currentLang;
    const t = TEXT[lang];
    const overlay = document.createElement("div");
    overlay.id = "shareOverlay";
    overlay.className = "share-overlay";
    overlay.setAttribute("role", "dialog");
    document.body.appendChild(overlay);

    let url = null;
    const close = () => {
      overlay.remove();
      document.removeEventListener("keydown", onKey);
      if (url) URL.revokeObjectURL(url);
    };
    const onKey = (e) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) close();
    });

    const actions = document.createElement("div");
    actions.className = "share-actions";
    const closeBtn = createTextElement("button", t.close);
    closeBtn.addEventListener("click", close);

    let canvas;
    try {
      canvas = await drawShareCard(result, lang);
    } catch (e) {
      console.error(e);
      actions.append(createTextElement("span", t.fail), closeBtn);
      overlay.append(actions);
      return;
    }

    // 手机（尤其是微信里）不能下载文件，改成长按图片保存
    if (isTouchDevice) {
      const img = document.createElement("img");
      img.src = canvas.toDataURL("image/jpeg", 0.92);
      img.alt = t.title;
      actions.append(createTextElement("span", t.hold), closeBtn);
      overlay.append(img, actions);
      return;
    }

    try {
      const blob = await toBlob(canvas);
      if (!overlay.isConnected) return;
      url = URL.createObjectURL(blob);
      const saveBtn = createTextElement("button", t.save);
      saveBtn.className = "selected";
      saveBtn.addEventListener("click", () => {
        const link = document.createElement("a");
        link.href = url;
        link.download = `danmei-puzzle-${result.date}.png`;
        link.click();
      });
      actions.append(saveBtn);
      if (window.ClipboardItem && navigator.clipboard) {
        const copyBtn = createTextElement("button", t.copy);
        copyBtn.addEventListener("click", async () => {
          try {
            await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
            copyBtn.textContent = t.copied;
          } catch (e) {
            copyBtn.textContent = t.copyFail;
          }
        });
        actions.append(copyBtn);
      }
    } catch (e) {
      actions.append(createTextElement("span", t.manual));
    }
    actions.append(closeBtn);
    overlay.append(canvas, actions);
  };
})();
