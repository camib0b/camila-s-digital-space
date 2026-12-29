import { useLanguage } from "@/contexts/LanguageContext";
import type { HomeShot as HomeShotData, HomeShotSource } from "@/content/home";
import { cn } from "@/lib/utils";

const DEFAULT_HOME_SHOT_SIZES = "(min-width: 1024px) 36rem, calc(100vw - 3rem)";

type HomeShotProps = {
  shot: HomeShotData;
  className?: string;
  sizes?: string;
  priority?: boolean;
};

function sourceSet(sources: readonly HomeShotSource[]): string {
  return sources.map((source) => `${source.src} ${source.width}w`).join(", ");
}

function fallbackSource(sources: readonly HomeShotSource[]): string {
  return sources[0]?.src ?? "";
}

const HomeShot = ({
  shot,
  className,
  sizes = DEFAULT_HOME_SHOT_SIZES,
  priority = false,
}: HomeShotProps) => {
  const { t } = useLanguage();
  const webpSet = sourceSet(shot.webp);
  const avifSet = shot.avif ? sourceSet(shot.avif) : null;

  return (
    <figure className={cn("min-w-0", className)}>
      <div className="home-shot overflow-hidden rounded-md border border-border bg-card">
        <picture>
          {avifSet ? <source type="image/avif" srcSet={avifSet} sizes={sizes} /> : null}
          <source type="image/webp" srcSet={webpSet} sizes={sizes} />
          <img
            className="home-shot-image block h-auto w-full"
            src={fallbackSource(shot.webp)}
            srcSet={webpSet}
            sizes={sizes}
            width={shot.width}
            height={shot.height}
            alt={t(shot.altKey)}
            decoding="async"
            loading={priority ? "eager" : "lazy"}
          />
        </picture>
      </div>
      {shot.captionKey ? (
        <figcaption className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {t(shot.captionKey)}
        </figcaption>
      ) : null}
    </figure>
  );
};

export default HomeShot;
