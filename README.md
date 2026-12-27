# ONDA Film 웹앱(PWA) — GitHub Pages 배포 · PWABuilder · Play Console 순서

이 폴더는 **ONDA Film v1.0** (감성 필터 카메라, 구 `하루필름`)을 웹(PWA)으로 올리고,
PWABuilder로 Google Play용 Android 앱 번들(`.aab`)을 만들 때 필요한 파일만 모아 둔 것입니다.

```
webapp/
  index.html            ONDA Film 앱 (필터 12종 · 8대 카메라 진열대(2×4) · 하단 서랍 UI · 프레임 5모드(+밀착 인화지) · 5개 언어 · 실시간 카메라 · 셀프 타이머 · 가로모드 · 스플래시·3단계 튜토리얼 · 시그니처 3종(다이어리 스탬프·밀착 인화지·즉석 프레임 손글씨) · 실제 CC0 녹음 셔터음 2종(7대 아날로그 SLR + ONDA SQ 즉석 모터) · PWA 등록 포함)
  privacy-policy.html   개인정보처리방침 (한국어·English·日本語·繁體中文·Español, "← ONDA Film" 링크 포함)
  manifest.json         앱 이름·색·아이콘 선언 (name/short_name "ONDA Film", theme #0f0f11, orientation any(가로·세로), standalone)
  sw.js                 오프라인 캐시 서비스 워커 (CACHE_NAME = "ondafilm-v23", 7개 URL 프리캐시)
  icons/
    icon-192.png        192×192 (앱 아이콘)
    icon-512.png        512×512 (앱 아이콘·스플래시)
    icon-maskable-512.png 512×512 (안드로이드 원형·스쿼클 크롭 안전영역 확보, 마크 68% 축소)
  README.md             이 문서
```

같은 `playstore/onda-film/` 폴더에 스토어 등록용 자료도 함께 있습니다(웹앱에는 올리지 않음).
- `store-listing.md` — Play Console에 붙여넣을 앱 이름·설명·키워드 (KO/EN/JA/繁中/ES)
- `store-listing.html` — 개발자 참고용(내부용) 등록 문구·패키지명·체크리스트. **소비자 웹앱/미니앱 화면에는 포함되지 않습니다 (v14)**
- `feature-graphic-1024x500.png` — 피처 그래픽 (1024×500)

모든 파일은 서로 **상대 경로**(`./`)로 연결돼 있어서, GitHub Pages의 어느 하위 주소에 올려도 그대로 동작합니다.

> 배포용 ZIP(`downloads/onda-film-webapp-2026-12-25.zip`)은 이 `webapp/` 폴더 **안의 파일들이 `webapp/` 폴더 없이 바로 저장소 루트에 풀리도록** 묶은 것입니다.

---

## 1. GitHub Pages에 올리기 (`https://jlabstudio.github.io/onda-film/`)

1. GitHub에 **Public** 저장소 `onda-film`을 만듭니다 (계정 `jlabstudio`).
2. 이 `webapp/` 폴더 **안의 내용물**(index.html, privacy-policy.html, manifest.json, sw.js, icons/ 폴더, README.md)을 저장소 루트에 그대로 올립니다.
3. 저장소 → **Settings → Pages**
   - Source: `Deploy from a branch`
   - Branch: `main` / 폴더: `/ (root)`
   - **Save**
4. 1~2분 뒤 확인:
   - `https://jlabstudio.github.io/onda-film/` → ONDA Film 앱이 열림 (헤더에 `ONDA Film` + `KO EN JA 繁中 ES` pill)
   - `https://jlabstudio.github.io/onda-film/privacy-policy.html` → 방침 페이지가 열리고 `← ONDA Film` 링크가 동작
   - `https://jlabstudio.github.io/onda-film/manifest.json` → JSON이 보임
   - 반드시 **https://** 주소여야 합니다 (서비스 워커·설치·PWABuilder 모두 HTTPS 필수).

