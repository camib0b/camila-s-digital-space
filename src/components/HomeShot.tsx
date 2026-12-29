import { useLanguage } from "@/contexts/LanguageContext";
import type { HomeShot as HomeShotData } from "@/content/home";
import { cn } from "@/lib/utils";

const HOME_SHOT_SIZES = "(min-width: 1024px) 36rem, calc(100vw - 3rem)";

type HomeShotProps = {
  shot: HomeShotData;
  className?: string;
  priority?: boolean;
};

function webpSrcSet(shot: HomeShotData): string {
  return `${shot.sources.webp1280} 1280w, ${shot.sources.webp1920} 1920w`;
}

function avifSrcSet(shot: HomeShotData): string | null {
  if (shot.sources.avif1280 === undefined || shot.sources.avif1920 === undefined) {
    return null;
  }
  return `${shot.sources.avif1280} 1280w, ${shot.sources.avif1920} 1920w`;
}

const HomeShot = ({ shot, className, priority = false }: HomeShotProps) => {
  const { t } = useLanguage();
  const avifSet = avifSrcSet(shot);

  return (
    <figure
      className={cn(
        "home-shot overflow-hidden rounded-[var(--radius)] border border-muted-foreground bg-card",
        className,
      )}
    >
      <picture>
        {avifSet ? <source type="image/avif" srcSet={avifSet} sizes={HOME_SHOT_SIZES} /> : null}
        <source type="image/webp" srcSet={webpSrcSet(shot)} sizes={HOME_SHOT_SIZES} />
        <img
          className="home-shot-image block h-auto w-full"
          src={shot.sources.webp1280}
          srcSet={webpSrcSet(shot)}
          sizes={HOME_SHOT_SIZES}
          width={shot.width}
          height={shot.height}
          alt={t(shot.altKey)}
          decoding="async"
          loading={priority ? "eager" : "lazy"}
        />
      </picture>
    </figure>
  );
};

export default HomeShot;
