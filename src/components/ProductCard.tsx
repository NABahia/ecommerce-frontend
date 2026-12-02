"use client";

import { useState } from "react";
import { formatPrice, getProductById } from "@/lib/api";
import type { Product } from "@/lib/types";
import {
  CardImage,
  CardImageWrap,
  CardInfoBar,
  CardLink,
  CardPrice,
  CardTitle,
} from "@/ui";

const freshImageCache = new Map<string, string>();

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const initialSrc =
    freshImageCache.get(product.id) ||
    (product.images && product.images.length > 0
      ? product.images[0]
      : "/images/product-placeholder.png");

  const [imageSrc, setImageSrc] = useState(initialSrc);
  const [retriedFresh, setRetriedFresh] = useState(false);

  async function handleImageError() {
    if (!retriedFresh) {
      setRetriedFresh(true);
      try {
        const freshProduct = await getProductById(product.id);
        const freshUrl = freshProduct.images?.[0];
        if (freshUrl && freshUrl !== imageSrc) {
          freshImageCache.set(product.id, freshUrl);
          setImageSrc(freshUrl);
          return;
        }
      } catch {
        // fall through to placeholder
      }
    }

    if (imageSrc !== "/images/product-placeholder.png") {
      setImageSrc("/images/product-placeholder.png");
    }
  }

  return (
    <CardLink href={`/item/${encodeURIComponent(product.id)}`}>
      <CardImageWrap>
        <CardImage
          src={imageSrc}
          alt={product.title}
          loading="lazy"
          onError={handleImageError}
        />
      </CardImageWrap>
      <CardInfoBar>
        <CardTitle>{product.title}</CardTitle>
        <CardPrice>{formatPrice(product.price, product.currency)}</CardPrice>
      </CardInfoBar>
    </CardLink>
  );
}
