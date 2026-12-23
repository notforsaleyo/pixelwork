# pxl 설치 구조 (Claude Code, Pi, Antigravity 공용)

## 구조

```
.agents/skills/pxl-pixel-art/      pxl 원본 저장소 (실제 파일은 여기에만 있음, git 추적 제외)
  LOCAL.md                         docs/pxl-local.md를 읽으라는 한 줄 (upstream에서 git 무시됨)
.claude/skills/pxl-pixel-art   ->  위 폴더로 연결된 Windows junction (Claude Code용)
docs/pxl-local.md                  호스트별 보정 사항 (git 추적)
docs/pxl-feedback.md               pxl 피드백 기록
```

- 원격: https://github.com/augusto-scarvalho/claude-pxl.git
- Pi와 Antigravity는 `.agents/skills/`를 읽고, Claude Code는 `.claude/skills/`만 읽습니다.
  junction 덕분에 세 도구 모두 같은 스킬 하나를 봅니다.
- upstream `SKILL.md`는 첫머리에서 `LOCAL.md`를 읽게 되어 있습니다. `LOCAL.md`는 upstream의
  `.gitignore`에 있어서 `pull`과 충돌하지 않습니다. 보정 내용은 git으로 추적하도록
  `docs/pxl-local.md`에 둡니다.

## 다시 만들기 (새로 받은 경우)

프로젝트 루트의 PowerShell에서 실행합니다.

```powershell
git clone https://github.com/augusto-scarvalho/claude-pxl.git ".agents/skills/pxl-pixel-art"
Set-Content ".agents/skills/pxl-pixel-art/LOCAL.md" 'Read `../../../docs/pxl-local.md` (project host notes) before continuing.' -Encoding utf8NoBOM
New-Item -ItemType Directory ".claude/skills" -Force | Out-Null
New-Item -ItemType Junction -Path ".claude/skills/pxl-pixel-art" -Target (Resolve-Path ".agents/skills/pxl-pixel-art").Path
```

junction을 지울 때는 `Remove-Item ".claude/skills/pxl-pixel-art"`만 실행합니다.
`-Recurse`를 붙이면 연결된 원본까지 지워질 수 있습니다.

## 원본 업데이트

```powershell
git -C ".agents/skills/pxl-pixel-art" status --short --branch
# 로컬 변경이 없음을 확인한 뒤 실행합니다.
git -C ".agents/skills/pxl-pixel-art" pull --ff-only
```

로컬 변경이나 fast-forward 실패가 있으면 먼저 원인을 확인합니다. 자동 reset, clean, stash로
해결하지 않습니다. 업데이트 후에는 `SKILL.md`를 다시 읽고 아래 검증을 수행합니다.

## 간단한 실행 검증

```powershell
$pxl = (Resolve-Path ".agents/skills/pxl-pixel-art/bin/pxl.js").Path
$art = (Resolve-Path ".agents/skills/pxl-pixel-art/examples/basics.px.js").Path
$out = Join-Path ([System.IO.Path]::GetTempPath()) ("pixelwork-pxl-" + [guid]::NewGuid().ToString("N"))

node $pxl --help
node $pxl shot $art slime --out $out
node $pxl check $art
Write-Output "Preview: $out/_shot/slime.png"
git -C ".agents/skills/pxl-pixel-art" status --short --branch
```

출력 PNG를 직접 열어 확인합니다. 각 도구에서 스킬 목록에 `pxl-pixel-art`가 한 번만 보이는지도
확인합니다.
