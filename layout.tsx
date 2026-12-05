import "./globals.css";import Link from "next/link";
export const metadata={title:"Bilik — informatika və imtahan hazırlığı"};
export default function L({children}:{children:React.ReactNode}){return(<html lang="az"><body><div className="shell"><nav className="side"><b>Bilik</b><Link href="/">Panel</Link><Link href="/flowchart">Blok-sxem</Link><Link href="/python">Python</Link></nav><main className="main">{children}</main></div></body></html>)}
