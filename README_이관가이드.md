# ycone.kr 홈페이지 이관 가이드

이 폴더(`ycone-site`)는 기존 크리에이터링크(CreatorLink) 홈페이지 `https://www.ycone.kr`(스마트제조 ICT 컨설팅 · (주)와이씨원)을 그대로 복제한 **정적(HTML) 홈페이지**입니다.
별도 서버·프로그램·월 구독료 없이, 이 폴더의 파일을 무료 호스팅(GitHub Pages)에 올리고 도메인(DNS)만 연결하면 바로 오픈됩니다.

---

## 1. 구성 페이지 (HTML 39개 파일)

### 메인·콘텐츠 페이지 (12)
| 주소 | 파일 | 내용 |
|---|---|---|
| `/` | `index.html` | 메인(히어로 캐러셀 3장 · 회사 소개 문구 · ABOUT US 버튼) |
| `/INTRO` | `INTRO/index.html` | 메인과 같은 내용(메인 연결용 별칭, canonical → `/`) |
| `/AX11` | `AX11/index.html` | AX11 (AI AGENT 기반 MES) — YouTube 배경영상 1개·영상 썸네일 2개(라이트박스) |
| `/DX11` | `DX11/index.html` | DX11 작업일정관리프로그램 — 요금표 · **제품소개서 PDF 다운로드** |
| `/AIOT` | `AIOT/index.html` | AIoT 융합 산업 솔루션 |
| `/PLM----CAD-CAM` | `PLM----CAD-CAM/index.html` | PLM / CAD / CAM 솔루션 |
| `/Business-SW` | `Business-SW/index.html` | Business S/W (DX 솔루션) |
| `/Automation` | `Automation/index.html` | Automation(생산 관제 시스템) |
| `/About-us` | `About-us/index.html` | ABOUT US (회사 소개 4개 항목) |
| `/Contact-us` | `Contact-us/index.html` | Contact Us — 주소 · **Google 지도** iframe |
| `/고객지원` | `고객지원/index.html` | 1:1 상담(게시판) 목록 — 글 2건(둘 다 비밀글·답변완료) |
| `/자동화설비-임차몰` | `자동화설비-임차몰/index.html` | 자동화설비 임차몰 — 제품 갤러리 24개 |

### 제품 상세 24페이지
`/자동화설비-임차몰/view/<번호>/index.html` — 번호: 5316580 · 5316560 · 5316544 · 5316537 · 5316533 · 5316531 · 5316529 · 5316522 · 5316517 · 5316512 · 5316510 · 5316491 · 5316462 · 5316384 · 5316372 · 5316359 · 5316358 · 5316349 · 5316340 · 5316320 · 5316252 · 5316248 · 5316245 · 5316644
(제목·부제·제품 사양 이미지 · `돌아가기`/`이전글`/`다음글` 이동이 동작합니다.)

### 별칭(리다이렉트) 페이지 3개
| 주소 | 처리 |
|---|---|
| `/AI스마트제조` · `/솔루션` · `/회사소개` | 원본은 `/`로 302 이동 → 복제본은 `meta refresh` + JS로 `/` 이동 (`noindex`) |

> 원본 사이트맵(`user-sitemap`)에 있던 위 주소들은 실제로는 메인으로 넘어가는 주소였습니다. 복제본에서도 같은 동작을 유지했습니다.

### 그 밖의 파일
- `robots.txt` · `sitemap.xml` (36개 URL) · `user-sitemap` · `.nojekyll`
- `CNAME` — 내용: `ycone.kr` (GitHub Pages 사용자 지정 도메인용)
- `README_이관가이드.md` — 이 문서

## 2. 자원(asset) 구성

