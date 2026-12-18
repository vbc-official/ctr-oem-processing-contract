<#
.SYNOPSIS
PowerShell runner for standalone skill repository ctr-oem-processing-contract.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/ctr-oem-processing-contract'
)

$ErrorActionPreference = 'Stop'
$SkillId = '107'
$SkillSlug = 'ctr-oem-processing-contract'
$RepoUrl = 'https://github.com/vbc-official/ctr-oem-processing-contract.git'

$RequiredInputs = @(
    @{ Field = 'Bên Đặt gia công & Bên Nhận gia công'; Detail = 'Thông tin pháp nhân, địa chỉ nhà máy sản xuất, giấy phép đủ điều kiện sản xuất (nếu hàng đặc thù).' },
    @{ Field = 'Sản phẩm & Quy cách kỹ thuật'; Detail = 'Tên sản phẩm, công thức/bản vẽ, tiêu chuẩn chất lượng, mẫu đối chứng (Golden Sample).' },
    @{ Field = 'Nguyên phụ liệu & Định mức'; Detail = 'Bên nào cung cấp nguyên liệu/bao bì, định mức tiêu hao và tỷ lệ hao hụt cho phép.' },
    @{ Field = 'Đơn giá gia công & MOQ'; Detail = 'Đơn giá trên mỗi đơn vị sản phẩm, số lượng đặt hàng tối thiểu (MOQ), tiến độ giao hàng.' },
    @{ Field = 'Tiêu chuẩn QC & Khuôn mẫu'; Detail = 'Tiêu chuẩn kiểm tra chất lượng (AQL), quyền sở hữu khuôn/trục in, xử lý hàng lỗi/hàng dư.' }
)
$Checklist = @(
    'Hợp đồng gia công OEM/ODM hoàn chỉnh điều khoản sản xuất, QC và sở hữu trí tuệ.',
    'Phụ lục Tiêu chuẩn kỹ thuật, Định mức nguyên liệu và Tỷ lệ hao hụt cho phép.',
    'Quy trình kiểm tra chất lượng (QC/AQL), xử lý hàng lỗi và biên bản tiêu hủy bao bì thừa.',
    'Điều khoản bảo mật công thức và quyền thu hồi khuôn mẫu.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Soạn thảo Hợp đồng gia công sản xuất OEM/ODM và kiểm soát chất lượng'
            Category = 'Hợp đồng B2B & Hành chính Nghị định 30/2020'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
