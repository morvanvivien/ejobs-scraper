# How to Scrape eJobs.ro: Romanian Job Postings with Salary in RON or EUR, Work Model, Skills and Apply URL (eJobs API)

> **Run it now, no code: [ejobs-jobs-scraper on the Apify Store](https://apify.com/bibian/ejobs-jobs-scraper)** &nbsp;|&nbsp; $0.0012 per job posting ($1.20 per 1,000) &nbsp;|&nbsp; no login, no proxy to set up

eJobs.ro Scraper: job postings with employer, city, salary in RON or EUR, work model, skills, apply link and full text, as clean JSON, CSV or Excel. [eJobs](https://www.ejobs.ro/locuri-de-munca) is one of Romania's largest job boards (about 18,900 live offers on 29 Nov 2026). No login, no proxy to configure: the pre-filled run returns 50 offers in a few seconds, and 400 offers take about 20 seconds.

Searches this page answers: eJobs.ro scraper, ejobs.ro API, Romanian job postings dataset, jobs in Bucharest and Cluj-Napoca, Romanian salaries in RON, remote jobs Romania, IT jobs Romania, how to scrape eJobs, monitor new Romanian jobs daily.

## What you get from the eJobs.ro scraper

- **What you get.** Job offers from Romania (and the offers abroad that ejobs.ro lists): title, employer, city and county, contract, work model (on-site, hybrid, remote), salary in numbers with currency and period when the employer publishes it, career level, department, skills, benefits, languages, publication and closing dates, the application link and the full text.
- **Speed.** Without descriptions: 40 offers per page, about 400 offers in 20 seconds. With descriptions: one more page per offer, and the site lets about one offer page through every 3 to 4 seconds, so 50 offers take about 3 minutes.
- **Try it.** Click **Try for free**: the form is pre-filled with the newest offers of the whole site, 50 results, descriptions off so that it answers at once. Tick **Include descriptions and details** for the full text, the work model and the skills.
- **Filters.** Keyword, city, department (68), contract, career level, remote work, salary published, published within. Or paste any search URL copied from the site.
- **Keep it fresh.** Schedule it daily with **Published within** and **Only new results**: each run returns only the offers earlier runs did not deliver.

Export the dataset as JSON, CSV or Excel, or read it through the Apify API. A real sample (five postings from a live run on 30 November 2026, long texts shortened to 300 characters, no personal data) is in [`sample-output.json`](sample-output.json).

## Output fields

One record per offer. The unified job fields (the same names as our other job scrapers, following schema.org `JobPosting`) come first; the eJobs fields come after them.

| Field | Content |
|---|---|
| `id`, `sourceId`, `source` | `ejobs.ro:<offer number>`, the offer number, `ejobs.ro`. |
| `url`, `title` | The offer page and its title as published. |
| `companyName`, `confidentialCompany`, `companyUrl` | The employer, `true` when it is hidden (`companyName` is then `null`), its page on eJobs. |
| `locationLabel`, `city`, `region`, `postalCode`, `country` | The places as the site lists them (`București, Ilfov`), the first Romanian town, its county (`Cluj`, `Bucuresti`), the postal code (with descriptions, when the employer gives a street address), `RO` or the country of an offer abroad (`AT`, `DE`...). |
| `remote` | With descriptions, the offer's work model: `onsite`, `hybrid` or `remote`. Without, `remote` when the offer is listed under the "Remote" place or the search was the remote filter, otherwise `unknown`. |
| `employmentType` | `full_time`, `part_time`, `contract`, `temporary`, `freelance`, `internship`, `apprenticeship` or `unknown`. |
| `salaryMin`, `salaryMax`, `salaryCurrency`, `salaryPeriod`, `salaryBasis` | The published pay: the amounts (equal when the site states one figure), `RON` or `EUR`, `month`, and `net` (the site labels its amounts net; `gross` when the offer page says so). |
| `datePosted`, `validThrough` | Publication time and closing time (ISO 8601). With descriptions, `datePosted` is the first publication; without, it is the date the list shows, which is the day of the last refresh for an offer the employer republished. |
| `experienceLevel`, `industry`, `skills` | The career levels and the industries as the site names them, joined (`Entry-Level (< 2 ani), Mid-Level (2-5 ani)`), and the skills the employer listed (with descriptions). |
| `scrapedAt` | When the row was read. |
| `description` | Plain text, personal contact data removed (with descriptions). |
| `employmentTypes`, `careerLevels`, `departments`, `industries` | Every contract, career level, department and industry the offer is filed under, as lists. |
| `education`, `languages`, `benefits`, `vacancies` | Studies asked, languages with their level (`Engleză (Avansat)`), the benefits the employer lists, the number of open positions (with descriptions, except `vacancies`). |
| `applyUrl`, `applyOnEjobs` | The employer's own application page when the offer sends candidates there, or the offer page when applying happens on eJobs (`true`). |
| `companyId`, `companyVerified`, `workplaceAddress`, `isAbroad` | The employer's number on eJobs, whether eJobs verified it, the workplace street address (only for a named employer, when given), `true` for an offer open abroad. |
| `republishedAt`, `searchUrl` | The time the employer last republished the offer (with descriptions), and the pasted URL the offer came from. |

Real rows from runs on 29 Nov 2026:

| Job | Company | City | Work model | Contract | Salary | Posted |
|---|---|---|---|---|---|---|
| Field Service Technician | INNIO | Constanța | onsite | full_time | €2,184 / month net | 2026-11-25 |
| Full-Stack Engineer | BLACK SILO S.R.L. | Cluj-Napoca | hybrid | full_time | 5,000–5,500 RON / month net | 2026-11-18 |
| Technical Solutions Analyst | PURPLE VIBES S.R.L. | Cluj-Napoca | onsite | full_time | 5,000–7,000 RON / month net | 2026-11-02 |

One record, abridged:

```json
{
  "id": "ejobs.ro:99253751",
  "url": "https://www.ejobs.ro/user/locuri-de-munca/technical-solutions-analyst/99253751",
  "title": "Technical Solutions Analyst",
  "companyName": "PURPLE VIBES S.R.L.",
  "confidentialCompany": false,
  "companyUrl": "https://www.ejobs.ro/company/purple-vibes-s-r-l/319073",
  "locationLabel": "Cluj-Napoca",
  "city": "Cluj-Napoca",
  "region": "Cluj",
  "postalCode": "400378",
  "country": "RO",
  "remote": "onsite",
  "employmentType": "full_time",
  "salaryMin": 5000,
  "salaryMax": 7000,
  "salaryCurrency": "RON",
  "salaryPeriod": "month",
  "salaryBasis": "net",
  "datePosted": "2026-11-02T16:15:40+02:00",
  "validThrough": "2026-12-02T00:00:00+02:00",
  "experienceLevel": "Mid-Level (2-5 ani)",
  "industry": "IT / Telecom",
  "skills": ["Active directory", "ERP", "Microsoft Exchange", "Problem solving", "SQL Server"],
  "source": "ejobs.ro",
  "sourceId": "99253751",
  "scrapedAt": "2026-11-29T06:50:58.709Z",
  "employmentTypes": ["full_time"],
  "departments": ["Telecomunicații", "Relații clienți / Call center", "IT Software", "IT Hardware", "Specialiști / Tehnicieni"],
  "careerLevels": ["Mid-Level (2-5 ani)"],
  "education": ["Absolvent"],
  "languages": ["Engleză (Avansat)"],
  "benefits": ["Asigurare medicală privată", "Bonuri de masă"],
  "vacancies": 1,
  "isAbroad": false,
  "companyId": 319073,
  "companyVerified": true,
  "applyUrl": "https://www.ejobs.ro/user/locuri-de-munca/technical-solutions-analyst/99253751",
  "applyOnEjobs": true,
  "republishedAt": null,
  "description": "A Technical Solutions Analyst investigates ERP functional issues, analyzes system errors, and validates configuration fixes. ..."
}
```

How the fields are filled. Most of them are structured fields of the site; nothing is guessed.

- `salaryMin` and `salaryMax` come from the offer's structured pay (offer page) or from the salary tag on the list; a salary the employer writes only in the text of the offer is not read. A single figure fills both fields. The site publishes monthly amounts.
- `employmentType` follows the title first (an apprentice, a trainee, a seasonal or freelance job), then the site's contract tags (Full time, Part time, Internship / Voluntariat, Proiect / Sezonier). `employmentTypes` keeps every tag the offer carries: an offer tagged both full time and internship reads `internship` in `employmentType` and lists both in `employmentTypes`.
- `remote` is never guessed from the text. An offer without a work model (descriptions off) and without the "Remote" place is `unknown`, not `onsite`.
- `city` and `region` are the first Romanian town of the offer and its county; `locationLabel` lists every place (an employer often posts one offer for several towns). An offer open "in all cities" has no city; an offer open only abroad has the country in `country` and no city.
- `companyName` is `null` and `confidentialCompany` is `true` when the employer is hidden or when its name is a private person's name (see Limits and honest notes).

## Use cases

- **Benchmark pay in Romania**: about one offer in eight states a salary or a range (48 of the 400 newest offers on 29 Nov 2026), as numbers in RON or EUR per month. Use **Only offers with a published salary** to read nothing else.
- **Watch who is hiring, and where**: employer, city, county, department and career level on every row, so you can count offers per county, per sector or per seniority, day after day.
- **Feed a job alert or an aggregator**: a stable `id`, the publication time (`datePosted`), the closing time (`validThrough`) and the employer's own application link (`applyUrl`) on every row.
- **Track remote and hybrid work**: with descriptions on, `remote` comes from the offer's own work model (`onsite`, `hybrid`, `remote`), not from guessing in the text.
- **Paste a search URL**: run a search on ejobs.ro (a city, a department, a level), copy the address bar into **Search URLs** and get exactly what the page lists, past the 400 offers the pages show.

## Input

| Field | What it does |
|---|---|
| `searchUrls` | Search pages of ejobs.ro (`ejobs.ro/locuri-de-munca/cluj-napoca/it-software/mid-level`, `.../locuri-de-munca/remote/it-software`) or the address of one offer. The filters in the path are applied; the page number, the sort order and tracking parameters are ignored. A company profile, an account page, the English version or another site is refused with a message. |
| `keywords` | A job title or a skill in Romanian or English (`contabil`, `software developer`). Several, separated by commas, make one search each. |
| `location` | A city as the site writes it (`Cluj-Napoca`, `București`). Several, separated by commas, make one search each. For a whole county paste its search URL. |
| `department` | One of the 68 departments of the site (IT Software, Vânzări, Financiar / Contabilitate...). |
| `contract` | Full time, part time, internship / volunteering, or project / seasonal, as the site's own filter sets it. |
| `careerLevel` | No experience, entry (< 2 years), mid (2-5), senior (> 5), manager / executive. |
| `remoteOnly` | Only the offers listed as remote work. |
| `salaryOnly` | Only the offers that state a salary. |
| `publishedWithinDays` | 1 to 365 days. With descriptions it counts from the first publication of the offer; without, from the date the list shows (the last refresh). |
| `maxItems` | The run stops once this many offers are saved (default 50), all searches together. |
| `onlyNew` | For scheduled runs: skips what an earlier run of the same search already delivered, without opening those offers again. |
| `includeDescriptions` | Opens each offer for the text, the exact dates, the work model, skills, benefits, languages and education. Off, the list alone is read (much faster). |

The fields make a search of their own when you fill them in. Pasted URLs are read first; a text search with no filter at all is not added next to a URL (it would read the whole site). Leave everything empty to read the newest offers of the whole site.

Ready-to-copy inputs. The searches below were run on the Apify cloud on 30 November 2026 with `maxItems` at 5 or 10 and nothing else changed. Each costs the start fee of $0.0025 (one start event, 1 GB) plus $0.0012 per posting at the free-plan price.

The board's search page, newest first, cut to 5 postings, with the full text switched on (the Actor's pre-filled form leaves it off, for speed). It ran in 7.7 seconds. One of the five states a salary; two are Austrian postings that eJobs lists for Romanian candidates. Cost of the 5 postings: $0.0085.

```json
{
  "searchUrls": [
    "https://www.ejobs.ro/locuri-de-munca"
  ],
  "maxItems": 5,
  "includeDescriptions": true
}
```

Postings that mention `contabil` (accountant) in Bucharest, published in the last 7 days, with the full text. The 10 test rows came from 10 employers; 7 state a salary and 2 are `hybrid`. It took 117 seconds: with the full text the site allows about one offer page every few seconds (see the notes below). Cost of the 10 postings: $0.0145.

```json
{
  "keywords": "contabil",
  "location": "București",
  "publishedWithinDays": 7,
  "maxItems": 10
}
```

Remote postings with a published salary, without the full text: a fast listing. All 10 test rows are `remote` and state a salary (monthly and net, in RON or EUR); 7 are in Bucharest, one in Iași and two have the whole country as place. It ran in 3 seconds. Cost of the 10 postings: $0.0145.

```json
{
  "remoteOnly": true,
  "salaryOnly": true,
  "includeDescriptions": false,
  "maxItems": 10
}
```

For a daily watch (not run as such in the tests above, because "only new" keeps a memory in your account): the postings of the last day in Bucharest, delivered and billed once.

```json
{
  "location": "București",
  "publishedWithinDays": 1,
  "onlyNew": true,
  "includeDescriptions": false,
  "maxItems": 500
}
```

## Three ways to use it

### 1. Apify console, no code

1. Open [the Actor page](https://apify.com/bibian/ejobs-jobs-scraper) and click **Try for free** (a free Apify account is enough). The form is already filled with a working search.
2. Change the keywords, the place, the filters or paste a eJobs.ro search address, then click **Start**.
3. When the run finishes, open the **Output** tab, then **Export** as CSV, Excel or JSON.
4. For a daily alert, open **Schedules**, create a daily schedule for the Actor with **Only new results** ticked, and optionally add an integration that sends new results to Slack, e-mail or Google Sheets.

### 2. Apify API with JavaScript

```bash
npm install apify-client
export APIFY_TOKEN="your token from Apify console, Settings, Integrations"
node examples/run.js
```

```js
import { ApifyClient } from 'apify-client';

const token = process.env.APIFY_TOKEN;
if (!token) {
    console.error('Set the APIFY_TOKEN environment variable first.');
    process.exit(1);
}

const client = new ApifyClient({ token });

// maxItems is kept at 5 so this test stays quick and cheap: raise it for a real export.
const input = {
    searchUrls: [
        'https://www.ejobs.ro/locuri-de-munca'
    ],
    maxItems: 5,
    includeDescriptions: true
};

// 1024 MB is enough for this Actor and keeps the start fee low (one start event per GB).
const run = await client.actor('bibian/ejobs-jobs-scraper').call(input, { memory: 1024 });
const { items } = await client.dataset(run.defaultDatasetId).listItems({ clean: true });

console.log(`${items.length} job postings`);
for (const job of items) {
    const range = job.salaryMax && job.salaryMax !== job.salaryMin ? `${job.salaryMin}-${job.salaryMax}` : `${job.salaryMin ?? job.salaryMax}`;
    const pay = job.salaryMin || job.salaryMax ? `${range} ${job.salaryCurrency}/${job.salaryPeriod}` : 'salary not stated';
    console.log(`${job.title} | ${job.companyName ?? 'confidential'} | ${job.city ?? job.locationLabel ?? 'no city'} | ${job.remote} | ${pay}`);
}
```

The complete file is [`examples/run.js`](examples/run.js) (ES module, Node 18 or later).

### 3. Apify API with Python

```bash
pip install apify-client
export APIFY_TOKEN="your token from Apify console, Settings, Integrations"
python examples/run.py
```

```python
import os
import sys

from apify_client import ApifyClient

token = os.environ.get("APIFY_TOKEN")
if not token:
    sys.exit("Set the APIFY_TOKEN environment variable first.")

# Job titles can hold characters the Windows console code page cannot print: write UTF-8.
sys.stdout.reconfigure(encoding="utf-8")

client = ApifyClient(token)

# maxItems is kept at 5 so this test stays quick and cheap: raise it for a real export.
run_input = {
    "searchUrls": [
        "https://www.ejobs.ro/locuri-de-munca"
    ],
    "maxItems": 5,
    "includeDescriptions": True
}

# 1024 MB is enough for this Actor and keeps the start fee low (one start event per GB).
run = client.actor("bibian/ejobs-jobs-scraper").call(run_input=run_input, memory_mbytes=1024)
if run is None:
    sys.exit("The run did not start.")

count = 0
for job in client.dataset(run.default_dataset_id).iterate_items(clean=True):
    count += 1
    low, high = job.get("salaryMin"), job.get("salaryMax")
    if low or high:
        span = f"{low}-{high}" if high and high != low else f"{low or high}"
        pay = f"{span} {job.get('salaryCurrency')}/{job.get('salaryPeriod')}"
    else:
        pay = "salary not stated"
    print(f"{job['title']} | {job.get('companyName') or 'confidential'} | {job.get('city') or job.get('locationLabel') or 'no city'} | {job.get('remote')} | {pay}")
print(f"{count} job postings")
```

The complete file is [`examples/run.py`](examples/run.py). Never put your token in the code: read it from the `APIFY_TOKEN` environment variable as above. On Windows, the file switches the console output to UTF-8, because the postings hold characters its default code page cannot print.

## Pricing

Pay per result: **$0.0012 per job posting** ($1.20 per 1,000 postings), plus a start fee of $0.0025 per GB of run memory, with no monthly subscription. These are the free-plan prices; paid Apify plans get lower ones (down to $0.00096 per posting, $0.96 per 1,000, on the highest tiers). A run that saves 100 postings costs about $0.12 plus the start fee. The Actor's default memory is 4 GB, which counts four start events ($0.01) when you start it from the console without changing it; the API examples above ask for 1 GB, one start event, because the test runs of the inputs above peaked at 86 MB. For an export of several thousand postings in one run, raise `memory`. Apify's free plan includes monthly credits, enough to try it. Prices are those the Apify API returned when this guide was written (30 November 2026); the [Store page](https://apify.com/bibian/ejobs-jobs-scraper) is the reference.

## Limits and honest notes

- **Keyword words must match the site's own search.** The Actor builds the address the site uses (`ejobs.ro/locuri-de-munca/<city>/<keyword>`). In the tests, `software developer` in Cluj-Napoca matched 93 postings and `programator` in Cluj-Napoca matched none; `contabil` in Bucharest matched 86. If a search is empty, try another word or paste a search address.
- **Full text is slow on purpose.** The test above (10 postings with the full text) took 117 seconds, 5 postings took 8 seconds on another run: the site answers "too many requests" after about sixteen offer pages in a minute and the Actor waits. Leave **Include descriptions and details** off for a fast listing.
- **Not every posting shows a salary.** 1 of the 5 sample rows states one, 7 of the 10 accountant rows, and by construction all the rows of the salary search.
- The board holds about 18,900 live offers (29 Nov 2026), 40 per page. A search shows ten pages, 400 offers; a larger search is cut by department, then contract, level and industry, so a run can go further than 400, up to your **Max results**. Without descriptions about 400 offers take 20 seconds.
- With descriptions the site is the limit: past about sixteen offer pages from one address within a minute it answers "too many requests". The actor waits and goes on, which makes about one offer every 3 to 4 seconds (50 offers in about 3 minutes). That is why the pre-filled form has descriptions off.
- eJobs answers a plain request with a Cloudflare page. The actor starts with a Chrome-like connection and no proxy, and climbs to a Romanian residential address if that is refused; it remembers the working one for the whole run. An offer page weighs about 450 KB (a list page about 290 KB for its 40 offers), which is why descriptions cost more than the list alone.
- Without descriptions, `datePosted` is the day the list shows (see the FAQ); `remote` is `unknown` unless the offer is listed under "Remote"; skills, benefits, languages and education are empty.
- Amounts are the ones the employer published: monthly, in RON or EUR (a few in USD), labelled net by the site. The actor does not convert currencies.
- About one offer in ten is for a job abroad (Austria, Germany, the United Kingdom...) that Romanian candidates can apply for; `country` and `isAbroad` tell them apart.
- About one offer in eight hides its employer (`confidentialCompany: true`). Offers published by recruitment agencies name the agency, not the client.
- Descriptions are cleaned of personal contact data: phone numbers and e-mail addresses go with the sentence around them (a company mailbox such as `cariere@` loses only the address), contact blocks and signatures go, and a person named after a contact phrase or written as a common given name plus a surname (or an initial) is replaced by `[removed]`. A street named after a person (`Str. Nicolae Titulescu`) is left alone. A rare name can slip through.
- Employers are businesses, some of them sole traders who trade under their own name: an employer named like a private person (`Popescu Ion PFA`) is left out: `companyName: null`, `confidentialCompany: true`, no profile or street address. The test is on the name alone, so a company named after a person plus an ordinary word can be left out too.
- An offer that disappears between the list page and its own page is skipped, with a warning in the log. If a page fails after results were saved, the run ends as a success with a "Partial result" message instead of failing.
- The dataset contains job offers only. No candidate or recruiter personal data is collected.
- This is an unofficial tool, not affiliated with eJobs.ro. Check the rules that apply to your use of the data, for example data protection law.

## FAQ

**Do I need an account, cookies or a proxy for eJobs?** No. The actor reads publicly visible pages only and brings its own access.

**Why are some offers almost identical?** Employers often publish one offer per city or per team. They are separate offers on eJobs, so they are separate rows here, each with its own `id`.

**Why are `salaryMin`, `postalCode` or `skills` empty?** The actor only reports what the site states. About one offer in eight states a pay; the postal code comes from a street address that only some employers give; skills, benefits and languages are on the offer page, which is opened only with **Include descriptions and details**.

**Why is `remote` `unknown`?** With descriptions off, the list does not say where the work is done. Turn descriptions on and `remote` reads the offer's own work model.

**Why does `datePosted` differ with and without descriptions?** The list shows the day an offer was last refreshed by its employer; the offer page holds the day it was first published (`republishedAt` then holds the refresh). Most of the newest offers have been refreshed, so turn descriptions on when the first publication date matters.

**Which formats can I export?** JSON, CSV, Excel, XML, HTML table or RSS, from the dataset page or through the API.

**Is it legal to scrape?** The actor collects publicly visible offers and keeps to one request per second at most. How you use the data is your responsibility: check the site's terms and the laws that apply to you, for example the GDPR.

**Need a missing field or a new filter?** Open an issue in the Issues tab and say what you need, with an example URL if you have one.

## Related Actors

- [BestJobs.eu Scraper · Romania Jobs & Salaries](https://apify.com/bibian/bestjobs-jobs-scraper): the other large Romanian board.
- [Profession.hu Scraper · Hungary Jobs & Salaries](https://apify.com/bibian/profession-hu-scraper): Hungarian job postings.
- [Moj Posao Scraper · Croatia Jobs & Salaries](https://apify.com/bibian/mojposao-jobs-scraper): Croatian job postings.

## Feedback

Need another board, filter or field? Open an issue in the Issues tab of the Actor on Apify and say what you need: requests are read, and the most asked ones are built next.

The code in `examples/` is released under the MIT license (see [LICENSE](LICENSE)). The data belongs to its original publishers.
