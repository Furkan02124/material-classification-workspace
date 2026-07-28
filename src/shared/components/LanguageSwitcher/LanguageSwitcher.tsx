import { IxSelect, IxSelectItem } from "@siemens/ix-react";
import { useTranslation } from "react-i18next";
import "./LanguageSwitcher.css";

export function LanguageSwitcher() {
  const { i18n } = useTranslation();

  async function handleLanguageChange(language: string): Promise<void> {
    await i18n.changeLanguage(language);
    localStorage.setItem("language", language);
    document.documentElement.lang = language;
  }

  return (
    <div className="language-switcher">
      <IxSelect
        aria-label="Language"
        value={i18n.resolvedLanguage ?? "en"}
        onValueChange={(event) => {
          const value = event.detail;

          const language = Array.isArray(value) ? value[0] : value;

          if (language) {
            void handleLanguageChange(language);
          }
        }}
      >
        <IxSelectItem value="en" label="English" />

        <IxSelectItem value="tr" label="Türkçe" />
      </IxSelect>
    </div>
  );
}