### 주소 확인 체크
- 첫 화면에서 샘플 사진이 뜨고, 필터·슬라이더·프레임 칩(`원본 · 9:16 스토리 · 즉석 프레임 · 4컷 스트립 · 밀착 인화지`)이 동작
- 스탬프 탭의 `다이어리 메모`(직접 입력 또는 SEOUL·TOKYO·TAIPEI·NYC·CLEAR 원탭 칩)가 날짜 스탬프에 `'26 12 25 · -1°C · SEOUL`처럼 붙어 미리보기·저장본에 함께 찍힘
- 즉석 프레임의 `손글씨 메모`가 아래 크림 여백에 손글씨체(Nanum Pen Script → Gaegu → cursive)로 중앙 배치되고, 날짜 토글·ONDA FILM 워드마크와 균형을 이룸
- 밀착 인화지는 6칸(3×2)·12칸(4×3) 전환, 한 장 또는 여러 장 업로드로 모든 칸을 채움, `ONDA FILM 400` 가장자리 문구·필름 구멍·오렌지 `01A~12A` 번호 포함
- `사진 올리기`로 폰 사진을 고르면 필터 미리보기가 바뀜
- `카메라`를 누르면 브라우저가 허용한 경우 **실시간 뷰파인더**(전/후면 전환 · 셔터 플래시)가 열리고,
  허용하지 않거나 WebView처럼 막힌 환경에서는 자동으로 **기기 카메라 앱 촬영**(`<input capture="environment">`)으로 전환됨
- `사진 저장` → `ondafilm-YYYYMMDD-HHMM.jpg`(프레임 모드면 `ondafilm-story-…` / `ondafilm-instant-…` / `ondafilm-strip-…` / `ondafilm-contact-…`)가 다운로드됨
- 새로고침 후 오프라인(비행기 모드)에서도 열리면 서비스 워커 OK

---

## 2. PWABuilder로 Android(.aab) 만들기

1. https://www.pwabuilder.com 에 `https://jlabstudio.github.io/onda-film/` 입력 → **Start**
2. Report Card에서 확인할 항목
   - Manifest: name/short_name `ONDA Film`, `display: standalone`, `theme_color: #0f0f11`, 아이콘 3종(192/512/maskable 512) — 모두 들어 있음
   - Service Worker: `sw.js` 등록됨, 오프라인 동작 — 들어 있음
   - HTTPS, `start_url: ./` — GitHub Pages 주소라 OK
   - Screenshots / shortcuts 항목은 Report Card에서 "없음"으로 나올 수 있음(설치·심사에는 지장 없음. shortcut은 manifest에 4개 넣어 둠 → `./?frame=story|polaroid|strip|contact`로 바로 열림(내부 모드 키·딥링크 값 `polaroid`는 호환을 위해 유지))
3. **Package for stores → Android** → Package ID **`com.jlabstudio.ondafilm`**, App name `ONDA Film`, Version `1.0.0`(code 1)
   - Signing key: PWABuilder가 만들어 주는 키를 반드시 백업(`.jks` + 비밀번호). Play Console 앱 서명과 함께 보관.
4. 받은 `*.aab`를 Play Console에 업로드. (또는 TWA용 `.apk`을 테스트용으로 먼저 설치해 실시간 카메라·저장·공유 확인)

### Play Console 제출 전 체크리스트
- [ ] 앱 콘텐츠 → 개인정보처리방침 URL: `https://jlabstudio.github.io/onda-film/privacy-policy.html`
- [ ] 데이터 보안(Data safety): **수집하는 데이터 없음 / 공유하는 데이터 없음** · "사진은 기기 안에서만 처리, 서버 전송 없음" 문구에 맞춰 체크
- [ ] 권한: 카메라(선택 사용 · 앱 안에서 요청). `capture` 파일 입력은 별도 권한을 요구하지 않음
- [ ] 광고 없음 → "광고 포함: 아니요"
- [ ] 앱 등급 설문(콘텐츠 등급), 대상 연령
- [ ] 스토어 등록정보: `store-listing.md` / `store-listing.html`(개발자 참고용, 소비자 화면과 분리)의 문구 복사
- [ ] 그래픽: 아이콘 512×512(`icons/icon-512.png`), 피처 그래픽 `feature-graphic-1024x500.png`,
      **스크린샷 최소 2장(권장 4~8장)** — 배포된 사이트를 실제 폰에서 열어 캡처: ①필터 그리드 ②9:16 스토리 프레임 ③즉석 프레임 ④4컷 스트립(2×2·1×4) ⑤실시간 카메라 ⑥PRO 팩 화면
- [ ] 첫 출시는 무료·인앱결제 없이(8대 카메라·시그니처 필터 8종은 무료 오픈, 빈티지·카페 브라운 2종과 날짜 스탬프·구도 가이드만 미리보기 잠금 → `샘플에서 열어보기`로 열림, 결제 연동 없음)
- [ ] 테스트 트랙: 비공개 테스트 12명(신규 개인 개발자 계정 요건) → 14일 → 프로덕션 신청

---

