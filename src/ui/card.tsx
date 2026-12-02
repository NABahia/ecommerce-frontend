"use client";

import Link from "next/link";
import styled from "styled-components";

export const CardLink = styled(Link)`
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 328px;
  height: 322px;
  border: 4px solid var(--color-black);
  border-radius: 8px;
  overflow: hidden;
  background-color: var(--color-white);
  transition: transform 0.15s ease, box-shadow 0.15s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.12);
  }
`;

export const CardImageWrap = styled.div`
  width: 100%;
  height: 233px;
  background-color: var(--color-white);
  overflow: hidden;
  flex-shrink: 0;
`;

export const CardImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
`;

export const CardInfoBar = styled.div`
  flex: 1;
  background-color: var(--color-fucsia);
  padding: 12px 18px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
`;

export const CardTitle = styled.span`
  font-family: var(--font-inter), "Inter", sans-serif;
  font-size: 20px;
  font-weight: 400;
  color: var(--color-black);
  line-height: 1.15;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

export const CardPrice = styled.span`
  font-family: var(--font-inter), "Inter", sans-serif;
  font-size: 32px;
  font-weight: 700;
  color: var(--color-black);
  line-height: 1;
  white-space: nowrap;
  flex-shrink: 0;
`;
