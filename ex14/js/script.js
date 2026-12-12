const wonders = [
  {
    name: "Vịnh Hạ Long",
    description: "Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.",
    image: "images/1-vinh-ha-long.jpg.png",
  },
  {
    name: "Hang Sơn Đoòng",
    description: "Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.",
    image: "images/2-son-doong.jpg.png",
  },
  {
    name: "Thác Bản Giốc",
    description: "Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.",
    image: "images/3-thac-ban-gioc.jpg.png",
  },
  {
    name: "Fansipan",
    description: "Mái nhà Đông Dương, cao 3.147 m, thuộc Lào Cai.",
    image: "images/4-fansipan.jpg.png",
  },
  {
    name: "Đồng bằng sông Cửu Long",
    description: "Vựa lúa, miệt vườn sông nước trù phú miền Nam.",
    image: "images/5-mekong.jpg.png",
  },
  {
    name: "Động Phong Nha",
    description: "Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.",
    image: "images/6-phongnha.jpg.png",
  },
];

const container = document.getElementById("wonders");

container.innerHTML = wonders
  .map(
    (wonder, index) => `
      <article class="wonder-card">
        <img src="${wonder.image}" alt="${wonder.name}" />
        <h2><span>${index + 1}.</span>${wonder.name}:</h2>
        <p>${wonder.description}</p>
      </article>
    `,
  )
  .join("");