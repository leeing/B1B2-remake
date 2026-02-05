import React from "react";
import { Composition } from "remotion";
import { OnlineIcon } from "./icons/OnlineIcon";
import { DataIcon } from "./icons/DataIcon";
import { IntelligentIcon } from "./icons/IntelligentIcon";
import { PlatformIcon } from "./icons/PlatformIcon";
import { EcosystemIcon } from "./icons/EcosystemIcon";

/**
 * 招商银行数字化转型五大图标
 * 
 * - OnlineIcon: 线上化 (终端)
 * - DataIcon: 数据化 (数据仪表盘)
 * - IntelligentIcon: 智能化 (AI芯片)
 * - PlatformIcon: 平台化 (堆叠架构)
 * - EcosystemIcon: 生态化 (生态网络)
 */
export const RemotionRoot: React.FC = () => {
  const commonConfig = {
    durationInFrames: 180, // 6秒循环
    fps: 30,
    width: 800,
    height: 800,
  };

  return (
    <>
      <Composition
        id="OnlineIcon"
        component={OnlineIcon}
        {...commonConfig}
      />
      <Composition
        id="DataIcon"
        component={DataIcon}
        {...commonConfig}
      />
      <Composition
        id="IntelligentIcon"
        component={IntelligentIcon}
        {...commonConfig}
      />
      <Composition
        id="PlatformIcon"
        component={PlatformIcon}
        {...commonConfig}
      />
      <Composition
        id="EcosystemIcon"
        component={EcosystemIcon}
        {...commonConfig}
      />
    </>
  );
};
