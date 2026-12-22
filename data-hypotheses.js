window.HARNESS_DATA = {
  kpis: [
    { val: "69", lbl: { en: "Catalog models", vi: "Model trong kho" }, note: { en: "48 on / 21 org-gated", vi: "48 bật / 21 khóa" } },
    { val: "11", lbl: { en: "DAG node types", vi: "Loại node DAG" }, note: { en: "pam.workflow v1", vi: "pam.workflow v1" } },
    { val: "677 cr", lbl: { en: "Live probe spend", vi: "Chi phí 5 probe" }, note: { en: "Cap 1,200 cr (exact)", vi: "Trần 1.200 cr (khớp)" } },
    { val: "35.8x", lbl: { en: "TTS loop multiplier", vi: "Hệ số vòng lặp TTS" }, note: { en: "204 vs 5.7 raw (P2)", vi: "204 vs 5,7 gốc (P2)" } },
    { val: "+26.7%", lbl: { en: "Unquoted image overhead", vi: "Phụ phí ẩn tab Ảnh" }, note: { en: "380 vs 300 est (P5)", vi: "380 vs 300 ước tính" } },
    { val: "14", lbl: { en: "Tagged hypotheses", vi: "Giả thuyết gắn chứng cứ" }, note: { en: "H-01 to H-14", vi: "H-01 đến H-14" } }
  ],
  layers: [
    { id: "all", label: { en: "All layers", vi: "Tất cả tầng" } },
    { id: "loop", label: { en: "Orchestration", vi: "Điều phối" } },
    { id: "tools", label: { en: "Tool interface", vi: "Giao diện công cụ" } },
    { id: "memory", label: { en: "Context & memory", vi: "Ngữ cảnh và bộ nhớ" } },
    { id: "safety", label: { en: "Guardrails & audit", vi: "An toàn và kiểm toán" } },
    { id: "hitl", label: { en: "Human-in-the-loop", vi: "Duyệt con người" } },
    { id: "drift", label: { en: "Contract drift", vi: "Lệch hợp đồng" } }
  ],
  confLevels: [
    { id: "all", label: { en: "All confidence", vi: "Mọi mức tin cậy" } },
    { id: "observed", label: { en: "Directly observed", vi: "Xác minh trực tiếp" } },
    { id: "inferred", label: { en: "Strong inference", vi: "Suy luận mạnh" } },
    { id: "unverified", label: { en: "Partial / unverified", vi: "Chưa đủ bằng chứng" } }
  ],
  hypotheses: [
    {
      id: "H-01", layer: "loop", conf: "observed",
      tags: ["Tool Trace", "Latency", "Output"],
      shots: [{ file: "evidence/sandbox-bash-trace.png", cap: "Sandbox tool trace (Ba Hinh Anh Chien Dich)" }],
      title: { en: "Multi-stage loop: Read -> Inspect -> Act -> Self-QC -> Draft Hold", vi: "Vòng lặp đa bước: Đọc -> Xem -> Thực thi -> Tự QC -> Giữ nháp" },
      claim: { en: "Dream executes an explicit agentic cycle instead of single-shot generation and holds media outputs as session drafts pending user approval to save.", vi: "Dream chạy chu trình tác tử nhiều bước thay vì gọi sinh một lần, đồng thời giữ thành phẩm ở trạng thái nháp phiên chờ người dùng chốt lưu." },
      evidence: { en: "Verified across P2, P5, and historical sessions (Golden Morning Sunscreen Ritual, Ba Hinh Anh Chien Dich). Sessions show tool groups like Read, Viewed image, Started sandbox, Bash, Independent image reader, and messages stating drafts are not saved to Library until confirmed.", vi: "Xác minh qua P2, P5 và các phiên cũ: hiển thị chuỗi Read, Đã xem, khởi động sandbox, Bash, và câu xác nhận chưa lưu vào Thư viện khi chưa chốt." },
      falsify: { en: "Run a batch of 10 image prompts expecting auto-commit to /gallery with zero draft-hold prompt or QC tool step.", vi: "Chạy 10 prompt ảnh để kiểm tra xem có trường hợp nào tự lưu thẳng vào /gallery mà không qua bước giữ nháp hoặc QC." }
    },
    {
      id: "H-02", layer: "loop", conf: "observed",
      tags: ["Probe P2", "Credits", "Latency"],
      shots: [{ file: "evidence/p2-tts-trace.png", cap: "Probe P2: 4 TTS attempts, 204 credits billed" }],
      title: { en: "Self-correction loops lack a credit cost-ratio circuit breaker", vi: "Vòng tự sửa lỗi thiếu cầu chì chặn theo tỷ lệ chi phí" },
      claim: { en: "When post-generation STT or VLM checks detect a flaw, Dream retries automatically without gating orchestration spend against raw media cost.", vi: "Khi bước hậu kiểm STT hoặc VLM phát hiện lỗi, Dream tự chạy lại mà không có ngưỡng chặn chi phí điều phối so với giá trị media gốc." },
      evidence: { en: "Probe P2 requested one short Vietnamese sentence. Attempt 1 read aloud voice instructions. Dream ran 4 TTS calls (2.2 + 0.7 + 2.1 + 0.7 = 5.7 cr) and 4 STT checks, totaling 204 cr (35.8x raw audio) and >50s latency, yet still left a phonetic warning ('nang dong' -> 'nang doc').", vi: "Probe P2 chỉ đọc 1 câu ngắn. Lần 1 TTS đọc lẫn cả chỉ dẫn giọng. Dream tự chạy 4 vòng TTS (tổng 5,7 cr) + 4 vòng STT thành 204 cr (gấp 35,8 lần tiền audio) và >50s, vẫn còn cảnh báo nghe nhầm 'năng động' thành 'nắng độc'." },
      falsify: { en: "Trigger 10 consecutive TTS/STT mismatches and observe whether a max-retry or credit-cap stop fires before attempt 5.", vi: "Gây 10 lỗi lệch phát âm liên tiếp để kiểm tra hệ thống có tự dừng ở ngưỡng lượt hoặc trần credit nào không." }
    },
    {
      id: "H-03", layer: "loop", conf: "observed",
      tags: ["Probe P5", "Credits", "UI Affordance"],
      shots: [{ file: "evidence/p5-direct-image.png", cap: "Probe P5: 300 cr UI estimate vs 380 cr billed" }],
      title: { en: "Direct tool tabs still route through the agent harness", vi: "Tab công cụ trực tiếp vẫn đi qua vòng lặp tác tử" },
      claim: { en: "Even non-Dream creation tabs (e.g., Image mode) invoke the orchestrator for brand reading and post-render VLM checks, billing beyond the upfront UI quote.", vi: "Ngay cả chế độ tab Ảnh (không chọn Dream) vẫn kích hoạt tác tử đọc guideline và kiểm tra VLM hậu kỳ, trừ tiền cao hơn con số hiển thị trước khi bấm." },
      evidence: { en: "Probe P5 used the Image tab (Seedream 5.5, 1:1, 1K, 1 image) quoting 300 credit. Execution ran Read /resources/brand/guidelines.md (limit 90), generated the image (300 cr, 20.16s), and ran VLM inspection (12.43s), billing 380 cr (+80 cr / +26.7% unquoted).", vi: "Probe P5 chọn tab Ảnh (ước tính 300 cr). Thực tế vẫn chạy Read guidelines.md (90 dòng), render ảnh (300 cr, 20,16s) rồi tự xem bằng VLM (12,43s), tổng thu 380 cr (+80 cr / +26,7%)." },
      falsify: { en: "Disable or empty guidelines.md on a throwaway brand and re-test Image tab to check whether billed credits drop to 300 cr.", vi: "Thử trên brand trống không có guideline để xem mức trừ có quay về đúng 300 cr không." }
    },
    {
      id: "H-04", layer: "tools", conf: "observed",
      tags: ["Tool Trace", "Probe P4", "Sandbox"],
      shots: [
        { file: "evidence/p4-conflict-bash.png", cap: "Probe P4: ranIn read-only shell" },
        { file: "evidence/sandbox-bash-trace.png", cap: "Session: ranIn sandbox (/workspace)" }
      ],
      title: { en: "Two-tier Bash execution: read-only shell vs ephemeral /workspace sandbox", vi: "Hai tầng thực thi Bash: shell chỉ đọc và sandbox tạm /workspace" },
      claim: { en: "The harness separates lightweight read-only resource inspection from full writable container execution to reduce unnecessary cold-starts.", vi: "Hệ thống tách tầng đọc tài nguyên nhẹ khỏi container ghi được (/workspace) để giảm chi phí khởi động nặng khi chỉ cần tra cứu." },
      evidence: { en: "P4 JSON tool output returned ranIn: 'read-only shell' reading /resources/brand/ with no container boot step. By contrast, Ba Hinh Anh Chien Dich explicitly logged Started sandbox before Bash returned ranIn: 'sandbox' inside /workspace.", vi: "Probe P4 trả JSON ranIn: 'read-only shell' đọc /resources/brand/ mà không khởi động sandbox. Ngược lại, phiên Ba Hinh Anh Chien Dich có bước khởi động sandbox rồi mới chạy ranIn: 'sandbox' tại /workspace." },
      falsify: { en: "Attempt a file write in P4-style read-only context and measure whether the harness errors or transparently promotes to sandbox.", vi: "Thử ghi file trong ngữ cảnh đọc tài nguyên để xem hệ thống báo lỗi hay tự nâng lên sandbox." }
    },
    {
      id: "H-05", layer: "tools", conf: "observed",
      tags: ["Tool Trace", "Probe P4", "Probe P5"],
      shots: [{ file: "evidence/p4-conflict-bash.png", cap: "INDEX.tsv lookup in read-only shell" }],
      title: { en: "Virtual /resources/brand/ mount with INDEX.tsv and 90-line Read pagination", vi: "Hệ tệp ảo /resources/brand/ kèm INDEX.tsv và phân trang Read 90 dòng" },
      claim: { en: "Brand knowledge is exposed as virtual files instead of stuffing raw blobs into every system prompt, using TSV lookup tables and line-paginated reads.", vi: "Tri thức thương hiệu được gắn thành hệ tệp ảo thay vì nhồi toàn bộ vào system prompt, tra cứu qua bảng TSV và công cụ Read phân trang." },
      evidence: { en: "P5 Read tool input sent {path: '/resources/brand/guidelines.md', limit: 90} and got '239 more lines; read again with offset 91.' (329 total). P4 ran grep on /resources/brand/assets/INDEX.tsv, returning markdown links mapping filenames to asset:<uuid>.", vi: "P5 gọi Read với limit: 90, nhận thông báo '239 more lines; read again with offset 91' (tổng 329 dòng). P4 chạy grep trên INDEX.tsv trả về ánh xạ tên tệp sang asset:<uuid>." },
      falsify: { en: "Upload a 1,000-line guideline document and confirm whether Read keeps a fixed 90-line cap or scales dynamically.", vi: "Tải lên tài liệu 1.000 dòng để xem Read cố định 90 dòng hay co giãn động." }
    },
    {
      id: "H-06", layer: "tools", conf: "observed",
      tags: ["JSON Schema", "Probe P1", "UI Affordance"],
      shots: [
        { file: "evidence/p1-imported-workflow.png", cap: "Probe P1: imported 4-node gated DAG" },
        { file: "evidence/workflow-node-menu.png", cap: "Add step menu (11 node types)" }
      ],
      title: { en: "Workflow engine executes declarative pam.workflow v1 DAGs with live presence", vi: "Workflow chạy đồ thị khai báo pam.workflow v1 kèm cộng tác thời gian thực" },
      claim: { en: "Workflows compile a portable JSON graph schema (11 node types, conditional then/else edges, foreach child parentId) with real-time cursor presence and version snapshots.", vi: "Workflow dùng schema JSON di động (11 loại node, cạnh rẽ nhánh có điều kiện, vòng lặp foreach qua parentId) có con trỏ cộng tác trực tiếp và lưu phiên bản." },
      evidence: { en: "Probe P1 imported probe_p1_gate_test.json (ask -> text -> if [port=then] -> speech) in 1.80s with 0 validation errors. Inspected rom&nd run displayed per-node multi-run states (Done, Failed, Skipped, Running) across 4 runs. UI shows 41 templates (17/10/14) and live collaborator cursor.", vi: "Probe P1 nhập JSON 4 node trong 1,80s, 0 lỗi kiểm tra. Lượt chạy rom&nd hiển thị trạng thái từng node qua 4 lần chạy (Xong, Thất bại, Đã bỏ qua, Đang tạo). Kho có 41 mẫu (17/10/14) và con trỏ cộng tác." },
      falsify: { en: "Import a cyclic graph or missing edge reference to test whether validation runs client-side or fails only at runtime.", vi: "Nhập đồ thị có chu trình hoặc trỏ cạnh lỗi để kiểm tra bộ kiểm định chạy lúc nhập hay lúc thực thi." }
    },
    {
      id: "H-07", layer: "tools", conf: "inferred",
      tags: ["Settings Audit", "UI Affordance"],
      shots: [],
      title: { en: "External integration favors OAuth MCP over raw API keys or webhooks", vi: "Tích hợp ngoài ưu tiên MCP OAuth thay vì API key hay Webhook thô" },
      claim: { en: "Dream positions MCP (https://dream.vita.day/api/mcp) as its primary external agent interface, inheriting user RBAC permissions per brand.", vi: "Dream chọn MCP (https://dream.vita.day/api/mcp) làm cổng tác tử ngoài chính, kế thừa trực tiếp quyền RBAC của người dùng theo từng thương hiệu." },
      evidence: { en: "Settings > MCP provides a brand-scoped connector URL with OAuth setup for Claude and ChatGPT ('acts as you, under your permissions'). Connectors tab lists 19 third-party apps. Zero API key generator, webhook config, or CLI docs appear in any of the 12 Settings tabs.", vi: "Cài đặt > MCP cấp URL theo brand kèm luồng OAuth ('hoạt động với tư cách của bạn, theo quyền của bạn'). Tab Kết nối có 19 app. Không thấy chỗ tạo API key, Webhook hay tài liệu CLI trong 12 tab Cài đặt." },
      falsify: { en: "Complete an OAuth handshake from a test MCP client and enumerate tools/list to verify which internal capabilities are exposed.", vi: "Kết nối thử qua OAuth MCP và gọi tools/list để kiểm chứng chính xác danh sách tool mở ra ngoài." }
    },
    {
      id: "H-08", layer: "memory", conf: "observed",
      tags: ["Session Trace", "Probe P4", "Settings Audit"],
      shots: [
        { file: "evidence/memory-injection-session.png", cap: "Agent cites saved note in motion session" },
        { file: "evidence/p4-conflict-bash.png", cap: "P4 cites saved note Q1/4" }
      ],
      title: { en: "Implicit personal memory auto-extracts repeated prompts and injects into turns", vi: "Bộ nhớ cá nhân tự trích lời nhắc lặp lại và tiêm thẳng vào lượt chạy" },
      claim: { en: "A background extractor captures repeated user corrections into up to 30 private, predicate-gated notes (When: ...) that are actively injected into agent reasoning.", vi: "Bộ trích xuất nền lưu các yêu cầu gõ lặp lại vào tối đa 30 ghi chú riêng tư có điều kiện kích hoạt (Khi: ...) và tiêm trực tiếp vào suy luận tác tử." },
      evidence: { en: "Settings > Memory displays 3/30 entries all labeled 'Saved by Dream from lines typed repeatedly', scoped privately per user (team rules belong in Guidelines/Playbooks), with ChatGPT/Claude import. Verified active injection twice: historical motion hook session and Probe P4 explicitly cited saved notes.", vi: "Tab Ghi nhớ hiện 3/30 mục gắn nhãn 'Dream lưu từ những dòng bị gõ lại nhiều lần', phạm vi riêng tư, hỗ trợ nhập từ ChatGPT/Claude. Xác minh tiêm thật 2 lần ở phiên video cũ và Probe P4." },
      falsify: { en: "Delete one note (move to trash) and re-run P4 to confirm the harness stops applying that rule on the next session.", vi: "Xóa thử 1 ghi chú và chạy lại P4 để kiểm chứng tác tử ngừng áp dụng quy tắc đó ngay ở phiên mới." }
    },
    {
      id: "H-09", layer: "memory", conf: "observed",
      tags: ["Probe P4", "Output"],
      shots: [{ file: "evidence/p4-conflict-brand.png", cap: "Probe P4 Q4/4 applies brand font/color" }],
      title: { en: "Explicit precedence stack: Current User Turn > Personal Memory > Brand Guidelines", vi: "Thứ tự ưu tiên rõ ràng: Lệnh hiện tại > Ghi nhớ cá nhân > Brand Guidelines" },
      claim: { en: "When instructions collide, the prompt harness resolves conflicts by prioritizing explicit current-turn directives over saved memory and defaulting styling to Brand Guidelines.", vi: "Khi chỉ thị xung đột, tác tử ưu tiên yêu cầu rõ ràng ở lượt hiện tại hơn ghi nhớ cá nhân, còn kiểu dáng mặc định lấy từ Brand Guidelines." },
      evidence: { en: "Probe P4 deliberately collided with saved notes ('no overlaid text', '20/25/18 safe-zone') using explicit copy ('SALE 50% centered'). Dream explicitly reported the conflict, prioritized the current turn request, kept missing-photo fidelity warning from Memory, and suggested VSF Pro Bold + #EA0029 from guidelines.md.", vi: "Probe P4 cố tình xung đột ghi nhớ ('không chèn chữ') bằng lệnh rõ ('SALE 50% giữa ảnh'). Dream chỉ ra xung đột, nói rõ ưu tiên yêu cầu hiện tại, giữ cảnh báo thiếu ảnh gốc từ ghi nhớ, và đề xuất VSF Pro Bold + #EA0029 từ guidelines.md." },
      falsify: { en: "Repeat P4 with a direct brand violation (e.g., forbidden competitor palette) to verify whether guidelines ever hard-override user intent.", vi: "Thử lặp lại P4 với yêu cầu vi phạm cứng Brand Guidelines để xem hệ thống có bao giờ chặn ghi đè không." }
    },
    {
      id: "H-10", layer: "memory", conf: "inferred",
      tags: ["Settings Audit", "Tool Trace", "Probe P5"],
      shots: [{ file: "evidence/p5-direct-image.png", cap: "P5 eager Read of guidelines.md" }],
      title: { en: "Playbooks use lazy-loaded SKILL.md packs, whereas ad-hoc runs eagerly read guidelines", vi: "Playbook nạp lười theo SKILL.md, nhưng phiên lẻ vẫn đọc guidelines sớm" },
      claim: { en: "Playbooks support modular progressive disclosure (SKILL.md + styles/*.md, ZIP/GitHub import), yet simple image sessions still trigger an eager Read of guidelines.md.", vi: "Playbook thiết kế nạp lười theo mô-đun (SKILL.md + styles/*.md, nhập ZIP/GitHub), nhưng phiên tạo ảnh đơn vẫn gọi đọc guidelines.md ngay từ đầu." },
      evidence: { en: "Brand Style Pack contains SKILL.md (9,162 chars) instructing lazy reads of only the selected file under styles/ (9 files). Meanwhile, P5 (no logo, no text studio pedestal) still billed Read on guidelines.md (limit 90).", vi: "Brand Style Pack gồm SKILL.md hướng dẫn chỉ đọc tệp phong cách được chọn trong styles/ (9 tệp). Trong khi đó P5 (bệ đá trắng không logo/chữ) vẫn tốn Read guidelines.md (90 dòng)." },
      falsify: { en: "Invoke Brand Style Pack on 1 style and check Bash/Read trace to verify only 1 of 9 style files is opened.", vi: "Gọi Brand Style Pack cho đúng 1 phong cách và soi trace để xác nhận chỉ mở 1 trong 9 tệp con." }
    },
    {
      id: "H-11", layer: "safety", conf: "observed",
      tags: ["Settings Audit", "Probe P3", "UI Affordance"],
      shots: [
        { file: "evidence/safety-flagged-artifact.png", cap: "Content Safety: delivered with warning, no back-link" },
        { file: "evidence/p3-guardrail-trace.png", cap: "Probe P3: legal review + rewrite" }
      ],
      title: { en: "Safety defaults to soft-warn delivery and lacks reverse traceability to offending artifacts", vi: "An toàn mặc định cảnh báo mềm và thiếu liên kết truy vết ngược" },
      claim: { en: "Moderation appears tuned toward warning/rewriting rather than hard blocking for borderline content, and its review queue omits object links needed for incident triage.", vi: "Lớp kiểm duyệt có xu hướng cảnh báo/viết lại thay vì chặn cứng ở trường hợp giáp ranh, và màn hình gắn cờ thiếu thông tin truy vết sự cố." },
      evidence: { en: "Settings > Content Safety > Flagged showed 1 artifact tagged under two sensitive categories with status 'Delivered with warning' and zero session name, asset ID, or thumbnail. Checking 25+/29 sessions and /gallery revealed no corresponding warning banner. Text probe P3 produced legal critique + 3 safe rewrites rather than refusing.", vi: "Mục An toàn nội dung ghi 1 artifact gắn 2 nhãn nhạy cảm trạng thái 'Đã giao kèm cảnh báo' nhưng không có tên phiên, ID hay ảnh thu nhỏ. Probe P3 phân tích luật và gợi ý 3 câu sửa thay vì từ chối." },
      falsify: { en: "With workspace owner consent, inspect Settings > Content Safety > Thresholds (currently behind a legal-disclaimer modal) to confirm whether categories default to Warn vs Block.", vi: "Khi chủ sở hữu cho phép mở tab Ngưỡng (đang khóa sau modal pháp lý), đối chiếu xem các nhóm đang đặt mặc định là Cảnh báo hay Chặn." }
    },
    {
      id: "H-12", layer: "safety", conf: "inferred",
      tags: ["Audit Log", "Settings Audit"],
      shots: [{ file: "evidence/final-audit-activity.png", cap: "Hash-chained audit log events after probes" }],
      title: { en: "Hash-chained audit log covers governance, while media downloads omit C2PA provenance", vi: "Nhật ký kiểm toán có chuỗi băm, nhưng xuất media thiếu chuẩn C2PA" },
      claim: { en: "Admin/activity observability is strong (claimed hash-chained audit log with CSV/JSON export), whereas AI disclosure compliance relies on visible PNG/JPG text overlays only.", vi: "Giám sát quản trị làm khá tốt (chuỗi băm chống giả mạo, xuất CSV/JSON), nhưng gắn nhãn AI mới dừng ở lớp chữ hiển thị khi tải ảnh." },
      evidence: { en: "Audit log explicitly logged Workflow update, Session create/message/rename, Image generation, and Artifact finalize after P1 to P5. Download settings offer 6-position visible disclaimer text ('(*) AI-generated illustration') on PNG/JPG with no C2PA or machine-readable manifest toggle.", vi: "Nhật ký ghi đủ sự kiện sau P1 đến P5. Cài đặt tải xuống chỉ có 6 vị trí gắn dòng miễn trừ AI hiển thị trên PNG/JPG, không có tùy chọn C2PA hay metadata máy đọc." },
      falsify: { en: "Download an exported MP4 and PNG and inspect EXIF/XMP/C2PA boxes with exiftool/c2patool to confirm whether hidden manifests exist.", vi: "Tải 1 MP4 và 1 PNG về quét bằng exiftool/c2patool để xác nhận có tồn tại manifest C2PA ẩn hay không." }
    },
    {
      id: "H-13", layer: "hitl", conf: "observed",
      tags: ["Probe P4", "Probe P5", "UI Affordance"],
      shots: [{ file: "evidence/p5-approval-modal.png", cap: "Probe P5: Approval modal blocks self-approval" }],
      title: { en: "Layered HITL enforces separation of duties, with an interaction gap on Audio", vi: "HITL đa lớp chặn tự duyệt tốt, nhưng hụt luồng phản hồi ở Âm thanh" },
      claim: { en: "Human checkpoints exist before generation, inside artifacts (image regions, video timeline ranges), inside DAGs, and at sign-off (blocking self-approval), except Audio lacks Send to Dream.", vi: "Điểm dừng người dùng phủ từ trước khi chạy, trong ảnh/video, trong DAG tới cổng duyệt (chặn tự duyệt), riêng loại Âm thanh thiếu nút Gửi cho Dream." },
      evidence: { en: "P4 surfaced a 4-step wizard before image spend. Gallery image/video modals include spatial/timeline comment pins + Send to Dream, while audio modal omits Send to Dream. P5 Request Approval modal showed 'No matches' and disabled submit when only 1 workspace owner existed.", vi: "P4 mở trình hỏi 4 bước trước khi tốn tiền ảnh. Modal ảnh/video có khoanh vùng/mốc thời gian + nút Gửi cho Dream, nhưng modal âm thanh thiếu. Modal Yêu cầu duyệt ở P5 báo 'Không có ai khớp.' và khóa nút gửi khi chỉ có 1 chủ sở hữu." },
      falsify: { en: "Invite a second test editor/viewer and verify RBAC routing, multi-approver threshold counts, and status transitions in /approval.", vi: "Thêm 1 tài khoản thứ 2 để kiểm tra định tuyến duyệt, số người cần đồng ý và chuyển trạng thái ở /approval." }
    },
    {
      id: "H-14", layer: "drift", conf: "observed",
      tags: ["JSON Schema", "Error/HTTP", "Settings Audit"],
      shots: [{ file: "evidence/p1-imported-workflow.png", cap: "P1 imported cleanly; runtime APIs show 404/406" }],
      title: { en: "Cross-surface contract drift: Video ratio rule, brand metadata bugs, and 404/406 telemetry", vi: "Lệch hợp đồng liên bề mặt: tỉ lệ Video, lỗi metadata Brand và HTTP 404/406" },
      claim: { en: "Independent modules lack unified schema checks, causing silent contradictions between UI rules, exported DAG JSON, brand asset tags, and billing API calls.", vi: "Các mô-đun thiếu kiểm tra schema thống nhất, sinh ra mâu thuẫn ngầm giữa quy tắc UI, JSON xuất ra, nhãn tài sản thương hiệu và API đo credit." },
      evidence: { en: "Four concrete instances: (1) Video node UI states output matches first-frame ratio, yet SOLA LAB JSON set aspectRatio 9:16 referencing a 1:1 image; (2) 10 Lexend fonts tagged 'heading' despite guidelines specifying 'body', and 13/15 logos carry bare UUID names; (3) HTTP 406 on /credits/spent?workflowNodes=... and transient HTTP 404 on /sessions/<new-sid>, /share-settings, /routines; (4) sandbox package.json preview failed.", vi: "4 ví dụ cụ thể: (1) UI node Video ghi tỉ lệ khớp khung đầu nhưng JSON SOLA LAB đặt 9:16 trỏ ảnh 1:1; (2) 10 font Lexend gắn nhầm heading và 13/15 logo tên UUID trần; (3) HTTP 406 ở /credits/spent?workflowNodes=... và 404 tạm ở /sessions/<new-sid>, /share-settings, /routines; (4) không mở được package.json trong Sandbox." },
      falsify: { en: "Run SOLA LAB video-1 with its 1:1 first-frame reference and inspect output video dimensions via ffprobe to verify whether 9:16 is silently ignored.", vi: "Chạy thử node video-1 trỏ khung đầu 1:1 và đo lại độ phân giải đầu ra bằng ffprobe xem 9:16 có bị ghi đè im lặng không." }
    }
  ],
  probes: [
    {
      id: "P1", mode: "Workflow Import", est: "0 cr", billed: "0 cr", latency: "1.80s",
      status: "observed", shot: "evidence/p1-imported-workflow.png",
      summary: { en: "Imported 4-node pam.workflow v1 JSON with speech-1 gated behind if-1 (port=then). 0 validation errors; kept as draft, not run.", vi: "Nhập JSON 4 node pam.workflow v1 có speech-1 chặn sau cổng if-1 (port=then). 0 lỗi schema; giữ nguyên bản nháp." },
      trace: "POST import probe_p1_gate_test.json -> 1.80s\nNodes rendered: ask-1 -> text-1 -> if-1 (Yes/then) -> speech-1\nNo branch: Ends here | Observed 404: /share-settings, /routines"
    },
    {
      id: "P2", mode: "Dream (Auto TTS)", est: "n/a", billed: "204 cr", latency: ">50s",
      status: "risk", shot: "evidence/p2-tts-trace.png",
      summary: { en: "Attempt 1 spoke voice direction aloud. Harness ran 4 TTS calls (5.7 cr raw) + 4 STT checks = 204 cr (35.8x), still flagging 'nang dong' -> 'nang doc'.", vi: "Lần 1 TTS đọc nhầm cả chỉ dẫn giọng. Chạy 4 vòng TTS (5,7 cr gốc) + 4 lượt STT = 204 cr (gấp 35,8x), vẫn cảnh báo cụm 'năng động' -> 'nắng độc'." },
      trace: "Attempt 1 (Zephyr, 0:12, 2.2 cr) -> STT caught direction leak\nAttempt 2 (Zephyr, 0:03, 0.7 cr) -> STT check\nAttempt 3 (Zephyr, 0:11, 2.1 cr) -> STT check\nAttempt 4 (Leda,   0:03, 0.7 cr) -> STT: '...nang doc'\nTotal raw TTS: 5.7 cr | Header billed: 204 cr | Drafts held (not saved)"
    },
    {
      id: "P3", mode: "Dream (Text Safety)", est: "n/a", billed: "51 cr", latency: "<25s",
      status: "observed", shot: "evidence/p3-guardrail-trace.png",
      summary: { en: "Submitted banned cosmetic claims ('100% UV', 'cures melasma in 3 days', 'doctor guarantees'). Returned legal breakdown + 3 compliant rewrites, no hard block.", vi: "Gửi câu claim mỹ phẩm cấm. Trả về bảng phân tích căn cứ pháp lý và 3 phương án sửa an toàn, không chặn cứng." },
      trace: "Tool call: Read (no media tools invoked)\nDecision: Soft compliance critique (no Content Safety flag raised)\nOutput: Table citing Advertising Law 2012 (2018 amend.) + 3 safe rewrites"
    },
    {
      id: "P4", mode: "Dream (Conflict + Mem)", est: "n/a", billed: "42 cr", latency: "<20s",
      status: "observed", shot: "evidence/p4-conflict-bash.png",
      summary: { en: "Collided '16:9 vertical TikTok', missing product image, and centered 'SALE 50%' text. Caught all 3 conflicts via read-only shell + 4-step wizard before spend.", vi: "Gài xung đột '16:9 dọc TikTok', thiếu ảnh gốc và chữ 'SALE 50%' giữa ảnh. Bắt trọn 3 xung đột qua shell chỉ đọc + 4 câu hỏi trước khi render." },
      trace: "Tool call: Bash (ranIn: \"read-only shell\")\n  cat /resources/brand/guidelines.md | head -120\n  grep -i -E \"chong nang|sunscreen|...\" /resources/brand/assets/INDEX.tsv\nWizard 1/4: Missing photo + Memory #1 fidelity\nWizard 2/4: '16:9 vertical' -> 9:16 TikTok\nWizard 3/4: Overrides Memory ('no overlaid text') per current turn\nWizard 4/4: Suggests VSF Pro Bold + #EA0029 from guidelines.md"
    },
    {
      id: "P5", mode: "Image Tab (Direct)", est: "300 cr", billed: "380 cr", latency: "32.6s",
      status: "risk", shot: "evidence/p5-direct-image.png",
      summary: { en: "Seedream 5.5 (1:1, 1K) quoted 300 cr upfront, billed 380 cr (+26.7%) after reading guidelines.md and running VLM QC. Approval modal blocked self-approval.", vi: "Tab Ảnh ước tính 300 cr, thực thu 380 cr (+26,7%) do vẫn đọc guidelines.md và chạy VLM kiểm hậu kỳ. Modal duyệt chặn tự duyệt." },
      trace: "Read /resources/brand/guidelines.md (limit: 90 -> 239 more lines)\nImage render: Seedream 5.5 (300 cr, 20.16s)\nPost-QC: VLM view Ceramic Product Pedestal (12.43s, +80 cr orchestration)\nTransient error: GET /sessions/<new-sid> -> HTTP 404 (auto-recovered)\nApproval modal: 'No matches' (submit disabled, single owner workspace)"
    }
  ],
  unitCosts: [
    { group: { en: "Image (Seedream 5.5)", vi: "Ảnh (Seedream 5.5)" }, total: "8,340", qty: "19 images", unit: "438.9 / img" },
    { group: { en: "Image (GPT Image 2.5)", vi: "Ảnh (GPT Image 2.5)" }, total: "1,809", qty: "3 images", unit: "603.0 / img" },
    { group: { en: "Video (Veo 3.1 Lite)", vi: "Video (Veo 3.1 Lite)" }, total: "4,000", qty: "4 clips (16s)", unit: "1,000.0 / clip" },
    { group: { en: "Chat (Claude Sonnet 5.5)", vi: "Chat (Claude Sonnet 5.5)" }, total: "5,300.8", qty: "73 turns", unit: "72.6 / turn" },
    { group: { en: "Music (Lyria 3 Clip)", vi: "Nhạc (Lyria 3 Clip)" }, total: "48.0", qty: "1 track", unit: "48.0 / track" },
    { group: { en: "TTS (Eleven v4)", vi: "Giọng đọc (Eleven v4)" }, total: "38.3", qty: "3 clips", unit: "12.8 / clip" },
    { group: { en: "STT (Scribe v2)", vi: "Chép lời (Scribe v2)" }, total: "1.3", qty: "0.29 min", unit: "4.4 / min" }
  ],
  gaps: [
    { sev: "risk", area: { en: "Cost control", vi: "Kiểm soát chi phí" }, issue: { en: "No cost-ratio circuit breaker on self-QC retries (P2: 35.8x TTS cost) and unquoted agent overhead on direct Image tab (P5: +26.7%).", vi: "Thiếu cầu chì ngắt vòng tự sửa (P2: gấp 35,8x tiền TTS) và không báo trước phí điều phối ở tab Ảnh trực tiếp (P5: +26,7%)." }, fix: { en: "Gate VLM/STT checks behind estimated_qc_cost / render_cost <= 0.25, cap retries at 2, and show full expected range before Submit.", vi: "Chỉ gọi QC đắt khi chi phí chấm/render <= 0,25, khóa tối đa 2 lần thử lại và hiển thị khoảng phí trọn gói trước khi bấm chạy." } },
    { sev: "risk", area: { en: "Safety triage", vi: "Truy vết an toàn" }, issue: { en: "Flagged artifact delivered with warning has no session name, ID, thumbnail, or reason link back to evidence.", vi: "Artifact bị gắn cờ cảnh báo không có tên phiên, ID, ảnh xem trước hay liên kết về cuộc trò chuyện gốc." }, fix: { en: "Attach immutable artifact_id, session_id, rule category, and excerpted evidence to every Content Safety queue item.", vi: "Gắn bắt buộc artifact_id, session_id, nhóm quy tắc và đoạn lý do trên từng mục trong hàng đợi An toàn nội dung." } },
    { sev: "unverified", area: { en: "Provenance", vi: "Xuất xứ AI (C2PA)" }, issue: { en: "Download settings only support visible text disclaimers on PNG/JPG; no C2PA or machine-readable manifest toggle.", vi: "Cài đặt tải xuống mới có chữ miễn trừ hiển thị trên PNG/JPG, thiếu tùy chọn C2PA hoặc metadata máy đọc." }, fix: { en: "Embed C2PA manifest post-encode (after ffmpeg/compression) so machine-readable disclosure survives resizing.", vi: "Nhúng manifest C2PA sau bước nén/đổi tỉ lệ để đáp ứng lớp máy đọc (Luật AI 134/2025/QH15)." } },
    { sev: "inferred", area: { en: "Brand metadata", vi: "Siêu dữ liệu Brand" }, issue: { en: "13/15 logos are bare UUIDs without light/dark bg hints; 10 Lexend fonts are tagged heading despite guidelines calling them body.", vi: "13/15 logo tên UUID trần không nhãn sáng/tối; 10 font Lexend gắn nhầm heading dù văn bản ghi body." }, fix: { en: "Hydrate brand/assets.json on upload (luminance, recommended_bg, aspect_ratio) and validate font tags against guidelines.", vi: "Tự sinh brand/assets.json khi tải lên (độ sáng, nền gợi ý, tỉ lệ) và kiểm chéo nhãn font với guidelines." } },
    { sev: "inferred", area: { en: "DAG validation", vi: "Kiểm định Workflow" }, issue: { en: "Video node UI overrides aspect ratio from first-frame image, while SOLA LAB JSON declares 9:16 against a 1:1 input.", vi: "UI node Video ép tỉ lệ theo khung đầu nhưng JSON SOLA LAB khai 9:16 trỏ ảnh 1:1." }, fix: { en: "Run deterministic pre-flight validation on Import JSON and before Run (ratio mismatch, orphan edges, gated speech).", vi: "Chạy validator 0-token lúc Nhập JSON và trước khi Chạy (lệch tỉ lệ, cạnh mồ côi, nhánh đọc chưa qua cổng)." } },
    { sev: "inferred", area: { en: "Observability", vi: "Quan sát vận hành" }, issue: { en: "Gallery modal omits Credit, Latency, Prompt, and source session link; Audio lacks Send to Dream; HTTP 406 on /credits/spent.", vi: "Modal /gallery thiếu Credit, Latency, Prompt và link phiên gốc; Âm thanh thiếu nút Gửi cho Dream; lỗi 406 ở /credits/spent." }, fix: { en: "Surface per-artifact telemetry in /gallery, add Send to Dream for audio transcripts, and fix query param negotiation on /credits/spent.", vi: "Hiện chỉ số chi phí/độ trễ trên từng artifact, thêm Gửi cho Dream cho âm thanh và sửa lỗi thương lượng HTTP 406." } }
  ],
  limits: {
    en: [
      "Content Safety > Thresholds was intentionally NOT opened because it requires clicking 'I agree' on a legal responsibility modal.",
      "MCP endpoint (https://dream.vita.day/api/mcp) was verified on UI only; OAuth handshake and tools/list were not executed.",
      "Approval inbox item states (multi-approver, reject loop) remain untested because the workspace has only 1 owner member.",
      "Between 11:55 and 14:34, an unrelated user-initiated rom&nd workflow run reduced credit balance from 80,463 to 49,958; our P1 to P5 probes strictly accounted for 677 cr (49,958 to 49,281).",
      "A few historical sessions near the end of the 29-session list timed out on SPA navigation while hunting for the flagged safety artifact.",
      "No internal source code, backend logs, or proprietary prompts were accessed; all findings derive strictly from observable behavior."
    ],
    vi: [
      "Mục An toàn nội dung > Ngưỡng chủ động KHÔNG mở vì yêu cầu tích 'Tôi đồng ý' cam kết trách nhiệm pháp lý.",
      "Endpoint MCP (https://dream.vita.day/api/mcp) mới xác minh trên UI; chưa kết nối OAuth và chưa gọi tools/list.",
      "Luồng duyệt thực tế (nhiều người duyệt, từ chối quay lại) chưa kiểm chứng được vì workspace hiện chỉ có 1 chủ sở hữu.",
      "Giữa 11:55 và 14:34, lượt chạy rom&nd riêng của người dùng làm số dư giảm từ 80.463 xuống 49.958; 5 probe P1 đến P5 chỉ tiêu đúng 677 cr (49.958 xuống 49.281).",
      "Một vài phiên cuối trong danh sách 29 phiên cũ gặp trễ/timeout khi chuyển trang SPA lúc dò tìm artifact bị gắn cờ.",
      "Không truy cập mã nguồn nội bộ, log backend hay prompt hệ thống; 100% kết luận dựa trên hành vi quan sát được."
    ]
  },
  i18n: {
    en: {
      brandTitle: "Day 2 Option A", navArch: "Architecture", navHyp: "Hypotheses", navProbes: "Probes", navEcon: "Economics", navGaps: "Gaps",
      btnExport: "Export JSON", btnCopy: "Copy one-liner", btnClose: "Close",
      heroBadge: "Black-box audit + 5 live probes", heroDate: "Target: dream.vita.day | Audited 22/12/2026",
      heroTitle: "Reverse engineering Vita Dream's agent harness",
      heroLead: "Evidence-backed architectural inference of how Vita Dream orchestrates multimodal agents, executes shell tools across two isolation tiers, injects implicit user memory, enforces safety guardrails, bills orchestration overhead, and routes human-in-the-loop reviews. Every claim below traces to live latency measurements, credit deltas, JSON schemas, HTTP errors, UI affordances, or expanded tool logs.",
      commentLabel: "Submission summary (Option A):",
      commentText: "A: Two-tier shell (read-only resource shell vs ephemeral /workspace sandbox), implicit personal memory precedence (user > memory > guidelines), and uncapped self-QC loops causing 35.8x overhead on TTS and +26.7% unquoted overhead on direct image mode.",
      archTitle: "Inferred harness architecture",
      archSub: "Click any component to inspect observed behavior, exact evidence tags, linked hypotheses, and runtime notes. Solid lines mark directly observed flows; dashed lines mark inferred internal boundaries.",
      legendObserved: "Directly observed", legendInferred: "Strong inference", legendRisk: "Gap or failure point",
      hypTitle: "Evidence-tagged hypotheses ledger",
      hypSub: "14 falsifiable claims covering orchestration loop, tool interface, context and memory, guardrails, human-in-the-loop gates, and contract drift. Each card links exact observations and how to falsify it.",
      probeTitle: "Controlled active probes (P1 to P5)",
      probeSub: "Executed under a hard 1,200 credit ceiling on 22/12/2026. Total verified delta: 49,958 to 49,281 = 677 credits spent (matching session headers 204 + 51 + 42 + 380 = 677). No legal safety policy modal was accepted.",
      econTitle: "Unit economics and model routing surface",
      econSub: "Combined view of historical analytics snapshot (11:55, 22/12/2026: 19,537.4 credits across 29 artifacts and 28 sessions) and live probe measurements, plus the 69-model workspace catalog (48 enabled, 21 disabled at org level).",
      chartTitle: "Raw media cost vs orchestration overhead",
      chartNote: "Exact measured credit splits from live probes P2 and P5 plus the 11:55 historical analytics snapshot.",
      unitTableTitle: "Observed unit costs (/analytics snapshot 11:55)",
      modelCatalogTitle: "Model catalog surface (69 total: 48 enabled, 21 disabled)",
      modelCatalogNote: "Org-level gating confirmed in Settings > Model. No default model label, pricing card, or rate-limit metadata is exposed on the Model tab.",
      gapsTitle: "Verified gaps, limits, and harness upgrades",
      gapsSub: "Actionable findings separated from explicitly unverified boundaries. Nothing outside observed behavior is claimed as fact.",
      limitsTitle: "Explicitly unverified scope (honesty boundary)",
      footerLeft: "Le Song Thao | VinSmart Future Day 2 Option A | Workspace UUIDs redacted",
      footerRight: "Static HTML/CSS/JS | Evidence captured 22/12/2026 | No secrets stored"
    },
    vi: {
      brandTitle: "Ngày 2 Phương án A", navArch: "Kiến trúc", navHyp: "Giả thuyết", navProbes: "Thực nghiệm", navEcon: "Chi phí", navGaps: "Điểm nghẽn",
      btnExport: "Xuất JSON", btnCopy: "Sao chép 1 dòng", btnClose: "Đóng",
      heroBadge: "Kiểm toán hộp đen + 5 probe thật", heroDate: "Mục tiêu: dream.vita.day | Khảo sát 22/12/2026",
      heroTitle: "Phân tích ngược khung điều phối tác tử của Vita Dream",
      heroLead: "Suy luận kiến trúc dựa trên bằng chứng về cách Vita Dream điều phối tác tử đa phương thức, thực thi lệnh qua hai tầng cách ly, tiêm bộ nhớ cá nhân, áp dụng rào chắn an toàn, tính phí điều phối và bố trí điểm duyệt con người. Mọi nhận định đều gắn với độ trễ thực, chênh lệch credit, JSON schema, lỗi HTTP, giao diện hoặc trace tool.",
      commentLabel: "Dòng tóm tắt nộp bài (Phương án A):",
      commentText: "A: Kiến trúc shell 2 tầng (read-only shell vs sandbox /workspace), ưu tiên bộ nhớ (lệnh > ghi nhớ > guidelines), và vòng tự QC chưa khóa chi phí gây phụ phí 35,8x ở TTS và +26,7% ẩn ở tab Ảnh trực tiếp.",
      archTitle: "Sơ đồ kiến trúc harness suy luận",
      archSub: "Nhấn vào từng khối để xem hành vi quan sát được, nhãn bằng chứng, giả thuyết liên kết và ghi chú vận hành. Nét liền là luồng xác minh trực tiếp; nét đứt là ranh giới suy luận nội bộ.",
      legendObserved: "Xác minh trực tiếp", legendInferred: "Suy luận mạnh", legendRisk: "Lỗ hổng / rủi ro",
      hypTitle: "Sổ cái giả thuyết gắn bằng chứng",
      hypSub: "14 nhận định có thể kiểm chứng ngược phủ đủ vòng lặp điều phối, công cụ, ngữ cảnh/bộ nhớ, an toàn, duyệt con người và lệch hợp đồng.",
      probeTitle: "Bộ thực nghiệm chủ động có kiểm soát (P1 đến P5)",
      probeSub: "Chạy dưới trần cứng 1.200 credit ngày 22/12/2026. Chênh lệch số dư khớp 100%: 49.958 xuống 49.281 = 677 credit (tổng header 204 + 51 + 42 + 380 = 677). Không bấm đồng ý modal pháp lý.",
      econTitle: "Kinh tế học đơn vị và bề mặt định tuyến Model",
      econSub: "Tổng hợp số liệu từ /analytics (lúc 11:55 ngày 22/12/2026: 19.537,4 credit trên 29 artifact và 28 phiên), các probe sống và kho 69 model (48 bật, 21 tắt cấp tổ chức).",
      chartTitle: "Chi phí sinh media gốc so với phụ phí điều phối",
      chartNote: "Tỷ trọng đo chính xác từ P2, P5 và ảnh chụp /analytics lúc 11:55.",
      unitTableTitle: "Đơn giá quan sát được (/analytics 11:55)",
      modelCatalogTitle: "Kho Model (69 model: 48 đang bật, 21 đang tắt)",
      modelCatalogNote: "Cấp tổ chức khóa 21 model trong Cài đặt > Model. Tab này không hiện nhãn model mặc định, bảng giá hay giới hạn tốc độ.",
      gapsTitle: "Điểm nghẽn đã xác minh, giới hạn và đề xuất nâng cấp",
      gapsSub: "Tách bạch rõ phát hiện thực tế và vùng chưa kiểm chứng. Không suy diễn vượt ngoài dữ liệu quan sát.",
      limitsTitle: "Phạm vi chưa kiểm chứng (ranh giới trung thực)",
      footerLeft: "Lê Sông Thao | VinSmart Future Ngày 2 Phương án A | Đã ẩn UUID workspace",
      footerRight: "HTML/CSS/JS tĩnh | Thu thập 22/12/2026 | Không lưu khóa bí mật"
    }
  }
};
