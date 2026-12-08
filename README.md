# 나의 합격 학습 허브 (2027)

**소방안전관리자 교육(2027.01.11 ~ 01.22)** 과 **전기기능사 필기 시험(2027.01.23)** 합격을 위한 개인 학습 대시보드입니다.

## 주요 기능
- **D-day 카운터 & 핵심 일정 캘린더**: 교육 기간과 시험일 D-day 자동 계산 및 12~1월 캘린더 표시
- **과목별 학습 체크리스트**: 전기이론 · 전기기기 · 전기설비기준 · 기출문제 · 소방교육 진도율 관리 및 항목 추가/삭제
- **요약 · 오답노트**: 과목/유형별 필터링, 검색, 작성/수정/삭제 지원
- **집중 공부 타이머 & 일일 학습 로그**: 25분/50분/10분 타이머 및 학습 시간 누적 기록
- **데이터 백업/복원**: 브라우저 `localStorage` 자동 저장 + JSON 파일 내보내기/불러오기

## GitHub Pages 배포 방법
1. GitHub에서 새 저장소(Repository)를 생성합니다. (예: `study-page`)
2. 이 폴더에서 아래 명령어를 실행해 업로드합니다.
   ```bash
   git remote add origin https://github.com/<본인아이디>/study-page.git
   git branch -M main
   git push -u origin main
   ```
3. GitHub 저장소 페이지의 **Settings → Pages**로 이동합니다.
4. **Build and deployment → Source**를 `Deploy from a branch`로 선택하고, 브랜치를 `main` / `/ (root)`로 지정한 뒤 **Save**를 누릅니다.
5. 1~2분 후 `https://<본인아이디>.github.io/study-page/` 주소에서 학습 페이지를 사용할 수 있습니다.
