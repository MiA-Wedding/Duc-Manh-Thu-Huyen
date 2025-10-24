/* config.js - cấu hình dễ chỉnh
   Nếu anh có iframe embed chính xác từ Google Maps (Share > Embed a map),
   paste src vào mapEmbed. Nếu không, mapEmbed để trống và script sẽ
   hiển thị một bản đồ tìm kiếm bằng mapUrl.
*/
const WEDDING_CONFIG = {
  groomName: "Đức Mạnh  ",
  brideName: "  Thu Huyền",

  weddingDate: "11/02/2025  11:00:00",
  location: "Tại Địa chỉ: TDP Đãn Chàng 1, Xã Hưng Hà, Tỉnh Hưng Yên",

  // link mở ngoài (mở app Google Maps trên điện thoại)
  mapUrl: "https://www.google.com/maps/place/20%C2%B035'38.5%22N+106%C2%B013'39.1%22E/@20.5940603,106.2269522,118m/data=!3m1!1e3!4m4!3m3!8m2!3d20.5940377!4d106.2275322?entry=ttu&g_ep=EgoyMDI1MTAyMC4wIKXMDSoASAFQAw%3D%3D",

  // link embed hiển thị trực tiếp trong trang
  mapEmbed: "https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d515.1015541378893!2d106.22695221490943!3d20.594060336464054!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjDCsDM1JzM4LjUiTiAxMDbCsDEzJzM5LjEiRQ!5e1!3m2!1svi!2s!4v1761290418701!5m2!1svi!2s",

  heroImage: "assets/hero-cover.jpg",
  doorLeft: "assets/A.png",
  doorRight: "assets/B.png",

  music: "assets/Music.mp3",

  effectImage: "assets/effect.png",
  effectEnabled: true,

  videoUrl: "https://www.youtube.com/embed/C3egRY9uFiY",

  gallery: [
    {src:"assets/g1.jpg"},
    {src:"assets/g2.jpg"},
    {src:"assets/g3.jpg"},
    {src:"assets/g4.jpg"},
    {src:"assets/g5.jpg"},
    {src:"assets/g6.jpg"},
    {src:"assets/g7.jpg"},
    {src:"assets/g8.jpg"},
    {src:"assets/g9.jpg"},
    {src:"assets/g10.jpg"},
	{src:"assets/g11.jpg"},
    {src:"assets/g12.jpg"},
    {src:"assets/g13.jpg"},
    {src:"assets/g14.jpg"},
	{src:"assets/g15.jpg"},
    {src:"assets/g16.jpg"}
  ],

  invitation: {
    groomSide: {
      avatar: "assets/g1.jpg",
      name: "Nguyễn Đức Mạnh     📞0976.917.363   ",
      parents: "Bố: Nguyễn Văn Duệ<br>Mẹ: Phạm Thị Thảo",
      address: "Địa chỉ: TDP Đãn Chàng 1, xã Hưng Hà, tỉnh Hưng Yên"
    },
    brideSide: {
      avatar: "assets/g2.jpg",
      name: "Lê Thị thu Huyền          📞0364.650.115   ",
      parents: "Bố: Lê Hồng Tuấn<br>Mẹ: Nguyễn Thị Ngoại  ",
      address: "Địa chỉ:Xóm 10B Đoàn Xá - Xã Vân Đình - Hà Nội"
    }
  },

  qr: [
    {src: "assets/QR01.jpg", title: "Nhà Trai - NGUYEN DUC MANH ", info: "Chân thành cảm ơn"},
    {src: "assets/QR02.jpg", title: "Nhà Gái - NGUYEN THI NGOC", info: "Chân thành cảm ơn"}
  ],
};
