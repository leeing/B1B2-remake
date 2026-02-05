import React from "react";
import { useCurrentFrame } from "remotion";
import { IconBase, baseLayout } from "../components/IconBase";

/**
 * IntelligentIcon - 智能化图标
 * 
 * 科幻风格AI神经网络界面
 */
export const IntelligentIcon: React.FC = () => {
    const frame = useCurrentFrame();
    const { center } = baseLayout;

    const cardFloatOffset = Math.sin(frame * 0.07) * 10;
    const cardBreathScale = 1 + Math.sin(frame * 0.05) * 0.012;
    const pulsePhase = frame * 0.1;

    const card = { width: 280, height: 220, cornerRadius: 24, centerY: center.y - 180, bezelWidth: 8 };
    const cardX = center.x - card.width / 2;
    const cardY = card.centerY - card.height / 2 + cardFloatOffset;
    const screenX = cardX + card.bezelWidth + 2;
    const screenY = cardY + card.bezelWidth + 2;
    const screenW = card.width - (card.bezelWidth + 2) * 2;
    const screenH = card.height - (card.bezelWidth + 2) * 2;

    const brainCenter = { x: screenX + screenW / 2, y: screenY + screenH / 2 + 10 };

    // 神经网络节点
    const nodes = [
        { x: 0, y: 0, r: 20, color: "#9b5de5" },
        ...Array.from({ length: 6 }, (_, i) => ({
            x: Math.cos((i / 6) * Math.PI * 2) * 45,
            y: Math.sin((i / 6) * Math.PI * 2) * 35,
            r: 10,
            color: "#00bbf9",
        })),
        ...Array.from({ length: 8 }, (_, i) => ({
            x: Math.cos((i / 8) * Math.PI * 2 + 0.2) * 80,
            y: Math.sin((i / 8) * Math.PI * 2 + 0.2) * 55,
            r: 6,
            color: "#00f5d4",
        })),
    ];

    // 扫描线
    const scanLineY = screenY + 30 + ((frame * 1.5) % (screenH - 40));

    return (
        <IconBase frame={frame}>
            <defs>
                <radialGradient id="aiCoreGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#9b5de5" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#9b5de5" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="scanLine" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#00f5d4" stopOpacity="0" />
                    <stop offset="50%" stopColor="#00f5d4" stopOpacity="0.6" />
                    <stop offset="100%" stopColor="#00f5d4" stopOpacity="0" />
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

                {/* 标题 */}
                <text x={screenX + 12} y={screenY + 22} fontFamily="Monaco, monospace" fontSize="12" fill="#9b5de5" opacity="0.9">◆ NEURAL NETWORK</text>
                <text x={screenX + screenW - 60} y={screenY + 22} fontFamily="Monaco, monospace" fontSize="10" fill="#00f5d4" opacity="0.7">ACTIVE</text>

                {/* 扫描线 */}
                <rect x={screenX + 5} y={scanLineY} width={screenW - 10} height={2} fill="url(#scanLine)" />

                {/* AI核心光晕 */}
                <ellipse cx={brainCenter.x} cy={brainCenter.y} rx={50} ry={40} fill="url(#aiCoreGlow)" opacity={0.4 + Math.sin(pulsePhase) * 0.2} />

                {/* 连接线 */}
                {nodes.slice(1).map((node, i) => (
                    <line
                        key={`conn-${i}`}
                        x1={brainCenter.x}
                        y1={brainCenter.y}
                        x2={brainCenter.x + node.x}
                        y2={brainCenter.y + node.y}
                        stroke={node.color}
                        strokeWidth="1.5"
                        opacity={0.3 + Math.sin(pulsePhase + i * 0.5) * 0.25}
                    />
                ))}

                {/* 外层连接 */}
                {nodes.slice(7).map((node, i, arr) => {
                    const next = arr[(i + 1) % arr.length];
                    return (
                        <line
                            key={`outer-${i}`}
                            x1={brainCenter.x + node.x}
                            y1={brainCenter.y + node.y}
                            x2={brainCenter.x + next.x}
                            y2={brainCenter.y + next.y}
                            stroke="#00f5d4"
                            strokeWidth="1"
                            opacity={0.2 + Math.sin(pulsePhase + i * 0.3) * 0.15}
                        />
                    );
                })}

                {/* 节点 */}
                {nodes.map((node, i) => {
                    const pulse = 0.6 + Math.sin(pulsePhase + i * 0.6) * 0.4;
                    return (
                        <g key={`node-${i}`}>
                            <circle
                                cx={brainCenter.x + node.x}
                                cy={brainCenter.y + node.y}
                                r={node.r * (1 + Math.sin(pulsePhase + i * 0.5) * 0.15)}
                                fill={node.color}
                                opacity={pulse}
                                filter="url(#screenGlow)"
                            />
                            {i === 0 && (
                                <text x={brainCenter.x} y={brainCenter.y + 5} fontFamily="Monaco, monospace" fontSize="12" fill="#ffffff" textAnchor="middle" fontWeight="bold">AI</text>
                            )}
                        </g>
                    );
                })}

                {/* 状态指示 */}
                <circle cx={screenX + screenW - 20} y={screenY + 18} r={4} fill="#00f5d4" opacity={0.5 + Math.sin(frame * 0.2) * 0.5} />

                {/* 角落装饰 */}
                <path d={`M ${screenX + 8} ${screenY + screenH - 8} L ${screenX + 8} ${screenY + screenH - 18} M ${screenX + 8} ${screenY + screenH - 8} L ${screenX + 18} ${screenY + screenH - 8}`} stroke="#9b5de5" strokeWidth="2" opacity="0.6" />
                <path d={`M ${screenX + screenW - 8} ${screenY + screenH - 8} L ${screenX + screenW - 8} ${screenY + screenH - 18} M ${screenX + screenW - 8} ${screenY + screenH - 8} L ${screenX + screenW - 18} ${screenY + screenH - 8}`} stroke="#9b5de5" strokeWidth="2" opacity="0.6" />
            </g>
        </IconBase>
    );
};
