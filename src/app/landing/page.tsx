"use client";

import { useEffect, useRef, useState } from "react";
import { useUser } from "@/providers/UserProvider";
import { getUserProfile, loginWithLLEToken } from "@/service/auth";
import { useRouter } from "@/i18n/routing";
import { useLocale, useTranslations } from "next-intl";
import { APP_ENV } from "@/utils/env";
import { getHealth } from "@/service/health";
import { useSearchParams } from "next/navigation";
import { ErrorOutline } from "@mui/icons-material";
import { getStoredToken } from "@/utils/session";

const UserLoading = () => {
  const tCommon = useTranslations("common");

  return (
    <div className="w-full sm:max-w-[390px] fixed min-h-screen bg-neutral-white flex items-center justify-center z-50">
      <p className="text-xl animate-pulse headline-large-primary">
        {tCommon("loading")}
      </p>
    </div>
  );
};

const LoginFailed = () => {
  const tLanding = useTranslations("landing");

  return (
    <div className="w-full sm:max-w-[390px] fixed min-h-screen bg-neutral-white flex flex-col items-center justify-center gap-4 px-8 z-50 text-center">
      <ErrorOutline className="text-primary" style={{ fontSize: "40px" }} />
      <p className="title-large-emphasized text-neutral-600">
        {tLanding("loginFailedTitle")}
      </p>
      <p className="body-small-primary text-neutral-600 whitespace-pre-line">
        {tLanding("loginFailedMessage")}
      </p>
    </div>
  );
};

const Landing = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { setUser, setUserToken, clearUserSession } = useUser();
  const [status, setStatus] = useState<"loading" | "failed">("loading");
  const handledTokenRef = useRef<string | null>(null);

  const tokenQuery = searchParams.get("token");
  const langQuery = searchParams.get("lang");

  const locale = useLocale();

  useEffect(() => {
    async function checkHealth() {
      if (APP_ENV === "development" && process.env.NODE_ENV !== "production") {
        const health = await getHealth();
        console.log("Health check:", health);
      }
    }

    checkHealth();
  }, []);

  useEffect(() => {
    const redirectLocale =
      langQuery === "th" ? "th-th" : langQuery === "en" ? "en-us" : locale;
    const token = tokenQuery || "";

    if (handledTokenRef.current === token) return;
    handledTokenRef.current = token;

    if (!token) {
      if (getStoredToken()) {
        router.replace("/", { locale: redirectLocale });
      } else {
        setStatus("failed");
      }
      return;
    }

    clearUserSession();

    const login = async () => {
      try {
        const accessToken = await loginWithLLEToken(token);
        const fetchedUser = await getUserProfile(accessToken);
        setUser(fetchedUser);
        setUserToken(accessToken);
        router.replace("/", { locale: redirectLocale });
      } catch (err) {
        const apiError = err as { error?: { code?: string }; message?: string };
        console.error(
          "LLE login failed:",
          apiError?.error?.code ?? apiError?.message
        );
        clearUserSession();
        setStatus("failed");
      }
    };

    login();
  }, [
    tokenQuery,
    langQuery,
    locale,
    router,
    setUser,
    setUserToken,
    clearUserSession,
  ]);

  if (status === "failed") {
    return <LoginFailed />;
  }

  return <UserLoading />;
};

export default Landing;
