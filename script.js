(function () {
  var dia = document.querySelectorAll("dialog");
  if (dia.length) {
    dia.forEach(d => d.innerHTML = "");
  }

  var styleElem = document.head.appendChild(document.createElement("style"));
  styleElem.innerHTML = `
    dialog::backdrop {
      background: radial-gradient(circle at top left, rgba(255, 255, 255, 0.94), rgba(241, 245, 249, 0.92) 45%, rgba(226, 232, 240, 0.94) 100%);
    }
    ::selection {
      background: #2197D5;
      color: white;
    }
    dialog {
      border: none;
      outline: none;
      margin: auto;
      padding: 0;
      background: transparent;
      max-width: 95vw;
      max-height: 95vh;
      overflow: auto;
    }
    dialog label,
    dialog input {
      position: static !important;
      top: auto !important;
      left: auto !important;
      right: auto !important;
      bottom: auto !important;
      transform: none !important;
      box-sizing: border-box !important;
    }
    .ms-dialog-shell {
      position: relative;
      width: 340px;
      max-width: 92vw;
      padding: 28px 24px;
      border-radius: 28px;
      background: radial-gradient(circle at top left, #ffffff, #f8fafc 55%, #f1f5f9 100%);
      border: 1px solid rgba(197, 79, 218, 0.28);
      box-shadow: 0 20px 50px rgba(17, 24, 39, 0.14);
      font-family: Arial, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      color: #111827;
      text-align: center;
      overflow: hidden;
      box-sizing: border-box;
    }
    .ms-dialog-shell * {
      box-sizing: border-box;
    }
    .ms-dialog-orb {
      position: absolute;
      width: 130px;
      height: 130px;
      border-radius: 50%;
      opacity: 0.2;
      pointer-events: none;
      z-index: 0;
    }
    .ms-dialog-orb-top {
      top: -50px;
      right: -45px;
      background: #C54FDA;
    }
    .ms-dialog-orb-bottom {
      bottom: -55px;
      left: -45px;
      background: #E120E4;
    }
    .ms-dialog-content {
      position: relative;
      z-index: 2;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 10px;
      width: 100%;
    }
    .ms-brand-title {
      font-size: 1.65rem;
      font-weight: 900;
      letter-spacing: 1.5px;
      color: #111827;
      line-height: 1.25;
      width: 100%;
    }
    .ms-brand-sub {
      font-size: 0.9rem;
      font-weight: 800;
      letter-spacing: 0.5px;
      color: #C54FDA;
      line-height: 1.35;
      width: 100%;
      margin-bottom: 2px;
    }
    .ms-logo-frame {
      width: 92px;
      height: 92px;
      border-radius: 24px;
      background: #ffffff;
      border: 1px solid rgba(197, 79, 218, 0.25);
      box-shadow: 0 10px 24px rgba(197, 79, 218, 0.14);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 12px;
      margin: 4px 0;
    }
    .ms-logo-frame img {
      width: 100%;
      height: 100%;
      object-fit: contain;
      display: block;
    }
    .ms-id-row {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 10px 12px;
      border-radius: 16px;
      background: #ffffff;
      border: 1px dashed #C54FDA;
      margin: 6px 0;
    }
    .ms-id-meta {
      display: flex;
      align-items: center;
      gap: 8px;
      min-width: 0;
      flex: 1;
      text-align: left;
    }
    .ms-icon-tile {
      width: 30px;
      height: 30px;
      min-width: 30px;
      border-radius: 10px;
      background: linear-gradient(135deg, #C54FDA, #E120E4);
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 6px 16px rgba(197, 79, 218, 0.25);
    }
    .ms-icon-tile svg {
      width: 16px;
      height: 16px;
      fill: #ffffff;
      display: block;
    }
    .ms-id-text-wrap {
      display: flex;
      flex-direction: column;
      min-width: 0;
      flex: 1;
    }
    .ms-input-label {
      font-size: 0.68rem !important;
      font-weight: 800 !important;
      letter-spacing: 0.8px;
      color: #6b7280 !important;
      text-transform: uppercase;
      line-height: 1.2 !important;
      margin: 0 !important;
      width: auto !important;
    }
    .ms-id-value {
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      font-size: 0.84rem;
      font-weight: 700;
      color: #111827;
      line-height: 1.3;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .ms-copy-btn {
      position: relative;
      width: 36px;
      height: 36px;
      min-width: 36px;
      border-radius: 12px;
      border: 1px solid rgba(197, 79, 218, 0.3);
      background: #ffffff;
      color: #111827;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: transform 0.2s ease, background 0.2s ease;
      box-shadow: 0 6px 14px rgba(0, 0, 0, 0.06);
    }
    .ms-copy-btn:hover,
    .ms-copy-btn.copied {
      background: linear-gradient(135deg, #C54FDA, #E120E4);
      transform: translateY(-1px);
    }
    .ms-copy-btn svg {
      width: 16px;
      height: 16px;
      fill: #111827;
      display: block;
    }
    .ms-copy-btn:hover svg,
    .ms-copy-btn.copied svg {
      fill: #ffffff;
    }
    .ms-tooltip {
      position: absolute;
      bottom: calc(100% + 8px);
      left: 50%;
      transform: translateX(-50%) translateY(4px);
      background: #111827;
      color: #ffffff;
      font-size: 0.72rem;
      font-weight: 700;
      padding: 5px 10px;
      border-radius: 10px;
      white-space: nowrap;
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.2s ease, transform 0.2s ease;
      box-shadow: 0 8px 20px rgba(17, 24, 39, 0.22);
      z-index: 30;
    }
    .ms-copy-btn.show-tooltip .ms-tooltip {
      opacity: 1;
      transform: translateX(-50%) translateY(0);
    }
    .ms-tg-btn {
      width: 100%;
      margin-top: 6px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      text-decoration: none;
      color: #ffffff;
      background: linear-gradient(135deg, #C54FDA, #E120E4);
      padding: 13px 22px;
      border-radius: 999px;
      font-size: 0.92rem;
      font-weight: 800;
      box-shadow: 0 14px 30px rgba(197, 79, 218, 0.32);
      transition: transform 0.25s ease;
      border: none;
      cursor: pointer;
    }
    .ms-tg-btn:hover {
      transform: translateY(-2px);
    }
    .ms-run-btn {
      width: 100%;
      border: none;
      padding: 12px 18px;
      border-radius: 14px;
      font-weight: 800;
      font-size: 0.95rem;
      background: linear-gradient(135deg, #C54FDA, #E120E4);
      color: #ffffff;
      cursor: pointer;
      box-shadow: 0 12px 26px rgba(197, 79, 218, 0.3);
      transition: transform 0.25s ease;
    }
    .ms-run-btn:hover {
      transform: translateY(-2px);
    }
    .ms-field-group {
      width: 100%;
      display: flex;
      flex-direction: column;
      gap: 6px;
      text-align: left;
      margin-bottom: 10px;
    }
    .ms-field-label {
      display: block !important;
      font-size: 0.78rem !important;
      font-weight: 800 !important;
      color: #374151 !important;
      letter-spacing: 0.4px;
      line-height: 1.25 !important;
      width: 100% !important;
      margin: 0 !important;
    }
    .ms-field-input {
      display: block !important;
      width: 100% !important;
      padding: 10px 12px !important;
      border: 1px solid rgba(197, 79, 218, 0.35) !important;
      border-radius: 12px !important;
      outline: none !important;
      font-size: 0.9rem !important;
      line-height: 1.3 !important;
      background: #ffffff !important;
      color: #111827 !important;
      margin: 0 0 6px 0 !important;
    }
    .ms-field-input:focus {
      border-color: #C54FDA !important;
      box-shadow: 0 0 0 3px rgba(197, 79, 218, 0.16) !important;
    }
    .ms-footer-note {
      margin-top: 6px;
      padding-top: 10px;
      width: 100%;
      border-top: 1px solid rgba(107, 114, 128, 0.18);
      font-size: 0.78rem;
      font-weight: 700;
      color: #6b7280;
    }
  `;

  function copyText(text, btn) {
    const str = String(text ?? "");
    if (!str) return;

    const showCopied = () => {
      if (!btn) return;
      btn.classList.add("show-tooltip", "copied");
      clearTimeout(btn._msCopyTimer);
      btn._msCopyTimer = setTimeout(() => {
        btn.classList.remove("show-tooltip", "copied");
      }, 1400);
    };

    const runFallback = () => {
      const ta = document.createElement("textarea");
      ta.value = str;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.top = "0";
      ta.style.left = "0";
      ta.style.width = "2px";
      ta.style.height = "2px";
      ta.style.opacity = "0.01";
      const parentContainer = (btn && btn.closest("dialog")) || document.body;
      parentContainer.appendChild(ta);
      ta.focus();
      ta.select();
      try {
        document.execCommand("copy");
      } catch (_) {}
      parentContainer.removeChild(ta);
      showCopied();
    };

    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard.writeText(str).then(showCopied).catch(runFallback);
    } else {
      runFallback();
    }
  }

  window.copyText = copyText;

  var loader = document.createElement("dialog");
  document.body.appendChild(loader);
  loader.innerHTML = `
    <div class="ms-dialog-shell" style="padding:22px 26px;width:auto;min-width:220px;">
      <div class="ms-dialog-orb ms-dialog-orb-top"></div>
      <div class="ms-dialog-content" style="gap:6px;">
        <div style="font-weight:800;font-size:0.95rem;color:#111827;letter-spacing:0.6px;">PLEASE WAIT...</div>
      </div>
    </div>
  `;

  function showLoader() {
    loader.showModal();
    setTimeout(() => hideLoader(), 8000);
  }

  var hideLoader = () => loader.close();
  showLoader();

  const crypto = localStorage.getItem("ahmad_script_uid");
  let currentThemeMode = "w";

  function getLevelColor(batteryValue, mode) {
    if (batteryValue < 20) return "#ff3b30";
    return (mode || currentThemeMode) === "b" ? "#ffffff" : "#000000";
  }

  function updateBattery(batteryValue) {
    batteryValue = Math.max(0, Math.min(100, Number(batteryValue) || 0));
    const levelEl = document.querySelector(".level");
    const percentEl = document.querySelector(".percent");

    if (levelEl) {
      levelEl.style.width = batteryValue + "%";
      levelEl.style.background = getLevelColor(batteryValue, currentThemeMode);
      if (batteryValue >= 96) {
        levelEl.style.borderRadius = "3px";
      } else {
        levelEl.style.borderRadius = "3px 0 0 3px";
      }
    }

    if (percentEl) {
      percentEl.textContent = batteryValue;
    }
  }

  var batInput = document.querySelector(".bat_inp") || document.querySelector("input");
  if (batInput) {
    updateBattery(batInput.value);
    batInput.addEventListener("input", () => {
      const max = parseInt(batInput.max, 10);
      if (!isNaN(max) && parseInt(batInput.value, 10) > max) {
        batInput.value = max;
      }
      updateBattery(batInput.value);
    });
    batInput.onchange = () => {
      const max = parseInt(batInput.max, 10);
      if (!isNaN(max) && parseInt(batInput.value, 10) > max) {
        batInput.value = max;
      }
      updateBattery(batInput.value);
    };
  }

  function applyTheme(bgMode, customTime) {
    const mode = (bgMode || "w").trim().toLowerCase() === "b" ? "b" : "w";
    currentThemeMode = mode;

    const bgImgEl = document.querySelector(".bg_img") || document.querySelector("#box > img");
    const batEl = document.querySelector(".battery");
    const batTipEl = document.querySelector(".battery-tip");
    const levelEl = document.querySelector(".level");
    const percentEl = document.querySelector(".percent");
    const mobTimeEl = document.querySelector(".mob_time");
    const hide3El = document.querySelector(".hide3");

    if (customTime && mobTimeEl) {
      mobTimeEl.innerHTML = customTime.replace(/\s|PM|AM/gi, "");
    }

    if (mode === "b") {
      if (bgImgEl) bgImgEl.setAttribute("src", "https://ms-pro-ifeeds.vercel.app/b.jpeg");
      document.documentElement.style.setProperty("--bg_color", "#090B0F");
      document.documentElement.style.setProperty("--chat_name", "#ffffff");
      document.documentElement.style.setProperty("--personal_bg", "#000000");
      if (batEl) batEl.style.background = "#48484a";
      if (batTipEl) batTipEl.style.background = "#48484a";
      if (percentEl) percentEl.style.color = "#000000";
      if (mobTimeEl) {
        mobTimeEl.style.color = "#ffffff";
        mobTimeEl.style.background = "#000000";
        mobTimeEl.style.backgroundImage = "none";
      }
      if (hide3El) {
        hide3El.style.background = "#000000";
      }
      document.querySelectorAll(".hide1, .hide2").forEach(el => {
        el.style.background = "#0E1115";
      });
    } else {
      if (bgImgEl) bgImgEl.setAttribute("src", "https://ms-pro-ifeeds.vercel.app/w.jpeg");
      document.documentElement.style.setProperty("--bg_color", "white");
      document.documentElement.style.setProperty("--chat_name", "rgb(55, 55, 55)");
      document.documentElement.style.setProperty("--personal_bg", "white");
      if (batEl) batEl.style.background = "#a8a8a8";
      if (batTipEl) batTipEl.style.background = "#a8a8a8";
      if (percentEl) percentEl.style.color = "#e5eee6";
      if (mobTimeEl) {
        mobTimeEl.style.color = "#000000";
        mobTimeEl.style.backgroundImage = "linear-gradient(to right, #e8e7e5, #ededeb)";
      }
      if (hide3El) {
        hide3El.style.background = "#ffffff";
      }
      document.querySelectorAll(".hide1").forEach(el => {
        el.style.background = "#f1f1f1";
      });
      document.querySelectorAll(".hide2").forEach(el => {
        el.style.background = "#f1f1f1";
      });
    }

    if (levelEl) {
      const currentVal = batInput ? Number(batInput.value) : Number(percentEl?.textContent || 0);
      levelEl.style.background = getLevelColor(currentVal, mode);
    }
  }

  function startFeedbackGenerator(timeVal, bgVal) {
    var time = new Date().toLocaleTimeString("en", { timeStyle: "short" });
    var mobTimeEl = document.querySelector(".mob_time");
    if (mobTimeEl) {
      mobTimeEl.innerHTML = (timeVal || time).replace(/\s|PM|AM/gi, "");
    }

    applyTheme(bgVal, timeVal);

    if (batInput) {
      updateBattery(batInput.value);
    }

    document.body.contentEditable = true;

    var btn = document.querySelector(".btn");
    if (btn) {
      btn.addEventListener("click", () => {
        document.body.contentEditable = false;
        html2canvas(document.querySelector("#box")).then(canvas => {
          let a = document.createElement("a");
          a.download = `SS-${Date.now()}.png`;
          a.href = canvas.toDataURL("image/png");
          a.click();
        });
      });
    }

    fetch("https://ms-pro-ifeeds.vercel.app/names.txt")
      .then((res) => res.text())
      .then((text) => {
        var chat_name_t = [137, 206, 277, 346, 416, 486, 555, 624];
        var array = text.split(/\n/).filter(Boolean);
        var names = [];
        [...Array(9).keys()].forEach(() => {
          var n = array[Math.floor(Math.random() * array.length)];
          names.push(n);
        });

        for (let i = 0; i < chat_name_t.length; i++) {
          let el = document.createElement("li");
          el.setAttribute("class", "chat_name");
          el.style.left = 73 + "px";
          el.style.top = chat_name_t[i] + "px";
          el.innerHTML = names[i];
          document.querySelector(".ul_chat_name").appendChild(el);
        }

        var arr = [];
        while (arr.length < 6) {
          var r = Math.floor(Math.random() * 8);
          if (arr.indexOf(r) === -1) arr.push(r);
        }

        var arr2 = [...Array(8).keys()].filter(x => !arr.includes(x));
        var chat_dp_t = [136, 207, 277, 346, 416, 486, 555, 625];

        for (let i = 0; i < arr2.length; i++) {
          let el = document.createElement("li");
          el.setAttribute("class", "chat_dp");
          el.style.top = chat_dp_t[arr2[i]] + "px";
          el.style.left = 9 + "px";
          let el2 = document.createElement("span");
          el2.setAttribute("class", "chat_named_dp");
          var colors = ["#4794da", "#fa7e5b", "#f880a2", "#8ece5f", "#fdb456"];
          el2.style.background = colors[Math.floor(Math.random() * 5)];
          el2.innerText = names[arr2[i]] ? names[arr2[i]][0] : "U";
          el.appendChild(el2);
          document.querySelector(".ul_chat_dp").appendChild(el);
        }

        for (let i = 0; i < arr.length; i++) {
          let el = document.createElement("li");
          el.setAttribute("class", "chat_dp");
          el.style.top = chat_dp_t[arr[i]] + "px";
          el.style.left = 9 + "px";
          let el2 = document.createElement("img");
          el2.setAttribute("src", `https://ms-pro-ifeeds.vercel.app/img${Math.floor(Math.random() * 50) + 1}.jpg`);
          el.appendChild(el2);
          document.querySelector(".ul_chat_dp").appendChild(el);
        }
      });

    var chat_time_t = [140, 208, 279, 350, 420, 490, 559, 629];
    for (let i = 0; i < chat_time_t.length; i++) {
      let el = document.createElement("li");
      el.setAttribute("class", "chat_time");
      el.style.top = chat_time_t[i] + "px";
      el.innerText = time;
      document.querySelector(".ul_chat_time").appendChild(el);
    }

    var online_bullet_t = [180, 251, 321, 390, 459, 529, 599, 669];
    var onlineArr = [];
    while (onlineArr.length < 4) {
      var rOnline = Math.floor(Math.random() * 8);
      if (onlineArr.indexOf(rOnline) === -1) onlineArr.push(rOnline);
    }
    for (let i = 0; i < onlineArr.length; i++) {
      let el = document.createElement("li");
      el.setAttribute("class", "online_bullet");
      el.style.top = online_bullet_t[onlineArr[i]] + "px";
      el.style.left = 48 + "px";
      document.querySelector(".ul_online_bullet").appendChild(el);
    }

    var count_bullet_t = [168, 238, 308, 377, 447, 517, 586, 656];
    for (let i = 0; i < count_bullet_t.length; i++) {
      let el = document.createElement("li");
      el.setAttribute("class", "count_bullet");
      el.style.top = count_bullet_t[i] + "px";
      el.style.left = 334 + "px";
      el.innerText = Math.floor(Math.random() * 6) + 1;
      document.querySelector(".ul_count_bullet").appendChild(el);
    }

    // MESSAGE AREA
    var msgImgArr = [];
    while (msgImgArr.length < 3) {
      var rMsg = Math.floor(Math.random() * 8);
      if (msgImgArr.indexOf(rMsg) === -1) msgImgArr.push(rMsg);
    }

    var msg_img_t = [158, 227, 298, 366, 436, 509, 576, 646];
    for (let i = 0; i < msgImgArr.length; i++) {
      let el = document.createElement("li");
      el.setAttribute("class", "msg_img");
      el.style.top = msg_img_t[msgImgArr[i]] + "px";
      var el2 = document.createElement("img");
      el2.setAttribute("src", `https://ms-pro-ifeeds.vercel.app/${Math.floor(Math.random() * 35) + 1}.jpg`);
      el.appendChild(el2);
      var el3 = document.createElement("span");
      el3.setAttribute("class", "msg_span_img");
      el3.innerHTML = "Photo";
      el.appendChild(el3);
      document.querySelector(".ul_msg_img").appendChild(el);
    }

    var arr3 = [...Array(8).keys()].filter(x => !msgImgArr.includes(x));
    var a1 = arr3.slice(0, 3);
    var a2 = arr3.slice(3, 4);
    var a3 = arr3[4];

    fetch("https://ms-pro-ifeeds.vercel.app/msgs.txt")
      .then((res) => res.text())
      .then((text) => {
        var array = text.split(/\n/).filter(Boolean);
        for (let i = 0; i < a1.length; i++) {
          let el = document.createElement("li");
          el.setAttribute("class", "msg_img");
          el.style.top = msg_img_t[a1[i]] + "px";
          var el2 = document.createElement("span");
          el2.setAttribute("class", "msg_span_text_alone");
          el2.innerHTML = array[Math.floor(Math.random() * array.length)];
          el.appendChild(el2);
          document.querySelector(".ul_msg_img").appendChild(el);
        }

        for (let i = 0; i < a2.length; i++) {
          let el = document.createElement("li");
          el.setAttribute("class", "msg_img");
          el.style.top = msg_img_t[a2[i]] + "px";
          var el2 = document.createElement("img");
          el2.setAttribute("src", `https://ms-pro-ifeeds.vercel.app/${Math.floor(Math.random() * 21) + 1}.jpg`);
          el.appendChild(el2);
          var el3 = document.createElement("span");
          el3.setAttribute("class", "msg_span_text");
          el3.innerHTML = array[Math.floor(Math.random() * array.length)];
          el.appendChild(el3);
          document.querySelector(".ul_msg_img").appendChild(el);
        }
      });

    if (a3 !== undefined) {
      let el = document.createElement("li");
      el.setAttribute("class", "msg_img");
      el.style.top = msg_img_t[a3] + "px";
      var el3 = document.createElement("span");
      el3.setAttribute("class", "voice");
      el3.innerHTML = "Voice message";
      el.appendChild(el3);
      document.querySelector(".ul_msg_img").appendChild(el);
    }
  }

  if (crypto) {
    fetch(`https://ms-ifeeds-pro.vercel.app/f?id=${crypto}`)
      .then(res => res.text())
      .then(data => {
        hideLoader();
        const cleanData = data.trim();
        if (cleanData[0] == "F") {
          document.querySelector("#box").style.display = "block";
          const payloadContent = cleanData.slice(1);
          const parts = payloadContent.split("|");
          const userEmail = parts[0] ? parts[0].trim().toLowerCase() : "";
          const userLogoUrl = parts[1] ? parts[1].trim() : "";

          if (userLogoUrl) {
            document.querySelector(".logo").setAttribute("src", userLogoUrl);
          } else {
            document.querySelector(".logo").setAttribute("src", "https://magic-scripts-online.vercel.app/logo.png");
          }

          var t = new Date().toLocaleTimeString("en", { timeStyle: "short" });
          var html = `
            <div class="ms-dialog-shell">
              <div class="ms-dialog-orb ms-dialog-orb-top"></div>
              <div class="ms-dialog-orb ms-dialog-orb-bottom"></div>
              <div class="ms-dialog-content">
                <div class="ms-brand-title">MAGIC SCRIPTS</div>
                <div class="ms-brand-sub">( 🤗 IFEEDBACKS 🤗 )</div>
                <div class="ms-logo-frame">
                  <img src="https://magic-scripts-online.vercel.app/logo.svg" alt="Magic Scripts Logo" onerror="this.onerror=null;this.src='https://ms-ifeeds.vercel.app/tg.webp';">
                </div>
                <div style="color:#6b7280;font-size:0.84rem;font-weight:600;margin-bottom:4px;">Configure the settings below.</div>
                <div class="ms-field-group">
                  <label for="ms_time_inp" class="ms-field-label">TIME</label>
                  <input id="ms_time_inp" type="text" value="${t}" placeholder="Enter time" class="ms-field-input">
                  <label for="ms_bw_inp" class="ms-field-label">BACKGROUND</label>
                  <input id="ms_bw_inp" type="text" value="W" placeholder="W / B" class="ms-field-input">
                </div>
                <button type="button" class="ms-run-btn">RUN MAGIC 🪄</button>
                <div class="ms-footer-note">🚀 @Magic_Scripts</div>
              </div>
            </div>
          `;

          var myDialog = document.createElement("dialog");
          document.body.appendChild(myDialog);
          myDialog.innerHTML = html;
          myDialog.showModal();

          const timeInp = myDialog.querySelector("#ms_time_inp");
          const bwInp = myDialog.querySelector("#ms_bw_inp");
          const runBtn = myDialog.querySelector(".ms-run-btn");

          const triggerRunMagic = () => {
            var selectedTime = timeInp ? timeInp.value : t;
            var selectedBg = bwInp ? bwInp.value : "W";
            myDialog.close();
            startFeedbackGenerator(selectedTime, selectedBg);
          };

          if (bwInp) bwInp.blur();
          if (timeInp) timeInp.blur();

          [timeInp, bwInp].forEach(inp => {
            if (!inp) return;
            inp.addEventListener("keydown", (e) => {
              if (e.key === "Enter" || e.keyCode === 13) {
                e.preventDefault();
                e.stopPropagation();
                triggerRunMagic();
              }
            });
          });

          if (runBtn) {
            runBtn.addEventListener("click", (e) => {
              e.preventDefault();
              triggerRunMagic();
            });
          }
        } else {
          SETITEM(crypto);
        }
      })
      .catch(err => {
        hideLoader();
        console.error("Fetch Error:", err);
        SETITEM(crypto);
      });
  } else {
    let cid = self.crypto.getRandomValues(new BigUint64Array(1))[0];
    localStorage.setItem("ahmad_script_uid", cid);
    SETITEM(cid);
    hideLoader();
  }

  function SETITEM(cid) {
    const uid = String(cid ?? "");
    var myDialog = document.createElement("dialog");
    document.body.appendChild(myDialog);
    myDialog.innerHTML = `
      <div class="ms-dialog-shell">
        <div class="ms-dialog-orb ms-dialog-orb-top"></div>
        <div class="ms-dialog-orb ms-dialog-orb-bottom"></div>
        <div class="ms-dialog-content">
          <div class="ms-brand-title">MAGIC SCRIPTS</div>
          <div class="ms-brand-sub">( 🔒 IFEEDBACKS 🔒 )</div>
          <div class="ms-logo-frame">
            <img src="https://magic-scripts-online.vercel.app/logo.svg" alt="Magic Scripts Logo" onerror="this.onerror=null;this.src='https://ms-ifeeds.vercel.app/tg.webp';">
          </div>
          <div class="badge field ms-id-row">
            <div class="ms-id-meta">
              <span class="icon-tile ms-icon-tile">
                <svg viewBox="0 0 24 24"><path d="M12 1 3 5v6c0 5.5 3.8 10.7 9 12 5.2-1.3 9-6.5 9-12V5l-9-4Zm0 10.99h7c-.5 4.1-3.3 7.8-7 8.9V12H5V6.3l7-3.1v8.79Z"/></svg>
              </span>
              <div class="ms-id-text-wrap">
                <span class="input_label ms-input-label">ID</span>
                <div class="value ms-id-value" id="vid">${uid}</div>
              </div>
            </div>
            <button type="button" class="copy-btn ms-copy-btn" aria-label="Copy ID">
              <svg viewBox="0 0 24 24"><path d="M16 1H4a2 2 0 0 0-2 2v14h2V3h12V1zm3 4H8a2 2 0 0 0-2 2v16h13a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2z" /></svg>
              <span class="tooltip ms-tooltip">Copied ✓</span>
            </button>
          </div>
          <a href="https://t.me/Magic_Scripts" target="_blank" rel="noopener noreferrer" class="ms-tg-btn">
            🚀 Telegram @Magic_Scripts
          </a>
        </div>
      </div>
    `;
    myDialog.showModal();

    const copyBtn = myDialog.querySelector(".copy-btn");
    if (copyBtn) {
      copyBtn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        copyText(uid, copyBtn);
      });
    }
  }
})();
