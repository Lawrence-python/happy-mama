import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {title:'HAPPY MAMA 初心蛋 — 一顆初心，四種美味。',description:'一顆初心，四種美味。探索 HAPPY MAMA 初心蛋的四種美味風景。'};
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="zh-Hant"><body>{children}</body></html>; }