## 3. Pickle 미니앱에서 실제로 되는 것 / 안 되는 것

| 기능 | Pickle 미니앱 (WebView) | 설치된 PWA · Play 스토어 앱 |
|---|---|---|
| 실시간 뷰파인더 (`getUserMedia`, 전/후면 전환, 셔터 플래시) | **불가** — WebView가 카메라를 거부 → 자동으로 기기 카메라 앱 촬영으로 전환 | **가능** (권한 허용 시) |
| 기기 카메라 앱으로 찍어 불러오기 (`<input type="file" capture="environment">`) | **가능** — `카메라` 버튼 → 카메라 앱이 열리고 찍은 사진이 앱으로 들어옴 | 가능 (fallback 경로) |
| 사진 올리기(갤러리), 필터 12종, 슬라이더, 프리셋 3칸 | 가능 | 가능 |
| 카메라 8대 진열대(ONDA M1 · CCD 04 · HONEY 800 · NIGHT 16 · ONDA SQ · BOOTH 4 · MONO 400 · PASTEL P, 2×4) · 하단 서랍 드래그/탭 접기 · 랜덤 감성 · 초기화 | 가능 | 가능 |
| 뷰파인더 모델 pill · 필름 프레임 카운터(01/36) · 셔터 소리(CC0 실제 녹음 MP3 내장 재생, 끄기 가능) | 가능 | 가능 |
| 셀프 타이머(끄기 · 3s · 10s, 카메라 화면 안) | 가능 | 가능 |
| 도입 스플래시(세션당 1회) · 3단계 첫 사용 튜토리얼(헤더 `?`로 다시 보기) | 가능 | 가능 |
| 프레임 5모드(원본 · 9:16 스토리 · 즉석 프레임 · 4컷 스트립 2×2/1×4 · 밀착 인화지 6/12칸) | 가능 | 가능 |
| 시그니처 3종: 다이어리 스탬프(스탬프 탭 메모+도시/기분 칩) · 밀착 인화지(최대 12장 업로드) · 즉석 프레임 손글씨 메모 | 가능 | 가능 |
| 사진 저장 · 공유 | 가능 (blob 다운로드 / 공유 시트) | 가능 (Web Share API) |
| 오프라인 · 홈 화면 설치 · 홈 화면 아이콘 | 해당 없음 | 가능 (서비스 워커 `ondafilm-v23`) |

