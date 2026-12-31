/**
 * Deduplicate certificates by credentialId (if present) or normalized title+issuer.
 */
export function mergeCertificates(lists) {
  const seen = new Set();
  const merged = [];

  for (const list of lists) {
    if (!Array.isArray(list)) continue;
    for (const item of list) {
      if (!item || !item.title) continue;
      const key = item.credentialId
        ? `id:${item.credentialId.trim().toLowerCase()}`
        : `ti:${item.title.trim().toLowerCase()}|${(item.issuer || '').trim().toLowerCase()}`;
      if (seen.has(key)) continue;
      seen.add(key);
      merged.push(item);
    }
  }
  return merged;
}

/**
 * Lightweight RFC-4180 CSV parser for published Google Sheets CSV feeds.
 * Expected header columns (case-insensitive, flexible):
 * title, issuer, date, credentialId, category, skills, credentialUrl, description, image
 */
export function parseCsvCertificates(csvText) {
  const rows = [];
  let row = [];
  let field = '';
  let inQuotes = false;

  for (let i = 0; i < csvText.length; i++) {
    const ch = csvText[i];
    const next = csvText[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        field += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(field.trim());
      field = '';
    } else if (ch === '\r' && next === '\n') {
      row.push(field.trim());
      rows.push(row);
      row = [];
      field = '';
      i++;
    } else if (ch === '\n' || ch === '\r') {
      row.push(field.trim());
      rows.push(row);
      row = [];
      field = '';
    } else {
      field += ch;
    }
  }
  if (field.length > 0 || row.length > 0) {
    row.push(field.trim());
    rows.push(row);
  }

  if (rows.length < 2) return [];
  const headers = rows[0].map((h) => h.toLowerCase().replace(/[^a-z0-9]/g, ''));

  const pick = (obj, keys) => {
    for (const k of keys) {
      if (obj[k]) return obj[k];
    }
    return '';
  };

  return rows
    .slice(1)
    .filter((r) => r.some((cell) => cell !== ''))
    .map((cells, idx) => {
      const rec = {};
      headers.forEach((h, i) => {
        rec[h] = cells[i] || '';
      });

      const title = pick(rec, ['title', 'name', 'certificatetitle', 'certificate']);
      const issuer = pick(rec, ['issuer', 'organization', 'issuedby', 'company']);
      if (!title) return null;

      const rawSkills = pick(rec, ['skills', 'tags']);
      return {
        id: `feed-${idx}-${title.slice(0, 12).replace(/\W+/g, '').toLowerCase()}`,
        title,
        issuer: issuer || 'Verified Credential',
        date: pick(rec, ['date', 'issued', 'year']) || 'Verified',
        credentialId: pick(rec, ['credentialid', 'id', 'certid']),
        category: pick(rec, ['category', 'domain']) || 'Certification',
        badge: pick(rec, ['badge']) || 'SYNCED',
        skills: rawSkills
          ? rawSkills
              .split(/[;|,]/)
              .map((s) => s.trim())
              .filter(Boolean)
          : [],
        credentialUrl: pick(rec, ['credentialurl', 'url', 'link']),
        description: pick(rec, ['description', 'summary', 'details']),
        image: pick(rec, ['image', 'photo', 'photourl']),
        isSynced: true,
      };
    })
    .filter(Boolean);
}

/**
 * Fetch remote certificates from JSON or CSV URL (e.g. Google Sheet published as CSV
 * or GitHub Raw JSON). Converts standard Google Sheet edit URLs to CSV export URLs.
 */
