// Minimal example: run the ejobs-jobs-scraper Actor (ejobs.ro, Romania) and print five job postings.
// Usage: APIFY_TOKEN=... node run.js   (Node 18 or later, npm install apify-client)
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
