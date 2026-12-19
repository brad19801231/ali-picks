// 이 파일만 고치면 사이트 내용이 바뀝니다. (GitHub에서 이 파일의 연필 아이콘으로 수정)
// 가격, 판매량, 후기 수는 아래 출처 페이지에 표시된 값을 그대로 적은 것이며 직접 검증한 값이 아닙니다.
window.SITE = {
  updated: '2026-12-18',
  cats: [
    { id: 'power', name: '충전·전원', note: '충전기, 보조배터리, 케이블' },
    { id: 'pc', name: '컴퓨터·영상', note: '모니터, 프로젝터, 주변기기' },
    { id: 'tool', name: '공구·생활가전', note: '에어펌프, 드라이버, 선풍기' },
    { id: 'kitchen', name: '주방·생활', note: '커피, 욕실, 수납' },
    { id: 'decor', name: '인테리어·조명', note: '벽 장식, 조명, 인조 식물' },
    { id: 'fashion', name: '패션·액세서리', note: '선글라스, 스마트워치, 의류' },
    { id: 'car', name: '자동차·야외', note: '블랙박스, 거치대, 차량용품' },
    { id: 'bike', name: '자전거·라이딩', note: '거치대, 후미등, 라이딩 용품' },
    { id: 'camp', name: '캠핑', note: '테이블, 체어, 랜턴' },
    { id: 'fish', name: '낚시', note: '낚싯대, 태클박스, 루어, 라인' },
    { id: 'audio', name: '오디오', note: 'DAC, 케이블, 방진 용품' }
  ],
  sources: [
    { id: 's1', name: '스마트가이드 알리 추천템 BEST 10', date: '2026-07-15', url: 'https://www.smart-guide.co.kr/items/aliexpress-best-gadgets-top-10-2026/' },
    { id: 's2', name: '할인코드닷컴 알리 추천템 총정리', date: '글에 2025-07-28로 표기', url: 'https://halincode.com/%EC%95%8C%EB%A6%AC%EC%9D%B5%EC%8A%A4%ED%94%84%EB%A0%88%EC%8A%A4-%EC%B6%94%EC%B2%9C%ED%85%9C/' },
    { id: 's3', name: '알리익스프레스 Trending 2026 Best Sellers 페이지', date: '2026-10-26 확인', url: 'https://www.aliexpress.com/w/wholesale-best-selling-products-2026.html' },
    { id: 's4', name: '베스트카트 알리 인테리어 소품 추천', date: '2026-04 업데이트', url: 'https://bestcartai.com/ko/blog/best-home-decor-aliexpress' },
    { id: 's5', name: '픽탑 알리 꿀템', date: '2026-06-14 (수정 2026-09-28)', url: 'https://www.pick-top.kr/posts/aliexpress-best-items-2026/' }
  ],
  // sold: 정렬용 판매량 숫자 (출처에 없으면 0)
  items: [
    { cat: 'power', n: '12V 차량용 충전기', price: '$22.40', proof: '5,000+ 판매', sold: 5000, kw: 'car charger 12V', src: 's2' },
    { cat: 'power', n: '레노버 GM2 이어버드', price: '$15.72', proof: '5,000+ 판매 · 후기 2,200+', sold: 5000, kw: 'Lenovo GM2 earbuds', src: 's2' },
    { cat: 'power', n: '베이스어스 GaN6 Pro 65W 멀티포트 충전기', price: '약 2~3만 원', proof: '평점 4.8', sold: 0, kw: 'Baseus GaN 65W charger', src: 's5' },
    { cat: 'power', n: '베이스어스 마그네틱 무선 보조배터리 10000mAh', price: '약 3~5만 원', proof: '평점 4.8', sold: 0, kw: 'Baseus magnetic wireless power bank 10000mAh', src: 's5' },
    { cat: 'power', n: 'Toocki 65W GaN 충전기', price: '약 1만 원', proof: '출처가 인기 상품으로 소개', sold: 0, kw: 'Toocki 65W GaN charger', src: 's2' },
    { cat: 'power', n: '40W 빌트인 케이블 보조배터리 10000mAh', price: '출처에 없음', proof: '출처가 인기 상품으로 소개', sold: 0, kw: 'power bank built-in cable 40W', src: 's1' },
    { cat: 'pc', n: '마그큐빅 HY300 미니 프로젝터', price: '$57.81', proof: '10,000+ 판매 · 후기 25,000+', sold: 10000, kw: 'Magcubic HY300 projector', src: 's2' },
    { cat: 'pc', n: 'GMKtec 미니 PC', price: '$142.47', proof: '10,000+ 판매', sold: 10000, kw: 'GMKtec mini PC', src: 's2' },
    { cat: 'pc', n: '14인치 휴대용 모니터', price: '$81.79', proof: '5,000+ 판매 · 후기 1,000+', sold: 5000, kw: '14 inch portable monitor', src: 's2' },
    { cat: 'pc', n: '로지텍 G435 헤드셋', price: '$39.27', proof: '5,000+ 판매', sold: 5000, kw: 'Logitech G435 headset', src: 's2' },
    { cat: 'pc', n: 'Aula F99 키보드', price: '$76.31', proof: '5,000+ 판매 · 후기 600+', sold: 5000, kw: 'Aula F99 keyboard', src: 's2' },
    { cat: 'pc', n: '유그린 USB-C 멀티허브', price: '약 1.4~4만 원', proof: '평점 4.8', sold: 0, kw: 'UGREEN USB-C hub', src: 's5' },
    { cat: 'pc', n: 'ORICO M.2 NVMe SSD 외장케이스', price: '약 1만 원대', proof: '평점 4.7', sold: 0, kw: 'ORICO M.2 NVMe enclosure', src: 's5' },
    { cat: 'tool', n: '샤오미 휴대용 에어펌프 2', price: '$41.63', proof: '10,000+ 판매 · 후기 2,500+', sold: 10000, kw: 'Xiaomi air pump 2', src: 's2' },
    { cat: 'tool', n: 'CROSSGUN 제트 팬', price: '$40.46', proof: '10,000+ 판매', sold: 10000, kw: 'CROSSGUN jet fan', src: 's2' },
    { cat: 'tool', n: '샤오미 미지아 전동 정밀 드라이버 키트', price: '약 3~4만 원', proof: '평점 4.8', sold: 0, kw: 'Mijia electric precision screwdriver kit', src: 's5' },
    { cat: 'tool', n: '자동 비누 디스펜서 (IPX7 방수)', price: '출처에 없음', proof: '출처가 인기 상품으로 소개', sold: 0, kw: 'automatic soap dispenser IPX7', src: 's1' },
    { cat: 'kitchen', n: '3in1 커피메이커', price: '$47.04', proof: '10,000+ 판매 · 후기 6,000+', sold: 10000, kw: '3 in 1 coffee maker', src: 's2' },
    { cat: 'kitchen', n: '신발 세척 브러시', price: '$3.81', proof: '10,000+ 판매', sold: 10000, kw: 'shoe cleaning brush', src: 's2' },
    { cat: 'kitchen', n: '수납 박스', price: '$18.79', proof: '3,000+ 판매', sold: 3000, kw: 'storage box', src: 's2' },
    { cat: 'kitchen', n: '티타늄 조리도구', price: '$10.11', proof: '2,000+ 판매', sold: 2000, kw: 'titanium cookware', src: 's2' },
    { cat: 'kitchen', n: '샤워헤드', price: '$4.44', proof: '후기 1,600+', sold: 0, kw: 'shower head', src: 's2' },
    { cat: 'decor', n: '인조 아이비 덩굴 조명·벽 리스', price: '$3.85', proof: '10k 구매 · 평점 4.9', sold: 10000, kw: 'artificial ivy vine lights wall wreath', src: 's4' },
    { cat: 'decor', n: '빈티지 메탈 벽 사인', price: '$6.25', proof: '5.1k 구매 · 평점 4.9', sold: 5100, kw: 'vintage metal wall sign', src: 's4' },
    { cat: 'decor', n: '마카롱 램프', price: '$42.46', proof: '5,000+ 판매', sold: 5000, kw: 'macaron lamp', src: 's2' },
    { cat: 'decor', n: '베이스어스 데스크 램프', price: '$39.99', proof: '5,000+ 판매', sold: 5000, kw: 'Baseus desk lamp', src: 's2' },
    { cat: 'decor', n: '페르시안 고사리 인조 식물 행잉 장식', price: '$4.34', proof: '4.6k 구매 · 평점 4.9', sold: 4600, kw: 'Persian fern artificial plant hanging', src: 's4' },
    { cat: 'fashion', n: '압축 감압 키보드 장난감', price: '$1.09', proof: '10,000+ 판매', sold: 10000, kw: 'decompression keyboard key toy', src: 's3' },
    { cat: 'fashion', n: 'AI 번역 스마트 글라스', price: '$5.39', proof: '10,000+ 판매', sold: 10000, kw: 'AI translation smart glasses', src: 's3' },
    { cat: 'fashion', n: 'ZENOTTIC 레트로 선글라스', price: '$7.26', proof: '2,000+ 판매', sold: 2000, kw: 'ZENOTTIC retro sunglasses', src: 's3' },
    { cat: 'fashion', n: '레트로 유니섹스 선글라스', price: '$4.64', proof: '1,000+ 판매', sold: 1000, kw: 'retro unisex sunglasses', src: 's3' },
    { cat: 'fashion', n: 'NE49 번역 이어버드', price: '$10.33', proof: '1,000+ 판매', sold: 1000, kw: 'NE49 translator earbuds', src: 's3' },
    { cat: 'fashion', n: '남성 후드 스포츠 상의', price: '$6.09', proof: '1,000+ 판매', sold: 1000, kw: 'men hooded sportswear top', src: 's3' },
    { cat: 'car', n: '4K 차량용 블랙박스', price: '$72.69', proof: '5,000+ 판매 · 후기 700+', sold: 5000, kw: '4K dash cam', src: 's2' },
    { cat: 'car', n: 'RYOBI 낚시 릴', price: '$14.61', proof: '5,000+ 판매', sold: 5000, kw: 'RYOBI fishing reel', src: 's2' },
    { cat: 'car', n: '베이스어스 차량용 무선충전 거치대', price: '약 1.6~3만 원', proof: '평점 4.7', sold: 0, kw: 'Baseus car wireless charger mount', src: 's5' }
  ]
};
