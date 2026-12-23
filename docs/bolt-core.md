# Pixelbolt와 pixelcore 로컬 설치

두 스킬은 독립적이다. 필요한 것만 설치한다. Pi와 Antigravity는 `.agents/skills/`의 프로젝트별 진입점을 읽고,
Claude Code는 같은 진입점을 junction으로 읽는다. 원본 저장소는 스킬 탐색 경로 밖에 두고 수정하지 않는다.

## 새 PC에서 복원

프로젝트 루트의 PowerShell에서 실행한다. 이미 설치한 경로에는 다시 복제하거나 덮어쓰지 않는다.

```powershell
# bolt: Node.js 20 이상
git clone --depth 1 --branch v0.26.0 https://github.com/skulitom/Pixelbolt.git .agents/upstream/Pixelbolt

# core: Node.js 22 이상, Chrome과 WebGL2
git clone --depth 1 --branch v0.3.0 https://github.com/xikhar/pixelcore.git .agents/upstream/pixelcore
```

Claude Code를 쓰는 경우에만 설치한 이름으로 연결한다.

```powershell
New-Item -ItemType Directory .claude/skills -Force | Out-Null
foreach ($name in 'pixelbolt-pixel-art', 'pixelcore') {
    New-Item -ItemType Junction -Path ".claude/skills/$name" -Target (Resolve-Path ".agents/skills/$name").Path
}
```

Pi에서는 `/reload` 후 각 스킬이 한 번씩 표시되는지 확인한다.

## 실행 확인

- [bolt](../.agents/skills/pixelbolt-pixel-art/SKILL.md): `$B`를 설정하고 아래 예제를 임시 폴더에 굽는다.
  112×64, 152프레임이고 `check.ok`가 참이어야 한다. Godot 프로젝트를 열 필요가 없다.

```powershell
$out = Join-Path $env:TEMP "bolt-$([guid]::NewGuid())"
New-Item -ItemType Directory $out | Out-Null
node "$B/bin/pixelbolt.js" compile "$B/examples/crate-smash.bodies.json" --out "$out/crate.json"
node "$B/bin/pixelbolt.js" render "$out/crate.json" --out "$out/render" --look --expect '{"width":112,"height":64,"frames":152}'
```

- [core](../.agents/skills/pixelcore/SKILL.md): `$S`, `CHROME`, `PX_GPU`를 설정한다. `selftest`만으로는 실제 장면의 셰이더를 검증하지 못한다.
  빈 포트에서 동봉 데모도 캡처한다. FFmpeg 경고는 PNG 출력에 영향을 주지 않는다.

```powershell
$out = Join-Path $env:TEMP "core-$([guid]::NewGuid())"
node "$S/scripts/selftest.mjs" --out "$out/check"
node "$S/scripts/new-project.mjs" "$out/demo" --size 320x180
$env:PX_PORT = Read-Host 'new-project가 출력한 포트'
node "$S/scripts/serve.mjs" --root "$out/demo" --port $env:PX_PORT --detach
if ($LASTEXITCODE) { throw '데모 서버를 시작하지 못했습니다.' }
Push-Location "$out/demo"
try {
    node "$S/scripts/shot.mjs" index.html --t 0 --view final,light,albedo --strict --out shots/test.png
} finally {
    node "$S/scripts/serve.mjs" --stop --port $env:PX_PORT
    Pop-Location
}
```
