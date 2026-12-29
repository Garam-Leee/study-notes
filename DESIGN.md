# Study Notes 디자인 가이드 (v5.2)

`Garam-Leee/garam.dev` 커밋 `67a6743`의 디자인 시스템을 기준으로 한다. Tailwind 전용 토큰은 표준 CSS로 이식하고, Starlight와 React 실습 UI는 기존 구조를 유지한다.

| 항목 | 기준 |
| --- | --- |
| 색상 | 메인 블루 #005CCC, 텍스트 #131415, 보조 #61646B, 경계 #D5D8DD, 표면 #F8F9FA, 선택 #D9F2FF |
| 글꼴 | Pretendard Variable 1.3.9 (원본 배포 CDN, 시스템 폰트 대체) |
| 글자 | 본문 15px/1.7, H1 24–32px, H2 24px, H3 20px. 작은 화면 H2 22px, H3 18px |
| 여백 | garam.dev 12/24/32/64px 리듬, 문서 섹션은 40px, 본문 좌우 24px(모바일 20px) |
| 레이아웃 | 본문 최대 48rem, 헤더 52px, 좌측 15rem 과목 탐색(데스크톱 행 36px, 모바일 44px), 우측 목차. 메인 피드 54rem |
| 컨트롤 | 실습 및 모바일 터치 영역 44px, 입력 52px, 컨트롤 간격 12px, 모서리 8px, 패널 12px |
| 사진 | 동일한 4:3 프레임, 원본 보존, 확대 및 캡션 유지 |
| 다크 모드 | 원본 팔레트의 어두운 회색과 밝은 블루로 의미 토큰 치환 |

## 구현 규칙
- `src/styles/design-tokens.css`: garam.dev 원본 토큰, Tailwind 별칭을 :root로 치환.
- `src/styles/fonts.css`: Pretendard Variable 원본 배포 경로.
- `src/styles/custom.css`: Study Notes 전용 의미 토큰과 Starlight/실습 UI 어댑터. 새로운 브랜드 색상이나 여백 하드코딩을 지양한다.
- 과목·학기·주차 탐색은 기존 접이식 구조를 유지하며 현재 페이지는 낮은 채도의 블루 배경과 텍스트로 구분한다. 사이드바는 회색 표면, 그룹 구분선, 단일 들여쓰기만 사용하고 중첩 세로선은 제거한다.
- 문서 하단 이전/다음 이동은 테두리·그림자 없는 텍스트 링크로 표시하고, 편집 링크는 보조 메타 정보로 배치한다.
- 모든 실습 UI는 기존 `LabPanel`, `note-buttons`, `note-digit-buttons`, `note-controls`, `note-visual`을 재사용한다. MDX 자동 여백은 `not-content`로 차단한다.
- 도식의 빨강·초록·노랑은 회로와 LED의 기능적 의미를 유지하므로 브랜드 색상과 구분한다.
- 사진은 4:3 프레임과 object-fit:contain을 유지한다.

## 검증 기준
- 숫자/파형 버튼 높이 44px 및 동일한 행 정렬, 모든 형제 margin 0.
- 사진 확대·닫기, 키보드 포커스, 테마 전환, 과목 접기/펼치기 동작 확인.
- 모바일 375px, 태블릿 768px, 데스크톱 1440px에서 가로 넘침 검사(표 내부 스크롤 허용).
- 배포 후 실제 페이지를 시각적으로 확인한다.
