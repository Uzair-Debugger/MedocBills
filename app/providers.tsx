'use client';

import { SessionProvider } from "next-auth/react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Analytics } from '@vercel/analytics/next';
import { usePathname } from 'next/navigation';
import React from "react";

export default function Providers({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <SessionProvider>
      {children}
      {!pathname.startsWith('/admin') && <Analytics beforeSend={event => {
        const url = new URL(event.url);
        url.search = '';
        url.hash = '';
        return url.pathname.startsWith('/admin') ? null : { ...event, url: url.href };
      }} />}
      <ToastContainer
        position="top-right"
        autoClose={2500}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        className="font-sans"
        toastClassName="shadow-md border"
      />
    </SessionProvider>
  );
}
export function PublicOnly({ children }: { children: React.ReactNode }) {
  return usePathname().startsWith('/admin') ? null : children;
}
