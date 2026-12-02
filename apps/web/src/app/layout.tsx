import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './tokens.css';
import './globals.css';
export const metadata: Metadata = {
  title:'Em An Toàn — R03', description:'Nền tảng trò chơi giáo dục mã nguồn mở, bản duyệt kỹ thuật.',
  robots:{index:false,follow:false},
  manifest:(process.env.NEXT_PUBLIC_EAT_BASE_PATH || '')+'/manifest.webmanifest',
};
export default function RootLayout({children}:{children:ReactNode}) {
  return <html lang="vi"><body>{children}</body></html>;
}
