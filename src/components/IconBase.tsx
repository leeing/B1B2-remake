import React from "react";

/**
 * IconBase - 共享的3D玻璃态底座组件
 * 
 * 用于所有数字化转型图标的统一底座
 */

// 导出颜色配置供其他组件使用
export const baseColors = {
    // 基座主色调 - 透亮冰蓝色
    cylinderHighlight: "#d8f0f8",
    cylinderTop: "#b8e0ee",
    cylinderMid: "#88c8dc",
    cylinderBottom: "#68b0c8",
    cylinderShadow: "#58a0b8",
    cylinderDark: "#4890a8",
    cylinderDeep: "#3880a0",

    // 内凹表面
    bowlRim: "#a8dce8",
    bowlOuter: "#88c8d8",
    bowlMid: "#70b4c8",
    bowlInner: "#58a0b4",
    bowlDeep: "#4890a4",
    bowlCenter: "#387898",

    // 高亮环带
    ringPure: "#ffffff",
    ringLight: "#f8fcfe",
    ringMid: "#e8f4f8",

    // 浮盘
    plateOuter: "#b8d8e8",
    plateMid: "#90c0d4",
    plateInner: "#70a8c0",
    plateEdge: "#5898b0",

    // 光点
    highlight: "#a0f0ff",
    highlightBright: "#c0ffff",
    particle: "#70d8f0",
};

// 尺寸配置
export const baseLayout = {
    canvas: { width: 800, height: 800 },
    center: { x: 400, y: 480 },
    cylinder: {
        rx: 230,
        ry: 65,
        height: 90,
        get topY() { return baseLayout.center.y - 15; },
        get bottomY() { return baseLayout.center.y - 15 + 90; },
    },
    basePlate: {
        rx: 300,
        ry: 55,
        get y() { return baseLayout.cylinder.bottomY + 18; },
    },
};

interface IconBaseProps {
    frame: number;
    children: React.ReactNode;
}

