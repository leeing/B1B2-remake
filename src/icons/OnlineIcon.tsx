import React from "react";
import { useCurrentFrame } from "remotion";
import { IconBase, baseLayout } from "../components/IconBase";

/**
 * OnlineIcon - 线上化图标
 * 
 * macOS 风格终端，代表线上服务/数字化运营
 */
export const OnlineIcon: React.FC = () => {
    const frame = useCurrentFrame();
    const { center } = baseLayout;

    const cardFloatOffset = Math.sin(frame * 0.07) * 10;
    const cardBreathScale = 1 + Math.sin(frame * 0.05) * 0.012;
    const cursorVisible = Math.floor(frame / 15) % 2 === 0;
    const loadingProgress = Math.min(1, ((frame % 90) / 60));

    const card = { width: 280, height: 220, cornerRadius: 24, centerY: center.y - 180, bezelWidth: 8 };
    const cardX = center.x - card.width / 2;
    const cardY = card.centerY - card.height / 2 + cardFloatOffset;

    const colors = {
        terminalRed: "#ff5f57",
        terminalYellow: "#febc2e",
        terminalGreen: "#28c840",
        terminalText: "#50e890",
        terminalDim: "#40b870",
        terminalBar: "#40d080",
    };

    return (
        <IconBase frame={frame}>
            <g style={{ transform: `scale(${cardBreathScale})`, transformOrigin: `${center.x}px ${card.centerY + cardFloatOffset}px` }}>
                {/* 卡片阴影 */}
                <rect x={cardX + 3} y={cardY + 5} width={card.width} height={card.height} rx={card.cornerRadius} fill="#4080a0" opacity="0.12" filter="url(#cardShadow)" />
                {/* 卡片厚度 */}
                <rect x={cardX + 2} y={cardY + 4} width={card.width} height={card.height} rx={card.cornerRadius} fill="#90c0d8" opacity="0.6" />
                {/* 卡片主体 */}
                <rect x={cardX} y={cardY} width={card.width} height={card.height} rx={card.cornerRadius} fill="url(#cardFrameGradient)" />
                {/* 顶部高光 */}
                <rect x={cardX + 6} y={cardY + 4} width={card.width - 12} height={card.height * 0.25} rx={card.cornerRadius - 4} fill="url(#cardHighlight)" />
                {/* 外边框 */}
                <rect x={cardX} y={cardY} width={card.width} height={card.height} rx={card.cornerRadius} fill="none" stroke="rgba(255,255,255,0.75)" strokeWidth="2" />

                {/* 屏幕区域 */}
                <rect x={cardX + card.bezelWidth + 2} y={cardY + card.bezelWidth + 2} width={card.width - (card.bezelWidth + 2) * 2} height={card.height - (card.bezelWidth + 2) * 2} rx={card.cornerRadius - 4} fill="url(#screenGradient)" />
                <rect x={cardX + card.bezelWidth + 2} y={cardY + card.bezelWidth + 2} width={card.width - (card.bezelWidth + 2) * 2} height={card.height - (card.bezelWidth + 2) * 2} rx={card.cornerRadius - 4} fill="none" stroke="rgba(0,0,0,0.3)" strokeWidth="1" />

                {/* 窗口控制按钮 */}
                <circle cx={cardX + card.bezelWidth + 24} cy={cardY + card.bezelWidth + 24} r={8} fill={colors.terminalRed} />
                <circle cx={cardX + card.bezelWidth + 48} cy={cardY + card.bezelWidth + 24} r={8} fill={colors.terminalYellow} />
                <circle cx={cardX + card.bezelWidth + 72} cy={cardY + card.bezelWidth + 24} r={8} fill={colors.terminalGreen} />

                {/* 终端内容 */}
                <text x={cardX + card.bezelWidth + 20} y={cardY + card.bezelWidth + 65} fontFamily="Monaco, monospace" fontSize="18" fill={colors.terminalText} filter="url(#screenGlow)">$ deploy --online</text>

                {/* 加载条 */}
                <rect x={cardX + card.bezelWidth + 20} y={cardY + card.bezelWidth + 80} width={card.width - (card.bezelWidth + 2) * 2 - 36} height={6} rx={3} fill="#2a3a48" />
                <rect x={cardX + card.bezelWidth + 20} y={cardY + card.bezelWidth + 80} width={(card.width - (card.bezelWidth + 2) * 2 - 36) * loadingProgress} height={6} rx={3} fill={colors.terminalBar} filter="url(#screenGlow)" />

                <text x={cardX + card.bezelWidth + 20} y={cardY + card.bezelWidth + 110} fontFamily="Monaco, monospace" fontSize="16" fill={colors.terminalDim}>connecting...</text>

                {/* 代码行 */}
                <rect x={cardX + card.bezelWidth + 20} y={cardY + card.bezelWidth + 130} width={120} height={8} rx={4} fill={colors.terminalDim} opacity="0.4" />
                <rect x={cardX + card.bezelWidth + 20} y={cardY + card.bezelWidth + 146} width={160} height={8} rx={4} fill={colors.terminalDim} opacity="0.3" />
                <rect x={cardX + card.bezelWidth + 20} y={cardY + card.bezelWidth + 162} width={90} height={8} rx={4} fill={colors.terminalDim} opacity="0.25" />

                {/* 光标 */}
                {cursorVisible && <rect x={cardX + card.bezelWidth + 20} y={cardY + card.bezelWidth + 180} width={12} height={16} fill={colors.terminalText} opacity="0.9" filter="url(#screenGlow)" />}
            </g>
        </IconBase>
    );
};
