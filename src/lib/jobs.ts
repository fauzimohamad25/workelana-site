/** Remote jobs open to Indonesia, pulled from public job APIs at build time. */
export interface Job {
  title: string;
  company: string;
  location: string;
  url: string;
  date: string;
  source: 'Remotive' | 'Jobicy';
}

const OPEN_TO_ID = /worldwide|anywhere|apac|asia|indonesia/i;

const decode = (s: string) =>
  s.replace(/&amp;/g, '&').replace(/&#8211;|&ndash;/g, '–').replace(/&#8217;|&rsquo;/g, '’').replace(/&quot;/g, '"').trim();

/** True only for absolute http(s) links, so third-party data can never inject `javascript:` hrefs. */
export const isWebUrl = (url: unknown): boolean => {
  try {
    return typeof url === 'string' && ['https:', 'http:'].includes(new URL(url).protocol);
  } catch {
    return false;
  }
};

/** Keep jobs open to Indonesia with a safe link, drop duplicates, max `perCompany` each, newest first. */
export function pickJobs(jobs: Job[], limit = 30, perCompany = 2): Job[] {
  const seen = new Set<string>();
  const perCo = new Map<string, number>();
  return jobs
    .filter((j) => OPEN_TO_ID.test(j.location) && isWebUrl(j.url))
    .sort((a, b) => b.date.localeCompare(a.date))
    .filter((j) => {
      const key = `${j.title}|${j.company}`.toLowerCase();
      const co = j.company.toLowerCase();
      if (seen.has(key) || (perCo.get(co) ?? 0) >= perCompany) return false;
      seen.add(key);
      perCo.set(co, (perCo.get(co) ?? 0) + 1);
      return true;
    })
    .slice(0, limit);
}

async function get(url: string): Promise<any> {
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(15_000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (err) {
    // An API being down must not break the build: the page shows fewer jobs.
    console.warn(`[jobs] ${url} failed: ${err}`);
    return null;
  }
}

export async function fetchJobs(): Promise<Job[]> {
  const [remotive, anywhere, apac] = await Promise.all([
    get('https://remotive.com/api/remote-jobs'),
    get('https://jobicy.com/api/jobs?count=50&geo=anywhere'),
    get('https://jobicy.com/api/jobs?count=50&geo=apac'),
  ]);
  const jobs: Job[] = [
    ...(remotive?.jobs ?? []).map((j: any): Job => ({
      title: decode(j.title), company: decode(j.company_name), location: j.candidate_required_location,
      url: j.url, date: j.publication_date, source: 'Remotive',
    })),
    ...[...(anywhere?.jobs ?? []), ...(apac?.jobs ?? [])].map((j: any): Job => ({
      title: decode(j.jobTitle), company: decode(j.companyName), location: j.jobGeo,
      url: j.url, date: j.pubDate, source: 'Jobicy',
    })),
  ];
  return pickJobs(jobs);
}