| 경로 | 내용 | 규모 |
|---|---|---|
| `assets/img/` | 페이지 이미지·로고(`ycone-logo.png`)·파비콘(`favicon.ico`)·OG 이미지(`og-image.png`)·YouTube 썸네일(`yt-*.jpg`) | 140파일 · 약 23MB |
| `assets/fonts/` | 웹폰트(Noto Sans KR, Nanum Gothic/Myeongjo, Noto Sans, Lato, Lora, Montserrat, Open Sans, Raleway, Roboto, Quicksand, Playfair Display, NanumSquare, Pretendard, BMJUA, GodoM 등) | 433파일 · 약 90MB |
| `assets/css/vendor/` | 원본 크리에이터링크 스타일시트 21개(bootstrap·font-awesome·cl_icons·common·bootstrap-override·cl_shopping·block_menu·block_gallery·swiper·calendar 등) | 2.7MB |
| `assets/css/fonts/` · `assets/css/assets/` | vendor CSS가 참조하는 폰트·배경이미지 등 | 각 195 / 73파일 |
| `assets/css/imports/` | `common.css`의 `@import` 폰트 스타일(나눔고딕/나눔명조 css2, Material Symbols) | 2파일 |
| `assets/css/fonts-google.css` | Google Fonts(v1 `css?family=…`) 병합본 — 글꼴 1,029개 @font-face | 657KB |
| `assets/css/site.css` | 복제용 보정(드롭다운 hover/클릭, 모바일 서랍 배경, 라이트박스, 비밀글 안내 등) | 5KB |
| `assets/js/site.js` | 크리에이터링크 런타임 대체 스크립트(헤더높이·모바일메뉴·캐러셀·버튼·라이트박스·맨위로) | 13KB |
| `assets/files/` | `YCONE_DX11_제품소개서.pdf` (4.1MB, DX11 페이지 다운로드 버튼) | 1파일 |

**전체: 913개 파일 / 약 158MB** (압축 시 약 130MB)

## 3. 외부 의존성 · 폼 · 영상 · 지도 · 게시판 현황

- **문의/신청 폼: 없음** — 페이지 안에 `<form>` 0개(원본과 동일). 상담 신청은 메인의 **"전문가와 상담하기" 버튼 → Google Forms 새 창** (`https://docs.google.com/forms/d/e/1FAIpQLSe2C6qlUKGr31uYDAbM0hhyWeFvd17E6W8DnS_qqctj2JwDHA/viewform`)으로 연결됩니다. 원본과 같은 외부 링크이며, 새 탭으로 열립니다.
- **DX11 "제품소개서 다운로드" 버튼** — 원본은 크리에이터링크 파일링크(`flink`)로 PDF를 내려받았습니다. 복제본은 같은 PDF를 `assets/files/YCONE_DX11_제품소개서.pdf`로 저장해 두고 버튼에 직접 연결했습니다(`download` 속성).
- **동영상(AX11)** — YouTube 임베드 1개(배경 자동재생·무음·루프, `fLaLM_kLAek`)와 영상 썸네일 2개(`fLaLM_kLAek`, `J714McHZxLE`)가 있습니다. 썸네일 클릭 시 라이트박스로 YouTube 영상이 열립니다. **인터넷 연결이 필요하며 해당 영상이 공개 상태여야 재생됩니다.**
- **지도(Contact-us)** — Google 지도 embed iframe 1개(원본 그대로). 인터넷 연결 시 표시.
- **고객지원(1:1 상담) 게시판** — 글 2건은 모두 **비밀글(자물쇠)** 이며 원본에서도 작성자 비밀번호를 넣어야 본문을 볼 수 있습니다(본문은 비공개). 그래서 복제본은 **제목 목록만** 이관했고, 제목을 누르면 "비밀글입니다. 작성자만 열람할 수 있습니다." 안내가 뜹니다. **글쓰기 버튼은 제거**했습니다(로그인·서버 저장이 필요한 기능).
- **자동화설비 임차몰** — 상품 24개는 "제품 소개 페이지" 형태(가격·장바구니·결제 없음)라 그대로 정적 페이지로 옮겼습니다.
- **폰트** — 원본이 외부 CDN(Google Fonts, jsDelivr)에서 받던 폰트를 모두 이 폴더에 저장했습니다. `common.css`의 미사용 **Pretendard 동적서브셋 @import(외부 CDN, 50MB↑, 실제 로드되지 않음)는 제거**했습니다.
- **정리한 스크립트** — 크리에이터링크 런타임(추적·빌더·jQuery 등 스크립트 약 40여 개), 카카오 SDK, fullcalendar, lightwidget, AOS 같은 외부 스크립트는 복제본에서 모두 빠졌고, 필요한 동작만 `assets/js/site.js`로 대체했습니다.
- 남은 외부 연결은 **YouTube(임베드) · Google 지도 iframe · Google Forms 링크** 3가지뿐입니다.

