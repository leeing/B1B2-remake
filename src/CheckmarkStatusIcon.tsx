import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate } from "remotion";

/**
 * OnlineStatusIcon - 3D Glassmorphism Terminal Icon
 * 
 * 表示数字化转型中的"线上化"概念
 * 
 * 核心元素：
 * - 3D 圆柱体基座 (精确复刻原图比例和质感)
 * - 浮盘底座 (更通透的玻璃效果)
 * - 白色高亮环带
 * - macOS 风格终端卡片 (代表线上化)
 *
 * 动画效果：
 * - 基座表面陀螺旋转
 * - 终端卡片上下浮动
 * - 终端内命令行动画
 */
export const CheckmarkStatusIcon: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    // ==================== 动画参数 ====================
    const baseRotationSpeed = 0.022;
    const spinAngle = frame * baseRotationSpeed * Math.PI;

    // 卡片上下浮动
    const cardFloatOffset = Math.sin(frame * 0.07) * 10;

    // 基座浮动 - 更轻微
    const baseFloatOffset = Math.sin(frame * 0.035) * 3;

    // 卡片呼吸效果
    const cardBreathScale = 1 + Math.sin(frame * 0.05) * 0.012;

    // 终端光标闪烁
    const cursorVisible = Math.floor(frame / 15) % 2 === 0;

    // 命令行加载进度
    const loadingProgress = Math.min(1, ((frame % 90) / 60));

    // 内发光脉冲
    const glowPulse = 0.35 + Math.sin(frame * 0.08) * 0.12;

    // ==================== 颜色定义 (更接近原图的淡蓝色调) ====================
    const colors = {
        // 基座主色调 - 更透亮的冰蓝色
        cylinderHighlight: "#d8f0f8",
        cylinderTop: "#b8e0ee",
        cylinderMid: "#88c8dc",
        cylinderBottom: "#68b0c8",
        cylinderShadow: "#58a0b8",
        cylinderDark: "#4890a8",
        cylinderDeep: "#3880a0",

        // 内凹表面 - 更深的层次
        bowlRim: "#a8dce8",
        bowlOuter: "#88c8d8",
        bowlMid: "#70b4c8",
        bowlInner: "#58a0b4",
        bowlDeep: "#4890a4",
        bowlCenter: "#387898",

        // 高亮环带 - 纯白
        ringPure: "#ffffff",
        ringLight: "#f8fcfe",
        ringMid: "#e8f4f8",

        // 浮盘 - 更通透
        plateOuter: "#b8d8e8",
        plateMid: "#90c0d4",
        plateInner: "#70a8c0",
        plateEdge: "#5898b0",

        // 终端卡片 - 玻璃质感
        cardFrame: "#d0eaf4",
        cardGlass: "#c0e0ec",
        cardScreen: "#1a2a38",
        cardScreenLight: "#243848",

        // 终端元素
        terminalRed: "#ff5f57",
        terminalYellow: "#febc2e",
        terminalGreen: "#28c840",
        terminalText: "#50e890",
        terminalDim: "#40b870",
        terminalCursor: "#50e890",
        terminalBar: "#40d080",

        // 光点
        highlight: "#a0f0ff",
        highlightBright: "#c0ffff",
        particle: "#70d8f0",
    };

    // ==================== 尺寸参数 (精确调整) ====================
    const canvas = { width: 800, height: 800 };
    const center = { x: 400, y: 480 }; // 略微下移

    // 圆柱体参数 - 更矮更宽，更接近原图
    const cylinder = {
        rx: 230, // 更宽
        ry: 65, // 更扁的透视
        height: 90, // 更矮
        topY: center.y - 15,
        bottomY: center.y - 15 + 90,
    };

    // 浮盘参数 - 更大更明显
    const basePlate = {
        rx: 300,
        ry: 55,
        y: cylinder.bottomY + 18,
    };

    // 终端卡片参数 (2x 放大)
    const card = {
        width: 280,
        height: 220,
        cornerRadius: 24,
        centerY: center.y - 180,
        bezelWidth: 8,
    };

    // ==================== 表面光点 (陀螺效果) ====================
    const surfaceHighlights = [
        // 顶面光点 - 更多更密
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

    // 侧面光点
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

    // 装饰粒子 - 左侧密集
    const particles = [
        ...Array.from({ length: 8 }, (_, i) => {
            const baseAngle = -Math.PI * 0.8 + (i / 8) * Math.PI * 0.5;
            const radius = 220 + i * 12;
            return {
                x: center.x + Math.cos(baseAngle + frame * 0.006) * radius,
                y: center.y - 50 + Math.sin(baseAngle) * radius * 0.25 + Math.sin(frame * 0.035 + i * 0.7) * 6,
                opacity: 0.22 + Math.sin(frame * 0.05 + i * 0.9) * 0.12,
                size: 1.8 + Math.sin(frame * 0.07 + i) * 0.6,
            };
        }),
    ];

    // 卡片坐标
    const cardX = center.x - card.width / 2;
    const cardY = card.centerY - card.height / 2 + cardFloatOffset;

    // ==================== 渲染 ====================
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
                    {/* ========== 浮盘渐变 - 更通透 ========== */}
                    <radialGradient id="basePlateGradient" cx="50%" cy="35%" r="75%">
                        <stop offset="0%" stopColor={colors.plateOuter} stopOpacity="0.45" />
                        <stop offset="40%" stopColor={colors.plateMid} stopOpacity="0.35" />
                        <stop offset="70%" stopColor={colors.plateInner} stopOpacity="0.28" />
                        <stop offset="100%" stopColor={colors.plateEdge} stopOpacity="0.2" />
                    </radialGradient>

                    {/* 浮盘边缘高光 */}
                    <linearGradient id="plateEdgeHighlight" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
                        <stop offset="20%" stopColor="#ffffff" stopOpacity="0.25" />
                        <stop offset="50%" stopColor="#ffffff" stopOpacity="0.4" />
                        <stop offset="80%" stopColor="#ffffff" stopOpacity="0.25" />
                        <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                    </linearGradient>

                    {/* ========== 圆柱体侧面渐变 - 更细腻 ========== */}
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

                    {/* ========== 圆柱体顶面渐变 ========== */}
                    <radialGradient id="cylinderTopGradient" cx="50%" cy="30%" r="80%">
                        <stop offset="0%" stopColor={colors.bowlRim} />
                        <stop offset="40%" stopColor={colors.cylinderMid} />
                        <stop offset="80%" stopColor={colors.cylinderBottom} />
                        <stop offset="100%" stopColor={colors.cylinderShadow} />
                    </radialGradient>

                    {/* ========== 内凹碗状渐变 - 多层深度 ========== */}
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

                    {/* ========== 白色环带渐变 ========== */}
                    <linearGradient id="ringGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor={colors.ringPure} stopOpacity="1" />
                        <stop offset="30%" stopColor={colors.ringLight} stopOpacity="0.98" />
                        <stop offset="70%" stopColor={colors.ringMid} stopOpacity="0.95" />
                        <stop offset="100%" stopColor={colors.ringPure} stopOpacity="0.85" />
                    </linearGradient>

                    {/* ========== 终端卡片渐变 ========== */}
                    <linearGradient id="cardFrameGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#e0f4fa" stopOpacity="0.95" />
                        <stop offset="50%" stopColor={colors.cardGlass} stopOpacity="0.92" />
                        <stop offset="100%" stopColor="#a8d4e4" stopOpacity="0.88" />
                    </linearGradient>

                    <linearGradient id="screenGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor={colors.cardScreenLight} />
                        <stop offset="100%" stopColor={colors.cardScreen} />
                    </linearGradient>

                    <linearGradient id="cardHighlight" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#ffffff" stopOpacity="0.6" />
                        <stop offset="40%" stopColor="#ffffff" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                    </linearGradient>

                    {/* ========== 滤镜 ========== */}
                    <filter id="baseShadow" x="-50%" y="-50%" width="200%" height="200%">
                        <feDropShadow dx="0" dy="12" stdDeviation="20" floodColor="#3070a0" floodOpacity="0.4" />
                    </filter>

                    <filter id="cardShadow" x="-60%" y="-60%" width="220%" height="220%">
                        <feDropShadow dx="0" dy="6" stdDeviation="12" floodColor="#2060a0" floodOpacity="0.35" />
                    </filter>

                    <filter id="screenGlow" x="-20%" y="-20%" width="140%" height="140%">
                        <feGaussianBlur stdDeviation="2" result="blur" />
                        <feMerge>
                            <feMergeNode in="blur" />
                            <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>

                    <filter id="softGlow" x="-50%" y="-50%" width="200%" height="200%">
                        <feGaussianBlur stdDeviation="2.5" result="blur" />
                        <feMerge>
                            <feMergeNode in="blur" />
                            <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>
                </defs>

                {/* ========== 浮盘底座 (精细化) ========== */}
                {/* 主体 */}
                <ellipse
                    cx={center.x}
                    cy={basePlate.y + baseFloatOffset}
                    rx={basePlate.rx}
                    ry={basePlate.ry}
                    fill="url(#basePlateGradient)"
                    filter="url(#baseShadow)"
                />
                {/* 内圈深色线 */}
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
                {/* 边缘高光 (顶部弧) */}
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

                {/* ========== 白色环带 (更突出) ========== */}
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
                {/* 环带顶部高光线 */}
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

                {/* ========== 圆柱体顶面 (唇边) ========== */}
                <ellipse
                    cx={center.x}
                    cy={cylinder.topY + baseFloatOffset}
                    rx={cylinder.rx}
                    ry={cylinder.ry}
                    fill="url(#cylinderTopGradient)"
                />
                {/* 顶面边缘高光 */}
                <ellipse
                    cx={center.x}
                    cy={cylinder.topY + baseFloatOffset}
                    rx={cylinder.rx - 2}
                    ry={cylinder.ry - 1}
                    fill="none"
                    stroke="rgba(255,255,255,0.45)"
                    strokeWidth="2"
                />

                {/* ========== 内凹碗状表面 (多层精细) ========== */}
                {/* 第一层 - 外缘 */}
                <ellipse
                    cx={center.x}
                    cy={cylinder.topY - 3 + baseFloatOffset}
                    rx={cylinder.rx * 0.9}
                    ry={cylinder.ry * 0.85}
                    fill="url(#bowlGradient1)"
                />
                {/* 第二层 */}
                <ellipse
                    cx={center.x}
                    cy={cylinder.topY - 6 + baseFloatOffset}
                    rx={cylinder.rx * 0.78}
                    ry={cylinder.ry * 0.72}
                    fill="url(#bowlGradient2)"
                />
                {/* 第三层 - 深处 */}
                <ellipse
                    cx={center.x}
                    cy={cylinder.topY - 9 + baseFloatOffset}
                    rx={cylinder.rx * 0.65}
                    ry={cylinder.ry * 0.58}
                    fill="url(#bowlGradient3)"
                />
                {/* 第四层 - 核心 */}
                <ellipse
                    cx={center.x}
                    cy={cylinder.topY - 11 + baseFloatOffset}
                    rx={cylinder.rx * 0.5}
                    ry={cylinder.ry * 0.42}
                    fill={colors.bowlCenter}
                    opacity="0.55"
                />

                {/* ========== 顶面水平槽线 ========== */}
                <rect
                    x={center.x - 45}
                    y={cylinder.topY + 10 + baseFloatOffset}
                    width={90}
                    height={8}
                    rx={4}
                    fill={colors.bowlDeep}
                    opacity="0.4"
                />

                {/* ========== 表面旋转光点 ========== */}
                {surfaceHighlights.map((h, i) => (
                    <circle
                        key={`surface-${i}`}
                        cx={h.x}
                        cy={h.y + baseFloatOffset}
                        r={h.size}
                        fill={colors.highlightBright}
                        opacity={h.opacity}
                        filter="url(#softGlow)"
                    />
                ))}

                {sideHighlights.map((h, i) => (
                    <circle
                        key={`side-${i}`}
                        cx={h.x}
                        cy={h.y + baseFloatOffset}
                        r={h.size}
                        fill={colors.highlight}
                        opacity={h.opacity}
                    />
                ))}

                {/* ========== 装饰粒子 ========== */}
                {particles.map((p, i) => (
                    <circle
                        key={`particle-${i}`}
                        cx={p.x}
                        cy={p.y + baseFloatOffset}
                        r={p.size}
                        fill={colors.particle}
                        opacity={p.opacity}
                    />
                ))}

                {/* ========== 终端卡片 (macOS 风格) ========== */}
                <g
                    style={{
                        transform: `scale(${cardBreathScale})`,
                        transformOrigin: `${center.x}px ${card.centerY + cardFloatOffset}px`,
                    }}
                >
                    {/* 卡片阴影层 */}
                    <rect
                        x={cardX + 3}
                        y={cardY + 5}
                        width={card.width}
                        height={card.height}
                        rx={card.cornerRadius}
                        fill="#4080a0"
                        opacity="0.12"
                        filter="url(#cardShadow)"
                    />

                    {/* 卡片厚度层 */}
                    <rect
                        x={cardX + 2}
                        y={cardY + 4}
                        width={card.width}
                        height={card.height}
                        rx={card.cornerRadius}
                        fill="#90c0d8"
                        opacity="0.6"
                    />

                    {/* 卡片主框架 (玻璃边框) */}
                    <rect
                        x={cardX}
                        y={cardY}
                        width={card.width}
                        height={card.height}
                        rx={card.cornerRadius}
                        fill="url(#cardFrameGradient)"
                    />

                    {/* 顶部高光 */}
                    <rect
                        x={cardX + 6}
                        y={cardY + 4}
                        width={card.width - 12}
                        height={card.height * 0.25}
                        rx={card.cornerRadius - 4}
                        fill="url(#cardHighlight)"
                    />

                    {/* 外边框 */}
                    <rect
                        x={cardX}
                        y={cardY}
                        width={card.width}
                        height={card.height}
                        rx={card.cornerRadius}
                        fill="none"
                        stroke="rgba(255,255,255,0.75)"
                        strokeWidth="2"
                    />

                    {/* ===== 屏幕区域 ===== */}
                    <rect
                        x={cardX + card.bezelWidth + 2}
                        y={cardY + card.bezelWidth + 2}
                        width={card.width - (card.bezelWidth + 2) * 2}
                        height={card.height - (card.bezelWidth + 2) * 2}
                        rx={card.cornerRadius - 4}
                        fill="url(#screenGradient)"
                    />

                    {/* 屏幕内边框 */}
                    <rect
                        x={cardX + card.bezelWidth + 2}
                        y={cardY + card.bezelWidth + 2}
                        width={card.width - (card.bezelWidth + 2) * 2}
                        height={card.height - (card.bezelWidth + 2) * 2}
                        rx={card.cornerRadius - 4}
                        fill="none"
                        stroke="rgba(0,0,0,0.3)"
                        strokeWidth="1"
                    />

                    {/* ===== 窗口控制按钮 (红黄绿) - 2x ===== */}
                    <circle
                        cx={cardX + card.bezelWidth + 24}
                        cy={cardY + card.bezelWidth + 24}
                        r={8}
                        fill={colors.terminalRed}
                    />
                    <circle
                        cx={cardX + card.bezelWidth + 48}
                        cy={cardY + card.bezelWidth + 24}
                        r={8}
                        fill={colors.terminalYellow}
                    />
                    <circle
                        cx={cardX + card.bezelWidth + 72}
                        cy={cardY + card.bezelWidth + 24}
                        r={8}
                        fill={colors.terminalGreen}
                    />

                    {/* ===== 终端内容 - 2x ===== */}
                    {/* 命令提示符 */}
                    <text
                        x={cardX + card.bezelWidth + 20}
                        y={cardY + card.bezelWidth + 65}
                        fontFamily="Monaco, monospace"
                        fontSize="18"
                        fill={colors.terminalText}
                        filter="url(#screenGlow)"
                    >
                        $ deploy --online
                    </text>

                    {/* 加载条背景 */}
                    <rect
                        x={cardX + card.bezelWidth + 20}
                        y={cardY + card.bezelWidth + 80}
                        width={card.width - (card.bezelWidth + 2) * 2 - 36}
                        height={6}
                        rx={3}
                        fill="#2a3a48"
                    />

                    {/* 加载条进度 */}
                    <rect
                        x={cardX + card.bezelWidth + 20}
                        y={cardY + card.bezelWidth + 80}
                        width={(card.width - (card.bezelWidth + 2) * 2 - 36) * loadingProgress}
                        height={6}
                        rx={3}
                        fill={colors.terminalBar}
                        filter="url(#screenGlow)"
                    />

                    {/* 状态文本 */}
                    <text
                        x={cardX + card.bezelWidth + 20}
                        y={cardY + card.bezelWidth + 110}
                        fontFamily="Monaco, monospace"
                        fontSize="16"
                        fill={colors.terminalDim}
                    >
                        connecting...
                    </text>

                    {/* 代码行模拟 */}
                    <rect
                        x={cardX + card.bezelWidth + 20}
                        y={cardY + card.bezelWidth + 130}
                        width={120}
                        height={8}
                        rx={4}
                        fill={colors.terminalDim}
                        opacity="0.4"
                    />
                    <rect
                        x={cardX + card.bezelWidth + 20}
                        y={cardY + card.bezelWidth + 146}
                        width={160}
                        height={8}
                        rx={4}
                        fill={colors.terminalDim}
                        opacity="0.3"
                    />
                    <rect
                        x={cardX + card.bezelWidth + 20}
                        y={cardY + card.bezelWidth + 162}
                        width={90}
                        height={8}
                        rx={4}
                        fill={colors.terminalDim}
                        opacity="0.25"
                    />

                    {/* 光标 */}
                    {cursorVisible && (
                        <rect
                            x={cardX + card.bezelWidth + 20}
                            y={cardY + card.bezelWidth + 180}
                            width={12}
                            height={16}
                            fill={colors.terminalCursor}
                            opacity="0.9"
                            filter="url(#screenGlow)"
                        />
                    )}
                </g>
            </svg>
        </div>
    );
};
