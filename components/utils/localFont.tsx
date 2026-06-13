import localFont from 'next/font/local';

export const iranyekan = localFont({
  src: [

    {
      path: '../../public/fonts/woff2/IRANYekanXFaNum-Thin.woff2',
      weight: '100',
      style: 'normal',
    },
    {
      path: '../../public/fonts/woff2/IRANYekanXFaNum-Medium.woff2',
      weight: '500',
      style: 'normal',
    },
    {
      path: '../../public/fonts/woff2/IRANYekanXFaNum-DemiBold.woff2',
      weight: '600',
      style: 'normal',
    },
    {
      path: '../../public/fonts/woff2/IRANYekanXFaNum-Bold.woff2',
      weight: 'bold',
      style: 'normal',
    },
  ],
  variable: '--font-iranyekan', // برای استفاده از متغیر CSS
  display: 'swap', // تنظیم display به block
  preload: true,   // این خیلی مهمه
});