export const IconBase: React.FC<IconBaseProps> = ({ frame, children }) => {
    const { canvas, center, cylinder, basePlate } = baseLayout;
    const colors = baseColors;

    // 动画参数
    const spinAngle = frame * 0.022 * Math.PI;
    const baseFloatOffset = Math.sin(frame * 0.035) * 3;

    // 表面光点
    const surfaceHighlights = [
        { angle: 0, radius: 0.85, y: 12, size: 5, baseOpacity: 0.5 },
        { angle: Math.PI * 0.4, radius: 0.65, y: 25, size: 4, baseOpacity: 0.4 },
        { angle: Math.PI * 0.8, radius: 0.9, y: 8, size: 6, baseOpacity: 0.55 },
        { angle: Math.PI * 1.2, radius: 0.7, y: 22, size: 4, baseOpacity: 0.4 },
        { angle: Math.PI * 1.6, radius: 0.55, y: 30, size: 3, baseOpacity: 0.35 },
        { angle: Math.PI * 0.2, radius: 0.45, y: 35, size: 3, baseOpacity: 0.3 },
    ].map((h) => ({
        x: center.x + Math.cos(spinAngle + h.angle) * cylinder.rx * h.radius,
        y: cylinder.topY + h.y,
        opacity: Math.max(0.1, Math.cos(spinAngle + h.angle) * h.baseOpacity + h.baseOpacity * 0.6),
        size: h.size,
    }));

    const sideHighlights = [
        { angle: 0, yRatio: 0.3, size: 4, baseOpacity: 0.45 },
        { angle: Math.PI * 0.5, yRatio: 0.5, size: 3, baseOpacity: 0.4 },
        { angle: Math.PI * 1.0, yRatio: 0.4, size: 4, baseOpacity: 0.45 },
        { angle: Math.PI * 1.5, yRatio: 0.6, size: 3, baseOpacity: 0.35 },
    ].map((h) => ({
        x: center.x + Math.cos(spinAngle + h.angle) * cylinder.rx,
        y: cylinder.topY + cylinder.height * h.yRatio,
        opacity: Math.max(0, Math.cos(spinAngle + h.angle) * h.baseOpacity),
        size: h.size,
    }));

    const particles = Array.from({ length: 8 }, (_, i) => {
        const baseAngle = -Math.PI * 0.8 + (i / 8) * Math.PI * 0.5;
        const radius = 220 + i * 12;
        return {
            x: center.x + Math.cos(baseAngle + frame * 0.006) * radius,
            y: center.y - 50 + Math.sin(baseAngle) * radius * 0.25 + Math.sin(frame * 0.035 + i * 0.7) * 6,
            opacity: 0.22 + Math.sin(frame * 0.05 + i * 0.9) * 0.12,
            size: 1.8 + Math.sin(frame * 0.07 + i) * 0.6,
        };
    });

    return (
        <div
            style={{
                width: canvas.width,
                height: canvas.height,
                backgroundColor: "transparent",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                position: "relative",
            }}
        >
            <svg
                width={canvas.width}
                height={canvas.height}
                viewBox={`0 0 ${canvas.width} ${canvas.height}`}
                style={{ overflow: "visible" }}
            >
                <defs>
                    {/* 浮盘渐变 */}
                    <radialGradient id="basePlateGradient" cx="50%" cy="35%" r="75%">
                        <stop offset="0%" stopColor={colors.plateOuter} stopOpacity="0.45" />
                        <stop offset="40%" stopColor={colors.plateMid} stopOpacity="0.35" />
                        <stop offset="70%" stopColor={colors.plateInner} stopOpacity="0.28" />
                        <stop offset="100%" stopColor={colors.plateEdge} stopOpacity="0.2" />
                    </radialGradient>

                    <linearGradient id="plateEdgeHighlight" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
                        <stop offset="20%" stopColor="#ffffff" stopOpacity="0.25" />
                        <stop offset="50%" stopColor="#ffffff" stopOpacity="0.4" />
                        <stop offset="80%" stopColor="#ffffff" stopOpacity="0.25" />
                        <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                    </linearGradient>

                    {/* 圆柱体渐变 */}
                    <linearGradient id="cylinderSideGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor={colors.cylinderDeep} />
                        <stop offset="15%" stopColor={colors.cylinderShadow} />
                        <stop offset="35%" stopColor={colors.cylinderMid} />
                        <stop offset="50%" stopColor={colors.cylinderTop} />
                        <stop offset="55%" stopColor={colors.cylinderHighlight} />
                        <stop offset="65%" stopColor={colors.cylinderMid} />
                        <stop offset="85%" stopColor={colors.cylinderShadow} />
                        <stop offset="100%" stopColor={colors.cylinderDeep} />
                    </linearGradient>

                    <radialGradient id="cylinderTopGradient" cx="50%" cy="30%" r="80%">
                        <stop offset="0%" stopColor={colors.bowlRim} />
                        <stop offset="40%" stopColor={colors.cylinderMid} />
                        <stop offset="80%" stopColor={colors.cylinderBottom} />
                        <stop offset="100%" stopColor={colors.cylinderShadow} />
                    </radialGradient>

                    {/* 碗状渐变 */}
                    <radialGradient id="bowlGradient1" cx="50%" cy="20%" r="90%">
                        <stop offset="0%" stopColor={colors.bowlOuter} stopOpacity="0.9" />
                        <stop offset="50%" stopColor={colors.bowlMid} stopOpacity="0.95" />
                        <stop offset="100%" stopColor={colors.bowlInner} />
                    </radialGradient>

                    <radialGradient id="bowlGradient2" cx="50%" cy="15%" r="85%">
                        <stop offset="0%" stopColor={colors.bowlMid} stopOpacity="0.75" />
                        <stop offset="60%" stopColor={colors.bowlDeep} stopOpacity="0.85" />
                        <stop offset="100%" stopColor={colors.bowlCenter} />
                    </radialGradient>

                    <radialGradient id="bowlGradient3" cx="50%" cy="10%" r="80%">
                        <stop offset="0%" stopColor={colors.bowlDeep} stopOpacity="0.6" />
                        <stop offset="100%" stopColor={colors.bowlCenter} stopOpacity="0.8" />
                    </radialGradient>

                    {/* 环带渐变 */}
                    <linearGradient id="ringGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor={colors.ringPure} stopOpacity="1" />
                        <stop offset="30%" stopColor={colors.ringLight} stopOpacity="0.98" />
                        <stop offset="70%" stopColor={colors.ringMid} stopOpacity="0.95" />
                        <stop offset="100%" stopColor={colors.ringPure} stopOpacity="0.85" />
                    </linearGradient>

                    {/* 滤镜 */}
                    <filter id="baseShadow" x="-50%" y="-50%" width="200%" height="200%">
                        <feDropShadow dx="0" dy="12" stdDeviation="20" floodColor="#3070a0" floodOpacity="0.4" />
                    </filter>

                    <filter id="cardShadow" x="-60%" y="-60%" width="220%" height="220%">
                        <feDropShadow dx="0" dy="6" stdDeviation="12" floodColor="#2060a0" floodOpacity="0.35" />
                    </filter>

                    <filter id="softGlow" x="-50%" y="-50%" width="200%" height="200%">
                        <feGaussianBlur stdDeviation="2.5" result="blur" />
                        <feMerge>
                            <feMergeNode in="blur" />
                            <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>

                    <filter id="screenGlow" x="-20%" y="-20%" width="140%" height="140%">
                        <feGaussianBlur stdDeviation="2" result="blur" />
                        <feMerge>
                            <feMergeNode in="blur" />
                            <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>

                    {/* 卡片渐变 */}
                    <linearGradient id="cardFrameGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#e0f4fa" stopOpacity="0.95" />
                        <stop offset="50%" stopColor="#c0e0ec" stopOpacity="0.92" />
                        <stop offset="100%" stopColor="#a8d4e4" stopOpacity="0.88" />
                    </linearGradient>

                    <linearGradient id="cardHighlight" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#ffffff" stopOpacity="0.6" />
                        <stop offset="40%" stopColor="#ffffff" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                    </linearGradient>

                    <linearGradient id="screenGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#243848" />
                        <stop offset="100%" stopColor="#1a2a38" />
                    </linearGradient>
                </defs>

                {/* ========== 浮盘底座 ========== */}
                <ellipse
                    cx={center.x}
                    cy={basePlate.y + baseFloatOffset}
                    rx={basePlate.rx}
                    ry={basePlate.ry}
                    fill="url(#basePlateGradient)"
                    filter="url(#baseShadow)"
                />
                <ellipse
                    cx={center.x}
                    cy={basePlate.y + baseFloatOffset - 1}
                    rx={basePlate.rx - 20}
                    ry={basePlate.ry - 8}
                    fill="none"
                    stroke={colors.plateEdge}
                    strokeWidth="1.5"
                    opacity="0.25"
                />
                <ellipse
                    cx={center.x}
                    cy={basePlate.y + baseFloatOffset}
                    rx={basePlate.rx - 2}
                    ry={basePlate.ry - 1}
                    fill="none"
                    stroke="url(#plateEdgeHighlight)"
                    strokeWidth="2.5"
                />

                {/* ========== 圆柱体侧面 ========== */}
                <path
                    d={`
                        M ${center.x - cylinder.rx} ${cylinder.bottomY + baseFloatOffset}
                        L ${center.x - cylinder.rx} ${cylinder.topY + baseFloatOffset}
                        A ${cylinder.rx} ${cylinder.ry} 0 0 1 ${center.x + cylinder.rx} ${cylinder.topY + baseFloatOffset}
                        L ${center.x + cylinder.rx} ${cylinder.bottomY + baseFloatOffset}
                        A ${cylinder.rx} ${cylinder.ry} 0 0 1 ${center.x - cylinder.rx} ${cylinder.bottomY + baseFloatOffset}
                    `}
                    fill="url(#cylinderSideGradient)"
                />

                {/* ========== 白色环带 ========== */}
                <path
                    d={`
                        M ${center.x - cylinder.rx} ${cylinder.bottomY - 8 + baseFloatOffset}
                        L ${center.x - cylinder.rx} ${cylinder.bottomY - 25 + baseFloatOffset}
                        A ${cylinder.rx} ${cylinder.ry} 0 0 1 ${center.x + cylinder.rx} ${cylinder.bottomY - 25 + baseFloatOffset}
                        L ${center.x + cylinder.rx} ${cylinder.bottomY - 8 + baseFloatOffset}
                        A ${cylinder.rx} ${cylinder.ry} 0 0 1 ${center.x - cylinder.rx} ${cylinder.bottomY - 8 + baseFloatOffset}
                    `}
                    fill="url(#ringGradient)"
                />
                <ellipse
                    cx={center.x}
                    cy={cylinder.bottomY - 25 + baseFloatOffset}
                    rx={cylinder.rx - 1}
                    ry={cylinder.ry - 1}
                    fill="none"
                    stroke="rgba(255,255,255,0.5)"
                    strokeWidth="1"
                />

                {/* ========== 圆柱体底边 ========== */}
                <ellipse
                    cx={center.x}
                    cy={cylinder.bottomY + baseFloatOffset}
                    rx={cylinder.rx}
                    ry={cylinder.ry}
                    fill={colors.cylinderDeep}
                    opacity="0.45"
                />

                {/* ========== 圆柱体顶面 ========== */}
                <ellipse
                    cx={center.x}
                    cy={cylinder.topY + baseFloatOffset}
                    rx={cylinder.rx}
                    ry={cylinder.ry}
                    fill="url(#cylinderTopGradient)"
                />
                <ellipse
                    cx={center.x}
                    cy={cylinder.topY + baseFloatOffset}
                    rx={cylinder.rx - 2}
                    ry={cylinder.ry - 1}
                    fill="none"
                    stroke="rgba(255,255,255,0.45)"
                    strokeWidth="2"
                />

                {/* ========== 内凹碗状表面 ========== */}
                <ellipse cx={center.x} cy={cylinder.topY - 3 + baseFloatOffset} rx={cylinder.rx * 0.9} ry={cylinder.ry * 0.85} fill="url(#bowlGradient1)" />
                <ellipse cx={center.x} cy={cylinder.topY - 6 + baseFloatOffset} rx={cylinder.rx * 0.78} ry={cylinder.ry * 0.72} fill="url(#bowlGradient2)" />
                <ellipse cx={center.x} cy={cylinder.topY - 9 + baseFloatOffset} rx={cylinder.rx * 0.65} ry={cylinder.ry * 0.58} fill="url(#bowlGradient3)" />
                <ellipse cx={center.x} cy={cylinder.topY - 11 + baseFloatOffset} rx={cylinder.rx * 0.5} ry={cylinder.ry * 0.42} fill={colors.bowlCenter} opacity="0.55" />

                {/* ========== 顶面槽线 ========== */}
                <rect x={center.x - 45} y={cylinder.topY + 10 + baseFloatOffset} width={90} height={8} rx={4} fill={colors.bowlDeep} opacity="0.4" />

                {/* ========== 表面光点 ========== */}
                {surfaceHighlights.map((h, i) => (
                    <circle key={`surface-${i}`} cx={h.x} cy={h.y + baseFloatOffset} r={h.size} fill={colors.highlightBright} opacity={h.opacity} filter="url(#softGlow)" />
                ))}
                {sideHighlights.map((h, i) => (
                    <circle key={`side-${i}`} cx={h.x} cy={h.y + baseFloatOffset} r={h.size} fill={colors.highlight} opacity={h.opacity} />
                ))}

                {/* ========== 装饰粒子 ========== */}
                {particles.map((p, i) => (
                    <circle key={`particle-${i}`} cx={p.x} cy={p.y + baseFloatOffset} r={p.size} fill={colors.particle} opacity={p.opacity} />
                ))}

                {/* ========== 卡片内容 (子组件) ========== */}
                {children}
            </svg>
        </div>
    );
};
