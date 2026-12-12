/**
 * Compute responsive curved S-wave coordinates for any number of roadmap levels.
 */
export function buildRoadmapGeometry(count) {
    const stepX = 215;
    const startX = 125;
    const centerY = 172;
    const amplitude = 70;

    const points = Array.from({ length: count }, (_, index) => {
        const x = startX + index * stepX;
        const y = centerY + Math.sin(index * 1.05) * amplitude;
        return { x, y };
    });

    const totalWidth = Math.max(820, startX * 2 + Math.max(0, count - 1) * stepX);
    const height = 344;

    const buildSegmentPath = (fromIdx, toIdx) => {
        if (toIdx <= fromIdx || points.length < 2) return '';
        let d = `M ${points[fromIdx].x} ${points[fromIdx].y}`;
        for (let i = fromIdx; i < toIdx; i += 1) {
            const p1 = points[i];
            const p2 = points[i + 1];
            const midX = (p1.x + p2.x) / 2;
            d += ` C ${midX} ${p1.y}, ${midX} ${p2.y}, ${p2.x} ${p2.y}`;
        }
        return d;
    };

    return {
        points,
        totalWidth,
        height,
        fullPath: buildSegmentPath(0, Math.max(0, count - 1)),
        buildSegmentPath,
    };
}
