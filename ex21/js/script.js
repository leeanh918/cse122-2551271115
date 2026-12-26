const contentBody = document.getElementById("contentBody");
  const sidebarButtons = document.querySelectorAll(".sidebar button[data-topic]");
  const submenuButtons = document.querySelectorAll(".submenu-btn[data-tool]");

  const TOPICS = {
    html: {
      title: "Trung Tâm Tin học – ĐH KHTN",
      text: "Chào mừng các bạn đến với ngôn ngữ HTML",
      isDefault: true
    },
    js: {
      title: "Ngôn ngữ JavaScript",
      text: "JavaScript giúp trang web trở nên tương tác: xử lý sự kiện, kiểm tra dữ liệu biểu mẫu và cập nhật nội dung DOM linh hoạt mà không cần tải lại trang."
    },
    jsobj: {
      title: "Các đối tượng trong JavaScript",
      text: "Làm quen với các đối tượng dựng sẵn như String, Array, Date, Math và cách đóng gói dữ liệu bằng Object literals để giải quyết các bài toán thực tế."
    },
    css: {
      title: "CSS và bố cục hiện đại",
      text: "Trang này sử dụng CSS Grid để chia 4 vùng (banner, sidebar, content, ads) kết hợp Flexbox cho nội dung bên trong và media query để gộp về 1 cột trên màn hình nhỏ."
    }
  };

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderTopic(key) {
    const t = TOPICS[key] || TOPICS.html;
    if (t.isDefault) {
      contentBody.innerHTML = `
        <p class="content-intro">Thiết kế trang web có nội dung như sau:</p>
        <div class="welcome-card">
          <h2>${t.title}</h2>
          <p>${t.text}</p>
        </div>`;
    } else {
      contentBody.innerHTML = `
        <div class="topic-info">
          <h2>${t.title}</h2>
          <p>${t.text}</p>
          <button type="button" class="tool-btn secondary" id="btnBackHome">← Quay lại trang HTML mặc định</button>
        </div>`;
      document.getElementById("btnBackHome").addEventListener("click", () => selectTopic("html"));
    }
  }

  function selectTopic(key) {
    sidebarButtons.forEach(b => b.classList.toggle("active", b.dataset.topic === key));
    submenuButtons.forEach(b => b.classList.remove("active"));
    renderTopic(key);
  }

  function renderTool(toolKey) {
    sidebarButtons.forEach(b => b.classList.remove("active"));
    submenuButtons.forEach(b => b.classList.toggle("active", b.dataset.tool === toolKey));

    if (toolKey === "reverse") {
      contentBody.innerHTML = `
        <div class="tool-panel">
          <h3>Đảo chuỗi</h3>
          <label for="revInput">Nhập chuỗi cần đảo:</label>
          <input type="text" id="revInput" value="Trung Tâm Tin học – ĐH KHTN">
          <div class="tool-row">
            <button type="button" class="tool-btn" id="btnDoRev">Đảo ngược</button>
            <button type="button" class="tool-btn secondary" id="btnBackHome">← Quay lại</button>
          </div>
          <div class="tool-result" id="revResult">Kết quả sẽ hiển thị tại đây.</div>
        </div>`;
      const runRev = () => {
        const val = document.getElementById("revInput").value;
        const out = Array.from(val).reverse().join("");
        document.getElementById("revResult").innerHTML = "<strong>Chuỗi đảo:</strong> " + escapeHtml(out);
      };
      document.getElementById("btnDoRev").addEventListener("click", runRev);
      document.getElementById("btnBackHome").addEventListener("click", () => selectTopic("html"));
      runRev();
    } else if (toolKey === "analyze") {
      contentBody.innerHTML = `
        <div class="tool-panel">
          <h3>Phân tích chuỗi</h3>
          <label for="anaInput">Nhập đoạn văn bản:</label>
          <textarea id="anaInput" rows="3">Chào mừng các bạn đến với ngôn ngữ HTML</textarea>
          <div class="tool-row">
            <button type="button" class="tool-btn" id="btnDoAna">Phân tích</button>
            <button type="button" class="tool-btn secondary" id="btnBackHome">← Quay lại</button>
          </div>
          <div class="tool-result" id="anaResult">Kết quả sẽ hiển thị tại đây.</div>
        </div>`;
      const runAna = () => {
        const val = document.getElementById("anaInput").value;
        const trimmed = val.trim();
        const words = trimmed ? trimmed.split(/\s+/).length : 0;
        const noSpace = val.replace(/\s+/g, "").length;
        document.getElementById("anaResult").innerHTML =
          `<strong>Tổng ký tự:</strong> ${val.length} · <strong>Không tính khoảng trắng:</strong> ${noSpace} · <strong>Số từ:</strong> ${words}`;
      };
      document.getElementById("btnDoAna").addEventListener("click", runAna);
      document.getElementById("btnBackHome").addEventListener("click", () => selectTopic("html"));
      runAna();
    } else if (toolKey === "replace") {
      contentBody.innerHTML = `
        <div class="tool-panel">
          <h3>Tìm và thay thế</h3>
          <label for="repSrc">Chuỗi gốc:</label>
          <textarea id="repSrc" rows="2">Chào mừng các bạn đến với ngôn ngữ HTML</textarea>
          <div class="tool-row">
            <div style="flex:1;min-width:120px;">
              <label for="repFind">Tìm từ:</label>
              <input type="text" id="repFind" value="HTML">
            </div>
            <div style="flex:1;min-width:120px;">
              <label for="repWith">Thay bằng:</label>
              <input type="text" id="repWith" value="HTML5 &amp; CSS3">
            </div>
          </div>
          <div class="tool-row">
            <button type="button" class="tool-btn" id="btnDoRep">Thực hiện</button>
            <button type="button" class="tool-btn secondary" id="btnBackHome">← Quay lại</button>
          </div>
          <div class="tool-result" id="repResult">Kết quả sẽ hiển thị tại đây.</div>
        </div>`;
      const runRep = () => {
        const src = document.getElementById("repSrc").value;
        const f = document.getElementById("repFind").value;
        const w = document.getElementById("repWith").value;
        const out = f ? src.split(f).join(w) : src;
        document.getElementById("repResult").innerHTML = "<strong>Kết quả:</strong> " + escapeHtml(out);
      };
      document.getElementById("btnDoRep").addEventListener("click", runRep);
      document.getElementById("btnBackHome").addEventListener("click", () => selectTopic("html"));
      runRep();
    }
  }

  sidebarButtons.forEach(btn => {
    btn.addEventListener("click", () => selectTopic(btn.dataset.topic));
  });

  submenuButtons.forEach(btn => {
    btn.addEventListener("click", () => renderTool(btn.dataset.tool));
  });
