import React from 'react';
import { QrCode, Barcode as BarcodeIcon } from 'lucide-react';

interface Props {
  value: string;
  type?: 'barcode' | 'qrcode';
  width?: number;
  height?: number;
  showText?: boolean;
}

export const BarcodeCanvas: React.FC<Props> = ({
  value,
  type = 'barcode',
  showText = true,
}) => {
  // SVG barcode generator simulation for Code128 pattern lines
  const generateBars = (val: string) => {
    let bars: { width: number; fill: string }[] = [];
    const hash = val.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);

    for (let i = 0; i < 45; i++) {
      const isBlack = (hash * (i + 1) * 7) % 3 !== 0;
      const barWidth = ((hash + i) % 3) + 1;
      bars.push({
        width: barWidth,
        fill: isBlack ? '#000000' : '#ffffff',
      });
    }
    return bars;
  };

  if (type === 'qrcode') {
    return (
      <div className="flex flex-col items-center justify-center p-3 rounded-2xl bg-white border border-slate-200 shadow-sm">
        <div className="w-28 h-28 bg-slate-900 rounded-xl p-2.5 flex flex-col justify-between relative overflow-hidden">
          <div className="flex justify-between">
            <div className="w-6 h-6 border-2 border-white rounded" />
            <div className="w-6 h-6 border-2 border-white rounded" />
          </div>
          <div className="flex justify-between items-end">
            <div className="w-6 h-6 border-2 border-white rounded" />
            <QrCode className="w-8 h-8 text-white" />
          </div>
        </div>
        {showText && <div className="text-[11px] font-mono font-bold text-slate-800 mt-2">{value}</div>}
      </div>
    );
  }

  const bars = generateBars(value || '890123456789');

  return (
    <div className="flex flex-col items-center justify-center p-3 rounded-2xl bg-white border border-slate-200 shadow-sm">
      <div className="flex items-center gap-1 h-14 bg-white px-2 py-1 overflow-hidden">
        {bars.map((b, idx) => (
          <div
            key={idx}
            className="h-full"
            style={{
              width: `${b.width * 2}px`,
              backgroundColor: b.fill,
            }}
          />
        ))}
      </div>
      {showText && (
        <div className="text-xs font-mono font-bold tracking-widest text-slate-900 mt-1 flex items-center gap-1">
          <BarcodeIcon className="w-3.5 h-3.5 text-slate-400" />
          {value}
        </div>
      )}
    </div>
  );
};
