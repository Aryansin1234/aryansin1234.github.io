import React from "react";
import { Link, useLocation } from "react-router-dom";
import { FiArrowLeft, FiCommand } from "react-icons/fi";
import Layout from "../layout/layout";
import FlowField from "../components/ui/FlowField";
import { useLanguage } from "../context/language-context";
import { usePageTitle } from "../lib/title";

const NotFound: React.FC = () => {
  const { t } = useLanguage();
  const { pathname } = useLocation();
  usePageTitle(t({ en: "Page not found", de: "Seite nicht gefunden", ja: "ページが見つかりません" }));

  const openPalette = () => window.dispatchEvent(new KeyboardEvent("keydown", { key: "k", metaKey: true, ctrlKey: true }));

  return (
    <Layout>
      <main className="nf">
        <FlowField className="nf-flow" />
        <div className="nf-inner wrap">
          <span className="mono nf-kicker">
            <span className="status-dot status-dot--pending" /> 404 · {pathname}
          </span>
          <h1 className="nf-title">
            {t({ en: "This page drifted", de: "Diese Seite ist", ja: "このページは" })}{" "}
            <em>{t({ en: "off the field.", de: "abgetrieben.", ja: "流されました。" })}</em>
          </h1>
          <p className="nf-copy">
            {t({
              en: "The link may be old or mistyped. Click anywhere to make a wave, or head somewhere real.",
              de: "Der Link ist vielleicht alt oder vertippt. Klick irgendwo für eine Welle, oder geh woanders hin.",
              ja: "リンクが古いか、入力ミスかもしれません。どこかをクリックして波を起こすか、別のページへどうぞ。",
            })}
          </p>
          <div className="nf-actions">
            <Link className="btn btn-primary" to="/" data-magnetic="0.2">
              <FiArrowLeft />
              <span>{t({ en: "Back home", de: "Zur Startseite", ja: "ホームへ" })}</span>
            </Link>
            <Link className="btn btn-ghost" to="/#work" data-magnetic="0.2">
              <span>{t({ en: "See the work", de: "Projekte ansehen", ja: "作品を見る" })}</span>
            </Link>
            <button className="btn btn-ghost" onClick={openPalette} data-magnetic="0.2">
              <FiCommand />
              <span>{t({ en: "Search", de: "Suchen", ja: "検索" })}</span>
            </button>
          </div>
        </div>
      </main>
    </Layout>
  );
};

export default NotFound;