- 미니앱은 **네트워크가 막혀 있어** 외부 글꼴 CDN(jsDelivr·Google Fonts)이 로드되지 않습니다. 그래서 미니앱에서는 날짜 스탬프 글꼴이 기기 기본 모노스페이스로 보입니다(동작에는 영향 없음). PWA·Play 앱은 글꼴이 로드됩니다.
- 미니앱에서 저장한 값(언어 `onda_lang`, 프리셋 `hf_preset_1~3`)은 예전 하루필름 미니앱의 키와 같아서 **기존 프리셋이 그대로 유지**됩니다.
- 추가 저장 키: `onda_last_cam`(마지막으로 고른 카메라 바디, 첫 실행 기본 `m1`), `onda_frame`(필름 프레임 카운터 1~36), `onda_sfx`(셔터 소리 0/1), `onda_tut_done`(튜토리얼 완료 1), `onda_stamp_note`(다이어리 메모, 최대 24자), `onda_pol_note`(즉석 프레임 손글씨 메모, 최대 36자), `onda_contact_count`(밀착 인화지 6/12칸). 스플래시는 `sessionStorage.onda_splash_seen`으로 세션당 1회만 보여요.
- 카메라 바디 → 기존 필터 매핑: **ONDA M1**→`film`(클래식 필름, 85/45/25, Original, PRO 열림 시 날짜 스탬프 ON) · **CCD 04**→`sea`(청량 바다, 92/12/0, Original) · **HONEY 800**→`sunset`(노을빛, 88/48/38, Original) · **NIGHT 16**→`night`(밤거리, 94/32/8, Original) · **ONDA SQ**→`cream`(크림 파스텔, 92/18/10, 자동 즉석 프레임) · **BOOTH 4**→`wedding`(웨딩 글로우, 90/16/12, 자동 4컷 스트립) · **MONO 400**→`mono`(흑백, 96/70/0, Original) · **PASTEL P**→`rose`(로즈 핑크, 88/24/16, Original). v1.0에서는 8대 카메라의 시그니처 필터 8종(`film`·`sea`·`sunset`·`night`·`cream`·`wedding`·`mono`·`rose`)이 **전부 무료**라서 잠금 없이 바로 저장됩니다. PRO 미리보기 잠금은 어느 카메라에도 쓰이지 않는 `vintage`·`cafe` 2종과 날짜 스탬프·구도 가이드에만 남아 있습니다(샘플에서 열어보기로 해제). 바디를 고른 뒤에도 필터·슬라이더·프레임은 자유롭게 바꿀 수 있어요.
- 가로모드: `manifest.json`이 `orientation: "any"`이고, `@media (orientation: landscape) and (max-height: 600px)`에서 뷰파인더가 왼쪽 ~60%, 드로어가 오른쪽에 도킹됩니다. 기기 회전(`screen.orientation.angle` → `window.orientation` → 뷰포트 비율)에 따라 날짜 스탬프가 뷰 기준 코너에 바로 선 자세로 회전·배치되고, 가로 사진(너비>높이)은 항상 오른쪽 아래에 똑바로 찍힙니다. 실시간 카메라 영상이 가로(예 1280×960)면 캡처도 가로 비율 그대로 유지됩니다.
- 사운드(v4, 2026-12-25): **실제 마이크로 녹음한 CC0 1.0 퍼블릭 도메인 셔터음 MP3 2종**을 `index.html` 안에 base64로 내장했습니다(외부 요청 0 — 오프라인 PWA·네트워크가 막힌 미니앱 모두에서 그대로 재생). **booth.mp3**(2,821 B · 0.167 s, 또렷하고 밝은 아날로그 SLR 셔터) → **ONDA M1 · CCD 04 · HONEY 800 · NIGHT 16 · BOOTH 4 · MONO 400 · PASTEL P 7대**, **inst.mp3**(29,466 B · 2.39 s, 즉석 카메라 셔터 스냅 + 전동 모터 필름 배출) → **ONDA SQ**. 두 MP3는 첫 제스처에서 `AudioContext.decodeAudioData`로 한 번만 디코딩해 캐시하고(디코딩 중 누른 셔터는 끝나면 바로 재생), `decodeAudioData`가 없거나 실패하거나 AudioContext가 아예 없으면 `new Audio("data:audio/mpeg;base64,…")`로 자연스럽게 넘어갑니다. 합성 셔터음·오실레이터는 완전히 제거했고, 카메라 전환 40ms 다이얼 덴트와 셀프 타이머 36ms 시계 초침만 아주 작은 노이즈 버스트 마이크로 클릭으로 남겼습니다(오실레이터 0개). 이전 v3의 합성 폴리 셔터 소리는 폐기. `sfxBtn`/`onda_sfx` 끄기·켜기는 그대로 동작합니다. (녹음 출처·라이선스: `downloads/onda-film-real-sfx/CREDITS-CC0.txt`)

---

## 4. 수정할 때 (캐시 갱신)

