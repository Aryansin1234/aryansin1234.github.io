import React, { useEffect, useRef, useState } from "react";
import { FiArrowUpRight, FiGitCommit, FiStar } from "react-icons/fi";
import { useLanguage } from "../context/language-context";

/*
 * Live GitHub activity: last year's contribution heatmap plus the most recently pushed
 * repositories with their latest commit. Everything is fetched in the browser from public
 * endpoints, only once the block is near view, and cached for 30 minutes across visits.
 *
 * GitHub's unauthenticated API allows 60 requests an hour per visitor, so the two halves fail
 * independently: if GitHub is rate-limited the heatmap (served by a separate API) still shows,
 * the repo list falls back to the last cached copy or a profile link, and only when the
 * contribution data is also unavailable does the whole block fall back to a link.
 */
const USER = "Aryansin1234";
const CACHE = "gh-activity-v3";
const TTL = 30 * 60 * 1000;
const SKIP = new Set([USER.toLowerCase(), `${USER.toLowerCase()}.github.io`]);

type Day = { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 };
type Repo = { name: string; url: string; description: string; language: string | null; stars: number; pushed: string; commit?: string };
type Lang = { name: string; share: number };
type Data = { total: number; days: Day[]; repos: Repo[]; langs: Lang[]; publicRepos: number | null; at: number };

async function json<T>(url: string): Promise<T> {
  const r = await fetch(url, { headers: { Accept: "application/vnd.github+json" } });
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  return r.json() as Promise<T>;
}

const readCache = (): Data | null => {
  try {
    return JSON.parse(localStorage.getItem(CACHE) ?? "null") as Data | null;
  } catch {
    return null;
  }
};

type RawRepo = { name: string; html_url: string; description: string | null; language: string | null; stargazers_count: number; pushed_at: string; fork: boolean };

async function loadRepos() {
  const [user, rawRepos] = await Promise.all([
    json<{ public_repos: number }>(`https://api.github.com/users/${USER}`),
    json<RawRepo[]>(`https://api.github.com/users/${USER}/repos?sort=pushed&per_page=40`),
  ]);
  const own = rawRepos.filter((r) => !r.fork);

  // primary language share across the most recently active repos
  const tally = new Map<string, number>();
  own.forEach((r) => r.language && tally.set(r.language, (tally.get(r.language) ?? 0) + 1));
  const counted = [...tally.values()].reduce((a, b) => a + b, 0) || 1;
  const sorted = [...tally.entries()].sort((a, b) => b[1] - a[1]);
  const langs: Lang[] = sorted.slice(0, 5).map(([name, n]) => ({ name, share: n / counted }));
  const rest = sorted.slice(5).reduce((a, [, n]) => a + n, 0);
  if (rest) langs.push({ name: "Other", share: rest / counted });

  const repos: Repo[] = own
    .filter((r) => !SKIP.has(r.name.toLowerCase()))
    .slice(0, 3)
    .map((r) => ({
      name: r.name,
      url: r.html_url,
      description: r.description ?? "",
      language: r.language,
      stars: r.stargazers_count,
      pushed: r.pushed_at,
    }));

  // latest commit message per repo; a failure here only drops the message
  await Promise.all(
    repos.map(async (r) => {
      try {
        const [c] = await json<{ commit: { message: string } }[]>(`https://api.github.com/repos/${USER}/${r.name}/commits?per_page=1`);
        r.commit = c?.commit.message.split("\n")[0];
      } catch {
        /* keep the repo without a message */
      }
    }),
  );

  return { repos, langs, publicRepos: user.public_repos };
}

async function load(): Promise<Data> {
  const cached = readCache();
  if (cached && Date.now() - cached.at < TTL) return cached;

  const [contrib, gh] = await Promise.allSettled([
    json<{ total: { lastYear: number }; contributions: Day[] }>(`https://github-contributions-api.jogruber.de/v4/${USER}?y=last`),
    loadRepos(),
  ]);

  // nothing new and nothing saved: let the caller show the fallback
  if (contrib.status === "rejected" && !cached) throw contrib.reason;

  const heat = contrib.status === "fulfilled" ? { total: contrib.value.total.lastYear, days: contrib.value.contributions } : { total: cached!.total, days: cached!.days };
  const repos = gh.status === "fulfilled" ? gh.value : { repos: cached?.repos ?? [], langs: cached?.langs ?? [], publicRepos: cached?.publicRepos ?? null };
  const data: Data = { ...heat, ...repos, at: Date.now() };

  // only a complete fresh result is worth keeping for the next visit
  if (contrib.status === "fulfilled" && gh.status === "fulfilled") {
    try {
      localStorage.setItem(CACHE, JSON.stringify(data));
    } catch {
      /* storage full or blocked */
    }
  }
  return data;
}

