"use client";

import Link from "next/link";
import styled from "styled-components";

const LogoAnchor = styled(Link)`
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;
`;

const LogoImg = styled.img`
  width: 153px;
  height: 34px;
  object-fit: contain;
  display: block;
`;

export function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <LogoAnchor href="/" onClick={onClick} aria-label="Ir a inicio">
      <LogoImg src="/images/logo.svg" alt="Compralo" width={153} height={34} />
    </LogoAnchor>
  );
}
