# 빨래줄의 흰 티셔츠

맑은 하늘과 잔디밭, 빨래줄에 걸린 흰 반팔 한 장. Pixelbolt로 만드는 112×64 픽셀, 16프레임 반복 애니메이션 시안이다.

## 현재 결정

양쪽 어깨를 집게로 고정하고 소매에서 밑단까지 바람이 전달되게 한다. 검은 외곽선과 글자 없이, 흰 천의 그늘은 푸른색으로 표현한다.

## 결과

[01-breeze 원본 GIF](results/01-breeze/laundry.gif) · [5배 미리보기](results/01-breeze/laundry-5x.gif)

112×64, 16프레임 × 90ms = 1.44초 반복. 양쪽 집게와 빨래줄은 고정했다. 티셔츠는 Pixelbolt의 천 시뮬레이션과 물결 효과로 움직인다. 잔디 위 그림자는 프레임별 티셔츠 모양을 눕혀 그렸고, 양쪽 꽃 두 송이는 시차를 두고 움직인다. 게임에는 반영하지 않았다.

## 수정과 재생성

- [laundry.bodies.json](laundry.bodies.json): `symbols`에 잔디밭·빨래줄·집게·꽃, `effects.breeze.cloths[0]`에 티셔츠 픽셀 마스크와 바람·주름·고정점이 있다.
- [bake.mjs](bake.mjs): Pixelbolt 0.26.0의 `compileBodies`로 천을 계산하고 그림자와 꽃 움직임을 더한다. 프레임 레시피는 `out/laundry.json`이다.
- [bolt 설치](../../docs/bolt-core.md) 후 프로젝트 루트에서 PowerShell로 실행한다. 기존 시안이 아닌 새 출력 경로를 쓴다.

```powershell
$cli = (Resolve-Path '.agents/upstream/Pixelbolt/bin/pixelbolt.js').Path
Push-Location threads/laundry-breeze
try {
    $dest = "out/test-$([guid]::NewGuid())"
    node bake.mjs &&
    node $cli validate out/laundry.json &&
    node $cli render out/laundry.json --out $dest --look --gif-scale 1 --expect '{"width":112,"height":64,"frames":16,"loop":true}' &&
    node $cli gif out/laundry.json --out "$dest/laundry-5x.gif" --scale 5
} finally { Pop-Location }
```

## 작업 중 검토

단계 | 보이는 대상 | 다음 조정 또는 한계
--- | --- | ---
v1 | 흰 빨래 펄럭임 | 하늘과 밑단 명도가 비슷해 셔츠 왼쪽이 날아가고 몸통이 과하게 휜다.
v2 | 빨래집게 흰 반팔 | 밑단이 지평선과 겹치고, 양옆 구름이 똑같이 높아 무대처럼 보인다.
v3 | 하늘 아래 빨래 | 양쪽 덤불과 잔디가 단순한 도형과 색띠로 남아 있어 거리감이 약하다.
v4 | 잔디밭 흰 빨래 | 셔츠가 흔들려도 발밑 그림자가 한 자리에 붙어 있다.
v5 | 한낮의 흰 티셔츠 | 목둘레와 소매 끝의 두께가 잘 안 읽히고 밑단 쪽 주름이 흐릿하다.
v6 | 바람 맞는 반팔 | 멀리 보이는 구름이 뾰족한 산 같고, 잔디 앞쪽의 반복 무늬가 눈에 띈다.
v7 | 나부끼는 흰 티셔츠 | 가장 크게 휘는 순간 허리가 너무 가늘고 오른쪽 소매가 구름과 가까워진다.
v8 | 빨래줄 흰 티셔츠 | 폭을 늘려 실루엣을 살렸다. 두 집게 사이의 줄은 고정돼 있어 천의 당김에는 반응하지 않는다.