## 4. GitHub Pages 무료 배포 방법

> 기존에 쓰는 GitHub 계정(`@scbiz-ssl`, `@scmkt11-source`, `bomiru0329` 등)과 섞지 말고, **이 홈페이지 전용 계정**(새 Gmail + 새 GitHub 계정)으로 만드는 것을 권장합니다. 누가 소유·관리하는지 섞이지 않게 하기 위함입니다.

1. `github.com` → **Sign up** → 새 계정 가입(이메일·비밀번호) → 로그인
2. 오른쪽 위 `+` → **New repository** → Repository name: `ycone` (또는 `ycone-site`) → **Public** → **Create repository**
3. 저장소 첫 화면의 **uploading an existing file** 링크 클릭
   - `ycone-site` 폴더 **안의 내용물 전체**를 선택해 올립니다.
   - ⚠ GitHub 웹 업로드는 **한 번에 100개 파일까지**입니다. `assets/fonts`(433개)·`assets/css`(293개)·나머지로 나눠 5~6번 올리거나, **GitHub Desktop** 프로그램(폴더 통째로 끌어다 Push)을 쓰면 한 번에 끝납니다.
   - ⚠ 이관용 압축파일(`ycone-site-handover.zip`)은 그대로 올라가지 않으니 **반드시 압축을 푼 뒤** 그 폴더 안의 내용물을 올리세요.
   - ⚠ 숨김 파일 `.nojekyll` 은 드래그 시 빠지기 쉽습니다. 빠졌으면 `Add file` → `Create new file` → 파일명 `.nojekyll` (내용 비움)로 추가하세요.
   - 업로드 후 맨 아래 **Commit changes** 클릭.
4. `Settings` → 왼쪽 `Pages` → Source: **Deploy from a branch** → Branch: `main` / `/(root)` → **Save**
5. 1~2분 뒤 `https://<계정명>.github.io/ycone/` 주소로 홈페이지가 열립니다. (저장소 이름을 `<계정명>.github.io`로 만들면 루트 주소로 열립니다.)
6. 같은 Pages 화면의 **Custom domain** 에 `ycone.kr` 입력 → **Save**
   - `CNAME` 파일이 이미 저장소 루트에 있으므로 자동으로 채워집니다. 아직 DNS 연결 전이라 실패 표시가 뜨는 것은 정상입니다.
   - DNS 연결을 마치면 **Enforce HTTPS** 를 체크하세요(무료 인증서 자동 발급).
   - 참고: Custom domain 을 `ycone.kr` 로 두면 `www.ycone.kr` 은 자동으로 `ycone.kr` 로 넘어갑니다. 반대로 `www.ycone.kr` 을 대표 주소로 쓰려면 `CNAME` 파일을 `www.ycone.kr` 로 바꾸고, 각 HTML의 `canonical`·`og:url`·`sitemap.xml`의 주소를 `www.ycone.kr` 로 일괄 변경하세요(`sed -i 's#https://ycone.kr#https://www.ycone.kr#g'`).

## 5. Cloudflare 무료 SSL + DNS 이전 절차

