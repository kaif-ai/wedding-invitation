"use client";

import { QRCodeSVG } from "qrcode.react";

type QrCodeProps = {
  value: string;
  size?: number;
  label: string;
};

export function QrCode({ value, size = 180, label }: QrCodeProps) {
  return (
    <QRCodeSVG
      value={value}
      size={size}
      level="M"
      marginSize={4}
      fgColor="#0d3a30"
      bgColor="#fffdf6"
      title={label}
      role="img"
      aria-label={label}
    />
  );
}
