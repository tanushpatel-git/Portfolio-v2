import { forwardRef, useState, type CSSProperties, type ImgHTMLAttributes } from "react";

export interface ImageProps
  extends Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "loading"> {
  src: string;
  alt: string;
  width?: number | string;
  height?: number | string;
  fill?: boolean;
  priority?: boolean;
  preload?: boolean;
  quality?: number;
  sizes?: string;
  placeholder?: "blur" | "empty";
  blurDataURL?: string;
  unoptimized?: boolean;
  loading?: "eager" | "lazy";
  fetchPriority?: "high" | "low" | "auto";
}

const fillStyles: CSSProperties = {
  position: "absolute",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  width: "100%",
  height: "100%",
};

/**
 * Plain `<img>` replacement for `next/image`.
 * Supports `fill`, `priority`/`preload`, `sizes`, and blur-up placeholders without a server optimizer.
 */
const Image = forwardRef<HTMLImageElement, ImageProps>(function Image(
  {
    src,
    alt,
    width,
    height,
    fill = false,
    priority = false,
    preload = false,
    quality: _quality,
    placeholder = "empty",
    blurDataURL,
    unoptimized: _unoptimized,
    loading,
    fetchPriority,
    decoding,
    style,
    onLoad,
    ...rest
  },
  ref,
) {
  const [loaded, setLoaded] = useState(false);
  const isEager = priority || preload || loading === "eager";
  const showPlaceholder = !loaded && placeholder === "blur" && Boolean(blurDataURL);

  const mergedStyle: CSSProperties = {
    ...(fill ? fillStyles : {}),
    ...(showPlaceholder
      ? {
          backgroundImage: `url("${blurDataURL}")`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }
      : {}),
    ...style,
  };

  return (
    <img
      {...rest}
      ref={(node) => {
        if (node?.complete) setLoaded(true);
        if (typeof ref === "function") ref(node);
        else if (ref) ref.current = node;
      }}
      src={src}
      alt={alt}
      width={fill ? undefined : width}
      height={fill ? undefined : height}
      loading={isEager ? "eager" : loading ?? "lazy"}
      fetchPriority={fetchPriority ?? (priority || preload ? "high" : undefined)}
      decoding={decoding ?? (isEager ? "sync" : "async")}
      style={mergedStyle}
      onLoad={(event) => {
        setLoaded(true);
        onLoad?.(event);
      }}
    />
  );
});

export default Image;
