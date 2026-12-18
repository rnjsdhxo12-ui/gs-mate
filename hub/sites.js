// 사이트 목록 — 새 사이트를 만들면 여기에 한 묶음만 추가하면 됩니다.
// 위에 있을수록 먼저 보입니다. QR은 url로 자동 생성됩니다.
// group은 아래 GROUPS의 id 중 하나를 씁니다. 새 묶음이 필요하면 GROUPS에 추가하세요.

window.GROUPS = [
  { id: "collab",  name: "협업 과제" },
  { id: "airport", name: "공항 OJT" }
];

window.SITES = [
  {
    group: "collab",
    title: "GS mate 체험하기",
    desc: "GS25 × GS SHOP 공동 기획 과제 체험 사이트. 재료·레시피·말투를 골라 릴스를 만들어 봅니다.",
    date: "2026.12",
    url: "https://rnjsdhxo12-ui.github.io/gs-mate/"
  },
  {
    group: "airport",
    title: "GS25 T2 서편점 매장 안내",
    desc: "인천공항 T2 서편점 매장 지도. 매대를 누르면 상품 정보가 나오고, 한국어·EN·日本語·中文을 지원합니다.",
    date: "2026.11",
    url: "https://rnjsdhxo12-ui.github.io/gs-mate/t2-store-map/"
  },
  {
    group: "airport",
    title: "GS25 매장 안내 신청서",
    desc: "매장 안내 페이지에 넣을 매대 정보를 단계별로 입력하고, 복사해서 보내는 신청서입니다.",
    date: "2026.11",
    url: "https://rnjsdhxo12-ui.github.io/gs-mate/store-guide-form/"
  }
];
