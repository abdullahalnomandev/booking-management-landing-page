"use client";

import { AntdRegistry } from "@ant-design/nextjs-registry";
import { ConfigProvider, theme } from "antd";

export function AntdProvider({ children }: { children: React.ReactNode }) {
  return (
    <AntdRegistry>
      <ConfigProvider
        theme={{
          algorithm: theme.defaultAlgorithm,
          token: {
            colorPrimary: "#0f3b2c",
            colorText: "#171717",
            colorTextPlaceholder: "#737373",
            colorPrimaryBg: "#e8f0ed",
            controlItemBgActive: "#0f3b2c",
            controlItemBgHover: "#e8f0ed",
            borderRadius: 8,
            fontFamily: "var(--font-inter), system-ui, sans-serif",
            controlOutline: "transparent",
            controlOutlineWidth: 0,
          },
          components: {
            Input: {
              paddingBlock: 0,
              paddingInline: 0,
              activeBorderColor: "transparent",
              hoverBorderColor: "transparent",
              activeShadow: "0 0 0 0 transparent",
            },
            Select: {
              optionSelectedColor: "#ffffff",
            },
            DatePicker: {
              paddingBlock: 0,
              paddingInline: 0,
              activeBorderColor: "transparent",
              hoverBorderColor: "transparent",
              activeShadow: "0 0 0 0 transparent",
              cellActiveWithRangeBg: "#e8f0ed",
              cellHoverBg: "#e8f0ed",
            },
          },
        }}
      >
        {children}
      </ConfigProvider>
    </AntdRegistry>
  );
}