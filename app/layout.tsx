import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
export const metadata: Metadata={title:"CSE Prep | SEDP Exam Practice",description:"Priority-ranked software engineering and design pattern MCQs, explanations and mock exams."};
const themeInit='try{var t=localStorage.getItem("cse-prep-theme");document.documentElement.dataset.theme=t==="light"||t==="dark"?t:"system"}catch(e){}';
export default function RootLayout({children}:{children:ReactNode}){return <html lang="en" suppressHydrationWarning><head><meta name="color-scheme" content="light dark"/><script dangerouslySetInnerHTML={{__html:themeInit}}/></head><body>{children}</body></html>;}