/* longest run of consecutive active days, and the run ending today (or yesterday) */
function streaks(days: Day[]) {
  let best = 0;
  let run = 0;
  for (const d of days) {
    run = d.count > 0 ? run + 1 : 0;
    best = Math.max(best, run);
  }
  let current = 0;
  for (let i = days.length - 1; i >= 0; i--) {
    if (days[i].count > 0) current++;
    else if (i < days.length - 1 || current > 0) break;
  }
  return { best, current };
}

function ago(iso: string, lang: string) {
  const s = (Date.now() - new Date(iso).getTime()) / 1000;
  const rtf = new Intl.RelativeTimeFormat(lang === "DE" ? "de" : lang === "JA" ? "ja" : "en", { numeric: "auto" });
  if (s < 3600) return rtf.format(-Math.max(1, Math.round(s / 60)), "minute");
  if (s < 86400) return rtf.format(-Math.round(s / 3600), "hour");
  if (s < 86400 * 30) return rtf.format(-Math.round(s / 86400), "day");
  return rtf.format(-Math.round(s / (86400 * 30)), "month");
}

const GitHubActivity: React.FC = () => {
  const { t, language } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const [data, setData] = useState<Data | null>(null);
  const [failed, setFailed] = useState(false);
  const [hover, setHover] = useState<Day | null>(null);
  const [compact, setCompact] = useState(() => window.matchMedia("(max-width: 900px)").matches);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 900px)");
    const update = () => setCompact(mq.matches);
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        load()
          .then(setData)
          .catch(() => setFailed(true));
      },
      { rootMargin: "400px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // pad the front so the first column starts on a Sunday, like GitHub's own graph
  const weeks: (Day | null)[][] = [];
  if (data) {
    const first = new Date(data.days[0].date).getDay();
    const cells: (Day | null)[] = [...Array(first).fill(null), ...data.days];
    for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));
  }
  const s = data ? streaks(data.days) : { best: 0, current: 0 };
  // phones show the most recent ~half year so the squares stay big enough to tap
  const all = data ? weeks : (Array.from({ length: 53 }, () => Array(7).fill(null)) as (Day | null)[][]);
  const shown = compact ? all.slice(-26) : all;
  const fmtDate = (iso: string) =>
    new Intl.DateTimeFormat(language === "DE" ? "de" : language === "JA" ? "ja" : "en", { day: "numeric", month: "short", year: "numeric" }).format(new Date(iso));

  return (
    <div ref={ref} className={`gh ${data ? "is-ready" : ""} ${failed ? "is-failed" : ""}`} data-reveal>
      <div className="gh-head">
        <span className="mono gh-kicker">
          <span className="status-dot" /> {t({ en: "Live from GitHub", de: "Live von GitHub", ja: "GitHubからライブ" })}
        </span>
        <a className="gh-profile mono" href={`https://github.com/${USER}`} target="_blank" rel="noreferrer">
          @{USER} <FiArrowUpRight />
        </a>
      </div>

      {failed ? (
        <p className="gh-fail">
          {t({
            en: "GitHub is taking a break right now. The profile link above has everything.",
            de: "GitHub macht gerade Pause. Über den Profil-Link oben findest du alles.",
            ja: "現在GitHubに接続できません。上のプロフィールリンクからご覧ください。",
          })}
        </p>
      ) : (
        <div className="gh-body">
          <div className="gh-graph-wrap">
            <ul className="gh-stats">
              <li>
                <b>{data ? data.total.toLocaleString() : "—"}</b>
                <span className="mono">{t({ en: "contributions, last 12 months", de: "Beiträge, letzte 12 Monate", ja: "過去12か月の貢献" })}</span>
              </li>
              <li>
                <b>{data ? s.best : "—"}</b>
                <span className="mono">{t({ en: "day best streak", de: "Tage beste Serie", ja: "日 最長連続" })}</span>
              </li>
              <li>
                <b>{data?.publicRepos ?? "—"}</b>
                <span className="mono">{t({ en: "public repos", de: "öffentliche Repos", ja: "公開リポジトリ" })}</span>
              </li>
            </ul>

            <div
              className="gh-graph"
              onMouseLeave={() => setHover(null)}
              role="img"
              aria-label={data ? `${data.total} contributions in the last year` : "Loading contributions"}
              style={{ ["--weeks" as string]: shown.length }}
            >
              {shown.map((w, wi) =>
                w.map((d, di) => (
                  <span
                    key={`${wi}-${di}`}
                    className={`gh-cell ${d ? `l${d.level}` : "is-empty"}`}
                    style={{ gridColumn: wi + 1, gridRow: di + 1, ["--wi" as string]: wi }}
                    onMouseEnter={() => d && setHover(d)}
                  />
                )),
              )}
            </div>

            <div className="gh-legend mono">
              <span className="gh-tip">
                {hover
                  ? `${hover.count} ${t({ en: hover.count === 1 ? "contribution" : "contributions", de: "Beiträge", ja: "件" })} · ${fmtDate(hover.date)}`
                  : t({ en: "Hover a day", de: "Über einen Tag fahren", ja: "日付にホバー" })}
              </span>
              <span className="gh-scale">
                {t({ en: "Less", de: "Weniger", ja: "少" })}
                {[0, 1, 2, 3, 4].map((l) => (
                  <i key={l} className={`gh-cell l${l}`} />
                ))}
                {t({ en: "More", de: "Mehr", ja: "多" })}
              </span>
            </div>

            {(!data || data.langs.length > 0) && (
              <div className="gh-langs">
                <span className="mono gh-label">{t({ en: "Languages across my repos", de: "Sprachen in meinen Repos", ja: "リポジトリの言語" })}</span>
                <div className="gh-langbar" aria-hidden="true">
                  {(data?.langs ?? []).map((l, i) => (
                    <i key={l.name} style={{ flexGrow: l.share, ["--li" as string]: i }} />
                  ))}
                </div>
                <ul className="gh-langlist mono">
                  {(data?.langs ?? []).map((l, i) => (
                    <li key={l.name} style={{ ["--li" as string]: i }}>
                      <i /> {l.name} <span>{Math.round(l.share * 100)}%</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="gh-repos">
            <span className="mono gh-label">{t({ en: "Recently pushed", de: "Zuletzt gepusht", ja: "最近のプッシュ" })}</span>
            {data && data.repos.length === 0 ? (
              <a className="gh-repo gh-repo-empty" href={`https://github.com/${USER}?tab=repositories`} target="_blank" rel="noreferrer">
                <span className="gh-repo-commit">
                  {t({
                    en: "GitHub is busy right now, so the latest repos can't load. See them all on GitHub",
                    de: "GitHub ist gerade ausgelastet, daher laden die neuesten Repos nicht. Alle auf GitHub ansehen",
                    ja: "GitHubが混雑しているため最新のリポジトリを読み込めません。GitHubで見る",
                  })}{" "}
                  <FiArrowUpRight />
                </span>
              </a>
            ) : (
            <ul>
              {(data?.repos ?? Array.from({ length: 3 }, () => null)).map((r, i) =>
                r ? (
                  <li key={r.name}>
                    <a className="gh-repo" href={r.url} target="_blank" rel="noreferrer">
                      <span className="gh-repo-top">
                        <strong>{r.name}</strong>
                        <span className="mono gh-repo-when">{ago(r.pushed, language)}</span>
                      </span>
                      {r.commit && (
                        <span className="gh-repo-commit">
                          <FiGitCommit /> {r.commit}
                        </span>
                      )}
                      <span className="mono gh-repo-meta">
                        {r.language && (
                          <span>
                            <i className="gh-lang-dot" /> {r.language}
                          </span>
                        )}
                        {r.stars > 0 && (
                          <span>
                            <FiStar /> {r.stars}
                          </span>
                        )}
                      </span>
                    </a>
                  </li>
                ) : (
                  <li key={i} className="gh-repo is-skeleton" aria-hidden="true" />
                ),
              )}
            </ul>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default GitHubActivity;
