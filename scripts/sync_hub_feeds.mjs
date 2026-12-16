import fs from 'node:fs/promises';
import path from 'node:path';

const OUT_PATH = path.resolve(process.env.HUB_OUT_PATH || 'hub_feed.json');
const UA = 'Mozilla/5.0 (compatible; HaluachHubBot/1.0)';

const CITIES = [
  { id: 'jerusalem', name: 'ירושלים', geonameid: 281184, lat: 31.7683, lon: 35.2137 },
  { id: 'bnei-brak', name: 'בני ברק', geonameid: 295514, lat: 32.0833, lon: 34.8333 },
  { id: 'beit-shemesh', name: 'בית שמש', geonameid: 295432, lat: 31.7456, lon: 34.9867 },
  { id: 'modiin-illit', name: 'מודיעין עילית', geonameid: 6693679, lat: 31.9333, lon: 35.0439 },
  { id: 'beitar-illit', name: 'ביתר עילית', geonameid: 7521912, lat: 31.6975, lon: 35.1156 },
  { id: 'elad', name: 'אלעד', geonameid: 0, lat: 32.0519, lon: 34.9519 },
  { id: 'ashdod', name: 'אשדוד', geonameid: 295629, lat: 31.8044, lon: 34.6553 },
  { id: 'kiryat-gat', name: 'קריית גת', geonameid: 294421, lat: 31.61, lon: 34.7642 },
  { id: 'netivot', name: 'נתיבות', geonameid: 294098, lat: 31.4231, lon: 34.5891 },
  { id: 'haifa', name: 'חיפה', geonameid: 294801, lat: 32.794, lon: 34.9896 },
  { id: 'tzfat', name: 'צפת', geonameid: 293100, lat: 32.9646, lon: 35.496 },
  { id: 'tiberias', name: 'טבריה', geonameid: 293322, lat: 32.7922, lon: 35.5312 }
];

const DAILY_POLLS = [
  { id: 'p1', q: 'באיזו שעה אתם הכי פעילים בערוץ הלוח?', opts: ['בוקר (07:00-11:00)', 'צהריים (11:00-16:00)', 'ערב (16:00-21:00)', 'לילה (21:00+)'] },
  { id: 'p2', q: 'איזה תוכן הכי מעניין אתכם בערוץ?', opts: ['חדשות ומבזקים', 'סרטונים וחיזוקים', 'כלכלה והשקעות', 'דילים ומציאות'] },
  { id: 'p3', q: 'איך אתם גולשים בערוץ הלוח בדרך כלל?', opts: ['מחשב', 'טלפון / מובייל', 'גם וגם'] },
  { id: 'p4', q: 'איזה עדכון חדש הכי אהבתם בתפריט ה-+?', opts: ['חדשות כלכלה (מינצברג)', 'מבזקי חדשות חרדיות', 'זמני היום ושבת', 'מזג אוויר ושערים'] }
];

function decodeXml(str) {
  return String(str || '')
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCharCode(parseInt(h, 16)))
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#8211;/g, '–')
    .replace(/&#8217;/g, "'")
    .replace(/&nbsp;/g, ' ');
}

