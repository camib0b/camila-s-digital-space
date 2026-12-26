import { useEffect, useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

const AVA_VOICE_AGENT_ID = "agent_3401mar3reqnfsnvrheymkb6dexs";
const ELEVENLABS_WIDGET_SCRIPT_ID = "elevenlabs-convai-widget-embed";
const ELEVENLABS_WIDGET_SCRIPT_SRC = "https://unpkg.com/@elevenlabs/convai-widget-embed";
const ELEVENLABS_WIDGET_TAG = "elevenlabs-convai";

type WidgetScriptStatus = "loading" | "ready" | "error";

function markScriptLoaded(script: HTMLScriptElement): void {
  script.dataset.loaded = "true";
}

function waitForScript(script: HTMLScriptElement): Promise<void> {
  if (customElements.get(ELEVENLABS_WIDGET_TAG) || script.dataset.loaded === "true") {
    return Promise.resolve();
  }

  return new Promise((resolve, reject) => {
    const handleLoad = () => {
      markScriptLoaded(script);
      resolve();
    };
    const handleError = () => {
      reject(new Error("ElevenLabs widget script failed to load."));
    };

    script.addEventListener("load", handleLoad, { once: true });
    script.addEventListener("error", handleError, { once: true });
  });
}

function loadElevenLabsWidgetScript(): Promise<void> {
  if (customElements.get(ELEVENLABS_WIDGET_TAG)) {
    return Promise.resolve();
  }

  const existingScript = document.getElementById(ELEVENLABS_WIDGET_SCRIPT_ID);
  if (existingScript instanceof HTMLScriptElement) {
    return waitForScript(existingScript);
  }

  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.id = ELEVENLABS_WIDGET_SCRIPT_ID;
    script.src = ELEVENLABS_WIDGET_SCRIPT_SRC;
    script.async = true;
    script.addEventListener(
      "load",
      () => {
        markScriptLoaded(script);
        resolve();
      },
      { once: true },
    );
    script.addEventListener(
      "error",
      () => reject(new Error("ElevenLabs widget script failed to load.")),
      { once: true },
    );
    document.body.appendChild(script);
  });
}

const AvaVoiceAssistant = () => {
  const { language, t } = useLanguage();
  const widgetTextContents = JSON.stringify({
    start_call: t("ava.voice.start"),
    start_chat: t("ava.voice.chat"),
    send_message: t("ava.voice.send"),
    end_call: t("ava.voice.end"),
    mute_microphone: t("ava.voice.mute"),
    input_placeholder: t("ava.voice.placeholder"),
    input_placeholder_text_only: t("ava.voice.placeholder"),
    listening_status: t("ava.voice.listening"),
    speaking_status: t("ava.voice.speaking"),
    connecting_status: t("ava.voice.connecting"),
    accept_terms: t("ava.voice.acceptTerms"),
    dismiss_terms: t("ava.voice.dismissTerms"),
  });
  const [scriptStatus, setScriptStatus] = useState<WidgetScriptStatus>(() =>
    typeof customElements !== "undefined" && customElements.get(ELEVENLABS_WIDGET_TAG)
      ? "ready"
      : "loading",
  );

  useEffect(() => {
    let cancelled = false;

    loadElevenLabsWidgetScript()
      .then(() => {
        if (!cancelled) {
          setScriptStatus("ready");
        }
      })
      .catch(() => {
        if (!cancelled) {
          setScriptStatus("error");
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="ava-voice">
      <p className="ava-voice-kicker">{t("ava.voice.kicker")}</p>
      <p className="ava-voice-body">{t("ava.voice.body")}</p>
      <div className="ava-voice-frame">
        {scriptStatus === "ready" ? (
          <elevenlabs-convai
            agent-id={AVA_VOICE_AGENT_ID}
            language={language}
            layout="page"
            avatar-orb-color-1="#3a3936"
            avatar-orb-color-2="#c4c1b8"
            text-contents={widgetTextContents}
            syntax-highlight-theme="dark"
            mobile-fullscreen="false"
          />
        ) : (
          <p className="ava-voice-status" role={scriptStatus === "error" ? "alert" : "status"}>
            {scriptStatus === "error" ? t("ava.voice.error") : t("ava.voice.loading")}
          </p>
        )}
      </div>
    </div>
  );
};

export default AvaVoiceAssistant;
