import React from 'react';

/*
 * Makine arızası projesinin çizimi: dokuz girdinin boş olmayan bütün birleşimleri (511),
 * az girdiliden çok girdiliye sıralı. Her birleşim 3x3'lük bir kare; dolu noktalar kullanılan girdiler.
 */
const bitCount = (n) => n.toString(2).replace(/0/g, '').length;
const path = Array.from({ length: 511 }, (_, i) => i + 1)
    .sort((a, b) => bitCount(a) - bitCount(b) || a - b)
    .map((mask, i) => {
        const x = 2.5 + (i % 32) * 4;
        const y = 10.5 + Math.floor(i / 32) * 4;
        return Array.from({ length: 9 }, (_unused, bit) =>
            (mask >> bit) & 1 ? `M${x + (bit % 3)} ${y + Math.floor(bit / 3)}h.8v.8h-.8z` : '').join('');
    })
    .join('');

const FeatureMasks = () => (
    <svg viewBox="0 0 132 84" aria-hidden="true">
        <defs>
            <linearGradient id="maskColor" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#7DD3FC" />
                <stop offset="1" stopColor="#A78BFA" />
            </linearGradient>
        </defs>
        <path d={path} fill="url(#maskColor)" />
    </svg>
);

export default FeatureMasks;
