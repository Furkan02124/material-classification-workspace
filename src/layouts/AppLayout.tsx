import { Outlet, useNavigate, useLocation } from "react-router-dom";
import {
  iconHome,
  iconClock,
  iconSearch,
  iconGlobe,
} from "@siemens/ix-icons/icons";
import {
  IxApplication,
  IxApplicationHeader,
  IxContent,
  IxMenu,
  IxMenuItem,
} from "@siemens/ix-react";
import { useTranslation } from "react-i18next";
export function AppLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();

  async function toggleLanguage(): Promise<void> {
    const nextLanguage = i18n.resolvedLanguage === "tr" ? "en" : "tr";
    await i18n.changeLanguage(nextLanguage);
    localStorage.setItem("language", nextLanguage);
    document.documentElement.lang = nextLanguage;
  }

  return (
    <IxApplication>
      <IxApplicationHeader name={t("app.name")} />

      <IxMenu enableToggleTheme>
        <IxMenuItem
          home
          icon={iconHome}
          onClick={() => navigate("/")}
          active={location.pathname === "/"}
          label={t("navigation.overview")}
        />

        <IxMenuItem
          icon={iconSearch}
          onClick={() => navigate("/projects")}
          active={location.pathname.includes("/projects")}
          label={t("navigation.projects")}
        />

        <IxMenuItem
          icon={iconClock}
          onClick={() => navigate("/history")}
          active={location.pathname.includes("/history")}
          label={t("navigation.history")}
        />
        <IxMenuItem
          icon={iconGlobe}
          onClick={() => void toggleLanguage()}
          label={i18n.resolvedLanguage === "tr" ? "Türkçe" : "English"}
        />
      </IxMenu>

      <IxContent>
        <Outlet />
      </IxContent>
    </IxApplication>
  );
}