### 5-1. 현재 도메인 현황
- 등록대행자: **가비아(Gabia)** · 등록인: 유호연 · 등록일 2023-12-18 · 만료 2027-12-18
- 네임서버(현재): **Google Cloud DNS** — `ns-cloud-a1.googledomains.com` ~ `a4` (4개)
- ⚠ **도메인/DNS 관리 계정(가비아 아이디, Google Cloud DNS 접근 권한)은 따로 확인이 필요합니다.** 네임서버를 바꾸려면 가비아 로그인이, 레코드만 고치려면 Google Cloud DNS 콘솔 접근이 필요합니다.

### 5-2. Cloudflare에 도메인 추가
1. `cloudflare.com` 가입 → **Add a site** → `ycone.kr` 입력 → **Free** 플랜 선택
2. Cloudflare가 안내하는 **네임서버 2개**(예: `xxxx.ns.cloudflare.com`, `yyyy.ns.cloudflare.com`)를 메모

### 5-3. 가비아에서 네임서버 변경
1. **My가비아** → 도메인 → 도메인 관리 → `ycone.kr` → **네임서버 변경**
2. 위 Cloudflare 네임서버 2개로 교체 (반영까지 수분~수 시간)
   - 바꾸기 전 현재 설정은 아래 **6. 기존 DNS 백업값**을 참고해 캡처/메모해 두세요.

### 5-4. Cloudflare DNS 레코드 (DNS → Records)
기존 CreatorLink 서버 주소(`A 34.160.148.50` / 와일드카드 `* 34.160.148.50`)는 복제본에서는 필요 없으므로 삭제하거나 아래로 교체합니다.

| Type | Name | Content | Proxy 상태 |
|---|---|---|---|
| CNAME | `@` | `<GitHub계정>.github.io` | Proxied (주황) |
| CNAME | `www` | `<GitHub계정>.github.io` | Proxied (주황) |
| MX | `@` | `10 mx1.daouoffice.com` / `20 mx2.daouoffice.com` (**반드시 유지**) | — |
| TXT | `@` | `v=spf1 include:_spf.daouoffice.com ~all` (**반드시 유지**) | — |

- ⚠ **메일 레코드(MX 2개·SPF TXT)를 빠뜨리면 다우오피스 메일(`@ycone.kr`)이 끊깁니다.** Cloudflare 화면에서 타입이 "MX"/"TXT"인 레코드가 그대로 옮겨졌는지 꼭 확인하세요.
- `@`(루트 도메인)의 CNAME은 Cloudflare가 자동 처리(flattening)하므로 그대로 쓰면 됩니다.
- 기존 와일드카드 `* 34.160.148.50` 은 옮기지 않습니다(필요 없음).

### 5-5. SSL 설정
1. Cloudflare → **SSL/TLS → Overview** → **Full** 선택 (Flexible 금지)
2. **Edge Certificates** → Always Use HTTPS: **On** / Automatic HTTPS Rewrites: **On**
3. GitHub Pages → Pages 화면에서 **Enforce HTTPS** 체크 (인증서 발급 후 활성화)

## 6. 기존 DNS 백업값 (되돌릴 때 사용)

| 항목 | 값 |
|---|---|
| 네임서버(NS) | `ns-cloud-a1.googledomains.com.` `ns-cloud-a2…` `ns-cloud-a3…` `ns-cloud-a4.googledomains.com.` (Google Cloud DNS, 4개) |
| A | `ycone.kr` → `34.160.148.50` · `www.ycone.kr` → `34.160.148.50` · `*.ycone.kr`(와일드카드) → `34.160.148.50` |
| MX | `10 mx1.daouoffice.com.` · `20 mx2.daouoffice.com.` (다우오피스 메일) |
| TXT | `v=spf1 include:_spf.daouoffice.com ~all` |
| SOA | `ns-cloud-a1.googledomains.com. cloud-dns-hostmaster.google.com. 1 21600 3600 259200 300` |
| AAAA / CNAME / CAA / DMARC / DKIM | 없음 |

