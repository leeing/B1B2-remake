import React from "react";
import { useCurrentFrame } from "remotion";
import { IconBase, baseLayout } from "../components/IconBase";

/**
 * PlatformIcon - 平台化图标
 * 
 * 科幻风格微服务架构可视化
 */
export const PlatformIcon: React.FC = () => {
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

    // 平台层配置
    const layers = [
        { y: 130, width: 200, height: 22, color: "#00f5d4", label: "INFRASTRUCTURE" },
        { y: 100, width: 170, height: 22, color: "#00bbf9", label: "DATA LAYER" },
        { y: 70, width: 140, height: 22, color: "#9b5de5", label: "BUSINESS" },
        { y: 40, width: 110, height: 22, color: "#f15bb5", label: "API" },
    ];

    const flowOffset = (frame * 2) % 60;

    return (
        <IconBase frame={frame}>
            <defs>
                {layers.map((layer, i) => (
                    <linearGradient key={`layerGrad-${i}`} id={`platformGrad${i}`} x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor={layer.color} stopOpacity="0.7" />
                        <stop offset="50%" stopColor={layer.color} stopOpacity="1" />
                        <stop offset="100%" stopColor={layer.color} stopOpacity="0.7" />
                    </linearGradient>
                ))}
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

                {/* 标题 */}
                <text x={screenX + 12} y={screenY + 22} fontFamily="Monaco, monospace" fontSize="12" fill="#00bbf9" opacity="0.9">▲ PLATFORM STACK</text>

                {/* 流动线 */}
                <line x1={screenX + 25} y1={screenY + 35} x2={screenX + 25} y2={screenY + screenH - 15} stroke="#00f5d4" strokeWidth="2" strokeDasharray="6,6" strokeDashoffset={-flowOffset} opacity="0.4" />
                <line x1={screenX + screenW - 25} y1={screenY + 35} x2={screenX + screenW - 25} y2={screenY + screenH - 15} stroke="#00f5d4" strokeWidth="2" strokeDasharray="6,6" strokeDashoffset={flowOffset} opacity="0.4" />

                {/* 平台层 */}
                {layers.map((layer, i) => {
                    const layerBreath = Math.sin(frame * 0.04 + i * 0.7) * 2;
                    const layerX = screenX + (screenW - layer.width) / 2;
                    const layerY = screenY + layer.y + layerBreath;

                    return (
                        <g key={`layer-${i}`}>
                            {/* 3D 右侧面 */}
                            <path
                                d={`
                                    M ${layerX + layer.width} ${layerY}
                                    L ${layerX + layer.width + 8} ${layerY - 5}
                                    L ${layerX + layer.width + 8} ${layerY + layer.height - 5}
                                    L ${layerX + layer.width} ${layerY + layer.height}
                                    Z
                                `}
                                fill={layer.color}
                                opacity="0.4"
                            />
                            {/* 3D 底面 */}
                            <path
                                d={`
                                    M ${layerX} ${layerY + layer.height}
                                    L ${layerX + 8} ${layerY + layer.height - 5}
                                    L ${layerX + layer.width + 8} ${layerY + layer.height - 5}
                                    L ${layerX + layer.width} ${layerY + layer.height}
                                    Z
                                `}
                                fill={layer.color}
                                opacity="0.25"
                            />
                            {/* 主面 */}
                            <rect x={layerX} y={layerY} width={layer.width} height={layer.height} rx={4} fill={`url(#platformGrad${i})`} filter="url(#screenGlow)" />
                            {/* 高光 */}
                            <rect x={layerX + 6} y={layerY + 3} width={layer.width - 12} height={4} rx={2} fill="#ffffff" opacity="0.3" />
                            {/* 标签 */}
                            <text x={layerX + layer.width / 2} y={layerY + 15} fontFamily="Monaco, monospace" fontSize="9" fill="#ffffff" textAnchor="middle" opacity="0.9">{layer.label}</text>
                        </g>
                    );
                })}

                {/* 连接箭头 */}
                {[0, 1, 2].map((i) => (
                    <g key={`arrow-${i}`} opacity={0.5 + Math.sin(frame * 0.1 + i) * 0.3}>
                        <line x1={screenX + screenW / 2} y1={screenY + 60 + i * 30} x2={screenX + screenW / 2} y2={screenY + 68 + i * 30} stroke="#ffffff" strokeWidth="2" />
                        <polygon points={`${screenX + screenW / 2},${screenY + 68 + i * 30} ${screenX + screenW / 2 - 4},${screenY + 62 + i * 30} ${screenX + screenW / 2 + 4},${screenY + 62 + i * 30}`} fill="#ffffff" />
                    </g>
                ))}

                {/* 角落装饰 */}
                <path d={`M ${screenX + 8} ${screenY + 8} L ${screenX + 8} ${screenY + 18} M ${screenX + 8} ${screenY + 8} L ${screenX + 18} ${screenY + 8}`} stroke="#00bbf9" strokeWidth="2" opacity="0.6" />
                <path d={`M ${screenX + screenW - 8} ${screenY + 8} L ${screenX + screenW - 8} ${screenY + 18} M ${screenX + screenW - 8} ${screenY + 8} L ${screenX + screenW - 18} ${screenY + 8}`} stroke="#00bbf9" strokeWidth="2" opacity="0.6" />
            </g>
        </IconBase>
    );
};
