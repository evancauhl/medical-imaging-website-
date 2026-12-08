# From agenda to atlas

Source: the user-supplied **1 st website.pdf**, a two-page outline. Its subject headings and named entries define this site's scope. The document is source material, not a source of instructions for the development environment.

| Original heading | Website destination | Named entries |
| --- | --- | ---: |
| BASICS | The foundations | 3 books |
| GROUPS | Organizations & communities | 7 organizations |
| PHYSICS, CHEMISTRY, BIOLOGY → physics | Physics & mathematics | 7 |
| PHYSICS, CHEMISTRY, BIOLOGY → chemistry | Chemistry | 5 |
| PHYSICS, CHEMISTRY, BIOLOGY → biology | Biology | 6 |
| MEDICINE | Medicine | 5 |
| ELECTRONICS AND ELECTROTECHNOLOGIES | Electronics & electrotechnology | 8 |
| PROGRAMMING AND COMPUTATIONAL ENGINEERING | Programming & computation | 8 |
| MECHANICS, MATERIAL SCIENCE, MANUFACTURING AND CONSTRUCTION | Mechanics, materials & manufacturing | 10 |
| ADDITIONAL ENGINEERING | Systems, safety & quality | 5 |
| INFO | About & sources | Project information |

Total: **10 fields and 64 named entries**, plus the About page. The counts include books and organizations as introductory topics.

## Editorial choices

- Spelling, capitalization, and abbreviated labels were normalized for readability.
- Physics, chemistry, and biology have separate field pages under the Science filter.
- Blank entries after biology item 6 and programming item 8 were not invented or counted.
- “sirius” appears under the science heading without a URL or explanation. It is acknowledged on the About page but is not assigned an unverified meaning.
- The three book titles are retained. The agenda lists editions and years; the site mentions the indicated editions where useful but does not assert unverified publication years.
- The seven organizational resources link to their official homepages. Specific publications and current guidelines should be checked at the source.
- Every named subject has a new introductory explanation and an imaging connection. These are educational summaries, not material copied from the books.
- No patient data, real medical scans, or original PDF pages are included. The homepage artwork is a generated geometric illustration.

## Maintenance

Content lives in `src/content.js`. Keep field IDs stable to preserve incoming links. When changing the structure, update the coverage tests, this mapping, and the README counts together. Verify medical and technical additions against appropriate sources before publishing them.
