/**
 * Color conversion & utility functions
 */

/** Parse hex string → { r, g, b } */
export function hexToRgb(hex) {
    const h = hex.replace('#', '');
    const full = h.length === 3
        ? h.split('').map(c => c + c).join('')
        : h;
    const num = parseInt(full, 16);
    return {
        r: (num >> 16) & 255,
        g: (num >> 8) & 255,
        b: num & 255,
    };
}

/** { r, g, b } → hex string */
export function rgbToHex(r, g, b) {
    return '#' + [r, g, b].map(v => v.toString(16).padStart(2, '0')).join('').toUpperCase();
}

/** { r, g, b } → { h, s, l } (h: 0-360, s/l: 0-100) */
export function rgbToHsl(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h = 0, s = 0;
    const l = (max + min) / 2;
    if (max !== min) {
        const d = max - min;
        s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
        switch (max) {
            case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
            case g: h = ((b - r) / d + 2) / 6; break;
            case b: h = ((r - g) / d + 4) / 6; break;
        }
    }
    return {
        h: Math.round(h * 360),
        s: Math.round(s * 100),
        l: Math.round(l * 100),
    };
}

/** Hex → formatted strings */
export function getColorFormats(hex) {
    const { r, g, b } = hexToRgb(hex);
    const { h, s, l } = rgbToHsl(r, g, b);
    return {
        hex: hex.toUpperCase(),
        rgb: `rgb(${r}, ${g}, ${b})`,
        hsl: `hsl(${h}, ${s}%, ${l}%)`,
        r, g, b, h, s, l,
    };
}

/** Euclidean distance² between two RGB colors */
export function colorDistance(hex1, hex2) {
    const a = hexToRgb(hex1);
    const b = hexToRgb(hex2);
    return (a.r - b.r) ** 2 + (a.g - b.g) ** 2 + (a.b - b.b) ** 2;
}

/** Determine whether text on this color should be white or black */
export function getContrastColor(hex) {
    const { r, g, b } = hexToRgb(hex);
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return luminance > 0.55 ? '#000000' : '#FFFFFF';
}

/** Detect if a string looks like a hex color */
export function isHexInput(str) {
    return /^#?[0-9A-Fa-f]{3,6}$/.test(str.trim());
}

/** Detect if a string looks like rgb(r, g, b) */
export function isRgbInput(str) {
    return /^rgb\s*\(\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*\d{1,3}\s*\)$/i.test(str.trim());
}

/** Parse rgb string → hex */
export function parseRgbToHex(str) {
    const match = str.match(/(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})/);
    if (!match) return null;
    const [, r, g, b] = match.map(Number);
    if (r > 255 || g > 255 || b > 255) return null;
    return rgbToHex(r, g, b);
}

/** Normalize hex string (add # if needed, expand shorthand) */
export function normalizeHex(str) {
    let h = str.trim().replace('#', '');
    if (h.length === 3) h = h.split('').map(c => c + c).join('');
    if (h.length !== 6) return null;
    return '#' + h.toUpperCase();
}

/** { h, s, l } → { r, g, b } */
export function hslToRgb(h, s, l) {
    s /= 100; l /= 100;
    const k = n => (n + h / 30) % 12;
    const a = s * Math.min(l, 1 - l);
    const f = n => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
    return {
        r: Math.round(255 * f(0)),
        g: Math.round(255 * f(8)),
        b: Math.round(255 * f(4))
    };
}

/** { h, s, l } → hex */
export function hslToHex(h, s, l) {
    const { r, g, b } = hslToRgb(h, s, l);
    return rgbToHex(r, g, b);
}

