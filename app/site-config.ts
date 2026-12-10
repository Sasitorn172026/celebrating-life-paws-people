/*
  ข้อมูลติดต่อของร้าน แก้ที่ไฟล์นี้ไฟล์เดียว
  ช่องไหนเว้นว่าง ("") เว็บจะซ่อนปุ่มนั้นให้เอง
*/
export const site = {
  name: "Celebrating Life",
  // บัญชี LINE กำลังจะเปิด พอเปิดจริงแล้วให้คัดลอกลิงก์จากบัญชีจริงมาใส่ที่ lineUrl ด้านล่าง
  lineId: "CelebratingLife",
  phoneDisplay: "065 198 9224",
  phoneTel: "+66651989224",
  facebookUrl: "",
  instagramUrl: "",
  parentBrand: {
    name: "Cosmos & Harmony",
    url: "https://cosmosandharmony.com/",
  },
};

export const lineUrl = `https://line.me/R/ti/p/${encodeURIComponent(site.lineId)}`;
