import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

export const dynamic = 'force-static';

export async function GET() {
  const logo = await readFile(join(process.cwd(), 'public', 'logo.png'));
  return new ImageResponse(
    <div style={{
      display: 'flex', flexDirection: 'column', width: '100%', height: '100%',
      background: '#f6efe5', color: '#382525', padding: 86, borderBottom: '22px solid #793330',
    }}>
      {/* ImageResponse embeds the original PNG directly in the generated card. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`data:image/png;base64,${logo.toString('base64')}`} width={420} height={111} alt="MedocBills" />
      <div style={{ display: 'flex', fontSize: 82, letterSpacing: -3, marginTop: 48 }}>Medical billing and</div>
      <div style={{ display: 'flex', fontSize: 82, letterSpacing: -3, color: '#853b38' }}>revenue cycle management</div>
    </div>,
    { width: 1200, height: 630 }
  );
}
