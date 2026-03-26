# PPT-AI-App 테스트 방법

## 방법 1: 개발 모드로 테스트 (권장)

```bash
# 클론 후
cd ppt-ai-app
npm install

# 개발 서버 실행
npm run dev
```

이 방식은:
- 소스 변경 시 자동Reload
- DevTools로 콘솔 로그 확인 가능
- 빠르게 기능 검증 가능

---

## 방법 2: 프로덕션 빌드 후 테스트

```bash
# 빌드
npm run build

# Electron으로 실행 (프로덕션 모드)
npx electron .
```

---

## Windows exe로 테스트

```bash
# exe 빌드
npm run dist

# release 폴더에 exe 생성됨
# release/PPT-AI-App Setup.exe 더블 클릭하여 설치 후 실행
```

---

## 테스트 체크리스트

### 1. 설정 (Settings)
- [ ] ⚙️ 버튼 클릭 → 설정 모달 열림
- [ ] API Key 입력 가능
- [ ] Base URL 입력 가능 (회사 Azure 주소)
- [ ] 모델 선택 가능 (GPT-4, Claude, Gemini 등)
- [ ] 저장 후 재실행 시 설정 유지됨

### 2. 리서치 공간
- [ ] "+ 새 글감" 클릭 → 입력 폼 열림
- [ ] 제목, 주제, 내용 입력 후 추가
- [ ] 글감이 목록에 표시됨
- [ ] "요약하기" 클릭 → LLM이 요약 생성
- [ ] 요약 결과가 화면에 표시됨

### 3. 편집 공간
- [ ] "템플릿 선택" 클릭 → 파일 선택창 열림
- [ ] 레이아웃 드롭다운 동작
- [ ] 슬라이드 미리보기 표시

### 4. PPT 생성
- [ ] 글감 선택 후 "Research → PPT 생성" 클릭
- [ ] PPT 파일 저장对话框 열림
- [ ] .pptx 파일 정상 생성

### 5. 페이지 합치기
- [ ] 페이지 합치기 버튼 클릭 시 선택 UI 표시
- [ ] 요약 기능 동작 (LLM 호출)

---

## 문제 발생 시

### "API 연결 안됨"
- 설정에서 Base URL 확인 (예: `https://your-company.openai.azure.com/`)
- API 키 올바르게 입력했는지 확인

### "PPT가 생성 안됨"
- DevTools console 확인
- 로그는 터미널에서 확인

### 빌드 오류
```bash
# 캐시 정리 후 재시도
rm -rf node_modules package-lock.json
npm install --cache /tmp/npm-cache
```