function stripTags(html) {
  return decodeXml(html)
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/(p|div|li|h\d)>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function parseRssItems(xml, sourceName, maxItems = 15) {
  const items = [];
  const matches = xml.match(/<item[\s>][\s\S]*?<\/item>/gi) || [];
  for (const raw of matches.slice(0, maxItems)) {
    const tag = (name) => {
      const m = raw.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)<\\/${name}>`, 'i'));
      return m ? m[1] : '';
    };
    const title = stripTags(tag('title'));
    const link = decodeXml(tag('link')).trim();
    const pubRaw = stripTags(tag('pubDate'));
    const ts = Date.parse(pubRaw) || Date.now();
    const desc = stripTags(tag('description')).slice(0, 320);
    const category = stripTags(tag('category')) || '';
    if (!title || !link) continue;
    items.push({
      id: link,
      source: sourceName,
      title,
      link,
      category,
      summary: desc,
      publishedAt: new Date(ts).toISOString(),
      ts
    });
  }
  return items;
}

async function fetchText(url, timeoutMs = 10000) {
  const res = await fetch(url, {
    headers: { 'User-Agent': UA },
    signal: AbortSignal.timeout(timeoutMs)
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return await res.text();
}

async function fetchMinzberg() {
  try {
    const xml = await fetchText('https://www.y-minzberg.co.il/feed.xml', 12000);
    const items = parseRssItems(xml, 'יוסף מינצברג', 15);
    // Fetch full article text + images/videos/YouTube for the 10 most recent updates
    for (let i = 0; i < Math.min(10, items.length); i++) {
      try {
        const html = await fetchText(items[i].link, 8000);
        const artMatch = html.match(/<article[\s\S]*?<\/article>/i);
        const scope = artMatch ? artMatch[0] : html;
        if (artMatch) {
          let full = stripTags(artMatch[0]);
          full = full.replace(/\nמאמרים\s*$/, '').trim();
          if (full.length > 40) items[i].fullText = full.slice(0, 1800);
        }
        // Extract image from article (skip tiny icons/avatars and generic hero-share)
        const imgMatches = [...scope.matchAll(/<img[^>]+src=["']([^"']+)["']/gi)].map((m) => decodeXml(m[1]));
        const goodImg = imgMatches.find((u) => /^https?:\/\//i.test(u) && !/avatar|icon|logo|emoji|hero-share/i.test(u));
        const ogImg = html.match(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i)?.[1];
        const chosenImg = goodImg || (ogImg && /^https?:\/\//i.test(ogImg) && !/hero-share/i.test(ogImg) ? decodeXml(ogImg) : '');
        if (chosenImg) items[i].image = chosenImg;

        // Extract direct video (even without .mp4 extension, e.g. edgepoint-dev /original)
        const vidMatch = scope.match(/<(?:video|source)[^>]+src=["'](https?:\/\/[^"']+)["']/i);
        if (vidMatch) items[i].videoUrl = decodeXml(vidMatch[1]);

        // Extract YouTube ID if present in article text or iframe
        const ytMatch = scope.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([A-Za-z0-9_-]{11})/i);
        if (ytMatch) items[i].youtubeId = ytMatch[1];
      } catch {
        // fallback to RSS summary
      }
    }
    return items;
  } catch (err) {
    console.warn('[Minzberg] failed:', err.message);
    return [];
  }
}

async function fetchHarediNews() {
  const sources = [
    ['אמס', 'https://www.emess.co.il/feed', 15],
    ['המחדש', 'https://hm-news.co.il/feed/', 10],
    ['JDN', 'https://www.jdn.co.il/feed/', 8]
  ];
  const all = [];
  for (const [name, url, limit] of sources) {
    try {
      const xml = await fetchText(url, 10000);
      all.push(...parseRssItems(xml, name, limit));
    } catch (err) {
      console.warn(`[News:${name}] failed:`, err.message);
    }
  }
  all.sort((a, b) => b.ts - a.ts);
  return all.slice(0, 30);
}

async function fetchMarkets() {
  const out = { usdIls: null, eurIls: null, gbpIls: null, btcUsd: null, btcIls: null, stocks: [] };
  try {
    const fx = JSON.parse(await fetchText('https://open.er-api.com/v6/latest/USD', 9000));
    const ils = Number(fx?.rates?.ILS);
    const eur = Number(fx?.rates?.EUR);
    const gbp = Number(fx?.rates?.GBP);
    if (ils > 0) {
      out.usdIls = Number(ils.toFixed(3));
      if (eur > 0) out.eurIls = Number((ils / eur).toFixed(3));
      if (gbp > 0) out.gbpIls = Number((ils / gbp).toFixed(3));
    }
  } catch (err) {
    console.warn('[FX] failed:', err.message);
  }
  try {
    const btc = JSON.parse(await fetchText('https://api.coinbase.com/v2/prices/BTC-USD/spot', 9000));
    const usd = Number(btc?.data?.amount);
    if (usd > 0) {
      out.btcUsd = Math.round(usd);
      if (out.usdIls) out.btcIls = Math.round(usd * out.usdIls);
    }
  } catch (err) {
    console.warn('[BTC] failed:', err.message);
  }
  const stockDefs = [
    { sym: '^GSPC', name: 'S&P 500', prefix: '' },
    { sym: '^NDX', name: 'נאסד"ק 100', prefix: '' },
    { sym: 'NVDA', name: 'אנבידיה (NVDA)', prefix: '$' },
    { sym: 'AAPL', name: 'אפל (AAPL)', prefix: '$' },
    { sym: 'MSFT', name: 'מיקרוסופט (MSFT)', prefix: '$' },
    { sym: 'TSLA', name: 'טסלה (TSLA)', prefix: '$' },
    { sym: 'GOOGL', name: 'גוגל (GOOGL)', prefix: '$' },
    { sym: 'AMZN', name: 'אמזון (AMZN)', prefix: '$' }
  ];
  for (const st of stockDefs) {
    try {
      const raw = await fetchText(`https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(st.sym)}?interval=1d&range=2d`, 8000);
      const meta = JSON.parse(raw)?.chart?.result?.[0]?.meta;
      const price = Number(meta?.regularMarketPrice);
      const prev = Number(meta?.chartPreviousClose);
      if (Number.isFinite(price) && price > 0) {
        const pct = Number.isFinite(prev) && prev > 0 ? Number((((price - prev) / prev) * 100).toFixed(2)) : null;
        out.stocks.push({ sym: st.sym, name: st.name, prefix: st.prefix, price: Number(price.toFixed(2)), pct });
      }
    } catch {
      // skip individual stock on timeout
    }
  }
  return out;
}

function wmoLabel(code) {
  const c = Number(code);
  if (c === 0) return 'בהיר';
  if (c <= 3) return 'מעונן חלקית';
  if (c <= 48) return 'ערפל';
  if (c <= 57) return 'טפטוף';
  if (c <= 67) return 'גשם';
  if (c <= 77) return 'שלג';
  if (c <= 82) return 'ממטרים';
  if (c >= 95) return 'סופת רעמים';
  return 'מעונן';
}

async function fetchWeather() {
  const result = {};
  for (const city of CITIES) {
    try {
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${city.lat}&longitude=${city.lon}&current=temperature_2m,weather_code&daily=temperature_2m_max,temperature_2m_min,weather_code&timezone=Asia/Jerusalem&forecast_days=2`;
      const d = JSON.parse(await fetchText(url, 9000));
      result[city.id] = {
        name: city.name,
        now: Math.round(d?.current?.temperature_2m ?? 0),
        desc: wmoLabel(d?.current?.weather_code),
        todayMax: Math.round(d?.daily?.temperature_2m_max?.[0] ?? 0),
        todayMin: Math.round(d?.daily?.temperature_2m_min?.[0] ?? 0),
        tomorrowMax: Math.round(d?.daily?.temperature_2m_max?.[1] ?? 0),
        tomorrowMin: Math.round(d?.daily?.temperature_2m_min?.[1] ?? 0),
        tomorrowDesc: wmoLabel(d?.daily?.weather_code?.[1])
      };
    } catch (err) {
      console.warn(`[Weather:${city.id}] failed:`, err.message);
    }
  }
  return result;
}

