#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="107"
SKILL_SLUG="ctr-oem-processing-contract"
REPO_URL="https://github.com/vbc-official/ctr-oem-processing-contract.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Bên Đặt gia công & Bên Nhận gia công" "Thông tin pháp nhân, địa chỉ nhà máy sản xuất, giấy phép đủ điều kiện sản xuất (nếu hàng đặc thù)."
  printf '  - %s: %s\n' "Sản phẩm & Quy cách kỹ thuật" "Tên sản phẩm, công thức/bản vẽ, tiêu chuẩn chất lượng, mẫu đối chứng (Golden Sample)."
  printf '  - %s: %s\n' "Nguyên phụ liệu & Định mức" "Bên nào cung cấp nguyên liệu/bao bì, định mức tiêu hao và tỷ lệ hao hụt cho phép."
  printf '  - %s: %s\n' "Đơn giá gia công & MOQ" "Đơn giá trên mỗi đơn vị sản phẩm, số lượng đặt hàng tối thiểu (MOQ), tiến độ giao hàng."
  printf '  - %s: %s\n' "Tiêu chuẩn QC & Khuôn mẫu" "Tiêu chuẩn kiểm tra chất lượng (AQL), quyền sở hữu khuôn/trục in, xử lý hàng lỗi/hàng dư."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Hợp đồng gia công OEM/ODM hoàn chỉnh điều khoản sản xuất, QC và sở hữu trí tuệ."
  printf '%s\n' "2. [ ] Phụ lục Tiêu chuẩn kỹ thuật, Định mức nguyên liệu và Tỷ lệ hao hụt cho phép."
  printf '%s\n' "3. [ ] Quy trình kiểm tra chất lượng (QC/AQL), xử lý hàng lỗi và biên bản tiêu hủy bao bì thừa."
  printf '%s\n' "4. [ ] Điều khoản bảo mật công thức và quyền thu hồi khuôn mẫu."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
