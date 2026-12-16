import { createElement, type ImgHTMLAttributes } from "react";
import {
  createAvatarDataUri,
  type Settings,
  type StyleId,
} from "./generate.ts";

export type AvatarProps = Omit<
  ImgHTMLAttributes<HTMLImageElement>,
  "src" | "srcSet" | "children" | "dangerouslySetInnerHTML" | "width" | "height"
> &
  Omit<Settings, "style"> & {
    /** Avatar style. The regular style prop is reserved for CSS. */
    variant?: StyleId;
  };

/** An ordinary image that also works in React Server Components. */
export function Avatar({
  variant = "folk",
  size = 64,
  alt = "",
  seed,
  shape,
  motion,
  background,
  flip,
  rotate,
  scale,
  traits,
  ...imageProps
}: AvatarProps) {
  const src = createAvatarDataUri({
    style: variant,
    seed,
    size,
    shape,
    motion,
    background,
    flip,
    rotate,
    scale,
    traits,
  });
  return createElement("img", {
    ...imageProps,
    alt,
    src,
    width: size,
    height: size,
  });
}
