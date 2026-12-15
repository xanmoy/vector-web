import { ImageResponse } from "next/og";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {return new ImageResponse(<div style={{width:"100%",height:"100%",background:"#101012",color:"#ededef",display:"flex",flexDirection:"column",justifyContent:"center",padding:90,fontFamily:"sans-serif",border:"16px solid #1c1c1e"}}><div style={{display:"flex",fontSize:30,color:"#f74c00",marginBottom:35}}>xanmoy/vector</div><div style={{fontSize:82,fontWeight:600,letterSpacing:-5}}>Vector</div><div style={{fontSize:62,fontWeight:500,letterSpacing:-3,color:"#a1a1aa"}}>Linux terminal emulator.</div><div style={{fontSize:25,color:"#a1a1aa",marginTop:35}}>GTK4 · Libadwaita · VTE · GPL-3.0+</div></div>,size);}
