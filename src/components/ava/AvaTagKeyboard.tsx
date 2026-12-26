import { AVA_EVENTS } from "@/content/ava";
import { useLanguage } from "@/contexts/LanguageContext";

const TAG_KEYBOARD_ROWS = [
  ["Q", "W", "E", "R"],
  ["A", "S", "D", "F"],
  ["Z", "X", "C", "V", "B", "N"],
] as const;

function tagEventForShortcut(shortcut: string) {
  const event = AVA_EVENTS.find((item) => item.shortcut === shortcut);
  if (!event) {
    throw new Error(`Missing AVA tag event for ${shortcut}.`);
  }
  return event;
}

/** Static hockey-key map. Decorative: not in the tab order. */
const AvaTagKeyboard = () => {
  const { language, t } = useLanguage();

  return (
    <figure className="ava-tag-keyboard">
      <figcaption className="ava-tag-keyboard-caption">{t("ava.events.keyboardCaption")}</figcaption>
      <div className="ava-events">
        {TAG_KEYBOARD_ROWS.map((row) => (
          <div className="ava-event-row" key={row.join("")}>
            {row.map((shortcut) => {
              const event = tagEventForShortcut(shortcut);
              return (
                <div className="ava-event" key={event.token}>
                  <span className="ava-event-label">{language === "es" ? event.es : event.en}</span>
                  <kbd className="ava-event-key">{event.shortcut}</kbd>
                </div>
              );
            })}
          </div>
        ))}
        <div className="ava-event-row ava-event-row--space">
          <div className="ava-event ava-event--control">
            <span className="ava-event-label">{t("ava.events.playPause")}</span>
            <kbd className="ava-event-key">{t("ava.events.space")}</kbd>
          </div>
        </div>
      </div>
    </figure>
  );
};

export default AvaTagKeyboard;
