const visual_list = new Swiper(".visual_list", {
       navigation: {//슬라이드 방향 버튼
              nextEl: ".swiper-button-next", //다음 슬라이드
              prevEl: ".swiper-button-prev", //이전 슬라이드
       },
       pagination: {
              el: ".swiper-pagination",
              type: "fraction", //버튼 종류 설정 bullets/ fraction/ progressbar
              clickable: true, //버튼 클릭 여부
       },
       loop: true, //슬라이드 반복
});

//system
const system_list = new Swiper(".syster_list", {
       autoplay: { //자동슬라이드
              delay: 3000, //2.5초 대기시간 밀리세컨 사용.. 5초=5000
              disableOnInteraction: false,
       },
       spaceBetween: 30, //단위 안 씀!! 슬라이드 사이 간격
       breakpoints: {
              0: {
                     slidesPerView: 1, //한줄에 보이는 슬라이드 갯수
              }, //스마트폰
              800: { //min-widht임 
                     slidesPerView: 2,
              },   //테블릿
              1280: { //min-widht임 
                     slidesPerView: 3,
              },  //데스크탑
       },
});











