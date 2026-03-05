import * as React from "react";
import renovaredLogo from "@/app/renovared-logo.svg";

interface RenovaRedIconProps {
  width?: number | string;
  height?: number | string;
  color?: string;
  strokeWidth?: number;
  className?: string;
}

const RenovaRedIcon: React.FC<RenovaRedIconProps> = React.memo(
  ({ width = 24, height = 24, className = "" }) => {
    return (
      <img
        src={renovaredLogo.src}
        alt="RenovaRed logo"
        width={typeof width === "number" ? width : undefined}
        height={typeof height === "number" ? height : undefined}
        style={{
          width: typeof width === "string" ? width : undefined,
          height: typeof height === "string" ? height : undefined,
        }}
        className={className}
      />
    );
  },
);

RenovaRedIcon.displayName = "RenovaRedIcon";

export default RenovaRedIcon;
