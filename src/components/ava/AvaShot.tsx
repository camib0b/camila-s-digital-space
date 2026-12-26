import { useLanguage } from "@/contexts/LanguageContext";
import type { ResolvedAvaModeMedia } from "@/content/avaModes";

const FULL_SHOT_SIZES = "(min-width: 1216px) 69rem, calc(100vw - 2.5rem)";

interface AvaShotSources {
  640: string;
  1280: string;
  1920: string;
  2560: string;
}

function sourceSet(sources: AvaShotSources): string {
  return `${sources[640]} 640w, ${sources[1280]} 1280w, ${sources[1920]} 1920w, ${sources[2560]} 2560w`;
}

const AvaShot = ({ media }: { media: ResolvedAvaModeMedia }) => {
  const { t } = useLanguage();

  return (
    <figure className="ava-shot">
      <div className="ava-shot-frame">
        <picture>
          <source type="image/avif" srcSet={sourceSet(media.avif)} sizes={FULL_SHOT_SIZES} />
          <source type="image/webp" srcSet={sourceSet(media.webp)} sizes={FULL_SHOT_SIZES} />
          <img
            className="ava-shot-image"
            src={media.webp[1280]}
            srcSet={sourceSet(media.webp)}
            sizes={FULL_SHOT_SIZES}
            width={media.width}
            height={media.height}
            alt={t(media.altKey)}
            loading="lazy"
            decoding="async"
          />
        </picture>
      </div>
    </figure>
  );
};

export default AvaShot;