- `index.html`을 고치면 `sw.js`의 `CACHE_NAME`을 `ondafilm-v17`처럼 올려 주세요. 사용자 기기의 캐시가 새 버전으로 바뀝니다. (현재 `ondafilm-v23` — 2026-12-28: 카리나 seq 731 잔여 4건 수정 — 한국어 짧은 라벨 띄어쓰기(`랜덤 감성`·`사진 저장`·`PRO 체험 중`·`다시 잠그기`, `word-spacing:.2em`)·밀착 인화지 6·12칸 비율 배지를 오른쪽 위로 옮겨 `ONDA FILM 400` 문구 가림 해소·서랍 스크롤이 컨트롤 사이 경계에 안착하는 `settleDrawerEdge` 추가(필터 두 번째 줄·PRO 안내·즉석 손글씨 입력칸 반쯤 잘림 해소, 하단 페이드 10px/스크롤 중 28px)·개인정보처리방침에서 내부 저장 키 이름(`onda_lang`·`hf_preset` 등) 제거 후 평문 설명으로 교체·시행일 12/28 갱신). 이전 `ondafilm-v22` — 2026-12-28: 카리나 seq 726/727 수정 — 저장 해상도 고정(촬영 원본 최대 유지, 최소 1440×1920·다른 비율은 긴 변 1920, JPEG 0.92+)·즉석 프레임 8:7(내보내기 1680×1920, 좌우/위 6.0%·아래 20.3% 여백)·ONDA SQ 주황 물결 무늬·HONEY 800(노랑+빨강 색 조합 제거). 이전 `ondafilm-v18` — 2026-12-26: 카리나 v17 재검수 부분 6건 수정 — 9:16 세로 캔버스 여백 축소·하단 여백 확보(390·530 접힘 320×570/펼침 172×307)·PC/태블릿 컬럼 폭을 높이 비율(46dvh)로 맞춤·isLandscapeView를 CSS 짧은 가로 기준(max-height 600)과 통일(PC 1280×800에서 서랍이 캔버스·카운터 덮던 버그 수정)·비율 고정 안내를 비율 카드 맨 위로 이동+비율 탭 진입 시 자동 노출·토스트를 서랍 핸들 띠 위 슬림 스낵바로 이동(상단 크롬·배지·카운터·캡션 미가림)·PRO 체험 중 배지 상시 표시(5개 언어)+즉석 프레임/ONDA SQ 전환 시 PRO 스탬프 상태 유지·`구도 가이드 PRO` 간격(margin 6px)·빠른 동작 바를 서랍 고정 푸터로 옮겨 마지막 행이 탭바에 가리지 않게(스크롤 영역엔 24px 하단 여백)·캡션-서랍 16px 가드+ResizeObserver 재맞춤. 이전 `ondafilm-v17` — 2026-12-26: 카리나 v16 검수 8건+추가 4건 수정 — 서랍 접힘 시 퀵바까지 숨겨 9:16/3:4 캔버스 확대(390: 9:16 접힘 307×546, 펼침 168×298)·프레임 고정 시 비율 칩 비활성+5개 언어 안내·프레임 모드 스탬프 규칙 안내와 무효 컨트롤 흐림·9:16/1×4/밀착 인화지 날짜 확대·PRO 배지 명도 대비(어두운 잉크)·서랍 하단 24px 여백·토스트를 상단 크롬 아래 컴팩트 배치·ES 탭 라벨 Formato+아이콘 위/글자 아래 탭바(JA 포함 5개 언어 한 줄)·PRO 미리 써보기 세션 토글 확인·`가이드는 3,300원` 렌더링 띄어쓰기·스탬프 tl일 때 배지 줄을 스탬프 잉크 아래로 이동·즉석 프레임 손글씨 placeholder 오늘 날짜 동적·공유/저장 후 사진 저장 버튼 강조 해제(is-rest)·펼친 서랍이 캡션/카운터를 덮지 않도록 fitStage 재측정 루프+웹폰트 로드 후 재맞춤. 이전 `ondafilm-v16` — 2026-12-26: v15 검수 9건 수정 — 스탬프 10% 안전 여백·표시 크기에 맞춘 모서리 반경/꺾쇠 클램프, 1×4 스트립 하단 날짜 스탬프 2×2 이상 확대, 서랍 접힘에도 탭바 유지·하단 패딩·핸들 문구(탭해서 펼치기/탭해서 접기)·개인정보처리방침 링크를 서랍 하단으로, 가이드 끄기/원본 보기에서 꺾쇠 숨김, MONO 400 흑백 전용 풀·카운터 저장 보강, 프리셋 중복 1회 정리, CLEAR 잔존값 마이그레이션·메모 라벨 구분, 9:16 스토리 칩 한 줄·keep-all 토스트, 개발/샘플 문구 제거·'가이드는 3,300원', 서랍 펼침 미리보기 확대·즉석 프레임 이중 스탬프 제거·메모 확대·공유 후 강조 해제·PRO 배지 별도 줄. 이전 `ondafilm-v15`: v14 검수 7건 수정 — 스탬프 안전 여백·contain-fit 미리보기·서랍 탭바 고정/그립 탭 수정·가이드/모서리 마크 사진 사각형 정렬·원본 보기 시 가이드 숨김·랜덤 감성 비율 배지 동기화·프리셋 덮어쓰기 확인/버튼 라벨·CLEAR 칩 지우기·한글 keep-all 줄바꿈. 이전 `ondafilm-v14`: 소비자 화면에서 개발자 문구 분리·스탬프 잠금 통일·프레임-비율 동기화. `ondafilm-v4` — 2026-12-25: 합성 폴리 셔터를 **실제 CC0 1.0 녹음 셔터 MP3 2종**(booth 7대 · inst ONDA SQ) base64 내장으로 교체, `decodeAudioData` 1회 캐시 + data-URI `Audio` 폴백, 오실레이터 0. 이전 `ondafilm-v3`: 물리 폴리 AudioBuffer · `ondafilm-v2`: 서랍 드래그 60fps/플릭 스냅, 가죽 라이브 카메라 뷰파인더, 플래시·토치)
- 미니앱(`miniapps/gamseong-camera/index.html`)과 `webapp/index.html`은 같은 본문 + PWA 헤드/서비스워커 등록 블록만 다릅니다. 빌드 스크립트: `work/onda-film/build.py` (템플릿 `part_html.html` + `part_js.js`).
- 아이콘 재생성: `work/onda-film/make_icons.py` (PIL, AI 크레딧 0).
- 자가 점검: `work/onda-film/verify.py`(구조·i18n 키 일치·ID·필수 토큰·8대 카메라·manifest orientation any·`ondafilm-v16`·내장 booth/inst MP3 base64가 원본 파일과 바이트 단위 일치·`createOscillator` 0), `work/onda-film/smoke_test.py`(QuickJS로 전 기능 793개 체크 — 스플래시·튜토리얼·8대 카메라 진열대·서랍 탭/드래그(rubber band·18% 거리·플릭 속도 스냅)·가로모드·날짜 스탬프 회전·랜덤 감성·초기화·셀프 타이머·재실행 복원에 더해 다이어리 스탬프·밀착 인화지 6/12칸·즉석 프레임 손글씨 메모·가죽 라이브 카메라 오버레이(카메라별 data-cam·덱 썸네일·필터 미리보기·격자/스탬프 토글·플래시/토치·화면 플래시), 그리고 v4 실제 셔터음(8대 라우팅: ONDA SQ만 inst.mp3·나머지 7대 booth.mp3, MP3 바이트 길이·디코딩 샘플 수, 디코딩 1회 캐시, 비동기 디코딩 대기 재생, 음소거 시 차단, `decodeAudioData` 실패·AudioContext 없음 시 data-URI `Audio` 폴백, 오실레이터 0회, 다이얼 40ms·타이머 36ms 마이크로 클릭) 5개 언어 검증 포함).