- 기존 CreatorLink 사이트는 그대로 두었습니다. 문제가 생기면 네임서버를 위 4개(Google Cloud DNS)로 되돌리면 원래 사이트로 즉시 복구됩니다.
- 전체 조회값: `downloads/ycone-clone-audit/dns_backup.json`

## 7. 오픈 후 확인 체크리스트

- [ ] `https://ycone.kr` 접속 → 주소창 자물쇠(HTTPS) 확인 · `http://www.ycone.kr` 도 접속되는지 확인
- [ ] 상단 메뉴: AI스마트제조(드롭다운: AX11·DX11·AIOT) / 솔루션(PLM CAD CAM·Business SW·Automation) / 회사소개(About us·Contact us) / 고객지원 / 자동화설비 임차몰 이동 확인
- [ ] 메인 히어로 3장 자동 전환 · 점(●) 클릭 · 좌우 화살표 동작 확인
- [ ] "전문가와 상담하기" → Google Forms 새 창 열림 확인, "ABOUT US" → `/About-us` 이동 확인
- [ ] 모바일에서 오른쪽 위 ☰ → 메뉴 열림 · 서브메뉴(∨) 펼침 · 링크 이동 · 닫기(X) 확인
- [ ] AX11 영상 썸네일 클릭 → 라이트박스(YouTube) 열림·닫힘 확인
- [ ] DX11 "제품소개서 다운로드" → PDF 다운로드 확인
- [ ] 자동화설비 임차몰 제품 클릭 → 상세 → 이전글/다음글/돌아가기 확인
- [ ] Contact-us 지도 표시 확인
- [ ] **다우오피스 메일 수신 테스트(본인 계정으로 메일 1통 발송·수신 확인)**
- [ ] (선택) 검색 노출을 위해 **네이버 서치어드바이저**·**Google Search Console** 에 `ycone.kr` 등록
  - 원본에는 소유확인 메타태그(`naver-site-verification`·`google-site-verification`)가 없었습니다. 등록 시 발급받은 확인용 메타태그를 각 페이지 `<head>`에 추가하면 됩니다. `robots.txt`·`sitemap.xml`은 이미 들어 있습니다.

## 8. 원본과 달라진 점 (요약)

1. 모든 이미지·폰트·CSS·JS를 로컬화 — 외부 이미지 CDN 호스트 0개. 남은 외부 연결은 YouTube·Google 지도·Google Forms뿐.
2. 크리에이터링크 런타임 스크립트 제거 → `assets/js/site.js`로 대체(헤더 높이 보정, 모바일 서랍, 서브메뉴, 데스크톱 드롭다운, 히어로 캐러셀, 라이트박스, `data-href` 버튼, 맨 위로).
3. AOS 스크롤 등장 애니메이션 제거 → 처음부터 모든 블록 표시(원본은 JS가 없으면 일부 블록이 숨겨진 구조).
4. 고객지원(1:1 상담): 글쓰기 버튼·빈 답변 숨김행 제거. 제목 클릭 시 "비밀글" 안내.
5. DX11 `flink`(제품소개서) → 로컬 PDF 직접 다운로드 링크로 변경.
6. iOS Safari에서 배경 고정(`background-attachment: fixed`)이 안 되는 문제를 원본처럼 `scroll`로 바꿔주는 처리(`site.js`, `iPhone|iPad|iPod` UA).
7. `robots.txt`: 원본 규칙 유지 + `Sitemap: https://ycone.kr/sitemap.xml` 추가, `sitemap.xml` 신규 생성.
8. `canonical`·`og:url` 등 주소를 `https://ycone.kr` 기준으로 통일(원본은 접속한 호스트의 주소를 씀), `Organization`·`WebSite` JSON-LD 추가.
