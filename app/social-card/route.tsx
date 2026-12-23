import { ImageResponse } from 'next/og';
import { HeartPulse } from 'lucide-react';

export const dynamic = 'force-static';

export function GET() {
  return new ImageResponse(
    <div style={{
      display: 'flex', flexDirection: 'column', width: '100%', height: '100%',
      background: '#f6efe5', color: '#382525', padding: 86, borderBottom: '22px solid #793330',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', fontSize: 52, color: '#793330' }}>
        <HeartPulse size={66} style={{ marginRight: 18 }} />MedocBills
      </div>
      <div style={{ display: 'flex', fontSize: 82, letterSpacing: -3, marginTop: 78 }}>Medical billing and</div>
      <div style={{ display: 'flex', fontSize: 82, letterSpacing: -3, color: '#853b38' }}>revenue cycle management</div>
    </div>,
    { width: 1200, height: 630 }
  );
}
