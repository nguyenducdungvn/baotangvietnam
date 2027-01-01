// Phép chiếu Mercator dùng chung cho nền bản đồ (tools/vnmap.mjs) và vị trí bảo tàng (tools/museums.mjs)
export const K=50,X0=101.7,N0=23.75,mer=a=>Math.log(Math.tan(Math.PI/4+a*Math.PI/360))*180/Math.PI;