---

## 5. 알려진 참고사항

- **내장 샘플 사진 1장 = 개발자 본인 촬영 사진**(2026-12-25 교체): 재성님이 직접 찍은 해안 산책로 사진 원본(`attachments/2026-12-25/27017-33a759e025204df2bd5827f7bbb1d58f.jpg`, 878×2048)에서 위아래 검은 레터박스(상단 244px·하단 244px)를 잘라내고 736×1307로 리사이즈한 JPEG(150,938바이트, 품질 76, 4:2:0, progressive, base64 201,252자)입니다.
  - 메타데이터: EXIF 없음 · ICC 없음 · 코멘트/XMP 없음 · JFIF 1.01 · 파일 끝 `FFD9` 정상(뒤 데이터 없음). 원본에 들어 있던 ICC 프로파일도 제거했습니다.
  - 원본·빌드 소스: `work/onda-film/sample-photo.jpg`(빌드가 이 파일을 base64로 읽어 `sample.src="data:image/jpeg;base64,…"`에 넣습니다) · 크롭 확인용 미리보기 `work/onda-film/sample-cropped-preview.jpg`. 스톡 사진 대체 경고는 해소되어 이 항목에서 삭제했습니다.
- 외부 글꼴 CDN 2곳(jsDelivr Pretendard, Google Fonts IBM Plex Mono · Nanum Pen Script · Gaegu)을 씁니다. 오프라인에서는 시스템 글꼴(손글씨는 cursive 폴백)로 대체됩니다.
- 프리미엄 필터 2종(빈티지·카페 브라운)·날짜 스탬프·구도 가이드는 지금 `샘플에서 열어보기`로 전부 열람·저장 가능한 **미리보기 잠금** 상태입니다(결제 연동 없음). v1.0 출시 카메라 8대와 시그니처 필터 8종은 무료 오픈입니다.

---

## 상표(브랜드) 문구 정리
- 사용자에게 보이는 프레임 이름은 상표를 피해 **즉석 프레임**(KO) · **Instant Frame / Instant**(EN) · **インスタント**(JA) · **即影即有框**(繁中) · **Instantánea**(ES)로 통일했습니다.
- 내부 코드의 모드 키·DOM ID(`polaroid`, `optPolaroid`, `polaroidDateBtn`, `drawPolaroid`, `?frame=polaroid`)는 기존 저장값·딥링크 호환이 깨지지 않도록 그대로 두었습니다. 다운로드 파일명은 사용자에게 보이는 이름이므로 `ondafilm-instant-YYYYMMDD-HHMM.jpg`를 씁니다.
- 타사 카메라 브랜드 이름은 앱·스토어 문구·그래픽 어디에도 넣지 않습니다.
