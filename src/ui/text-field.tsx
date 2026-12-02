"use client";

import type { InputHTMLAttributes } from "react";
import styled from "styled-components";
import { Label } from "./typography";

export const FieldGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: 100%;
`;

export const Input = styled.input<{
  $dark?: boolean;
  $centered?: boolean;
}>`
  width: 100%;
  height: 44px;
  border: 3px solid
    ${({ $dark }) => ($dark ? "var(--color-white)" : "var(--color-black)")};
  border-radius: 8px;
  background-color: ${({ $dark }) =>
    $dark ? "transparent" : "var(--color-white)"};
  color: ${({ $dark }) => ($dark ? "var(--color-white)" : "var(--color-black)")};
  font-family: var(--font-inter), "Inter", sans-serif;
  font-size: 16px;
  font-weight: ${({ $dark }) => ($dark ? 400 : 700)};
  text-align: ${({ $centered }) => ($centered ? "center" : "left")};
  padding: 0 12px;
  outline: none;

  &::placeholder {
    color: ${({ $dark }) =>
      $dark ? "rgba(255, 255, 255, 0.55)" : "var(--color-muted)"};
    font-weight: ${({ $dark }) => ($dark ? 400 : 700)};
  }
`;

interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  dark?: boolean;
  centered?: boolean;
  id?: string;
}

export function TextField({
  label,
  dark = false,
  centered = false,
  id,
  ...rest
}: TextFieldProps) {
  return (
    <FieldGroup>
      {label && (
        <Label htmlFor={id} $color={dark ? "var(--color-white)" : undefined}>
          {label}
        </Label>
      )}
      <Input id={id} $dark={dark} $centered={centered} {...rest} />
    </FieldGroup>
  );
}