function fmtTime(iso) {
  if (!iso) return '';
  const m = String(iso).match(/T(\d{2}:\d{2})/);
  return m ? m[1] : '';
}

async function fetchZmanim() {
  const result = {};
  for (const city of CITIES) {
    try {
      const geoQ = city.geonameid
        ? `geonameid=${city.geonameid}`
        : `geo=pos&latitude=${city.lat}&longitude=${city.lon}&tzid=Asia/Jerusalem`;
      const [zRaw, sRaw] = await Promise.all([
        fetchText(`https://www.hebcal.com/zmanim?cfg=json&${geoQ}`, 9000),
        fetchText(`https://www.hebcal.com/shabbat?cfg=json&${geoQ}&M=on&lg=he`, 9000)
      ]);
      const z = JSON.parse(zRaw);
      const s = JSON.parse(sRaw);
      const t = z?.times || {};
      const sItems = Array.isArray(s?.items) ? s.items : [];
      const candles = sItems.find((x) => x.category === 'candles');
      const havdalah = sItems.find((x) => x.category === 'havdalah');
      const parashat = sItems.find((x) => x.category === 'parashat');
      result[city.id] = {
        name: city.name,
        date: z?.date || '',
        alot: fmtTime(t.alotHaShachar),
        netz: fmtTime(t.sunrise),
        sofShemaMGA: fmtTime(t.sofZmanShmaMGA),
        sofShemaGRA: fmtTime(t.sofZmanShma),
        chatzot: fmtTime(t.chatzot),
        minchaGedola: fmtTime(t.minchaGedola),
        shkia: fmtTime(t.sunset),
        tzeit: fmtTime(t.tzeit7083deg || t.tzeit85deg),
        parasha: parashat?.hebrew || parashat?.title || '',
        candles: candles ? fmtTime(candles.date) : '',
        havdalah: havdalah ? fmtTime(havdalah.date) : ''
      };
    } catch (err) {
      console.warn(`[Zmanim:${city.id}] failed:`, err.message);
    }
  }
  return result;
}

