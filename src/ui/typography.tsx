"use client";

import styled from "styled-components";

export const Title = styled.h1<{ $align?: "left" | "center" | "right"; $color?: string }>`
  font-family: var(--font-inter), "Inter", sans-serif;
  font-size: 48px;
  font-weight: 700;
  line-height: 1.08;
  color: ${({ $color }) => $color ?? "var(--color-black)"};
  text-align: ${({ $align }) => $align ?? "left"};
  margin: 0;
`;

export const Subtitle = styled.h2<{ $align?: "left" | "center" | "right"; $color?: string }>`
  font-family: var(--font-inter), "Inter", sans-serif;
  font-size: 32px;
  font-weight: 700;
  line-height: 1.15;
  color: ${({ $color }) => $color ?? "var(--color-black)"};
  text-align: ${({ $align }) => $align ?? "left"};
  margin: 0;
`;

export const LargeText = styled.p<{ $align?: "left" | "center" | "right"; $color?: string }>`
  font-family: var(--font-inter), "Inter", sans-serif;
  font-size: 20px;
  font-weight: 400;
  line-height: 1.25;
  color: ${({ $color }) => $color ?? "var(--color-black)"};
  text-align: ${({ $align }) => $align ?? "left"};
  margin: 0;
`;

export const LargeBold = styled.p<{ $align?: "left" | "center" | "right"; $color?: string }>`
  font-family: var(--font-inter), "Inter", sans-serif;
  font-size: 20px;
  font-weight: 700;
  line-height: 1.25;
  color: ${({ $color }) => $color ?? "var(--color-black)"};
  text-align: ${({ $align }) => $align ?? "left"};
  margin: 0;
`;

export const Body = styled.p<{ $align?: "left" | "center" | "right"; $color?: string }>`
  font-family: var(--font-inter), "Inter", sans-serif;
  font-size: 16px;
  font-weight: 400;
  line-height: 1.4;
  color: ${({ $color }) => $color ?? "var(--color-black)"};
  text-align: ${({ $align }) => $align ?? "left"};
  margin: 0;
`;

export const BodyBold = styled.p<{ $align?: "left" | "center" | "right"; $color?: string }>`
  font-family: var(--font-inter), "Inter", sans-serif;
  font-size: 16px;
  font-weight: 700;
  line-height: 1.4;
  color: ${({ $color }) => $color ?? "var(--color-black)"};
  text-align: ${({ $align }) => $align ?? "left"};
  margin: 0;
`;

export const TinyText = styled.p<{ $align?: "left" | "center" | "right"; $color?: string }>`
  font-family: var(--font-inter), "Inter", sans-serif;
  font-size: 12px;
  font-weight: 400;
  line-height: 1.3;
  color: ${({ $color }) => $color ?? "var(--color-black)"};
  text-align: ${({ $align }) => $align ?? "left"};
  margin: 0;
`;

export const Label = styled.label<{ $color?: string }>`
  font-family: var(--font-inter), "Inter", sans-serif;
  font-size: 12px;
  font-weight: 400;
  line-height: 1.2;
  color: ${({ $color }) => $color ?? "var(--color-black)"};
  display: block;
`;
