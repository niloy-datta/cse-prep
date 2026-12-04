import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
export const metadata: Metadata={title:"CSE Prep | SEDP Exam Practice",description:"Priority-ranked software engineering and design pattern MCQs, explanations and mock exams."};
export default function RootLayout({children}:{children:ReactNode}){return <html lang="en"><body>{children}</body></html>;}