export async function fetchCertificateFeed(url) {
  let targetUrl = (url || '').trim();
  if (!targetUrl) return [];

  // Helpful auto-conversion if someone pastes a Google Sheet /edit link
  const sheetMatch = targetUrl.match(/https:\/\/docs\.google\.com\/spreadsheets\/d\/([^/]+)/);
  if (sheetMatch && !targetUrl.includes('output=csv') && !targetUrl.includes('format=csv')) {
    targetUrl = `https://docs.google.com/spreadsheets/d/${sheetMatch[1]}/export?format=csv`;
  }

  const res = await fetch(targetUrl, { cache: 'no-store' });
  if (!res.ok) {
    throw new Error(`Feed returned HTTP ${res.status}`);
  }
  const text = await res.text();
  const trimmed = text.trim();

  if (trimmed.startsWith('[') || trimmed.startsWith('{')) {
    const parsed = JSON.parse(trimmed);
    const arr = Array.isArray(parsed) ? parsed : parsed.certificates || [];
    return arr.map((item, idx) => ({
      id: item.id || `feed-${idx}`,
      badge: 'SYNCED',
      category: 'Certification',
      skills: [],
      ...item,
      isSynced: true,
    }));
  }

  return parseCsvCertificates(text);
}

/**
 * Parse raw text copied directly from LinkedIn's Licenses & Certifications section.
 * Supports single or multiple certificates in one paste!
 */
export function parseLinkedInCertText(rawText) {
  const lines = rawText
    .replace(/\r/g, '')
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);

  const results = [];
  // Find every line starting with "Issued " — each marks one certificate block!
  for (let i = 0; i < lines.length; i++) {
    const issuedMatch = lines[i].match(/^Issued\s+(.+)$/i);
    if (!issuedMatch) continue;

    // Look backward up to 2 lines for Issuer and Title
    const issuerLine = i >= 1 ? lines[i - 1] : '';
    const titleLine = i >= 2 ? lines[i - 2] : '';

    // Avoid swallowing links/previous credential lines into title
    const cleanTitle =
      titleLine &&
      !titleLine.startsWith('http') &&
      !titleLine.startsWith('[') &&
      !titleLine.startsWith('Credential ID') &&
      !titleLine.startsWith('Show credential')
        ? titleLine
        : issuerLine;
    const cleanIssuer = cleanTitle === issuerLine ? 'LinkedIn Certification' : issuerLine;

    let credentialId = '';
    let credentialUrl = '';
    let skills = [];
    let description = '';

    // Scan forward until the next certificate's title or end
    let j = i + 1;
    while (j < lines.length) {
      const nextIssued = j + 2 < lines.length && /^Issued\s+/i.test(lines[j + 2]);
      const currIssued = /^Issued\s+/i.test(lines[j]);
      if (nextIssued || currIssued) break;

      const line = lines[j];
      const idMatch = line.match(/^Credential ID\s+(.+)$/i);
      if (idMatch) {
        credentialId = idMatch[1].trim();
        j++;
        continue;
      }

      // Extract URL from markdown [label](url) or bare URL
      const mdLink = line.match(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/);
      if (mdLink) {
        const label = mdLink[1];
        const url = mdLink[2];
        if (label.startsWith('Skills:')) {
          skills = label
            .replace(/^Skills:\s*/i, '')
            .split(',')
            .map((s) => s.trim())
            .filter((s) => s && !/^\+\d+\s+skills?$/i.test(s));
        } else if (url.includes('overlay/Certifications') || label === 'Show credential') {
          if (!credentialUrl) credentialUrl = url;
          if (label !== 'Show credential' && label.length > 24 && !description) {
            description = label;
          }
        }
        j++;
        continue;
      }

      if (/^\[?Skills:/i.test(line)) {
        skills = line
          .replace(/^\[?Skills:\s*/i, '')
          .replace(/\]$/, '')
          .split(',')
          .map((s) => s.trim())
          .filter((s) => s && !/^\+\d+\s+skills?$/i.test(s));
      } else if (
        !/^Show credential$/i.test(line) &&
        !line.startsWith('http') &&
        line.length > 15 &&
        !description
      ) {
        description = line;
      }
      j++;
    }

    if (cleanTitle) {
      results.push({
        id: `li-${Date.now()}-${results.length}`,
        title: cleanTitle,
        issuer: cleanIssuer || 'Verified Credential',
        date: issuedMatch[1].trim(),
        credentialId,
        category: 'LinkedIn Import',
        badge: 'LINKEDIN',
        skills,
        credentialUrl,
        description,
        image: '',
        isCustom: true,
      });
    }
  }

  return results;
}
