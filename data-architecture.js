window.HARNESS_ARCH = {
  nodes: [
    {
      id: "entry", x: 30, y: 36, w: 205, h: 70, status: "observed",
      title: { en: "Entry Modes", vi: "Cửa vào tạo nội dung" },
      sub: { en: "Dream, Image, Video, Audio", vi: "Dream, Ảnh, Video, Âm thanh" },
      hyps: ["H-03", "H-01"],
      evidence: ["UI Affordance", "Credits", "Tool Trace"],
      detail: {
        en: "Five tabs sit on /artifacts: Dream, Image, Video, Audio, and Workflow. Probe P5 showed that even selecting the Image direct mode (Seedream 5.5, 300 cr estimate) still enters the agent loop (Read guidelines.md -> render -> VLM inspect) and bills 380 cr.",
        vi: "Trang /artifacts có 5 tab: Dream, Ảnh, Video, Âm thanh, Workflow. Probe P5 xác nhận ngay cả tab Ảnh trực tiếp (ước tính 300 cr) vẫn đi qua vòng lặp tác tử (đọc guidelines.md, render, tự xem lại bằng VLM) và trừ thực tế 380 cr."
      }
    },
    {
      id: "mcp", x: 265, y: 36, w: 195, h: 70, status: "inferred",
      title: { en: "MCP & Connectors", vi: "MCP và Kết nối ngoài" },
      sub: { en: "OAuth /api/mcp, 19 apps", vi: "OAuth /api/mcp, 19 ứng dụng" },
      hyps: ["H-07"],
      evidence: ["UI Affordance", "Settings Audit"],
      detail: {
        en: "Settings > MCP exposes a per-brand custom connector at https://dream.vita.day/api/mcp (OAuth for Claude/ChatGPT). Connectors lists 19 third-party integrations (Drive, TikTok, Meta Ads, Canva, HeyGen, Apify, Firecrawl, etc.). No standalone API key or webhook UI exists.",
        vi: "Mục Cài đặt > MCP mở connector OAuth theo từng thương hiệu tại https://dream.vita.day/api/mcp cho Claude/ChatGPT. Trang Kết nối có 19 tích hợp sẵn (Drive, TikTok, Meta Ads, Canva, HeyGen, Apify, Firecrawl...). Không có UI tạo API key hay Webhook."
      }
    },
    {
      id: "workflow", x: 490, y: 36, w: 220, h: 70, status: "observed",
      title: { en: "Workflow DAG Engine", vi: "Động cơ đồ thị Workflow" },
      sub: { en: "pam.workflow v1, 11 node types", vi: "pam.workflow v1, 11 loại node" },
      hyps: ["H-06", "H-14"],
      evidence: ["JSON Schema", "Probe P1", "Error/HTTP"],
      detail: {
        en: "Supports Import JSON (+ Create > Import JSON) and Export JSON, real-time multiplayer presence cursors, versioning, and 41 templates across 3 tabs (17/10/14). Probe P1 imported a 4-node gated DAG in 1.80s with 0 validation errors. Observed HTTP 406 on /credits/spent?workflowNodes=... during active multi-run inspection.",
        vi: "Hỗ trợ Nhập JSON và Xuất dạng JSON, con trỏ cộng tác thời gian thực, lưu phiên bản và 41 mẫu chính thức (17 Mẫu, 10 Thịnh hành, 14 Trưng bày). Probe P1 nhập đồ thị 4 node có cổng chặn trong 1,80s, 0 lỗi kiểm tra. Ghi nhận lỗi HTTP 406 ở /credits/spent?workflowNodes=... khi xem run nhiều lượt."
      }
    },
    {
      id: "hitl", x: 740, y: 36, w: 210, h: 70, status: "observed",
      title: { en: "HITL & Approval Gates", vi: "Cổng duyệt con người" },
      sub: { en: "Q&A, pins, approval queue", vi: "Hỏi lại, khoanh vùng, duyệt" },
      hyps: ["H-13"],
      evidence: ["UI Affordance", "Probe P4", "Probe P5"],
      detail: {
        en: "Four human intervention surfaces: pre-gen clarification wizard (1/4 to 4/4 in P4), spatial region/timeline comments with Send to Dream (missing on Audio), DAG ask/if nodes, and workspace Approval modal. P5 confirmed self-approval is blocked when only one owner exists.",
        vi: "Gồm 4 điểm can thiệp: hỏi làm rõ trước khi render (1/4 đến 4/4 ở P4), bình luận khoanh vùng ảnh/mốc video kèm nút Gửi cho Dream (thiếu ở Âm thanh), node Hỏi/Quyết định trong DAG, và modal Yêu cầu duyệt (chặn tự duyệt khi chỉ có 1 thành viên ở P5)."
      }
    },
    {
      id: "context", x: 30, y: 158, w: 245, h: 82, status: "observed",
      title: { en: "Context & Memory Stack", vi: "Ngữ cảnh và Bộ nhớ" },
      sub: { en: "User > Memory (3/30) > Brand", vi: "Lệnh > Ghi nhớ (3/30) > Brand" },
      hyps: ["H-08", "H-09", "H-10"],
      evidence: ["Probe P4", "Session Trace", "Settings Audit"],
      detail: {
        en: "Personal memory (max 30 items, private per user) auto-extracts repeated preferences with trigger predicates (When: ...). Playbooks use lazy-loaded SKILL.md + sub-markdown files. P4 explicitly verified precedence: current user turn overrides personal memory, which refines brand guidelines.",
        vi: "Ghi nhớ cá nhân (tối đa 30 mục, riêng tư) tự trích từ câu nhắc lặp lại kèm điều kiện kích hoạt (Khi: ...). Playbook dùng SKILL.md + tệp con nạp lười. Probe P4 chứng minh thứ tự ưu tiên: yêu cầu hiện tại > ghi nhớ cá nhân > nguyên tắc thương hiệu."
      }
    },
    {
      id: "orchestrator", x: 325, y: 158, w: 320, h: 82, status: "inferred",
      title: { en: "Dream Orchestrator Loop", vi: "Vòng lặp điều phối Dream" },
      sub: { en: "Plan, Read, Act, Self-QC, Draft Hold", vi: "Lập kế hoạch, Đọc, Chạy, Tự QC, Giữ nháp" },
      hyps: ["H-01", "H-02", "H-03"],
      evidence: ["Tool Trace", "Probe P2", "Probe P5", "Latency"],
      detail: {
        en: "Multi-step tool-calling loop running Claude Sonnet 5.5 in historical analytics (72.6 cr/turn avg, 27.1% of total spend). Holds outputs as session drafts until user approves saving to Library. No hard retry cost cap was observed in P2 (4 TTS + 4 STT loops = 204 cr).",
        vi: "Vòng lặp gọi tool nhiều bước (dữ liệu lịch sử cho thấy Claude Sonnet 5.5 tốn trung bình 72,6 cr/lượt, chiếm 27,1% tổng chi). Giữ sản phẩm ở dạng nháp phiên cho đến khi người dùng chốt lưu. Không thấy trần chi phí ngắt vòng lặp ở P2 (4 vòng TTS + STT tốn 204 cr)."
      }
    },
    {
      id: "safety", x: 700, y: 158, w: 250, h: 82, status: "risk",
      title: { en: "Guardrails & Audit Chain", vi: "An toàn và Nhật ký kiểm toán" },
      sub: { en: "Soft-warn gap + hash-chained log", vi: "Cảnh báo mềm + chuỗi băm audit" },
      hyps: ["H-11", "H-12"],
      evidence: ["Settings Audit", "Probe P3", "Audit Log"],
      detail: {
        en: "Content Safety delivered 1 flagged artifact as soft-warn without any back-link to its session or asset ID. Text compliance probe P3 returned legal analysis and 3 safe rewrites instead of a hard block. Audit log claims tamper-evident hash chaining and exports CSV/JSON.",
        vi: "An toàn nội dung từng giao 1 artifact bị gắn cờ dạng cảnh báo mềm nhưng không có liên kết ngược về phiên hay ID artifact. Probe P3 phân tích luật và viết lại 3 phương án an toàn thay vì chặn cứng. Nhật ký kiểm toán tuyên bố nối chuỗi băm chống giả mạo và xuất CSV/JSON."
      }
    },
    {
      id: "ro_shell", x: 30, y: 298, w: 250, h: 82, status: "observed",
      title: { en: "Tier A: Read-Only Shell", vi: "Tầng A: Shell chỉ đọc" },
      sub: { en: "ranIn: read-only shell (/resources)", vi: "ranIn: read-only shell (/resources)" },
      hyps: ["H-04", "H-05"],
      evidence: ["Tool Trace", "Probe P4", "Probe P5"],
      detail: {
        en: "Fast, lightweight execution tier observed in P4 without starting a full sandbox container. Exposes /resources/brand/guidelines.md (329 lines, paginated at limit 90) and /resources/brand/assets/INDEX.tsv mapping filenames to asset UUIDs.",
        vi: "Tầng thực thi nhẹ, không cần khởi động container sandbox đầy đủ (xác minh tại P4). Mở /resources/brand/guidelines.md (329 dòng, phân trang mỗi 90 dòng) và /resources/brand/assets/INDEX.tsv ánh xạ tên tệp sang asset UUID."
      }
    },
    {
      id: "sandbox", x: 315, y: 298, w: 275, h: 82, status: "observed",
      title: { en: "Tier B: Ephemeral Sandbox", vi: "Tầng B: Sandbox tạm (/workspace)" },
      sub: { en: "ranIn: sandbox (Node, Chromium, Python)", vi: "ranIn: sandbox (Node, Chromium, Python)" },
      hyps: ["H-04", "H-14"],
      evidence: ["Tool Trace", "Session Audit", "Error/HTTP"],
      detail: {
        en: "Full writable container (/workspace) booted on demand for HTML/CSS rendering and ffmpeg processing. Observed files: scripts/validate.mjs, render.mjs, extract-chromium.mjs, edit-creative.mjs, sanitize-python-runtime.mjs, package.json, requirements.txt. Minor bugs: package.json preview fails, bash warning on undefined variable.",
        vi: "Container ghi được (/workspace) bật theo nhu cầu cho ghép ảnh HTML/CSS và xử lý ffmpeg. Chứa validate.mjs, render.mjs, extract-chromium.mjs, edit-creative.mjs, sanitize-python-runtime.mjs, package.json, requirements.txt. Lỗi nhỏ: không tải xem được package.json trong modal, cảnh báo bash biến undefined."
      }
    },
    {
      id: "router", x: 625, y: 298, w: 325, h: 82, status: "observed",
      title: { en: "Model & Media Router", vi: "Bộ định tuyến 69 Model" },
      sub: { en: "48 enabled, 21 org-disabled (6 groups)", vi: "48 bật, 21 tắt cấp tổ chức (6 nhóm)" },
      hyps: ["H-03", "H-14"],
      evidence: ["Settings Audit", "Analytics", "Credits"],
      detail: {
        en: "Routes across Text (12), Image (18), Video (23), TTS (10), Music (3), and STT (3). Org-level toggles gate 21 models off. Actual billed models observed: Claude Sonnet 5.5, Seedream 5.5, GPT Image 2.5 Sunburst, Veo 3.1 Lite, Eleven v4, Lyria 3 Clip, ElevenLabs Scribe v2.",
        vi: "Định tuyến 6 nhóm: Văn bản (12), Ảnh (18), Video (23), TTS (10), Nhạc (3), STT (3). Cấp tổ chức khóa 21 model. Các model đã chạy thực tế: Claude Sonnet 5.5, Seedream 5.5, GPT Image 2.5 Sunburst, Veo 3.1 Lite, Eleven v4, Lyria 3 Clip, ElevenLabs Scribe v2."
      }
    },
    {
      id: "self_qc", x: 30, y: 438, w: 275, h: 78, status: "observed",
      title: { en: "Self-QC Loop", vi: "Vòng tự kiểm định hậu kỳ" },
      sub: { en: "VLM OCR, 3 frames, dB, STT check", vi: "VLM OCR, 3 frame, dB, chép lời STT" },
      hyps: ["H-01", "H-02"],
      evidence: ["Probe P2", "Probe P5", "Session Trace"],
      detail: {
        en: "Runs independent image reader after renders (P5 took 12.43s after 20.16s render), extracts 3 frames (start/mid/end) plus dB peak check for video, and back-transcribes TTS via STT. Agent honestly reports it cannot listen to raw audio quality.",
        vi: "Gọi bộ đọc ảnh độc lập sau khi tạo ảnh (P5 tốn 12,43s sau 20,16s render), tách 3 khung hình đầu/giữa/cuối và đo dB cho video, gọi STT chép ngược âm thanh. Tác tử tự khai rõ giới hạn không nghe được chất lượng tiếng."
      }
    },
    {
      id: "gallery", x: 340, y: 438, w: 300, h: 78, status: "risk",
      title: { en: "Artifact Store & Download", vi: "Kho Artifact và Xuất tệp" },
      sub: { en: "No session back-link, visual AI tag only", vi: "Thiếu link phiên gốc, thiếu C2PA" },
      hyps: ["H-12", "H-14"],
      evidence: ["UI Affordance", "Settings Audit"],
      detail: {
        en: "Stores finalized assets with Model badge and edit tools (Crop, BG remove, Eraser, Resize for images). Missing from modal: Credit cost, Latency, Original prompt, and back-link to source session. Download settings add visible AI disclaimer (PNG/JPG, 6 positions) with no C2PA metadata option.",
        vi: "Lưu thành phẩm kèm tên Model và công cụ sửa ảnh (Cắt, Xoá nền, Xoá vật thể, Đổi cỡ). Modal chi tiết thiếu Credit, Latency, Prompt gốc và link về phiên gốc. Cài đặt tải xuống chỉ gắn nhãn miễn trừ AI hiển thị (PNG/JPG, 6 vị trí), chưa có tùy chọn C2PA."
      }
    },
    {
      id: "billing", x: 675, y: 438, w: 275, h: 78, status: "risk",
      title: { en: "Credit Metering & Analytics", vi: "Đo lường Credit và Phân tích" },
      sub: { en: "Est vs billed gap, HTTP 406 glitch", vi: "Lệch ước tính vs thực thu, lỗi 406" },
      hyps: ["H-02", "H-03", "H-14"],
      evidence: ["Credits", "Probe P2", "Probe P5", "Error/HTTP"],
      detail: {
        en: "Exact accounting verified across probes (49,958 - 49,281 = 677 cr). However, upfront UI estimates cover media generation only, omitting orchestration and QC tokens (P5: 300 est vs 380 billed). Analytics breaks down spend per model, yet /credits/spent?workflowNodes=... returned HTTP 406 during active workflow run.",
        vi: "Hạch toán trừ credit khớp chính xác qua probe (49.958 - 49.281 = 677 cr). Tuy nhiên ước tính trước trên UI chỉ tính phí render media, bỏ sót token điều phối và QC (P5: 300 ước tính vs 380 thực thu). Lỗi nền HTTP 406 xuất hiện ở /credits/spent?workflowNodes=... trên lượt chạy Workflow."
      }
    }
  ],
  edges: [
    { from: "entry", to: "context", dashed: false },
    { from: "entry", to: "orchestrator", dashed: false },
    { from: "mcp", to: "orchestrator", dashed: true },
    { from: "workflow", to: "orchestrator", dashed: false },
    { from: "workflow", to: "router", dashed: true },
    { from: "hitl", to: "orchestrator", dashed: false },
    { from: "context", to: "orchestrator", dashed: false },
    { from: "orchestrator", to: "safety", dashed: true },
    { from: "orchestrator", to: "ro_shell", dashed: false },
    { from: "orchestrator", to: "sandbox", dashed: false },
    { from: "orchestrator", to: "router", dashed: false },
    { from: "router", to: "self_qc", dashed: false },
    { from: "self_qc", to: "orchestrator", dashed: true },
    { from: "self_qc", to: "gallery", dashed: false },
    { from: "router", to: "billing", dashed: false },
    { from: "orchestrator", to: "billing", dashed: false },
    { from: "sandbox", to: "gallery", dashed: false },
    { from: "safety", to: "gallery", dashed: true }
  ],
  modelGroups: [
    {
      name: { en: "Chat & Text", vi: "Chat và văn bản" }, on: 6, total: 12,
      enabled: "Claude Haiku 5.5, Claude Sonnet 5.5, GLM-5.3 Flash, GPT-6.1 Terra, GPT-6.2 Sol, Grok 4.7",
      disabled: "Claude Fable 5.2, Claude Opus 5.5, Gemini 4 Carbon, Gemini 4 Neon, Gemini Helium, GPT-6.2 Astra"
    },
    {
      name: { en: "Image", vi: "Hình ảnh" }, on: 12, total: 18,
      enabled: "FLUX 3.1 Image, GPT Image 2, GPT Image 2.5 Flare/Sunburst, Grok Imagine Image 2.0, MAI-Image-2.7 / Flash, Muse Image 2, Seedream 5.0 Flash/Lite/Pro, Seedream 5.5",
      disabled: "Gemini 3.1 Flash Image, GPT Image 2.6 Flare/Sunburst, MiniMax H3 Image, Nano Banana 2.1, Nano Banana 3"
    },
    {
      name: { en: "Video", vi: "Video" }, on: 14, total: 23,
      enabled: "FLUX 3.1 Video / Edit / Upscale, Hailuo 3 / Max, HappyWan / Prime, HeyGen Avatar 6 Turbo / Video 1, Seedance 2.0 / 2.5 Flash, Veo 3.1 Lite, Wan 3.0 / Prime",
      disabled: "Gemini Omni 1.2 Flash, Hailuo 3 Vita Dream, HeyGen Avatar 6, Kling v3.0 Pro, Muse Video 2, Seedance 2.5/2.6, Veo 3.1 / Fast"
    },
    {
      name: { en: "Speech (TTS)", vi: "Giọng đọc (TTS)" }, on: 10, total: 10,
      enabled: "Eleven v4 / Turbo, Fish Audio Drama 3 / S3 Pro, Gemini 3.8 Flash / Flash Lite TTS, Qwen Audio 3.1 TTS Next / Plus, Seed Audio 1.0 / 1.5",
      disabled: ""
    },
    {
      name: { en: "Music", vi: "Âm nhạc" }, on: 3, total: 3,
      enabled: "Lyria 3 Clip, Lyria 3 Pro, Lyria 4",
      disabled: ""
    },
    {
      name: { en: "Transcription (STT)", vi: "Chép lời (STT)" }, on: 3, total: 3,
      enabled: "ElevenLabs Scribe v2, MAI-Transcribe 2.5, Whisper Large V3",
      disabled: ""
    }
  ]
};
