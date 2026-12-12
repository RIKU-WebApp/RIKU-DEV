# RIKU DEV

[GPS 러닝 시험 화면 열기](https://riku-webapp.github.io/RIKU-DEV/)

개인 휴대폰에서 Safari 또는 Chrome으로 열어 주세요. 로그인과 회원 서버 연결이 없는 독립 화면입니다. 이 브라우저에서 누구나 저장된 시험 기록을 볼 수 있습니다. 공용 기기를 피하고 테스트가 끝나면 내 기록에서 삭제해 주세요.

1. 위치를 허용하고 첫 위치를 받은 뒤 거리를 아는 코스를 달려 봅니다. 측정 중 화면을 켜 둡니다.
2. 화면 잠금이나 앱 전환 시 자동으로 멈춥니다. 이동한 뒤 재개했을 때 중단 구간이 더해지지 않는지 확인합니다.
3. 일시정지 후 종료하고 저장을 누릅니다. 새로고침 후 내 기록에서 경로와 페이스를 확인합니다.
4. 지도 배경을 선택하면 동의한 경우에만 OpenStreetMap에 표시할 영역과 IP 주소가 전달됩니다.

위치나 회원 정보가 포함된 스크린샷은 공개 저장소에 올리지 마세요.

## 빌드

[측정 모듈 원본](https://github.com/RIKU-WebApp/RIKU-FE/tree/dde35591995ea23557aed235cf162bc765ae398e/src/features/gps)과 [휴대폰 시험 절차](https://github.com/RIKU-WebApp/RIKU-FE/blob/dde35591995ea23557aed235cf162bc765ae398e/docs/gps-running.md)를 참고하세요.

Node 22에서 RIKU-FE 원본 커밋에 `npm ci --legacy-peer-deps`로 의존성을 설치하고 이 저장소에서 `node build.mjs ../RIKU-FE`를 실행합니다. 회원 앱과 운영 리소스는 빌드에 포함하지 않습니다. GitHub Pages는 main의 docs 폴더만 제공합니다. 빌드 변경 시 기존 해시 파일이 남아 있지 않은지 확인하세요.
