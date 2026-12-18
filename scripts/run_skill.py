#!/usr/bin/env python3
"""Python runner and input validator for ctr-oem-processing-contract."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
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
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