function flattenHeText(he) {
  if (!he) return '';
  if (typeof he === 'string') return stripTags(he);
  if (Array.isArray(he)) {
    return he.map(flattenHeText).filter(Boolean).join('\n\n');
  }
  return '';
}

async function fetchDailyStudy() {
  try {
    const cal = JSON.parse(await fetchText('https://www.sefaria.org/api/calendars?diaspora=0', 10000));
    const items = Array.isArray(cal?.calendar_items) ? cal.calendar_items : [];
    const wanted = ['Parashat Hashavua', 'Daf Yomi', 'Daily Mishnah', 'Daily Rambam', 'Haftarah'];
    const result = [];
    for (const key of wanted) {
      const found = items.find((x) => x?.title?.en === key);
      if (!found) continue;
      let fullText = '';
      if (found.url) {
        try {
          const tRes = JSON.parse(await fetchText(`https://www.sefaria.org/api/texts/${encodeURIComponent(found.url)}?context=0&pad=0`, 10000));
          fullText = flattenHeText(tRes?.he).slice(0, 14000);
        } catch {
          // fallback without full text
        }
      }
      result.push({
        label: found.title?.he || found.title?.en || key,
        value: found.displayValue?.he || found.displayValue?.en || '',
        desc: found.description?.he || '',
        fullText
      });
    }
    return result;
  } catch (err) {
    console.warn('[Sefaria] failed:', err.message);
    return [];
  }
}

async function main() {
  const [minzberg, news, markets, weather, zmanim, dailyStudy] = await Promise.all([
    fetchMinzberg(),
    fetchHarediNews(),
    fetchMarkets(),
    fetchWeather(),
    fetchZmanim(),
    fetchDailyStudy()
  ]);

  const dayIdx = Math.floor(Date.now() / 86400000) % DAILY_POLLS.length;
  const payload = {
    updatedAt: new Date().toISOString(),
    minzbergLatestTs: minzberg[0]?.ts || 0,
    newsLatestTs: news[0]?.ts || 0,
    minzberg,
    news,
    markets,
    weather,
    zmanim,
    dailyStudy,
    poll: DAILY_POLLS[dayIdx]
  };

  await fs.mkdir(path.dirname(OUT_PATH), { recursive: true });
  await fs.writeFile(OUT_PATH, JSON.stringify(payload), 'utf8');
  console.log(
    `[HubSync] Wrote ${OUT_PATH}: minzberg=${minzberg.length}, news=${news.length}, cities=${Object.keys(weather).length}, usd=${markets.usdIls}, btc=${markets.btcUsd}`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
