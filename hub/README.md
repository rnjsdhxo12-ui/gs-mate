# 사이트 · QR 모음

주소: https://rnjsdhxo12-ui.github.io/gs-mate/hub/

## 새 사이트 추가하기
`sites.js`의 `SITES` 목록 맨 위에 한 묶음을 추가하면 됩니다. QR은 주소로 자동 생성됩니다.

```js
{
  group: "collab",          // GROUPS의 id (collab, airport ...)
  title: "사이트 이름",
  desc: "한 줄 설명",
  date: "2026.12",
  url: "https://..."
},
```

새 분류가 필요하면 `GROUPS`에 `{ id: "새id", name: "보여줄 이름" }`을 추가합니다.

- `qrcode.js`: QR 생성 라이브러리 (qrcode-generator 2.0.4, MIT, Kazuhiko Arase)

## 공항 사이트 (2026.12.18 claude.ai에서 이전)
- `/t2-store-map/` GS25 T2 서편점 매장 안내
- `/store-guide-form/` GS25 매장 안내 신청서 (안의 예시 링크도 새 주소로 변경)
