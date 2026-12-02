"use client";

import Link from "next/link";
import styled, { css } from "styled-components";

export type ButtonVariant = "azul" | "naranja" | "fucsia" | "celeste";
export type ButtonSize = "sm" | "md" | "lg";

const VARIANT_STYLES: Record<ButtonVariant, { bg: string; color: string }> = {
  azul: { bg: "var(--color-azul)", color: "var(--color-white)" },
  naranja: { bg: "var(--color-naranja)", color: "var(--color-black)" },
  fucsia: { bg: "var(--color-fucsia)", color: "var(--color-white)" },
  celeste: { bg: "var(--color-celeste)", color: "var(--color-black)" },
};

const SIZE_STYLES: Record<ButtonSize, { height: string; fontSize: string }> = {
  sm: { height: "37px", fontSize: "16px" },
  md: { height: "50px", fontSize: "16px" },
  lg: { height: "63px", fontSize: "32px" },
};

const sharedButtonCss = css<{
  $variant?: ButtonVariant;
  $size?: ButtonSize;
  $fullWidth?: boolean;
}>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: none;
  border-radius: 8px;
  font-family: var(--font-inter), "Inter", sans-serif;
  font-weight: 700;
  line-height: 1;
  text-align: center;
  padding: 0 18px;
  cursor: pointer;
  text-decoration: none;
  width: ${({ $fullWidth }) => ($fullWidth ? "100%" : "auto")};
  height: ${({ $size = "md" }) => SIZE_STYLES[$size].height};
  font-size: ${({ $size = "md" }) => SIZE_STYLES[$size].fontSize};
  background-color: ${({ $variant = "azul" }) => VARIANT_STYLES[$variant].bg};
  color: ${({ $variant = "azul" }) => VARIANT_STYLES[$variant].color};
  transition: opacity 0.15s ease, transform 0.1s ease;

  &:hover:not(:disabled) {
    opacity: 0.92;
  }

  &:active:not(:disabled) {
    transform: translateY(1px);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

export const Button = styled.button<{
  $variant?: ButtonVariant;
  $size?: ButtonSize;
  $fullWidth?: boolean;
}>`
  ${sharedButtonCss}
`;

export const ButtonLink = styled(Link)<{
  $variant?: ButtonVariant;
  $size?: ButtonSize;
  $fullWidth?: boolean;
}>`
  ${sharedButtonCss}
`;

export const AzulButton = styled(Button).attrs({ $variant: "azul" })``;
export const YellowButton = styled(Button).attrs({ $variant: "naranja" })``;
export const PinkButton = styled(Button).attrs({ $variant: "fucsia" })``;
export const CelesteButton = styled(Button).attrs({ $variant: "celeste" })``;
