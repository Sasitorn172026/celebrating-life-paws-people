/*
  ข้อมูลติดต่อของร้าน แก้ที่ไฟล์นี้ไฟล์เดียว
  ช่องไหนเว้นว่าง ("") เว็บจะซ่อนปุ่มนั้นให้เอง
*/
export const site = {
  name: "Celebrating Life",
  // TODO: ใส่ LINE ID จริง (ตัวอย่างนี้ยังไม่ใช่บัญชีจริง)
  lineId: "@celebratinglife",
  phone: "",
  facebookUrl: "",
  instagramUrl: "",
};

export const lineUrl = `https://line.me/R/ti/p/${encodeURIComponent(site.lineId)}`;
