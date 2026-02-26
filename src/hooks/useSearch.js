import { useMemo } from 'react';
import ALL_COLORS from '../data/colors';
import {
    isHexInput, isRgbInput, parseRgbToHex, normalizeHex,
    colorDistance, getColorFormats,
} from '../utils/colorUtils';

const MAX_RESULTS = 30;
const MAX_SIMILAR = 8;

/**
 * Intelligent color search hook.
 * Supports: exact match, partial match, HEX detection, RGB detection, similar shades.
 * Returns: { results: [{ ...color, matchType }] }
 */
export default function useSearch(query) {
    return useMemo(() => {
        const q = query.trim();
        if (!q) return { results: [] };

        // ---- HEX detection ----
        if (isHexInput(q)) {
            const norm = normalizeHex(q);
            if (norm) {
                const exactHex = ALL_COLORS.filter(
                    c => c.hex.toUpperCase() === norm
                ).map(c => ({ ...c, matchType: 'hex' }));

                // find similar by distance
                const similar = [...ALL_COLORS]
                    .map(c => ({ ...c, dist: colorDistance(norm, c.hex) }))
                    .sort((a, b) => a.dist - b.dist)
                    .slice(0, MAX_SIMILAR)
                    .filter(c => !exactHex.find(e => e.hex === c.hex && e.name === c.name))
                    .map(c => ({ name: c.name, hex: c.hex, matchType: 'similar' }));

                // If exact hex match found, show it first + similar
                if (exactHex.length > 0) {
                    return { results: [...exactHex, ...similar] };
                }
                // Otherwise show the queried hex as a "virtual" color + similar
                const formats = getColorFormats(norm);
                return {
                    results: [
                        { name: norm, hex: norm, matchType: 'hex', virtual: true },
                        ...similar,
                    ],
                };
            }
        }

        // ---- RGB detection ----
        if (isRgbInput(q)) {
            const hex = parseRgbToHex(q);
            if (hex) {
                const exactRgb = ALL_COLORS.filter(
                    c => c.hex.toUpperCase() === hex
                ).map(c => ({ ...c, matchType: 'rgb' }));

                const similar = [...ALL_COLORS]
                    .map(c => ({ ...c, dist: colorDistance(hex, c.hex) }))
                    .sort((a, b) => a.dist - b.dist)
                    .slice(0, MAX_SIMILAR)
                    .filter(c => !exactRgb.find(e => e.hex === c.hex && e.name === c.name))
                    .map(c => ({ name: c.name, hex: c.hex, matchType: 'similar' }));

                if (exactRgb.length > 0) {
                    return { results: [...exactRgb, ...similar] };
                }
                return {
                    results: [
                        { name: hex, hex, matchType: 'rgb', virtual: true },
                        ...similar,
                    ],
                };
            }
        }

        // ---- Name-based search ----
        const lower = q.toLowerCase();

        const exact = [];
        const startsWith = [];
        const contains = [];

        for (const c of ALL_COLORS) {
            const nameLower = c.name.toLowerCase();
            if (nameLower === lower) {
                exact.push({ ...c, matchType: 'exact' });
            } else if (nameLower.startsWith(lower)) {
                startsWith.push({ ...c, matchType: 'partial' });
            } else if (nameLower.includes(lower)) {
                contains.push({ ...c, matchType: 'partial' });
            }
        }

        const nameResults = [...exact, ...startsWith, ...contains].slice(0, MAX_RESULTS);

        // If we have name results, also add a few similar-shade suggestions from the top result
        if (nameResults.length > 0) {
            const topHex = nameResults[0].hex;
            const similar = [...ALL_COLORS]
                .map(c => ({ ...c, dist: colorDistance(topHex, c.hex) }))
                .sort((a, b) => a.dist - b.dist)
                .slice(1, 5) // skip self
                .filter(c => !nameResults.find(n => n.hex === c.hex && n.name === c.name))
                .map(c => ({ name: c.name, hex: c.hex, matchType: 'similar' }));

            return { results: [...nameResults, ...similar] };
        }

        return { results: [] };
    }, [query]);
}
