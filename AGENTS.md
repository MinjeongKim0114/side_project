# AGENTS.md

## 1. 프로젝트 목적
운동 기록을 등록하고 목록으로 조회할 수 있는 최소 기능의 운동 기록 서비스입니다.
현재 목표 기능은 다음 두 가지입니다.
- 운동 기록 등록
- 운동 기록 목록 조회

## 2. Frontend 기술
- React
- Vite
- 위치: `front/`

## 3. Backend 기술
- Java 21
- Spring Boot (Gradle)
- Database: Oracle 21c
- 위치: `back/`

## 4. Backend 기본 구조
`back/src/main/java/com/exercise/record/` 하위에 레이어드 구조를 따릅니다.
- `controller/` — REST API 엔드포인트
- `service/` — 비즈니스 로직
- `repository/` — DB 연동 (Spring Data JPA)
- `domain/` — 엔티티
- `resources/application.yml` (또는 `.properties`) — 설정 파일

## 5. REST API 사용
- Frontend와 Backend는 REST API로 통신합니다.
- Backend는 JSON 형식의 요청/응답을 사용합니다.
- API 엔드포인트 및 요청/응답 형식을 변경할 경우, 관련 Frontend 호출 코드(`front/src/api/`)도 함께 업데이트합니다.

## 6. 불필요한 Library 추가 금지
- 목표 기능 구현에 꼭 필요하지 않은 라이브러리는 추가하지 않습니다.
- 새 라이브러리가 필요하다고 판단되면, 추가하기 전에 이유를 설명하고 확인을 받습니다.

## 7. Secret을 코드에 직접 작성하지 않기
- DB 접속 정보, API 키 등 민감한 값을 소스 코드나 커밋에 직접 작성하지 않습니다.
- 환경 변수 또는 별도 설정 파일(`.env`, `application-local.yml` 등, `.gitignore`에 포함)을 사용합니다.

## 8. 기존 파일을 대량으로 삭제하지 않기
- 명시적으로 요청받지 않은 이상 기존 파일이나 디렉토리를 대량으로 삭제하지 않습니다.
- 삭제가 필요한 경우 어떤 파일을, 왜 삭제하는지 먼저 설명합니다.

## 9. 큰 변경 전에 계획 먼저 설명하기
- 여러 파일에 걸친 변경이나 구조를 바꾸는 작업은 시작하기 전에 계획을 먼저 설명하고 동의를 받습니다.
- 단순 오타 수정, 한두 줄짜리 변경 등은 예외로 합니다.

## 10. 구현 후 Build 또는 테스트하기
- Backend 변경 후: `./gradlew build` (또는 최소 `./gradlew compileJava`)로 빌드가 되는지 확인합니다.
- Frontend 변경 후: `npm run build` 또는 `npm run dev`로 정상 동작을 확인합니다.
- 실패 시 오류를 숨기지 않고 그대로 보고합니다.

## 11. 변경한 파일을 작업 마지막에 설명하기
- 작업이 끝나면 생성/수정/삭제한 파일 목록과 각 변경의 목적을 간단히 정리해서 보고합니다.
