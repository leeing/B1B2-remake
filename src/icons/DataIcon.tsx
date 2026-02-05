import React from "react";
import { useCurrentFrame } from "remotion";
import { IconBase, baseLayout } from "../components/IconBase";

/**
 * DataIcon - 数据化图标
 * 
 * 科幻风格数据仪表盘，实时数据流动效果
 */
export const DataIcon: React.FC = () => {
    const frame = useCurrentFrame();
    const { center } = baseLayout;

    const cardFloatOffset = Math.sin(frame * 0.07) * 10;
    const cardBreathScale = 1 + Math.sin(frame * 0.05) * 0.012;

    const card = { width: 280, height: 220, cornerRadius: 24, centerY: center.y - 180, bezelWidth: 8 };
    const cardX = center.x - card.width / 2;
    const cardY = card.centerY - card.height / 2 + cardFloatOffset;
    const screenX = cardX + card.bezelWidth + 2;
    const screenY = cardY + card.bezelWidth + 2;
    const screenW = card.width - (card.bezelWidth + 2) * 2;
    const screenH = card.height - (card.bezelWidth + 2) * 2;

    // 柱状图动画
    const bars = [
        { baseHeight: 45, color: "#00f5d4" },
        { baseHeight: 70, color: "#00bbf9" },
        { baseHeight: 95, color: "#9b5de5" },
        { baseHeight: 60, color: "#f15bb5" },
        { baseHeight: 80, color: "#fee440" },
    ].map((bar, i) => ({
        ...bar,
        height: bar.baseHeight + Math.sin(frame * 0.08 + i * 0.8) * 15,
    }));

    // 波形数据
    const wavePoints = Array.from({ length: 20 }, (_, i) => {
        const x = screenX + 15 + (i / 19) * (screenW - 30);
        const y = screenY + 55 + Math.sin(frame * 0.1 + i * 0.5) * 12;
        return `${x},${y}`;
    }).join(" ");

    // 数据流粒子
    const dataParticles = Array.from({ length: 8 }, (_, i) => ({
        x: screenX + 15 + ((frame * 2 + i * 30) % (screenW - 30)),
        y: screenY + 55 + Math.sin(frame * 0.1 + i) * 10,
        opacity: 0.5 + Math.sin(frame * 0.15 + i) * 0.3,
    }));

    return (
        <IconBase frame={frame}>
            <defs>
                <linearGradient id="dataWaveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#00f5d4" />
                    <stop offset="50%" stopColor="#00bbf9" />
                    <stop offset="100%" stopColor="#9b5de5" />
                </linearGradient>
                <linearGradient id="dataBarGlow" x1="0%" y1="100%" x2="0%" y2="0%">
                    <stop offset="0%" stopColor="currentColor" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="currentColor" stopOpacity="1" />
                </linearGradient>
            </defs>

            <g style={{ transform: `scale(${cardBreathScale})`, transformOrigin: `${center.x}px ${card.centerY + cardFloatOffset}px` }}>
                {/* 卡片 */}
                <rect x={cardX + 3} y={cardY + 5} width={card.width} height={card.height} rx={card.cornerRadius} fill="#4080a0" opacity="0.12" filter="url(#cardShadow)" />
                <rect x={cardX + 2} y={cardY + 4} width={card.width} height={card.height} rx={card.cornerRadius} fill="#90c0d8" opacity="0.6" />
                <rect x={cardX} y={cardY} width={card.width} height={card.height} rx={card.cornerRadius} fill="url(#cardFrameGradient)" />
                <rect x={cardX + 6} y={cardY + 4} width={card.width - 12} height={card.height * 0.25} rx={card.cornerRadius - 4} fill="url(#cardHighlight)" />
                <rect x={cardX} y={cardY} width={card.width} height={card.height} rx={card.cornerRadius} fill="none" stroke="rgba(255,255,255,0.75)" strokeWidth="2" />

                {/* 屏幕 */}
                <rect x={screenX} y={screenY} width={screenW} height={screenH} rx={card.cornerRadius - 4} fill="url(#screenGradient)" />
                <rect x={screenX} y={screenY} width={screenW} height={screenH} rx={card.cornerRadius - 4} fill="none" stroke="rgba(0,0,0,0.3)" strokeWidth="1" />

                {/* 标题栏 */}
                <text x={screenX + 12} y={screenY + 22} fontFamily="Monaco, monospace" fontSize="12" fill="#00f5d4" opacity="0.9">● LIVE DATA STREAM</text>
                <text x={screenX + screenW - 50} y={screenY + 22} fontFamily="Monaco, monospace" fontSize="10" fill="#00bbf9" opacity="0.7">{`${Math.floor(frame / 30)}:${String(frame % 30).padStart(2, '0')}`}</text>

                {/* 波形图 */}
                <polyline
                    points={wavePoints}
                    fill="none"
                    stroke="url(#dataWaveGradient)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    filter="url(#screenGlow)"
                />

                {/* 数据粒子 */}
                {dataParticles.map((p, i) => (
                    <circle key={`particle-${i}`} cx={p.x} cy={p.y} r={3} fill="#00f5d4" opacity={p.opacity} filter="url(#screenGlow)" />
                ))}

                {/* 分隔线 */}
                <line x1={screenX + 12} y1={screenY + 75} x2={screenX + screenW - 12} y2={screenY + 75} stroke="#3a4a58" strokeWidth="1" />

                {/* 柱状图 */}
                {bars.map((bar, i) => {
                    const barWidth = 32;
                    const gap = (screenW - 30 - barWidth * 5) / 4;
                    const x = screenX + 15 + i * (barWidth + gap);
                    const y = screenY + screenH - 15 - bar.height;
                    return (
                        <g key={`bar-${i}`}>
                            <rect x={x} y={y} width={barWidth} height={bar.height} rx={4} fill={bar.color} opacity="0.85" filter="url(#screenGlow)" />
                            <rect x={x + 4} y={y + 4} width={8} height={bar.height - 8} rx={2} fill="#ffffff" opacity="0.25" />
                        </g>
                    );
                })}

                {/* 数据标签 */}
                <text x={screenX + 12} y={screenY + screenH - 5} fontFamily="Monaco, monospace" fontSize="10" fill="#00bbf9" opacity="0.6">Q1   Q2   Q3   Q4   Q5</text>

                {/* 角落装饰 */}
                <path d={`M ${screenX + 8} ${screenY + 8} L ${screenX + 8} ${screenY + 18} M ${screenX + 8} ${screenY + 8} L ${screenX + 18} ${screenY + 8}`} stroke="#00f5d4" strokeWidth="2" opacity="0.6" />
                <path d={`M ${screenX + screenW - 8} ${screenY + 8} L ${screenX + screenW - 8} ${screenY + 18} M ${screenX + screenW - 8} ${screenY + 8} L ${screenX + screenW - 18} ${screenY + 8}`} stroke="#00f5d4" strokeWidth="2" opacity="0.6" />
            </g>
        </IconBase>
    );
};
