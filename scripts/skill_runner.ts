import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
  "id": "107",
  "slug": "ctr-oem-processing-contract",
  "title": "Soạn thảo Hợp đồng gia công sản xuất OEM/ODM và kiểm soát chất lượng",
  "description": "Soạn thảo Hợp đồng gia công sản xuất hàng hóa OEM/ODM (mỹ phẩm, thực phẩm, may mặc, điện tử, bao bì), kiểm soát định mức nguyên phụ liệu, bảo mật công thức/mẫu mã, kiểm tra chất lượng QC/AQL và xử lý hàng lỗi.",
  "category": "Hợp đồng B2B & Hành chính Nghị định 30/2020",
  "language": "vi",
  "nd30Compliant": true,
  "inputsRequired": [
    {
      "field": "Bên Đặt gia công & Bên Nhận gia công",
      "detail": "Thông tin pháp nhân, địa chỉ nhà máy sản xuất, giấy phép đủ điều kiện sản xuất (nếu hàng đặc thù)."
    },
    {
      "field": "Sản phẩm & Quy cách kỹ thuật",
      "detail": "Tên sản phẩm, công thức/bản vẽ, tiêu chuẩn chất lượng, mẫu đối chứng (Golden Sample)."
    },
    {
      "field": "Nguyên phụ liệu & Định mức",
      "detail": "Bên nào cung cấp nguyên liệu/bao bì, định mức tiêu hao và tỷ lệ hao hụt cho phép."
    },
    {
      "field": "Đơn giá gia công & MOQ",
      "detail": "Đơn giá trên mỗi đơn vị sản phẩm, số lượng đặt hàng tối thiểu (MOQ), tiến độ giao hàng."
    },
    {
      "field": "Tiêu chuẩn QC & Khuôn mẫu",
      "detail": "Tiêu chuẩn kiểm tra chất lượng (AQL), quyền sở hữu khuôn/trục in, xử lý hàng lỗi/hàng dư."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Xác định hình thức OEM hay ODM và Quyền sở hữu trí tuệ",
      "actions": [
        "Làm rõ Bên Đặt gia công sở hữu hoàn toàn nhãn hiệu, thiết kế bao bì, công thức (OEM) hay mua quyền sử dụng công thức nền của nhà máy (ODM).",
        "Quy định Bên Nhận gia công chỉ được gắn nhãn hiệu lên đúng số lượng đơn hàng, nghiêm cấm sản xuất dư để tự tiêu thụ hoặc bán cho bên thứ ba."
      ]
    },
    {
      "stepTitle": "Quy định Nguyên phụ liệu, Định mức hao hụt và Khuôn mẫu",
      "actions": [
        "Nếu Bên Đặt gia công cấp nguyên liệu/bao bì: Quy định thủ tục bàn giao, kiểm đếm, trách nhiệm bảo quản và thu hồi phế liệu/nguyên liệu dư.",
        "Quy định rõ quyền sở hữu khuôn ép, trục in do Bên Đặt gia công trả tiền chế tạo và nghĩa vụ hoàn trả khuôn khi chấm dứt hợp đồng."
      ]
    },
    {
      "stepTitle": "Thiết lập chuẩn Mẫu đối chứng (Golden Sample) và Kiểm tra QC",
      "actions": [
        "Ký xác nhận niêm phong Mẫu chuẩn (Golden Sample) làm cơ sở đối chiếu khi nghiệm thu lô hàng.",
        "Quy định quyền kiểm tra tại xưởng (In-line QC) và kiểm tra trước giao hàng (Final QC theo chuẩn AQL), cách xử lý lô hàng không đạt (tái chế, loại bỏ hay giảm giá)."
      ]
    },
    {
      "stepTitle": "Phân định trách nhiệm Pháp lý sản phẩm và Công bố chất lượng",
      "actions": [
        "Làm rõ bên nào đứng tên trên hồ sơ công bố sản phẩm, kiểm nghiệm và chịu trách nhiệm khi cơ quan quản lý thị trường kiểm tra.",
        "Quy định nghĩa vụ bồi hoàn của nhà máy nếu sản phẩm gây thiệt hại cho người tiêu dùng do lỗi sản xuất sai công thức hoặc nhiễm tạp chất."
      ]
    },
    {
      "stepTitle": "Xử lý Hàng lỗi, Hàng tồn dư và Điều khoản Không cạnh tranh",
      "actions": [
        "Bắt buộc tiêu hủy bao bì, tem nhãn mang thương hiệu Bên Đặt gia công bị lỗi hoặc in dư dưới sự giám sát (có biên bản hủy).",
        "Bổ sung điều khoản bảo mật công thức và không sản xuất sản phẩm tương tự gây nhầm lẫn cho đối thủ cạnh tranh trực tiếp (trong phạm vi hợp lý)."
      ]
    }
  ],
  "rules": [
    "Kiểm soát hao hụt: Tổng nguyên liệu xuất = (Số lượng thành phẩm x Định mức) + Hao hụt trong hạn mức (%) + Nguyên liệu dư trả lại.",
    "Nguyên tắc hàng mang nhãn hiệu: Mọi sản phẩm lỗi mang logo Bên Đặt gia công tuyệt đối không được nhà máy tự ý thanh lý ra thị trường.",
    "Cơ chế bồi thường khuôn mẫu: Nếu nhà máy làm hỏng hoặc giữ trái phép khuôn của khách hàng, phải bồi thường 100% chi phí làm khuôn mới và thiệt hại ngừng sản xuất."
  ],
  "pitfalls": [
    "Không ký niêm phong Mẫu chuẩn (Golden Sample) dẫn đến tranh cãi cảm tính về màu sắc, mùi hương, độ hoàn thiện khi giao hàng.",
    "Quên quy định quyền sở hữu trục in/khuôn mẫu và thủ tục tiêu hủy bao bì thừa, dẫn đến hàng giả/hàng tuồn ra chợ.",
    "Không phân định trách nhiệm giữa lỗi công thức (của Bên Đặt) và lỗi quy trình sản xuất/vệ sinh (của Nhà máy)."
  ],
  "checklist": [
    "Hợp đồng gia công OEM/ODM hoàn chỉnh điều khoản sản xuất, QC và sở hữu trí tuệ.",
    "Phụ lục Tiêu chuẩn kỹ thuật, Định mức nguyên liệu và Tỷ lệ hao hụt cho phép.",
    "Quy trình kiểm tra chất lượng (QC/AQL), xử lý hàng lỗi và biên bản tiêu hủy bao bì thừa.",
    "Điều khoản bảo mật công thức và quyền thu hồi khuôn mẫu."
  ]
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