/** Relative luminance (WCAG 2.0) */
export function getLuminance(r, g, b) {
    const a = [r, g, b].map(v => {
        v /= 255;
        return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    return a[0] * 0.2126 + a[1] * 0.7152 + a[2] * 0.0722;
}

/** Contrast ratio between two colors (hex) */
export function getContrastRatio(hex1, hex2) {
    const rgb1 = hexToRgb(hex1);
    const rgb2 = hexToRgb(hex2);
    const l1 = getLuminance(rgb1.r, rgb1.g, rgb1.b);
    const l2 = getLuminance(rgb2.r, rgb2.g, rgb2.b);
    const lightest = Math.max(l1, l2);
    const darkest = Math.min(l1, l2);
    return (lightest + 0.05) / (darkest + 0.05);
}

/** Get harmony palettes (complementary, analogous, triadic, monochromatic) */
export function getHarmonies(hex) {
    const { r, g, b } = hexToRgb(hex);
    const { h, s, l } = rgbToHsl(r, g, b);

    return {
        complementary: [
            hex,
            hslToHex((h + 180) % 360, s, l)
        ],
        analogous: [
            hslToHex((h - 30 + 360) % 360, s, l),
            hex,
            hslToHex((h + 30) % 360, s, l)
        ],
        triadic: [
            hex,
            hslToHex((h + 120) % 360, s, l),
            hslToHex((h + 240) % 360, s, l)
        ],
        monochromatic: [
            hslToHex(h, s, Math.min(l + 40, 95)),
            hslToHex(h, s, Math.min(l + 20, 80)),
            hex,
            hslToHex(h, s, Math.max(l - 20, 20)),
            hslToHex(h, s, Math.max(l - 40, 5))
        ]
    };
}

/** Generates a subtly darker/lighter shade for dynamic UI borders or hover states */
export function shadeColor(color, percent) {
    if (!color) return '#000000';
    let R = parseInt(color.substring(1, 3), 16);
    let G = parseInt(color.substring(3, 5), 16);
    let B = parseInt(color.substring(5, 7), 16);

    R = parseInt(R * (100 + percent) / 100);
    G = parseInt(G * (100 + percent) / 100);
    B = parseInt(B * (100 + percent) / 100);

    R = (R < 255) ? R : 255;
    G = (G < 255) ? G : 255;
    B = (B < 255) ? B : 255;
    R = Math.round(R); G = Math.round(G); B = Math.round(B);

    let RR = ((R.toString(16).length === 1) ? "0" + R.toString(16) : R.toString(16));
    let GG = ((G.toString(16).length === 1) ? "0" + G.toString(16) : G.toString(16));
    let BB = ((B.toString(16).length === 1) ? "0" + B.toString(16) : B.toString(16));

    return "#" + RR + GG + BB;
}

/** Interpolates between two hex colors by weight (0-100) */
export function mixColor(color1, color2, weight) {
    if (!color1 || !color2) return '#000000';
    const d2h = (d) => d.toString(16).padStart(2, '0');
    const h2d = (h) => parseInt(h, 16);

    let color = "#";
    for (let i = 1; i <= 5; i += 2) {
        let v1 = h2d(color1.substr(i, 2));
        let v2 = h2d(color2.substr(i, 2));
        let val = d2h(Math.floor(v2 + (v1 - v2) * (weight / 100.0)));
        color += val;
    }
    return color;
}

/** Generates an 11-tier professional scale (50-950) based on base brand color */
export function generateScale(hex) {
    if (!hex) return {};
    const baseLight = '#ffffff';
    const baseDark = '#000000';
    return {
        50: mixColor(hex, baseLight, 5),
        100: mixColor(hex, baseLight, 10),
        200: mixColor(hex, baseLight, 25),
        300: mixColor(hex, baseLight, 45),
        400: mixColor(hex, baseLight, 70),
        500: hex, // Core brand color
        600: mixColor(baseDark, hex, 15),
        700: mixColor(baseDark, hex, 30),
        800: mixColor(baseDark, hex, 45),
        900: mixColor(baseDark, hex, 65),
        950: mixColor(baseDark, hex, 80),
    };
}
