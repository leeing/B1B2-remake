import React from "react";
import { useCurrentFrame } from "remotion";
import { IconBase, baseLayout } from "../components/IconBase";

/**
 * EcosystemIcon - 生态化图标
 * 
 * 科幻风格生态网络可视化
 */
export const EcosystemIcon: React.FC = () => {
    const frame = useCurrentFrame();
    const { center } = baseLayout;

    const cardFloatOffset = Math.sin(frame * 0.07) * 10;
    const cardBreathScale = 1 + Math.sin(frame * 0.05) * 0.012;
    const orbitAngle = frame * 0.012;

    const card = { width: 280, height: 220, cornerRadius: 24, centerY: center.y - 180, bezelWidth: 8 };
    const cardX = center.x - card.width / 2;
    const cardY = card.centerY - card.height / 2 + cardFloatOffset;
    const screenX = cardX + card.bezelWidth + 2;
    const screenY = cardY + card.bezelWidth + 2;
    const screenW = card.width - (card.bezelWidth + 2) * 2;
    const screenH = card.height - (card.bezelWidth + 2) * 2;

    const netCenter = { x: screenX + screenW / 2, y: screenY + screenH / 2 + 5 };

    // 伙伴节点
    const partners = [
        { angle: 0, dist: 60, r: 16, color: "#00f5d4", label: "PAY" },
        { angle: Math.PI * 0.4, dist: 65, r: 14, color: "#00bbf9", label: "CLOUD" },
        { angle: Math.PI * 0.8, dist: 58, color: "#fee440", r: 15, label: "LOAN" },
        { angle: Math.PI * 1.2, dist: 62, r: 13, color: "#9b5de5", label: "INS" },
        { angle: Math.PI * 1.6, dist: 60, r: 15, color: "#f15bb5", label: "INVEST" },
    ].map((p, i) => ({
        ...p,
        x: Math.cos(p.angle + orbitAngle) * p.dist,
        y: Math.sin(p.angle + orbitAngle) * p.dist * 0.7,
        pulse: 0.7 + Math.sin(frame * 0.08 + i * 1.2) * 0.3,
    }));

    // 数据流粒子
    const flowParticles = Array.from({ length: 12 }, (_, i) => {
        const progress = ((frame * 0.03 + i / 12) % 1);
        const partnerIdx = i % partners.length;
        const p = partners[partnerIdx];
        const direction = i % 2 === 0 ? progress : 1 - progress;
        return {
            x: netCenter.x + p.x * direction,
            y: netCenter.y + p.y * direction,
            opacity: Math.sin(direction * Math.PI) * 0.8,
            size: 3,
            color: p.color,
        };
    });

    return (
        <IconBase frame={frame}>
            <defs>
                <radialGradient id="ecoHubGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#f15bb5" stopOpacity="0.6" />
                    <stop offset="100%" stopColor="#f15bb5" stopOpacity="0" />
                </radialGradient>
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
                <text x={screenX + 12} y={screenY + 22} fontFamily="Monaco, monospace" fontSize="12" fill="#f15bb5" opacity="0.9">⬡ ECOSYSTEM NET</text>
                <text x={screenX + screenW - 55} y={screenY + 22} fontFamily="Monaco, monospace" fontSize="10" fill="#00f5d4" opacity="0.7">5 NODES</text>

                {/* 中心光晕 */}
                <ellipse cx={netCenter.x} cy={netCenter.y} rx={35} ry={30} fill="url(#ecoHubGlow)" opacity={0.5 + Math.sin(frame * 0.06) * 0.2} />

                {/* 轨道环 */}
                <ellipse cx={netCenter.x} cy={netCenter.y} rx={65} ry={45} fill="none" stroke="#3a4a58" strokeWidth="1" strokeDasharray="4,4" opacity="0.5" />

                {/* 伙伴连接环 */}
                {partners.map((p, i) => {
                    const next = partners[(i + 1) % partners.length];
                    return (
                        <line
                            key={`ring-${i}`}
                            x1={netCenter.x + p.x}
                            y1={netCenter.y + p.y}
                            x2={netCenter.x + next.x}
                            y2={netCenter.y + next.y}
                            stroke="#00f5d4"
                            strokeWidth="1.5"
                            opacity="0.25"
                            strokeDasharray="3,3"
                        />
                    );
                })}

                {/* 中心到伙伴连线 */}
                {partners.map((p, i) => (
                    <line
                        key={`conn-${i}`}
                        x1={netCenter.x}
                        y1={netCenter.y}
                        x2={netCenter.x + p.x}
                        y2={netCenter.y + p.y}
                        stroke={p.color}
                        strokeWidth="2"
                        opacity={p.pulse * 0.6}
                        filter="url(#screenGlow)"
                    />
                ))}

                {/* 数据流粒子 */}
                {flowParticles.map((p, i) => (
                    <circle key={`flow-${i}`} cx={p.x} cy={p.y} r={p.size} fill={p.color} opacity={p.opacity} />
                ))}

                {/* 伙伴节点 */}
                {partners.map((p, i) => (
                    <g key={`partner-${i}`}>
                        <circle
                            cx={netCenter.x + p.x}
                            cy={netCenter.y + p.y}
                            r={p.r * (1 + Math.sin(frame * 0.06 + i * 0.8) * 0.1)}
                            fill={p.color}
                            opacity={p.pulse}
                            filter="url(#screenGlow)"
                        />
                        <text x={netCenter.x + p.x} y={netCenter.y + p.y + 4} fontFamily="Monaco, monospace" fontSize="8" fill="#ffffff" textAnchor="middle" fontWeight="bold">{p.label}</text>
                    </g>
                ))}

                {/* 中心节点 */}
                <circle cx={netCenter.x} cy={netCenter.y} r={22 * (1 + Math.sin(frame * 0.05) * 0.08)} fill="#f15bb5" filter="url(#screenGlow)" />
                <circle cx={netCenter.x} cy={netCenter.y} r={14} fill="#ff7ec5" opacity="0.7" />
                <text x={netCenter.x} y={netCenter.y + 4} fontFamily="Monaco, monospace" fontSize="10" fill="#ffffff" textAnchor="middle" fontWeight="bold">HUB</text>

                {/* 角落装饰 */}
                <path d={`M ${screenX + 8} ${screenY + screenH - 8} L ${screenX + 8} ${screenY + screenH - 18} M ${screenX + 8} ${screenY + screenH - 8} L ${screenX + 18} ${screenY + screenH - 8}`} stroke="#f15bb5" strokeWidth="2" opacity="0.6" />
                <path d={`M ${screenX + screenW - 8} ${screenY + screenH - 8} L ${screenX + screenW - 8} ${screenY + screenH - 18} M ${screenX + screenW - 8} ${screenY + screenH - 8} L ${screenX + screenW - 18} ${screenY + screenH - 8}`} stroke="#f15bb5" strokeWidth="2" opacity="0.6" />
            </g>
        </IconBase>
    );
};
