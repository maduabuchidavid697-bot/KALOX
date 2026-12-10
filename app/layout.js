import "./globals.css";
import {Instrument_Serif,Manrope} from "next/font/google";
const display=Instrument_Serif({subsets:["latin"],weight:"400",variable:"--font-display"});
const sans=Manrope({subsets:["latin"],variable:"--font-sans"});
export const metadata={title:"KALOX — Ice, silver and fine jewellery",description:"Iced watches, chains, studs and pendants. Welcome to KALOX."};
export const viewport={themeColor:"#000000"};
export default function RootLayout({children}){return(<html lang="en" className={`${display.variable} ${sans.variable}`}><body className="font-sans">{children}</body></html>)}
