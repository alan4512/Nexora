# Software Requirements Specification

**Project:** Nexora — Software Engineering Department Website
**Official description:** Software Engineering — Engineering College
**Document version:** 2.0 — SRS v2 (Final Project, Part 2)
**Date:** 2026-12-09
**Status:** Draft v2. Updated after a **preliminary** AI Review held in the same session that wrote v1.3 (not an independent review). An independent AI Review in a new session and the Peer Review by another team have **not** been done yet. See `docs/srs-review.md`.

### Revision history

| Version | Date | Changes |
|---|---|---|
| 1.0 | 2026-12-09 | First draft. |
| 1.1 | 2026-12-09 | Corrected assignment references (FR-001 and others); clarified the scope of priority tags; added visible placeholders (UX-009); allowed provisional project categories to be shown without calling them official; confirmed that several FAQ answers may be open at once; split the traceability matrix into assignment coverage and related project decisions. |
| 1.2 | 2026-12-09 | Separated the React `key` warning check from A-29 into NFR-007 (Mandatory (D), related to A-19). NFR-002 now covers only red console errors (A-29). Approved by the project team. |
| 1.3 | 2026-12-09 | Updated v1.2 with the results of the team interview (`docs/srs-interview.md`), which was held after v1.2 had been approved. This version is the SRS v1 for Part 1. Restructured into the 7 sections required by the teacher plus Appendices A–I. Added 8 user stories. Renumbered requirements to two digits. Added KG/RU/EN languages, an Admission page, news filtering, breadcrumbs, a back-to-top button and footer social links. Clarified that the question form only checks input and sends nothing. Added performance, accessibility and browser targets and the Modern Light style. |
| 2.0 | 2026-12-09 | SRS v2 for Part 2. Applied the decisions on preliminary AI Review comments R-01 to R-29 (`docs/srs-review.md`). Merged related FRs (39 → 29; mapping in Appendix I). Added MoSCoW priorities (14 Must of 29) and Given / When / Then criteria for every Must. Split US-04 into US-04 and US-09. Added demo records (DR-07, UX-10), an exact language-fallback mechanism, a temporary KG/EN heading, exact rules for saving the language, unsupported language prefixes and the back-to-top button, reproducible performance, accessibility and Safari checks, and exact email rules. Footer is now Mandatory (D). After a check of the traceability matrix: G.1 now warns that A-01 to A-29 are not checked against the PDF, shows coverage status and totals, and marks A-08 as partial (blocking TODO-28); added Appendix F.5 with source-code checks for A-14 to A-21 and A-27; restored the roadmap JSON criterion (FR-17); split the FR-15 and FR-20 checklists by block; A-25 is now covered by NFR-01 only (UX-02 is Mandatory (D)). |

---

## About this document

### Purpose

This Software Requirements Specification (SRS) defines the requirements for Nexora, the public website of the Software Engineering department of Engineering College. It is the reference for implementing, reviewing, and accepting the Final Project.

### Sources of requirements

1. **The teacher's Final Project assignment** (website requirements), transcribed by the team as items A-01 to A-29 (Appendix G.1). The PDF itself is not in the repository (TODO-01).
2. **The teacher's Part 1 and Part 2 instructions** (how to write and review this SRS), recorded in `docs/srs-interview.md`, question 12.
3. **The team interview** (`docs/srs-interview.md`, 14 questions, 2026-12-09). Decisions from it are project-team decisions, not teacher requirements.
4. **Review decisions** recorded in `docs/srs-review.md`. They are project-team decisions.

Nothing in this document has been invented beyond these sources. Unknown facts are marked **to clarify** and listed in Appendix H. Items proposed by the AI agent and approved by the team are marked as such.

### Requirement source tags

The source tag shows **where a requirement comes from**.

| Tag | Meaning |
|---|---|
| **Mandatory (A)** | Required by the teacher's Final Project assignment. `A-##` names the assignment item. |
| **Mandatory (D)** | Required by an approved project-team decision. |
| **Recommended** | Optional improvement. |

Rules:

1. A tag applies to the requirement's core statement (the **Description**).
2. Details in **Expected behaviour** and in the acceptance criteria (Appendix F) that go beyond the assignment wording are project-team decisions, not teacher requirements.
3. "Related: A-##" means the requirement supports an assignment item but is not itself required by it.

### MoSCoW priority

Every functional requirement has exactly one MoSCoW priority (Part 2 instructions). The priority sets the **order of implementation**, not whether a source requirement may be dropped.

| Priority | Meaning in this project |
|---|---|
| **Must** | Part of the minimum working version. Implemented first. |
| **Should** | Stays in the project and is planned. Implemented after the Must requirements. |
| **Could** | Implemented if time allows. |
| **Won't** | Not implemented in this release. In this SRS no FR is Won't; features that will not be built are listed in Section 7. |

Rules:

1. At most half of all FRs are Must (Part 2 instructions). In v2.0: **14 Must of 29 FRs**.
2. A requirement tagged **Mandatory (A)** is required for final acceptance **whatever its MoSCoW priority**. "Should" for such a requirement means "after the core", never "may be skipped".
3. MoSCoW is set for FRs only, as the instructions require. NFRs keep their source tags.

### Conventions

- "shall" means mandatory. "should" means recommended.
- IDs: `US-##` user stories, `FR-##` functional requirements, `NFR-##` non-functional requirements, `DR-##` data requirements, `UX-##` UI/UX requirements, `TC-##` technical constraints, `TODO-##` open questions.
- `:lang` in a route means one of the language codes `ru`, `ky`, `en` (Section 5).
- **to clarify** marks a fact that is unknown or unverified. Such facts shall not be presented on the website as confirmed information.
- Interface texts quoted here are in Russian, the default language.

### Definitions

| Term | Definition |
|---|---|
| Visitor | Any person viewing the public website. |
| Department | The Software Engineering department of Engineering College. |
| Content data | Website text and lists stored in JSON files. |
| Placeholder | Neutral text or image shown instead of an unconfirmed fact (UX-09). |
| Demo record | A clearly labelled example item used only to demonstrate a required behaviour until real content exists (DR-07, UX-10). |
| Roadmap | The interactive learning roadmap on the Curriculum page. |
| Language prefix | The first URL segment that selects the language: `/ru`, `/ky` or `/en`. |
| Core | All Must requirements together: the minimum working version. |

---

## 1. Goal and Audience

### 1.1 Goal

Nexora presents the Software Engineering programme of Engineering College to prospective students and their parents in a clear and attractive way.

After visiting the website, a visitor should have a full picture of the programme: what is taught, which technologies are studied, who teaches, what projects students build, and what career prospects graduates have.

- **Main desired action:** the visitor becomes interested in admission and selects the «Поступить» (Apply) button, which opens the Admission page (FR-13, FR-26).
- **Secondary action:** the visitor finds the college's contact details or fills in the question form on the Contacts page (FR-27 to FR-29).

Nexora is a public informational website. It is **not** a learning management system (LMS): no registration, no personal accounts, no grades, and no management of the study process (Section 7).

**Known risk.** Admission information (TODO-37), contact details (TODO-27), and the map location (TODO-28) are not yet known. Until the college provides them, the Admission and Contacts pages show placeholders, so the main action and US-02, US-04 cannot be fully achieved, and assignment item A-08 is only **partially** met: the map area is a placeholder, not an embedded map (FR-27). Getting this information is the most important open content item (Appendix H).

### 1.2 Audience

| Audience | Priority | What they need from the website |
|---|---|---|
| Prospective students (about 15–18 years old) | Primary | What is studied, which technologies are taught, what careers are possible, how admission works. |
| Parents of prospective students | Primary | Clear, trustworthy information about the programme, teachers, career outcomes, and how to contact the college. |
| Current students | Secondary | News, events, and student projects of the department. |
| Employers and partner companies | Secondary | Student projects and the level of graduates' preparation. |
| Teachers and staff of the college | Secondary | A way to present the department. They have no internal tools on the website. |

Unknown audience facts (Appendix H): admission after grade 9, grade 11, or both (TODO-39); share of applicants from Bishkek and the regions, and main devices (TODO-40). The team **assumes** visitors come from both Bishkek and the regions and mainly use smartphones; these are assumptions, not confirmed facts.

### 1.3 Role

The website has **one user role**: the anonymous **Visitor**. All audiences above use the website as Visitors (Appendix A).

---

## 2. User Stories

Format required by the teacher: "As a [who], I want [what], so that [why]". US-01 to US-07 come from the interview (question 5). US-08 was proposed by the AI agent and approved by the team. US-04 and US-09 come from splitting the former US-04 after review comment R-24.

| ID | User story | Related requirements |
|---|---|---|
| US-01 | As a **prospective student**, I want to view the curriculum and the interactive roadmap by year, so that I understand what I will study in each year of the programme. | FR-16, FR-17 |
| US-02 | As a **prospective student**, I want to select the «Поступить» button and see information about admission, so that I understand the next steps. *Depends on TODO-37.* | FR-13, FR-26 |
| US-03 | As a **parent**, I want to learn about the teachers and the career prospects of graduates, so that I can judge the quality of the programme. | FR-19, FR-20 |
| US-04 | As a **parent**, I want to find the college's official contact details, so that I can get the information I am missing. *Depends on TODO-27.* | FR-27 |
| US-05 | As a **visitor**, I want to switch the website language to Kyrgyz or English, so that I can read the information in the language I prefer. | FR-09 to FR-12, NFR-03 |
| US-06 | As an **employer**, I want to browse student projects by category, so that I can assess students' skills and level of preparation. | FR-21, FR-22 |
| US-07 | As a **current student**, I want to browse the department's news, events, and projects, so that I stay informed about department life and achievements. | FR-21, FR-23, FR-24, FR-25 |
| US-08 | As a **prospective student**, I want to see which programming languages and tools are taught, with a short explanation of what each is used for, so that I understand what practical skills I will gain. *(Proposed by AI, approved by the team.)* | FR-18 |
| US-09 | As a **parent**, I want the question form to tell me clearly whether I filled it in correctly and whether my question can be sent, so that I am not left waiting for a reply that will not come. | FR-28, FR-29 |

---

## 3. Functional Requirements

### 3.0 Priority summary

| ID | Title | Source | Mandatory (A) | MoSCoW | Reason for the priority |
|---|---|---|---|---|---|
| FR-01 | Header with main navigation | Mandatory (D) | — | **Must** | Without navigation no page can be reached; the mobile menu (FR-03) is built on it. |
| FR-02 | Active navigation state | Recommended | — | Could | Convenience only; no assignment item or user story depends on it. |
| FR-03 | Mobile hamburger menu | Mandatory (A) | A-26 | **Must** | Assignment item; without it the site cannot be navigated at 375 px. |
| FR-04 | Site footer | Mandatory (D) | — | Should | Required for a consistent layout (UX-01) and the `footer` landmark (NFR-05), but no core flow depends on it. |
| FR-05 | 404 page | Mandatory (A) | A-22 | **Must** | Assignment item and part of the routing core. |
| FR-06 | Page title per route | Recommended | — | Could | Convenience only. |
| FR-07 | Breadcrumbs | Mandatory (D) | — | Should | Interview decision; the header already provides navigation, so it is added after the core. |
| FR-08 | Back-to-top button | Mandatory (D) | — | Should | Interview decision; convenience on long pages, not needed for any core flow. |
| FR-09 | Language switcher | Mandatory (D) | — | Should | Interview decision. Kyrgyz and English texts do not exist yet (TODO-32, TODO-33), so it is built after the Russian core. |
| FR-10 | Language URLs and redirects | Mandatory (D) | — | **Must** | Every route depends on it. Building `/:lang/` routes from the start avoids rewriting all routes and links later. |
| FR-11 | Remembering the chosen language | Mandatory (D) | — | Should | Only useful once the switcher (FR-09) exists. |
| FR-12 | Missing-translation fallback | Mandatory (D) | — | Should | Needed once Kyrgyz and English files exist; required for NFR-03 at final acceptance. |
| FR-13 | Home page: name, reasons, admission button | Mandatory (A) | A-01 | **Must** | Entry page and the website's main action. |
| FR-14 | FAQ accordion | Mandatory (A) | A-10 | **Must** | Interactive assignment item. |
| FR-15 | About page content | Mandatory (A) | A-02 | Should | Static page; content is placeholders (TODO-14 to TODO-16); reuses the core list and card components. Required for final acceptance. |
| FR-16 | Curriculum by years and semesters | Mandatory (A) | A-03 | Should | Static page; the roadmap (FR-17, Must) already shows the year-by-year view for US-01. Required for final acceptance. |
| FR-17 | Interactive learning roadmap | Mandatory (A) | A-13 | **Must** | Interactive, programme-specific assignment item. |
| FR-18 | Technologies list | Mandatory (A) | A-12 | Should | Static card page; reuses the card component. Required for final acceptance. |
| FR-19 | Teacher cards | Mandatory (A) | A-04 | Should | Static card page; all data are placeholders (TODO-20). Required for final acceptance. |
| FR-20 | Careers page content | Mandatory (A) | A-05 | Should | Static page; content is placeholders (TODO-21 to TODO-23). Required for final acceptance. |
| FR-21 | Project gallery | Mandatory (A) | A-06 | **Must** | Assignment item; the base for the filter (FR-22). |
| FR-22 | Project category filter | Mandatory (A) | A-09 | **Must** | Interactive assignment item. |
| FR-23 | News and events list | Mandatory (A) | A-07 | **Must** | Assignment item; the base for the dynamic route. |
| FR-24 | News and events filter | Mandatory (D) | — | Should | Interview decision; A-09 is already met by FR-22. |
| FR-25 | News details page (dynamic route) | Mandatory (A) | A-07, A-23 | **Must** | Required dynamic route. |
| FR-26 | Admission page | Mandatory (D) | — | **Must** | Target of the main action (FR-13); without it the «Поступить» button leads nowhere. |
| FR-27 | Contact details and map area | Mandatory (A) | A-08 | Should | All values are placeholders (TODO-27, TODO-28); the Contacts page itself is in the core through FR-28. Required for final acceptance. |
| FR-28 | Question form with validation | Mandatory (A) | A-08, A-11, A-24 | **Must** | Assignment items for the form and validation. |
| FR-29 | Form check result: the form sends nothing | Mandatory (D) | — | **Must** | Prevents a false promise to visitors; part of the form's core behaviour. |

**Totals:** 29 FRs: **14 Must** (48%), 13 Should, 2 Could, 0 Won't.

Six Mandatory (A) requirements are Should (FR-15, FR-16, FR-18, FR-19, FR-20, FR-27). All of them are static content pages or blocks, mostly with placeholder data, built from components that the core already needs. They are planned and are required for final acceptance (rule 2 above).

**Feasibility (criterion 5 of Part 2).** The team size is to clarify (TODO-09). The Part 2 criterion "two people in three weeks" is applied as the planning assumption: the Must requirements form the first block of work, the Should requirements the second, the Could requirements and final testing the last. This order is a plan, not a commitment to dates (deadlines are to clarify, TODO-08).

Each requirement below lists its source, MoSCoW priority, description, and expected behaviour. Acceptance criteria are in **Appendix F**: Given / When / Then for every Must, a checklist for the others.

### 3.1 Global layout and navigation

#### FR-01 — Header with main navigation
- **Source:** Mandatory (D). Related: A-26. **MoSCoW:** Must.
- **Description:** Every page shall display a header with the Nexora brand and links to all main pages.
- **Expected behaviour:** The header shows the text brand "Nexora" (linking to the Home page in the current language) and links, in this order, to: Home, About, Curriculum, Technologies, Teachers, Careers, Student Projects, News and Events, Admission, Contacts. Links keep the current language prefix. Selecting a link opens the page without a full page reload. The language switcher (FR-09) is added to the header when implemented.

#### FR-02 — Active navigation state
- **Source:** Recommended. Related: A-26. **MoSCoW:** Could.
- **Description:** The navigation link of the current page should be visually and programmatically marked as active (`aria-current="page"`). On `/:lang/news/:id`, the News and Events link is active.

#### FR-03 — Mobile hamburger menu
- **Source:** Mandatory (A) — A-26. Interaction details are Mandatory (D). **MoSCoW:** Must.
- **Description:** Below the navigation breakpoint (UX-02), the navigation shall be collapsed behind a hamburger button.
- **Expected behaviour:** The links are hidden and a button is shown. Activating the button opens the menu; activating it again, selecting a link, or pressing `Escape` closes it. The button has an accessible name («Открыть меню» / «Закрыть меню») and `aria-expanded` matching the menu state.

#### FR-04 — Site footer
- **Source:** Mandatory (D). **MoSCoW:** Should.
- **Description:** Every page shall display a footer with the brand, the official description "Software Engineering — Engineering College", and a link to Contacts.
- **Expected behaviour:** Links to the college's official social-media accounts are shown **only after the real links are confirmed** (TODO-38). Until then no social-media links or icons are shown.

#### FR-05 — 404 page
- **Source:** Mandatory (A) — A-22. **MoSCoW:** Must.
- **Description:** Any URL that does not match a defined route shall display a 404 page.
- **Expected behaviour:** The page states that the page was not found, in the current language (Russian when the URL has no supported prefix), and links to the Home page. URLs with an unsupported language prefix show the 404 page without a redirect (FR-10).

#### FR-06 — Page title per route
- **Source:** Recommended. Related: A-18. **MoSCoW:** Could.
- **Description:** The browser tab title should reflect the current page and language (for example "Учебный план · Nexora").

#### FR-07 — Breadcrumbs
- **Source:** Mandatory (D). **MoSCoW:** Should.
- **Description:** Every page except Home and 404 shall show breadcrumbs.
- **Expected behaviour:** Breadcrumbs start with Home and end with the current page, for example «Главная › Новости и события › <title of the item>». Every item except the last is a link; the last has `aria-current="page"`. The breadcrumbs are a `nav` with an accessible name. Labels follow the current language.

#### FR-08 — Back-to-top button
- **Source:** Mandatory (D). **MoSCoW:** Should.
- **Description:** Every page shall have a back-to-top button that appears only after the visitor has scrolled down.
- **Expected behaviour:** The button is visible when the page is scrolled down by more than one viewport height (`window.scrollY > window.innerHeight`) and hidden otherwise. On pages shorter than two viewport heights it therefore never appears. Activating it scrolls to the top. It has an accessible name in the current language and is keyboard-operable. Smooth scrolling follows NFR-11.

### 3.2 Languages

#### FR-09 — Language switcher
- **Source:** Mandatory (D). **MoSCoW:** Should.
- **Description:** The header shall contain a language switcher with the options KG, RU and EN.
- **Expected behaviour:** The switcher is available at 375 px, 768 px and 1280 px (inside the mobile menu or next to it). The current language is visually marked and exposed to assistive technology. Selecting a language opens the same page in that language (for example `/ru/about` → `/ky/about`; a news item keeps its `id`) and saves the choice (FR-11).

#### FR-10 — Language URLs and redirects
- **Source:** Mandatory (D). Related: A-21. **MoSCoW:** Must.
- **Description:** Every page shall be available at a URL that starts with a language prefix: `/ru/...` (Russian), `/ky/...` (Kyrgyz), `/en/...` (English). The switcher label for Kyrgyz is "KG"; the URL code is `ky` (ISO 639-1).
- **Expected behaviour:**
  - `<html lang>` is `ru`, `ky` or `en` to match the prefix.
  - The first path segment decides what happens:
    1. `ru`, `ky` or `en`: the page is shown in that language.
    2. Exactly two lowercase Latin letters but not a supported code (for example `/de/about`): the 404 page is shown, no redirect.
    3. Anything else (for example `/about`, or the root `/`): the visitor is redirected to the same path with the language prefix: the saved language (FR-11) if there is one, otherwise `ru`. If the redirected address does not exist, the 404 page is shown.

#### FR-11 — Remembering the chosen language
- **Source:** Mandatory (D). **MoSCoW:** Should.
- **Description:** The website shall remember the language the visitor **selects in the language switcher** for the next visit.
- **Expected behaviour:**
  - The language code is saved in `localStorage` only when the visitor selects a language in the switcher (FR-09). Opening a `/ky/...` or `/en/...` link directly does **not** change the saved value.
  - The saved value is used by the redirects in FR-10.
  - If the value is missing, invalid, or storage is unavailable, Russian is used.
  - Nothing else is stored (NFR-19).

#### FR-12 — Missing-translation fallback
- **Source:** Mandatory (D). **MoSCoW:** Should.
- **Description:** When a content text has no Kyrgyz or English translation, the website shall show the Russian original with a note that the translation is not available yet.
- **Expected behaviour:**
  - Russian content files are complete and are the source of truth (DR-05).
  - On a `/ky/` or `/en/` page, a text field of an item counts as **missing** when the Kyrgyz or English file has no item with that `id`, or the item has no such field, or the field is empty after trimming spaces.
  - A missing field is replaced with the Russian value. The Russian text is wrapped in an element with `lang="ru"`, and the note «Перевод пока недоступен» is shown next to it.
  - Until the Kyrgyz and English wording of the note is confirmed (TODO-31), the note is shown in Russian with `lang="ru"`. No translation is invented.
  - Items are never hidden because a translation is missing.
  - Interface strings (labels, buttons, messages) must be complete in all three languages (NFR-03). If one is missing by mistake, the Russian string is shown without a note.

### 3.3 Home page

#### FR-13 — Home page: department name, reasons, admission button
- **Source:** Mandatory (A) — A-01. The button target and the temporary heading are Mandatory (D). **MoSCoW:** Must.
- **Description:** The Home page shall display the department name, a list of reasons to study at the department, and a clearly visible admission button «Поступить».
- **Expected behaviour:**
  - **Heading.** The only `h1` contains the brand "Nexora" and the department description. Until the official department name in Russian (TODO-10) and its official Kyrgyz and English translations (TODO-33) are confirmed, the `h1` shows "Nexora" and the official description "Software Engineering — Engineering College" in **all three** languages. The English description is wrapped in `lang="en"` on Russian and Kyrgyz pages.
  - **Reasons.** Loaded from a JSON file and rendered as reusable cards (title and short description). Content is to clarify (TODO-11); placeholders until then.
  - **Button.** Visible without scrolling at a 1280 × 720 viewport. Activating it opens the Admission page in the current language (`/:lang/admission`, FR-26).

#### FR-14 — FAQ accordion
- **Source:** Mandatory (A) — A-10. Placement on Home is Mandatory (D). **MoSCoW:** Must.
- **Description:** The Home page shall contain a FAQ section displayed as an accordion.
- **Expected behaviour:**
  - Questions and answers are loaded from a JSON file (TODO-13).
  - All answers are collapsed on initial load.
  - Activating a question (click, `Enter`, or `Space`) expands its answer; activating it again collapses it.
  - Several answers may be open at the same time.
  - Each question is a `button` with `aria-expanded` and `aria-controls`.
  - The section has the anchor `id="faq"`, so other pages can link to `/:lang/#faq` (FR-26).

### 3.4 About page

#### FR-15 — About page content
- **Source:** Mandatory (A) — A-02. **MoSCoW:** Should.
- **Description:** The About page shall show what students of the department study, the study duration, and the skills graduates gain.
- **Expected behaviour:**
  - All three blocks are loaded from a JSON file. Lists are rendered with `map()` and a stable `key`.
  - Until confirmed, each block shows placeholders (UX-09) (TODO-14, TODO-16).
  - **Study duration** shows «Информация уточняется» until confirmed (TODO-15). No number of years or months is shown without official confirmation (for example "3 years 10 months" is not shown).

### 3.5 Curriculum page

#### FR-16 — Curriculum by academic years and semesters
- **Source:** Mandatory (A) — A-03. The year-and-semester structure is Mandatory (D). **MoSCoW:** Should.
- **Description:** The Curriculum page shall display subjects grouped by academic year and, within each year, by semester.
- **Expected behaviour:** Data is loaded from a JSON file with the structure year → semesters → subjects. The number of years and semesters shown is determined only by the data file. The total programme length is not stated unless confirmed (TODO-15, TODO-17). Until the real curriculum is received, demo records (DR-07) labelled «Пример» may be used.

#### FR-17 — Interactive learning roadmap
- **Source:** Mandatory (A) — A-13. Placement on the Curriculum page is Mandatory (D). **MoSCoW:** Must.
- **Description:** The Curriculum page shall contain an interactive roadmap in which the visitor selects academic year 1, 2, or 3 and sees what is studied in that year.
- **Expected behaviour:**
  - Three year options are shown («1 курс», «2 курс», «3 курс»). Year 1 is selected on initial load.
  - Selecting a year shows the content for that year only, loaded from a JSON file (TODO-18; demo records allowed, DR-07).
  - The selected year is visually marked and has `aria-pressed="true"`.
  - The roadmap shall not state or imply that the whole programme lasts exactly three years (TODO-15).

### 3.6 Technologies page

#### FR-18 — Technologies list
- **Source:** Mandatory (A) — A-12. **MoSCoW:** Should.
- **Description:** The Technologies page shall list programming languages and tools studied in the department, each with an icon and a short explanation of its purpose.
- **Expected behaviour:** Each technology is a reusable card (icon, name, purpose) loaded from a JSON file, optionally grouped ("Языки программирования", "Инструменты"). Icons follow one consistent style (UX-08). The list is to clarify (TODO-19).

### 3.7 Teachers page

#### FR-19 — Teacher cards
- **Source:** Mandatory (A) — A-04. **MoSCoW:** Should.
- **Description:** The Teachers page shall display teacher cards, each with a photo, name, subject, and short biography.
- **Expected behaviour:** Cards are rendered from a JSON file with a reusable card component that receives data through props. Until real data **and permission to publish** are received (TODO-20), every photo is a neutral placeholder image and name, subject and biography show placeholders (UX-09), for example name «Преподаватель», subject and biography «Информация уточняется». No real or realistic name is invented. Teacher cards do not use demo records.

### 3.8 Careers page

#### FR-20 — Careers page content
- **Source:** Mandatory (A) — A-05. **MoSCoW:** Should.
- **Description:** The Careers page shall show graduate career paths, a partner companies section, and internship information.
- **Expected behaviour:**
  - All three blocks are loaded from a JSON file (TODO-21, TODO-23).
  - No real company is named and no logo is shown until the college confirms it and permits it (TODO-22). Until then the partners block shows «Информация уточняется».

### 3.9 Student Projects page

#### FR-21 — Project gallery
- **Source:** Mandatory (A) — A-06. **MoSCoW:** Must.
- **Description:** The Student Projects page shall display a gallery of student projects.
- **Expected behaviour:** Each project is a reusable card with an image, title, category, and short description, loaded from a JSON file. A real project is published only after its authorship is confirmed and permission is received (TODO-24). Until then the gallery uses demo records (DR-07), each visibly labelled «Пример» (UX-10).

#### FR-22 — Project category filter
- **Source:** Mandatory (A) — A-09. Applied to projects by decision (D). **MoSCoW:** Must.
- **Description:** The visitor shall be able to filter student projects by category.
- **Expected behaviour:**
  - The filter shows «Все» (All) and one option per category in the data file. «Все» is selected on initial load.
  - Selecting a category shows only projects with that `categoryId`; «Все» shows all.
  - An empty category shows «Проектов в этой категории пока нет».
  - The selected option is visually marked and has `aria-pressed="true"`.
  - Categories are provisional until confirmed (TODO-25) and are marked `"provisional": true` (DR-04). They shall not be called official, approved, or confirmed by the college. Recommended: a note «Категории предварительные» near the filter.

### 3.10 News and Events

#### FR-23 — News and events list
- **Source:** Mandatory (A) — A-07. **MoSCoW:** Must.
- **Description:** The News and Events page (`/:lang/news`) shall display a list of news and event items.
- **Expected behaviour:** Each item shows its type (news or event), title, date, short summary, and a link to its details page. Items are loaded from a JSON file and sorted by date, newest first. Until real news is received (TODO-26), demo records (DR-07) labelled «Пример» are used.

#### FR-24 — News and events filter
- **Source:** Mandatory (D). Related: A-09. **MoSCoW:** Should.
- **Description:** The visitor shall be able to filter the list by type: «Все», «Новости», «События».
- **Expected behaviour:** «Все» is selected on initial load. «Новости» shows only items with `type: "news"`, «События» only items with `type: "event"` (DR-06). An empty result shows «Материалов пока нет». The selected option is visually marked and has `aria-pressed="true"`.

#### FR-25 — News details page (dynamic route)
- **Source:** Mandatory (A) — A-07, A-23. **MoSCoW:** Must.
- **Description:** The website shall provide a details page for each item at the dynamic route `/:lang/news/:id`.
- **Expected behaviour:** The page reads `id` from the URL, finds the item, and shows its title, date, type, and full content, plus a link back to the list. An unknown `id` shows a "not found" message in the current language with a link to the list, without crashing. There is no "Share" function (Section 7).

### 3.11 Admission page

#### FR-26 — Admission page
- **Source:** Mandatory (D). Related: A-01 (the admission button needs a target). **MoSCoW:** Must.
- **Description:** The website shall have an Admission page (`/:lang/admission`) that informs the visitor about admission and the next steps.
- **Expected behaviour:**
  - Seven sections, in this order: 1. Document submission dates. 2. Requirements for applicants. 3. Required documents. 4. Admission steps. 5. Budget-funded and paid places. 6. Tuition fees. 7. Admission office contacts.
  - Content comes from `admission.json` and must come from official college sources, confirmed by the admission office (TODO-37). Until confirmed, every section shows «Информация уточняется». No dates, fees, numbers of places, or requirements are invented.
  - The page contains a link to the FAQ (`/:lang/#faq`, FR-14) and a link to the Contacts page.
  - The page only informs: no registration, document upload, or application form (Section 7).

### 3.12 Contacts page

#### FR-27 — Contact details and map area
- **Source:** Mandatory (A) — A-08 (address and map). Placeholder behaviour is Mandatory (D). **MoSCoW:** Should.
- **Description:** The Contacts page shall display the college address and an embedded map area.
- **Expected behaviour:**
  - The address is loaded from a JSON file. Until verified, it shows «Информация уточняется» (TODO-27). No real address is invented.
  - Phone and email are **not** part of this requirement's acceptance. They are shown only after the college confirms them (TODO-27); until then they are not shown at all.
  - Until the location is verified (TODO-28), the map area is a placeholder container with an accessible name and the text «Информация уточняется». No map of an unverified location is embedded. After verification it is replaced with an embedded map (for example an `iframe`) with a descriptive `title`.
  - These details are the visitor's real way to get an answer, because the form sends nothing (FR-29).
- **Coverage of A-08: partial.** The "map" part of A-08 is met only by a placeholder until the location is confirmed. **Blocking dependency: TODO-28.** No address or map location is invented to close this gap.

#### FR-28 — Question form with validation
- **Source:** Mandatory (A) — A-08, A-11, A-24. Fields and rules are Mandatory (D). **MoSCoW:** Must.
- **Description:** The Contacts page shall contain a question form with exactly three fields — Name, Email, Message — validated in the browser when the visitor submits it.
- **Expected behaviour:**
  - Fields «Имя», «Email», «Сообщение», each with a visible associated `label` in the current language. The form is managed with React state. No phone, subject, or role field and no consent checkbox (Section 7).
  - All three fields are required. A value of only spaces counts as empty.
  - **Email rule.** A value is valid only if: it contains no spaces; it contains exactly one `@`; the part before `@` is not empty; the part after `@` contains at least one dot, does not start or end with a dot, and has no two dots in a row; the part after the last dot has at least two letters.
    - Valid: `name@example.com`, `first.last@college.kg`.
    - Invalid: `test@`, `test.example.com`, `a@b`, `a@b.c`, `x@ex..com`, `a b@example.com`, `a@@example.com`.
  - Validation runs on submit. Recommended: errors update as the visitor corrects a field.
  - Each invalid field shows an error message in the current language next to the field, has `aria-invalid="true"`, and is linked to its message with `aria-describedby`.
  - If any field is invalid, the check result of FR-29 is not shown.

#### FR-29 — Form check result: the form sends nothing
- **Source:** Mandatory (D). Related: A-11. **MoSCoW:** Must.
- **Description:** The question form **only checks that it is filled in correctly. It does not send, deliver, or store the message.** After a valid submission it shall show an honest confirmation that says so.
- **Expected behaviour:**
  - The confirmation, in a `role="status"` live region, says the form is filled in correctly and sending is not available yet. Approved text: «Форма заполнена корректно. Отправка обращений пока недоступна».
  - The text shall not say or imply that the message was sent, delivered, received, or saved. Phrases such as «Сообщение отправлено» or «Мы скоро свяжемся с вами» are forbidden.
  - The data entered in the form is not sent over the network: submitting the form makes no request that carries the form data, and there is no backend, form service (Formspree or similar), Vercel Function, or `mailto:` link for it. Normal requests for loading pages and their resources (scripts, styles, fonts, images) are not affected by this rule.
  - No form data is written to `localStorage`, `sessionStorage`, or cookies; it exists only in component state (NFR-19).
  - Recommended: the fields are cleared after the confirmation appears.
  - Real delivery may be considered only later, after agreement with the college (TODO-36), including whether a consent notice is needed.

---

## 4. Non-Functional Requirements

Target values in this section are **project-team decisions** (Mandatory (D)), not values set by the teacher, unless an `A-##` is given. The Part 1 instructions require this section to cover speed, mobile, the KG/RU/EN languages, and accessibility. Acceptance criteria are in Appendix F.3.

### 4.1 Mobile and responsiveness

#### NFR-01 — Supported viewport widths
- **Source:** Mandatory (A) — A-25.
- **Description:** All pages shall have responsive layouts for widths of 375 px, 768 px, and 1280 px and above: no horizontal scrolling, no overlapping or cut-off text or controls, and every function usable at each width.

### 4.2 Speed

#### NFR-02 — Performance targets
- **Source:** Mandatory (D).
- **Description:** On the deployed production build, the website shall meet these targets, measured as described below:

| Metric | Target |
|---|---|
| Lighthouse Performance score, mobile | ≥ 90 |
| Largest Contentful Paint (LCP) | ≤ 2.5 s |
| Cumulative Layout Shift (CLS) | ≤ 0.1 |
| Interaction to Next Paint (INP) | ≤ 200 ms |

- **Measurement method (reproducible):**
  - **Pages:** `/ru/`, `/ru/projects`, `/ru/news/<first item id>`, `/ru/contacts` on the public Vercel URL.
  - **Lighthouse:** Chrome DevTools → Lighthouse, mode "Navigation", device "Mobile", default (simulated) throttling, in an incognito window with no extensions. Three runs per page; the **median** run counts. Performance, LCP and CLS are taken from that run.
  - **INP:** Lighthouse does not measure INP. It is measured in the Chrome DevTools Performance panel (live metrics) with 4× CPU throttling, at a 375 px wide window, using this scenario: on `/ru/` open and close the menu and open one FAQ item; on `/ru/curriculum` switch the roadmap year; on `/ru/projects` change the filter; on `/ru/contacts` submit the empty form. The highest INP value shown counts.
  - **Record:** date, URL, Chrome version, and results. If a run is clearly affected by external factors (network failure, a slow Vercel response), it is repeated in a new incognito window and the reason is recorded.

### 4.3 Languages

#### NFR-03 — Three languages: KG, RU, EN
- **Source:** Mandatory (D). The Part 1 instructions require the NFR section to address KG/RU/EN.
- **Description:**
  1. **Interface strings** (navigation, buttons, labels, form error and status messages, filter options, breadcrumbs) shall exist in Russian, Kyrgyz and English. Exceptions: texts whose Kyrgyz or English wording is to clarify (TODO-31, TODO-33) follow the temporary rules in FR-12, FR-13 and UX-09.
  2. **Content** (pages, news and events, FAQ, teacher information, student projects) shall be translated into Kyrgyz and English by the team. Until a translation of a text exists, the fallback of FR-12 applies; a page that shows the fallback **meets** this requirement.
  3. `<html lang>` matches the current language (FR-10). Russian is the default.
- **Open points:** who reviews the Kyrgyz and English translations (TODO-32); official translations of the college and department names (TODO-33).

### 4.4 Accessibility

#### NFR-04 — Accessibility target and how it is verified
- **Source:** Mandatory (D).
- **Description:** WCAG 2.1 level AA is the design target. This SRS does **not** claim full WCAG conformance, which would need a complete manual audit. For this project the target is met when:
  1. NFR-05 to NFR-10 pass;
  2. Lighthouse Accessibility is ≥ 90 on every page of Section 5 in `/ru/`, and on Home and Contacts in `/ky/` and `/en/`;
  3. the manual keyboard walk-through of NFR-07 passes.

#### NFR-05 — Semantic HTML
- **Source:** Mandatory (D).
- **Description:** Pages shall use `header`, `nav`, `main`, and `footer` landmarks; exactly one `h1` per page; no skipped heading levels; lists marked up as lists; buttons as `button`; links as `a`.

#### NFR-06 — Meaningful image alternative text
- **Source:** Mandatory (D).
- **Description:** Every informative image shall have meaningful `alt` text in the current language. Decorative images shall have `alt=""` or be hidden from assistive technology.

#### NFR-07 — Keyboard navigation
- **Source:** Mandatory (D).
- **Description:** All interactive elements shall be operable with the keyboard alone, focus order shall follow the visual order, and there shall be no keyboard trap.

#### NFR-08 — Visible focus states
- **Source:** Mandatory (D).
- **Description:** Every focusable element shall have a clearly visible focus indicator.

#### NFR-09 — Form field labels
- **Source:** Mandatory (D).
- **Description:** Every form field shall have an associated visible label (FR-28).

#### NFR-10 — Colour contrast
- **Source:** Mandatory (D).
- **Description:** Text shall meet WCAG 2.1 AA contrast ratios: 4.5:1 for normal text, 3:1 for large text and UI components.

#### NFR-11 — Reduced motion
- **Source:** Recommended.
- **Description:** Animations and smooth scrolling (including FR-08) should be reduced or disabled when the visitor's system requests reduced motion (`prefers-reduced-motion`).

### 4.5 Compatibility

#### NFR-12 — Browser support
- **Source:** Mandatory (D).
- **Description:** The website shall work in the current stable versions of Google Chrome, Microsoft Edge, Mozilla Firefox, and Safari, on desktop and mobile.
- **Verification:** Chrome, Edge and Firefox on a Windows computer; Chrome on an Android phone. Safari on a real Apple device (Mac, iPhone or iPad) if the team or the college can provide one (TODO-43). If no Apple device is available, the Safari check is recorded as **"not performed"**, which is a known limitation and not a pass. Adding a WebKit testing tool requires team agreement (TC-14).

### 4.6 Quality and reliability

#### NFR-13 — No console errors
- **Source:** Mandatory (A) — A-29.
- **Description:** The website shall produce no red errors in the browser console.

#### NFR-14 — No React key warnings
- **Source:** Mandatory (D). Related: A-19.
- **Description:** Lists shall not produce React warnings about missing or duplicate `key` props.

#### NFR-15 — Build without errors
- **Source:** Mandatory (D).
- **Description:** `npm run build` (TypeScript check and Vite build) shall complete without errors.

#### NFR-16 — No unverified facts presented as fact
- **Source:** Mandatory (D).
- **Description:** The website shall not present invented or unverified real-world facts (teacher identities, statistics, partner companies, addresses, admission dates and fees, study duration, official translations of names) as confirmed information. Every such value is confirmed by the college, a visible placeholder (UX-09), or a visibly labelled demo record (DR-07, UX-10).

### 4.7 Deployment

#### NFR-17 — Deployment to Vercel
- **Source:** Mandatory (A) — A-28. The platform is Mandatory (D).
- **Description:** The website shall be deployed to Vercel and be publicly accessible.

#### NFR-18 — Direct access to client-side routes
- **Source:** Mandatory (D). Related: A-21, A-22, A-23, A-28.
- **Description:** Opening or reloading any route URL directly on Vercel shall load the application and show the correct page, the redirect of FR-10, or the 404 page, not a server error. Vercel is configured (for example with a rewrite in `vercel.json`) to serve `index.html` for all application routes.

### 4.8 Form data and storage

#### NFR-19 — Form data and browser storage
- **Source:** Mandatory (D).
- **Description:** The website shall not transmit or store the data entered in the question form. That data exists only in the form component's state and is lost when the page is closed or reloaded (FR-29).
- **Expected behaviour:** The only value the website stores in the browser is the language code in `localStorage` (FR-11). No cookies, analytics, or tracking.

### 4.9 Visual style

#### NFR-20 — Modern Light visual style
- **Source:** Mandatory (D).
- **Description:** The website shall use the Modern Light style (UX-08) with a **light theme only**. The design is created anew: the earlier LMS-style redesign in `git stash` ("WIP: Nexora Campus LMS redesign") is not applied, and the site contains no LMS pages or components (dashboard, courses, assignments, grades).

#### NFR-21 — Self-hosted font
- **Source:** Mandatory (D).
- **Description:** The Inter font (or a similar modern sans-serif) shall be self-hosted. The website shall make no request to Google Fonts. Until a suitable font file is available, a system sans-serif font is used (TODO-41).

### 4.10 Performance support

#### NFR-22 — Image optimisation
- **Source:** Recommended. Supports NFR-02.
- **Description:** Images should be appropriately sized and compressed. Images below the first screen should use `loading="lazy"`.

---

## 5. Sitemap

Every page exists in three language versions; `:lang` is `ru`, `ky` or `en`. Every page shows the header (FR-01, FR-03) and the footer (FR-04). Every page except Home and 404 shows breadcrumbs (FR-07).

| # | Page | Route | Content | Data source | Requirements |
|---|---|---|---|---|---|
| 1 | Home | `/:lang/` | Department name (`h1`); reasons to study; «Поступить» button; FAQ accordion (`#faq`) | `site.json`, `reasons.json`, `faq.json` | FR-13, FR-14 |
| 2 | About | `/:lang/about` | What students study; study duration; graduate skills | `about.json` | FR-15 |
| 3 | Curriculum | `/:lang/curriculum` | Subjects by year and semester; interactive roadmap (years 1–3) | `curriculum.json`, `roadmap.json` | FR-16, FR-17 |
| 4 | Technologies | `/:lang/technologies` | Technology cards (icon, name, purpose) | `technologies.json` | FR-18 |
| 5 | Teachers | `/:lang/teachers` | Teacher cards (photo, name, subject, biography) | `teachers.json` | FR-19 |
| 6 | Careers | `/:lang/careers` | Career paths; partner companies; internships | `careers.json` | FR-20 |
| 7 | Student Projects | `/:lang/projects` | Category filter; project gallery | `projects.json` | FR-21, FR-22 |
| 8 | News and Events | `/:lang/news` | Type filter (All / News / Events); list of items | `news.json` | FR-23, FR-24 |
| 9 | News details | `/:lang/news/:id` | Title, date, type, full content, back link; not-found state | `news.json` | FR-25 |
| 10 | Admission | `/:lang/admission` | Dates; requirements; documents; steps; budget and paid places; fees; admission office contacts; links to FAQ and Contacts | `admission.json` | FR-26 |
| 11 | Contacts | `/:lang/contacts` | Address; map area; question form | `contacts.json` | FR-27, FR-28, FR-29 |
| 12 | 404 | any unmatched URL, or an unsupported two-letter prefix | Not-found message; link to Home | none | FR-05 |

**Redirects (FR-10):** a URL whose first segment is not a two-letter code, including `/`, redirects to the same path with the saved language (FR-11) or `ru`.

**Navigation order** (Russian labels; KG and EN labels are prepared by the team, TODO-02): 1. Главная · 2. О направлении · 3. Учебный план · 4. Технологии · 5. Преподаватели · 6. Карьера · 7. Проекты студентов · 8. Новости и события · 9. Поступление · 10. Контакты.

The full route table is in Appendix B.

---

## 6. Data and Content

### 6.1 Sources of content

| Content | Source | Confirmed by | Status |
|---|---|---|---|
| Texts about the programme (About, Curriculum, Roadmap, Technologies, Careers, reasons, FAQ) | Official college materials: college website, curriculum, applicant booklet | To clarify (TODO-34) | Not yet received (TODO-35) |
| Admission information | Official college sources | The admission office | Not yet received (TODO-37) |
| Teacher information and photos | Official information about teachers | To clarify (TODO-34); consent from each teacher | Not yet received (TODO-20) |
| Student projects and their images | Students and the department | Confirmed authorship and permission to publish | Not yet received (TODO-24) |
| News and events | College news and events | To clarify (TODO-34) | Not yet received (TODO-26) |
| Partner companies and internships | College | To clarify (TODO-34); permission to show names and logos | Not yet received (TODO-22, TODO-23) |
| Address, phone, email, map location | College | To clarify (TODO-34) | Not yet received (TODO-27, TODO-28) |
| Social-media links | College | To clarify (TODO-34) | Not yet received (TODO-38) |
| Photos of the college | College | Permission to publish | Not yet received (TODO-42) |

The team plans to search for and request these materials. Until they are received and confirmed, the website shows placeholders or labelled demo records.

### 6.2 Placeholders and demo records

- **Placeholders (UX-09)** are used for single facts: names, addresses, durations, admission data, partners, map. Russian text: «Информация уточняется».
- **Demo records (DR-07, UX-10)** are used only where a required behaviour cannot be shown without several items: projects and categories, news and events, curriculum subjects, roadmap items. Each is labelled «Пример» and contains no real person, company, event, or college fact.
- **Kyrgyz and English wording** of «Информация уточняется», «Пример» and «Перевод пока недоступен» is to clarify (TODO-31). Until it is confirmed, the Russian text is shown with `lang="ru"`; no translation is invented.
- Teacher photos, project images, and college photos are neutral images (no real people, logos, or identifiable places) until real images and permission are received.
- No teacher names, partner names, project titles, addresses, dates, fees, numbers of places, study duration, or official translations are invented (NFR-16).

### 6.3 Storage of content

- All content is stored in JSON files, separate from components (DR-01), with one set of files per language; Russian files are the source of truth (DR-05).
- Data rules and the entity list are in Appendix C.

### 6.4 Translations

- The project team prepares the Russian, Kyrgyz and English texts.
- Who reviews the Kyrgyz and English translations is to clarify (TODO-32).
- Official Kyrgyz and English names of the college and department are to clarify (TODO-33).
- Missing translations follow FR-12.

### 6.5 Images and icons

- Technology icons are stored locally (for example in `public/icons/`). Recommended: use only icons whose licence permits use on this website, and record the source.
- Images should be optimised (NFR-22).

---

## 7. Out of Scope

The following are **not** part of this project (these are the "Won't" items of this release):

1. Student, teacher or administrator accounts, and any login or registration.
2. An admin panel, content management system, or in-browser content editing.
3. Grades, course enrolment, assignments, schedules, dashboards, or any other LMS features.
4. Online admission applications, document uploads, or registration for admission. The Admission page only informs (FR-26).
5. Backend services, databases, APIs, or server-side code.
6. Actually sending, delivering, or storing question-form submissions: no email, database, `mailto:` links, form services (Formspree or similar), or Vercel Functions (FR-29).
7. A consent checkbox for personal data processing (the form sends and stores nothing). To be agreed with the college if delivery is ever added.
8. Extra form fields: phone, subject, or visitor role.
9. Search across the website.
10. Cookies, analytics, or tracking. (Only the chosen language is stored in `localStorage`, NFR-19.)
11. A dark theme.
12. A "Share" function on news pages.
13. Reusing the earlier LMS-style redesign kept in `git stash` ("Nexora Campus"), in whole or in part.
14. A graphic logo. A simple logo may be considered separately later; until then the text brand "Nexora" is used.
15. Publishing any real teacher, project, partner, admission, or news information that the college has not confirmed.
16. Any feature not listed in this SRS, unless the team agrees to add it.

---
---

# Appendices

The appendices keep detailed requirements and reference material. They are not part of the seven sections required by the teacher.

## Appendix A — User Roles and Audience Details

| Role | Characteristics | Permissions |
|---|---|---|
| Visitor | Not authenticated. Uses a phone, tablet, or computer. May have no technical background. Reads Russian, Kyrgyz, or English. | View all public pages in any of the three languages; switch language; filter projects and news; open news details; expand FAQ items; use the roadmap; fill in the question form (which only checks the input). |

All audiences in Section 1.2 use the website as Visitors. There are no other roles. No user stories are written for teachers and staff, because the website gives them no internal tools.

## Appendix B — Routes and Redirects

### B.1 Routing rules

- Routing uses React Router (TC-09). Mandatory (A) — A-21.
- Routes use browser history (clean URLs without `#` routing). Mandatory (D). The `#faq` fragment (FR-14) is an in-page anchor, not a route.
- Every page route starts with a language prefix; the first segment is handled as in FR-10.
- Navigation between routes does not reload the whole page. Mandatory (D).
- Vercel serves `index.html` for all routes (NFR-18).
- Recommended: on route change, the window scrolls to the top and the mobile menu closes.

### B.2 Route table

| Route | Page | Type |
|---|---|---|
| `/` | Redirect to `/<saved language or ru>/` | Redirect (FR-10) |
| `/<path whose first segment is not two letters>` | Redirect to `/<saved language or ru>/<path>` | Redirect (FR-10) |
| `/<two letters other than ru, ky, en>/...` | 404 Not Found | No redirect (FR-05, FR-10) |
| `/:lang/` | Home | Static |
| `/:lang/about` | About | Static |
| `/:lang/curriculum` | Curriculum (includes roadmap) | Static |
| `/:lang/technologies` | Technologies | Static |
| `/:lang/teachers` | Teachers | Static |
| `/:lang/careers` | Careers | Static |
| `/:lang/projects` | Student Projects | Static |
| `/:lang/news` | News and Events list | Static |
| `/:lang/news/:id` | News details | **Dynamic** (A-23) |
| `/:lang/admission` | Admission | Static |
| `/:lang/contacts` | Contacts | Static |
| any other unmatched URL | 404 Not Found | Catch-all (A-22) |

This gives 11 pages per language plus the 404 page, more than the minimum of 5 pages (A-21).

## Appendix C — Data Structure

### C.1 Data rules

#### DR-01 — Separate JSON data files
- **Source:** Mandatory (A) — A-20. The JSON format is Mandatory (D).
- **Description:** All content data shall be stored in JSON files separate from components (for example in `src/data/`). Content shall not be hard-coded inside reusable components.

#### DR-02 — Unique identifiers
- **Source:** Mandatory (A) — A-19. Using a stable `id` instead of an array index is Mandatory (D).
- **Description:** Every item rendered in a list shall have a `key`. Data items shall have a unique, stable `id` used as that key. Array indexes shall not be used as keys for data items.

#### DR-03 — TypeScript types for data
- **Source:** Recommended.
- **Description:** Each JSON file should have a matching TypeScript type or interface, so that `npm run build` catches data shape errors.

#### DR-04 — Marking placeholder data
- **Source:** Mandatory (D).
- **Description:** Unconfirmed values shall be visible neutral placeholders (UX-09) and traceable to a TODO in Appendix H. Provisional project categories shall be marked `"provisional": true`.

#### DR-05 — Content per language; Russian is the source of truth
- **Source:** Mandatory (D).
- **Description:**
  - Content is stored in one set of JSON files per language (for example `src/data/ru/`, `src/data/ky/`, `src/data/en/`).
  - The Russian files are complete and hold **all** fields, including non-text fields (`id`, `date`, `type`, `categoryId`, `image`, `icon`, `demo`, `provisional`, `year`, `number`).
  - The Kyrgyz and English files hold **only text fields**, matched to the Russian item by `id`. Non-text fields are always taken from the Russian file, so they cannot differ between languages.
  - Missing Kyrgyz or English text is handled by FR-12.
  - Interface strings are stored in per-language translation files; `react-i18next` may be used (TC-14).

#### DR-06 — News item type
- **Source:** Mandatory (D).
- **Description:** Every news or event item shall have a field `type` with the value `"news"` or `"event"`, used by FR-23 to FR-25.

#### DR-07 — Demo records
- **Source:** Mandatory (D).
- **Description:** Until real content is received, demo records may be used **only** for projects and project categories (FR-21, FR-22), news and events (FR-23 to FR-25), curriculum subjects (FR-16), and roadmap items (FR-17). They are not used for teachers, partners, addresses, admission data, or any other single fact (those use placeholders, UX-09).
- **Rules:**
  - Each demo record has `"demo": true` and is shown with the visible label «Пример» (UX-10).
  - Titles are generic and numbered, for example «Пример проекта 1», «Пример новости 1», «Пример предмета 1». Texts say that the item is an example.
  - No real person, company, event, project, or college fact is used. Dates of demo news items are labelled «Пример» together with the item.
  - Demo records are replaced or removed when real content is received.

### C.2 Data entities

**Source:** Mandatory (D). File names and fields are a team design; the assignment only requires that data is stored separately (A-20). Field lists are the minimum. The table shows the complete (Russian) files; Kyrgyz and English files contain only the text fields (DR-05). All real values are to clarify.

| File | Entity | Required fields |
|---|---|---|
| `site.json` | Site info | `brand` ("Nexora"), `description` ("Software Engineering — Engineering College"), `departmentName` (string; placeholder until TODO-10), `socialLinks` (array of `{ id, name, url }`, empty until TODO-38) |
| `reasons.json` | Reason to study | `id`, `title`, `description` |
| `about.json` | About content | `whatStudentsStudy` (array of `{ id, title, description }`), `studyDuration` (string, placeholder until TODO-15), `graduateSkills` (array of `{ id, title, description }`) |
| `curriculum.json` | Academic year | `id`, `year` (number), `semesters` (array of `{ id, number, subjects: [{ id, name, description?, demo? }] }`) |
| `roadmap.json` | Roadmap year | `id`, `year` (1, 2 or 3), `title`, `items` (array of `{ id, title, description, demo? }`) |
| `technologies.json` | Technology | `id`, `name`, `type` (`"language"` or `"tool"`), `icon` (path to a local image), `iconAlt`, `purpose` |
| `teachers.json` | Teacher | `id`, `name`, `subject`, `bio`, `photo` (path to an image; a placeholder until TODO-20), `photoAlt` |
| `careers.json` | Careers content | `paths` (array of `{ id, title, description }`), `partners` (array of `{ id, name, logo?, logoAlt? }`, empty until TODO-22), `internships` (array of `{ id, title, description }`) |
| `projects.json` | Student project | `categories` (array of `{ id, name, provisional: boolean }`), `projects` (array of `{ id, title, description, categoryId, image, imageAlt, demo? }`) |
| `news.json` | News or event | `id` (URL-safe string), `type` (`"news"` or `"event"`), `title`, `date` (ISO 8601, `YYYY-MM-DD`), `summary`, `content`, `image?`, `imageAlt?`, `demo?` |
| `admission.json` | Admission info | `deadlines: string[]`, `requirements: string[]`, `documents: string[]`, `steps: string[]`, `places: { budget: string, paid: string }`, `tuition: string`, `admissionContacts: string[]`. Until TODO-37 is closed, every string is «Информация уточняется». |
| `faq.json` | FAQ item | `id`, `question`, `answer` |
| `contacts.json` | Contacts | `address` (string), `phone?` (string), `email?` (string), `map` (`{ verified: boolean, embedUrl?: string, title: string }`) |

## Appendix D — UI/UX Requirements

#### UX-01 — Consistent layout
- **Source:** Mandatory (D).
- **Description:** All pages shall share the same header, footer, content width, spacing scale, and typography.

#### UX-02 — Breakpoints
- **Source:** Mandatory (D). Related: A-25 (A-25 is covered by NFR-01; this requirement describes how the layout reaches it).
- **Description:** The layout shall adapt at breakpoints covering 375 px (mobile), 768 px (tablet), and 1280 px+ (desktop). The hamburger menu (FR-03) is shown below the navigation breakpoint. The exact navigation breakpoint is fixed during design (TODO-03).

#### UX-03 — Responsive grids
- **Source:** Mandatory (D). Related: A-25.
- **Description:** Card lists (reasons, technologies, teachers, projects, news) shall use grids that show one column at 375 px and more than one column at 1280 px.

#### UX-04 — Interactive states
- **Source:** Mandatory (D).
- **Description:** Buttons, links, the language switcher, filter options, roadmap year options, and FAQ questions shall have distinct hover (where applicable), focus (NFR-08), active, and selected states.

#### UX-05 — Form feedback
- **Source:** Mandatory (D). Related: A-11, A-24.
- **Description:** Validation errors appear next to the related field, in a colour that differs from normal text, together with a text message (not colour alone). The confirmation of FR-29 is clearly distinguishable from errors.

#### UX-06 — Empty and not-found states
- **Source:** Mandatory (D).
- **Description:** An empty project category (FR-22), an empty news filter (FR-24), an unknown news id (FR-25), and the 404 page (FR-05) shall show a clear message and a way to continue.

#### UX-07 — Language and tone
- **Source:** Mandatory (D).
- **Description:** All visible interface text shall be in the current language (NFR-03), clear and suitable for prospective students and parents. Technical terms such as technology names may remain in their original form.

#### UX-08 — Modern Light visual style
- **Source:** Mandatory (D).
- **Description:** The design follows the Modern Light style:
  - background: white and light grey;
  - main accent colour: blue; secondary accent colour: purple;
  - main text: dark grey or near-black;
  - font: Inter or a similar modern sans-serif (NFR-21);
  - cards: moderate corner radius and soft shadows;
  - buttons: modern, with clear hover and focus states;
  - generous spacing between elements;
  - icons in one consistent professional style; decorative emoji are not used as icons;
  - smooth, unobtrusive transitions (NFR-11);
  - images: real photos of the college and projects after confirmation; neutral placeholders before that;
  - light theme only (NFR-20);
  - text brand "Nexora" (no graphic logo yet).
- Exact HEX colour codes and element sizes are to clarify and will be set when the design system is created (TODO-07).

#### UX-09 — Visible neutral placeholders
- **Source:** Mandatory (D).
- **Description:** Wherever a real-world fact is not confirmed, the website shall show a visible neutral placeholder instead of invented content.
- **Expected behaviour:**
  - Russian text: «Информация уточняется». Until the Kyrgyz and English wording is confirmed (TODO-31), the Russian text is shown on `/ky/` and `/en/` pages with `lang="ru"`.
  - Placeholder images are neutral graphics without real people, logos, or identifiable places; their `alt` text says they are placeholders.
  - Placeholders look like normal secondary text, not like errors.

#### UX-10 — Demo record label
- **Source:** Mandatory (D).
- **Description:** Every demo record (DR-07) shall show a visible label «Пример» on its card, list item, and details page. Until the Kyrgyz and English wording is confirmed (TODO-31), the label is shown in Russian with `lang="ru"`. The label shall not look like an error.

## Appendix E — Technical Constraints

### E.1 Constraints

| ID | Constraint | Source | Origin |
|---|---|---|---|
| TC-01 | The application shall be built with React and Vite. | Mandatory (A) | A-14 |
| TC-02 | The application code shall be written in TypeScript (`.tsx`/`.ts`). | Mandatory (D) | Interview, question 11 |
| TC-03 | The application shall contain at least 8 reusable custom components. | Mandatory (A) | A-15 |
| TC-04 | Components shall receive data through props. | Mandatory (A) | A-16 |
| TC-05 | `useState` shall be used in at least 3 places. | Mandatory (A) | A-17 |
| TC-06 | `useEffect` shall be used at least once. | Mandatory (A) | A-18 |
| TC-07 | Lists shall be rendered with `map()` and a unique `key` (DR-02). | Mandatory (A) | A-19 |
| TC-08 | Content data shall be stored separately in JSON files (DR-01, DR-05). | Mandatory (A) + (D) | A-20; interview |
| TC-09 | Routing shall use React Router with at least 5 pages, a 404 page, and at least one dynamic route. | Mandatory (A) | A-21, A-22, A-23 |
| TC-10 | At least one form shall be validated (FR-28). | Mandatory (A) | A-24 |
| TC-11 | Styling shall use regular CSS (no CSS Modules, no Tailwind). | Mandatory (A) + (D) | A-27; interview |
| TC-12 | The website shall be deployed to Vercel. | Mandatory (A) + (D) | A-28; interview |
| TC-13 | The website shall have no backend, database, server-side code, serverless functions (including Vercel Functions), or third-party form services. | Mandatory (D) | Interview, questions 7 and 11 |
| TC-14 | Approved runtime libraries: React, React Router, and (optionally) `react-i18next`. Any other runtime or testing library requires team agreement. Build tooling already in the project (Vite, TypeScript) is not affected. | Mandatory (D) | Interview, question 11 |

### E.2 Expected implementation (non-binding guidance)

These examples show how TC-03 to TC-06 can be met. They are not additional requirements.

- **Candidate reusable components (at least 8):** `Header`, `Footer`, `MobileMenu`, `LanguageSwitcher`, `Breadcrumbs`, `BackToTop`, `PageHeader`, `Card`, `FaqAccordion`, `CategoryFilter`, `RoadmapSelector`, `QuestionForm`, `FormField`, `MapArea`, `Placeholder`, `DemoLabel`.
- **Candidate `useState` uses (at least 3):** menu open state; FAQ expanded items; selected roadmap year; selected project category; selected news type; form values, errors, and confirmation state; back-to-top visibility.
- **Candidate `useEffect` uses (at least 1):** updating `document.title` (FR-06) and `<html lang>` (FR-10); closing the menu and scrolling to the top on route change; listening to scroll for FR-08.

### E.3 Current repository baseline and conflicts

| # | Finding | Impact | Resolution |
|---|---|---|---|
| 1 | The committed application (`src/App.tsx`) is a single landing page with in-page anchor links and no routing. | Meets only A-14, A-19, and A-27. A-25 and A-29 have not been verified. | Replace it with the routed multi-language site defined in this SRS. |
| 2 | An unfinished LMS-style redesign ("Nexora Campus") is kept in `git stash`. | Conflicts with the project purpose. | **Not used** (NFR-20, Section 7). The design is created anew (UX-08). |
| 3 | React Router is not installed. | A-21 to A-23 cannot be met. | Add React Router during implementation. |
| 4 | No JSON data files exist; content is hard-coded in `App.tsx`. | Does not meet A-20. | Move all content to per-language JSON files (DR-01, DR-05). |
| 5 | No multi-language support exists. | FR-09 to FR-12 and NFR-03 are not met. | Add language routing and translations; `react-i18next` is allowed (TC-14). |
| 6 | The project is TypeScript. | Allowed (TC-02). | Keep TypeScript and use JSON for data. |
| 7 | `src/main.ts`, `src/counter.ts`, and `src/assets/*` are unused Vite template files. | Type-checked by `tsc`, but not part of the site. | Recommended: remove them during implementation, after confirmation (TODO-05). |
| 8 | No Vercel configuration exists. | Direct route access would fail (NFR-18). | Add `vercel.json` with an SPA rewrite. |
| 9 | The Final Project assignment PDF is not in the repository. | Traceability of A-01 to A-29 depends on the team's transcription. | See TODO-01. |

## Appendix F — Acceptance Criteria

F.1 gives Given / When / Then criteria for every **Must** requirement (Part 2 instructions). F.2 gives checklists for Should and Could requirements. F.3 covers NFRs. F.4 states overall acceptance. F.5 covers the technical assignment items A-14 to A-21 and A-27 and is checked in the source code. All other criteria can be checked manually in a browser with DevTools. Unless stated otherwise, tests run on the deployed site in Russian (`/ru/`) at a 1280 × 720 window.

### F.1 Must requirements — Given / When / Then

**FR-01 — Header with main navigation**
1. **Given** any page under `/ru/`, **when** the page loads, **then** the header shows "Nexora" and 10 links in the order of Section 5.
2. **Given** `/ru/about` with the DevTools Network tab open, **when** the visitor clicks «Карьера», **then** `/ru/careers` opens and no new document request appears.
3. **Given** `/en/teachers`, **when** the visitor clicks "Nexora", **then** `/en/` opens.
4. **Given** the 404 page, **when** it is shown, **then** the header is visible.

**FR-03 — Mobile hamburger menu**
1. **Given** `/ru/` in a 375 px wide window, **when** the page loads, **then** the links are hidden and a button «Открыть меню» with `aria-expanded="false"` is visible.
2. **Given** that state, **when** the visitor activates the button, **then** the links are visible and `aria-expanded="true"`.
3. **Given** the open menu, **when** the visitor selects «Контакты», **then** `/ru/contacts` opens and the menu is closed.
4. **Given** the open menu, **when** the visitor presses `Escape`, **then** the menu closes.
5. **Given** only a keyboard, **when** the visitor tabs to the button and presses `Enter`, then tabs, **then** the menu opens and focus moves through the links in order.
6. **Given** a 1280 px wide window, **when** any page loads, **then** no hamburger button is shown and all links are visible.

**FR-05 — 404 page**
1. **Given** the URL `/ru/this-page-does-not-exist`, **when** it is opened, **then** a Russian "page not found" message is shown inside the common layout with a link to `/ru/`.
2. **Given** the URL `/de/about`, **when** it is opened, **then** the 404 page is shown and the URL does not change.
3. **Given** the deployed site, **when** an unknown URL is typed directly into the address bar, **then** the 404 page is shown, not a server error.
4. **Given** the 404 page, **when** the visitor clicks the link, **then** the Home page opens.

**FR-10 — Language URLs and redirects**
1. **Given** each route of Section 5, **when** it is opened with the prefix `/ru`, `/ky` and `/en`, **then** the page opens and `<html lang>` is `ru`, `ky` and `en` respectively.
2. **Given** an empty `localStorage`, **when** `/` is opened, **then** the URL becomes `/ru/` and the Home page is shown.
3. **Given** an empty `localStorage`, **when** `/about` is opened, **then** the URL becomes `/ru/about`.
4. **Given** an empty `localStorage`, **when** `/unknown-page` is opened, **then** the URL becomes `/ru/unknown-page` and the 404 page is shown.
5. **Given** a news item id `X`, **when** `/ru/news/X` and `/ky/news/X` are opened, **then** both show the same item.

**FR-13 — Home page**
1. **Given** `/ru/`, **when** the page loads, **then** there is exactly one `h1` and it contains "Nexora" and "Software Engineering — Engineering College" (or the confirmed official name, TODO-10).
2. **Given** `/ky/` and `/en/`, **when** the page loads, **then** the `h1` contains "Nexora" and "Software Engineering — Engineering College", and no other translation of the name is shown as official.
3. **Given** `reasons.json` with N items, **when** `/ru/` loads, **then** N reason cards are shown; **when** one item is added to the file and the site is rebuilt, **then** N + 1 cards are shown without code changes.
4. **Given** `/ru/` at 1280 × 720, **when** the page loads, **then** the «Поступить» button is fully visible without scrolling.
5. **Given** the button, **when** it is clicked, or focused with `Tab` and activated with `Enter`, **then** `/ru/admission` opens.

**FR-14 — FAQ accordion**
1. **Given** `/ru/` on first load, **when** the FAQ section is viewed, **then** no answer is visible and every question has `aria-expanded="false"`.
2. **Given** a closed question, **when** it is clicked, **then** its answer is visible and `aria-expanded="true"`; **when** it is clicked again, **then** the answer is hidden.
3. **Given** only a keyboard, **when** the visitor tabs to a question and presses `Enter`, and then `Space`, **then** the answer opens and then closes.
4. **Given** one open answer, **when** a second question is opened, **then** both answers are visible.
5. **Given** the source code, **when** the FAQ component is inspected, **then** it contains no question text; questions come from `faq.json`.

**FR-17 — Interactive learning roadmap**
1. **Given** `/ru/curriculum` on first load, **when** the roadmap is viewed, **then** exactly three options «1 курс», «2 курс», «3 курс» are shown, «1 курс» has `aria-pressed="true"`, and only year 1 content is shown.
2. **Given** that state, **when** «2 курс» is selected, **then** only year 2 content is shown and «2 курс» has `aria-pressed="true"`; the same works for «3 курс» and back to «1 курс».
3. **Given** only a keyboard, **when** the visitor tabs to «3 курс» and presses `Enter`, **then** year 3 content is shown.
4. **Given** the whole Curriculum page, **when** its text is read, **then** no text says or implies that the programme lasts exactly three years.
5. **Given** `roadmap.json`, **when** the items of one year are changed in the file and the site is rebuilt, **then** the roadmap shows the changed items without any code change, and the roadmap component contains no roadmap text itself. *(Source: A-20 and DR-01. The transcribed wording of A-13 does not mention storage; it must be checked against the original PDF, TODO-01.)*

**FR-21 — Project gallery**
1. **Given** `projects.json` with N projects, **when** `/ru/projects` loads, **then** N cards are shown, each with an image, title, category, and description.
2. **Given** any project image, **when** it is inspected, **then** its `alt` attribute is not empty.
3. **Given** a project with `"demo": true`, **when** its card is shown, **then** the label «Пример» is visible on it.
4. **Given** a 375 px wide window, **when** the page loads, **then** the cards are in one column; **given** 1280 px, **then** in more than one column.

**FR-22 — Project category filter**
1. **Given** `/ru/projects` on first load, **when** the filter is viewed, **then** «Все» has `aria-pressed="true"` and all projects are shown.
2. **Given** a category C, **when** C is selected, **then** only projects with `categoryId` C are shown, and their number equals the number in the data file.
3. **Given** a selected category, **when** «Все» is selected, **then** all projects are shown again.
4. **Given** a category with no projects, **when** it is selected, **then** «Проектов в этой категории пока нет» is shown.
5. **Given** only a keyboard, **when** the visitor tabs to a filter option and presses `Enter`, **then** the filter is applied.
6. **Given** the page text, **when** it is read, **then** no text calls a provisional category official, approved, or confirmed.

**FR-23 — News and events list**
1. **Given** `news.json`, **when** `/ru/news` loads, **then** all items are shown, sorted by date with the newest first.
2. **Given** any item, **when** it is viewed, **then** it shows its type, title, date, summary, and a link to `/ru/news/<its id>`.
3. **Given** an item with `"demo": true`, **when** it is shown, **then** the label «Пример» is visible on it.

**FR-25 — News details page**
1. **Given** an existing id X, **when** `/ru/news/X` is opened, **then** its title, date, type, and full content are shown with a link to `/ru/news`.
2. **Given** an id that does not exist, **when** `/ru/news/<that id>` is opened, **then** a "not found" message with a link to `/ru/news` is shown and the console has no red errors.
3. **Given** the deployed site, **when** the browser reloads `/ru/news/X`, **then** the same item is shown.

**FR-26 — Admission page**
1. **Given** `/ru/admission`, **when** the page loads, **then** seven section headings are shown in the order of FR-26.
2. **Given** `admission.json` with no confirmed values, **when** the page loads, **then** every section shows «Информация уточняется» and the page shows no date, sum of money, or number of places.
3. **Given** the page, **when** the FAQ link is clicked, **then** `/ru/` opens with the FAQ section in view; **when** the Contacts link is clicked, **then** `/ru/contacts` opens.
4. **Given** the page, **when** its HTML is inspected, **then** it contains no `form`, `input`, or file-upload element.

**FR-28 — Question form with validation**
1. **Fields.** **Given** `/ru/contacts`, **when** the page loads, **then** exactly three fields are shown — «Имя», «Email», «Сообщение» — each with a visible `label` linked to it, and no other field or checkbox.
2. **Successful validation.** **Given** Name «Анна», Email `anna@example.com`, Message «Вопрос о поступлении», **when** the visitor submits the form, **then** no error message is shown and the confirmation of FR-29 appears.
3. **Empty fields.** **Given** all three fields are empty, **when** the visitor submits, **then** three error messages in Russian appear next to the fields, each field has `aria-invalid="true"` and `aria-describedby` pointing to its message, and no confirmation appears.
4. **Spaces only.** **Given** Name «   » (spaces only) and valid Email and Message, **when** the visitor submits, **then** only the Name field shows a "required" error.
5. **Invalid email.** **Given** valid Name and Message, **when** the visitor submits with Email `test@`, then `test.example.com`, then `a@b.c`, then `x@ex..com`, **then** each time an email-format error is shown and no confirmation appears.
6. **Correction.** **Given** a form showing errors, **when** all fields are corrected and the form is submitted, **then** all error messages disappear.
7. **Keyboard.** **Given** only a keyboard, **when** the visitor tabs through the form, **then** each field can be filled in and the submit button activated with `Enter`.

**FR-29 — The form sends nothing**
1. **Confirmation text.** **Given** a valid form, **when** it is submitted, **then** «Форма заполнена корректно. Отправка обращений пока недоступна» appears in a `role="status"` element, and the page contains neither «Сообщение отправлено» nor «свяжемся».
2. **No sending to a server.** **Given** the DevTools Network tab open and cleared, **when** a valid form is submitted, **then** no request appears whose URL or body contains the entered name, email, or message, and no page navigation or `mailto:` action happens.
3. **No storage.** **Given** DevTools → Application, **when** a valid form has been submitted, **then** `localStorage`, `sessionStorage`, and cookies contain none of the entered values.
4. **No persistence.** **Given** a filled-in form, **when** the page is reloaded, **then** all fields are empty.

### F.2 Should and Could requirements — checklists

**FR-02 — Active navigation state (Could)**
1. On each main route exactly one link has `aria-current="page"`; on `/:lang/news/:id` it is News and Events.

**FR-04 — Footer (Should)**
1. The footer is visible on every route and contains the brand, the official description, and a link to `/:lang/contacts`.
2. No social-media link or icon is shown while TODO-38 is open.

**FR-06 — Page title (Could)**
1. Each route sets a distinct `document.title` in the current language.

**FR-07 — Breadcrumbs (Should)**
1. Every page except Home and 404 shows breadcrumbs from Home to the current page.
2. On `/:lang/news/:id` they show Home › News and Events › item title.
3. All items except the last are links; the last has `aria-current="page"`.
4. Labels change with the language.

**FR-08 — Back-to-top button (Should)**
1. At scroll position 0 the button is not visible.
2. After scrolling down by more than one viewport height, the button is visible; after scrolling back above that point, it is hidden.
3. Activating it with the mouse or with `Enter` scrolls to the top.
4. The button has an accessible name in the current language.

**FR-09 — Language switcher (Should)**
1. The switcher shows KG, RU and EN at 375 px, 768 px and 1280 px.
2. On `/ru/about`, selecting KG opens `/ky/about`; selecting EN opens `/en/about`.
3. On `/ru/news/X`, selecting EN opens `/en/news/X`.
4. The current language is visually marked and exposed to assistive technology; the switcher works with the keyboard.

**FR-11 — Remembering the language (Should)**
1. After selecting EN in the switcher and opening `/` in a new tab, `/en/` opens.
2. After selecting KG in the switcher, opening `/about` leads to `/ky/about`.
3. With RU saved, opening a direct link to `/en/about` shows English, and opening `/` afterwards still leads to `/ru/`.
4. `localStorage` contains only the language code and nothing else from this website.
5. If the stored value is removed or set to `xx`, `/` leads to `/ru/`.

**FR-12 — Missing-translation fallback (Should)**
1. For an item whose text field is missing or empty in the Kyrgyz file, `/ky/...` shows the Russian text inside an element with `lang="ru"` and the note «Перевод пока недоступен».
2. An item missing from the Kyrgyz file is still listed on `/ky/...` with Russian text and the note.
3. No item is hidden because a translation is missing.

**FR-15 — About page (Should)**
1. **What students study:** a block with this heading is shown; its items come from `about.json` → `whatStudentsStudy`, or show the placeholder while TODO-14 is open.
2. **Study duration:** a block with this heading is shown; its value comes from `about.json` → `studyDuration`. While TODO-15 is open, it shows «Информация уточняется» and no number of years or months appears.
3. **Graduate skills:** a block with this heading is shown; its items come from `about.json` → `graduateSkills`, or show the placeholder while TODO-16 is open.
4. The two lists are rendered with `map()` and a stable `key`; adding an item to either list in the file adds it on the page without code changes.

**FR-16 — Curriculum (Should)**
1. Subjects are grouped under year headings and semester sub-headings.
2. The number of years and semesters shown is determined only by the data file.
3. Demo subjects show the label «Пример».
4. No text states the total programme length while TODO-15 is open.

**FR-18 — Technologies (Should)**
1. Every technology shows an icon, a name, and a purpose.
2. Icons have suitable `alt` text, or `alt=""` when the name is shown next to them (NFR-06).
3. At least one language and one tool are shown (real or placeholder).
4. Adding a technology to the data file adds a card without code changes.

**FR-19 — Teachers (Should)**
1. Each card shows a photo, a name, a subject, and a short biography (real values or placeholders).
2. Each photo has meaningful `alt` text (for example «Фото преподавателя (изображение-заглушка)»).
3. No card contains an invented real-sounding name, and no card is a demo record.

**FR-20 — Careers (Should)**
1. **Career paths:** a block with this heading is shown; each path has a title and a short description from `careers.json` → `paths`, or the placeholder while TODO-21 is open.
2. **Partner companies:** a block with this heading is shown. While TODO-22 is open, it shows «Информация уточняется», and no company name or logo is displayed.
3. **Internships:** a block with this heading is shown; its content comes from `careers.json` → `internships`, or the placeholder while TODO-23 is open.

**FR-24 — News filter (Should)**
1. On first load «Все» is selected and all items are shown.
2. «Новости» shows only `type: "news"`; «События» only `type: "event"`.
3. An empty result shows «Материалов пока нет».
4. The selected option has `aria-pressed="true"`; the filter works with the keyboard.

**FR-27 — Contact details and map (Should)**
1. An address block is present, with its value from `contacts.json` or «Информация уточняется».
2. Phone and email are not shown while TODO-27 is open.
3. The map area is visible at 375 px, 768 px, and 1280 px without horizontal scrolling and has an accessible name.
4. Before verification, no real-world location is shown.

### F.3 Non-functional requirements

**NFR-01 — Responsiveness:** at 375 px, 768 px, and 1280 px, no page has horizontal scrolling, no text or control overlaps or is cut off, and every function can be used.

**NFR-02 — Performance:** with the method in NFR-02, the median Lighthouse run of each listed page has Performance ≥ 90, LCP ≤ 2.5 s and CLS ≤ 0.1; the INP scenario gives ≤ 200 ms; the record contains date, URL, Chrome version, and results.

**NFR-03 — Languages:**
1. Every page opens under `/ru/`, `/ky/` and `/en/` with the matching `<html lang>`.
2. Every interface string key in the Russian translation file also exists in the Kyrgyz and English files (except the items of TODO-31 and TODO-33).
3. Content without a translation follows FR-12.

**NFR-04 — Accessibility target:** NFR-05 to NFR-10 pass; Lighthouse Accessibility ≥ 90 on every page in `/ru/` and on Home and Contacts in `/ky/` and `/en/`; NFR-07 passes.

**NFR-05 — Semantic HTML:** each page has `header`, `nav`, `main`, `footer` landmarks and exactly one `h1`; heading levels do not skip; lists, buttons and links use the correct elements.

**NFR-06 — Alternative text:** no `img` lacks `alt`; teacher photos, project images and informative icons have descriptive `alt` in the current language.

**NFR-07 — Keyboard:** using only `Tab`, `Shift+Tab`, `Enter`, `Space`, `Escape`, a visitor can reach every page, switch language, use the menu, FAQ, roadmap, both filters, news details, breadcrumbs, the back-to-top button, and the form; focus order follows the visual order; there is no keyboard trap.

**NFR-08 — Focus:** every focusable element shows a visible focus indicator on light and coloured backgrounds.

**NFR-09 — Labels:** each input and textarea is associated with a `label` through `for`/`id` or nesting.

**NFR-10 — Contrast:** Lighthouse or a contrast checker reports no text or UI component below the ratios in NFR-10.

**NFR-11 — Reduced motion (Recommended):** with reduced motion enabled in the operating system, animations and smooth scrolling are reduced or off.

**NFR-12 — Browsers:** every page and interactive feature works in Chrome, Edge and Firefox on Windows and in Chrome on Android; Safari is checked on an Apple device or recorded as "not performed" (TODO-43).

**NFR-13 — Console errors:** visiting every route in each language (including valid and invalid news ids and the 404 page) and using every interactive feature produces no red console errors on the deployed site.

**NFR-14 — Key warnings:** the same actions in `npm run dev` produce no React warning about `key` props.

**NFR-15 — Build:** `npm run build` exits with code 0.

**NFR-16 — No unverified facts:** every real-world value in the data files is confirmed, a placeholder, or a demo record with `"demo": true`; Appendix H lists every open item.

**NFR-17 — Vercel:** the site is reachable at a public Vercel URL, and the deployed version matches the submitted source code.

**NFR-18 — Direct routes:** reloading `/ru/curriculum`, `/en/news/<existing id>`, `/about`, and `/ru/unknown` on the deployed site shows the Curriculum page, the news item, the redirected About page, and the 404 page respectively.

**NFR-19 — Form data and storage:** browser storage for the site contains only the language code in `localStorage`; no cookies; no analytics or tracking scripts; after filling in the form and reloading, the fields are empty.

**NFR-20 — Visual style:** only a light theme exists; `src/` contains no dashboard, course, assignment or grade pages or components; the stash entry has not been applied.

**NFR-21 — Font:** no request to `fonts.googleapis.com` or `fonts.gstatic.com` appears in the Network tab; text is shown in self-hosted Inter or a system sans-serif font.

**NFR-22 — Images (Recommended):** images below the first screen have `loading="lazy"`.

### F.4 Overall acceptance

The project is accepted when:

1. Every Mandatory (A) and Mandatory (D) requirement meets its acceptance criteria, whatever its MoSCoW priority.
2. Every assignment item in Appendix G.1 is covered and verified, including the technical checks in F.5. A-08 can be fully verified only after TODO-28 is closed.
3. `npm run build` completes without errors (NFR-15).
4. The deployed Vercel site works at 375 px, 768 px, and 1280 px (NFR-01) with no console errors (NFR-13).
5. No invented real-world fact is presented as confirmed (NFR-16), and all open items are listed in Appendix H.

### F.5 Technical assignment items (A-14 to A-21, A-27)

These checks are done by reading the source code and running the project. Each check verifies only what the assignment item says (as transcribed, TODO-01). Where the SRS adds a stricter team decision (D), it is listed in a separate row, so it is clear that it is not a teacher requirement.

| Item | Covered by | Check | Source of the check |
|---|---|---|---|
| A-14 | TC-01 | 1. `package.json` lists `react` and `react-dom` in `dependencies` and `vite` in `devDependencies`. 2. `npm run dev` starts the Vite development server and `npm run build` runs `vite build` and exits with code 0. | A-14 |
| A-15 | TC-03 | 1. The project has **at least 8 custom React components** written by the team, not counting page components and library components. 2. Each of them receives its data through props (it contains no page-specific content of its own), so it can be used in more than one place or for more than one item. 3. The list of the 8 (or more) components and where each is used is written down during the check. *The meaning of "reusable" is to be checked against the original PDF (TODO-01).* | A-15 |
| A-16 | TC-04 | 1. Components that show content (for example cards, the FAQ, filters, the roadmap) declare props (a TypeScript props type or interface) and render the values passed to them. 2. At least one data item reaches such a component from a page through props. | A-16 |
| A-17 | TC-05 | A search for `useState(` in `src/` finds **at least 3 calls in different places** (different components, or different pieces of state with a different purpose), and the value of each is used in the rendered output or in an event handler. | A-17 |
| A-18 | TC-06 | A search for `useEffect(` in `src/` finds **at least one** call that does real work: it changes something outside React rendering (for example the document title or `<html lang>`, a scroll or keyboard event listener, `localStorage`) or reacts to a route change. An empty effect, or one that only writes to the console, does not count. The check does not depend on any particular FR: any such effect in the project satisfies A-18. | A-18 |
| A-19 | TC-07, DR-02 | 1. Every list shown on the page from an array is rendered with `.map()`. 2. Every element returned from such a `.map()` has a `key` prop. 3. In `npm run dev`, the browser console shows no React warning about `key` (NFR-14). | A-19 |
| A-19 (D) | DR-02 | Keys are the stable `id` of the data item, not the array index. | Team decision (D) |
| A-20 | TC-08, DR-01 | 1. Content data (texts and lists) is stored in separate data files, for example in `src/data/`, not inside components. 2. Changing a value in a data file changes the page after a rebuild, without changing component code. | A-20 |
| A-20 (D) | DR-01, DR-05 | The data files are JSON (`.json`), with one set per language. | Team decision (D) |
| A-21 | TC-09 | 1. `react-router` or `react-router-dom` is listed in `package.json`. 2. The route configuration defines **at least 5 different page routes**, not counting redirects and the 404 route. 3. Opening each of them in the browser shows a different page. *With the Must requirements alone there are at least 6: Home, Student Projects, News and Events, News details, Admission, Contacts (Section 3.0).* | A-21 |
| A-27 | TC-11 | Styling is written with CSS, CSS Modules, or Tailwind: the project's styles are in style files and the site's appearance comes from them. | A-27 |
| A-27 (D) | TC-11 | Regular CSS is used: there are no `*.module.css` files and Tailwind is not installed. | Team decision (D) |

## Appendix G — Traceability

### G.1 Final Project assignment items (A-01 to A-29)

> **Warning: the wording of A-01 to A-29 has not been checked against the original assignment PDF.** The PDF is not in the repository (TODO-01). The items below are the team's transcription. Until they are checked, this matrix shows coverage of the transcription, not of the original assignment, and it cannot show whether the assignment contains items beyond A-29.

These items come from the teacher's Final Project assignment, transcribed by the team. They are separate from the seven SRS sections required by the Part 1 instructions.

- **Covered by** lists only requirements whose core statement comes from the assignment item (tagged Mandatory (A) with that `A-##`).
- **Coverage** is **Full** when the covering requirements include every part of the item and have acceptance criteria in Appendix F; **Partial** when a part of the item cannot yet be met.
- **Related** lists project decisions (D) and recommendations (R).
- Every A-item stays planned and required for final acceptance, whatever the MoSCoW priority of the covering FR. "—" in the MoSCoW column means the item is covered by a TC, DR or NFR, which have no MoSCoW priority.

| ID | Assignment requirement (as provided) | Covered by | Coverage | MoSCoW of covering FR | Related project decisions (D) and recommendations (R) | Acceptance criteria |
|---|---|---|---|---|---|---|
| A-01 | Home — department name, reasons to study here, admission button | FR-13 | Full | Must | FR-26 Admission page (D); UX-09 (D) | F.1, FR-13 |
| A-02 | About — what students study, study duration, graduate skills | FR-15 | Full | Should | UX-09 (D) | F.2, FR-15 (one check per block) |
| A-03 | Curriculum — subjects organized by academic years or semesters | FR-16 | Full | Should | Year-and-semester structure (D); DR-07 (D) | F.2, FR-16 |
| A-04 | Teachers — teacher cards with photo, name, subject, short biography | FR-19 | Full | Should | Placeholders (D); UX-09 (D) | F.2, FR-19 |
| A-05 | Careers — graduate career paths, partner companies, internships | FR-20 | Full | Should | UX-09 (D) | F.2, FR-20 (one check per block) |
| A-06 | Student Projects — project gallery | FR-21 | Full | Must | UX-03, DR-07, UX-10 (D) | F.1, FR-21 |
| A-07 | News and Events — news list and individual news details page | FR-23, FR-25 | Full | Must | FR-24 (D); DR-06, DR-07 (D); NFR-18 (D) | F.1, FR-23 and FR-25 |
| A-08 | Contacts — address, map, question form | FR-27, FR-28 | **Partial** — the map is a placeholder until the location is confirmed. **Blocking: TODO-28.** Address and form are covered. | Should (FR-27), Must (FR-28) | FR-29 (D); map placeholder (D); UX-09 (D) | F.2, FR-27; F.1, FR-28 |
| A-09 | Category filtering for projects or news | FR-22 | Full | Must | FR-24 news filter (D); provisional categories (D) | F.1, FR-22 |
| A-10 | FAQ accordion | FR-14 | Full | Must | Placement on Home; FAQ link on FR-26 (D) | F.1, FR-14 |
| A-11 | Question form with field validation | FR-28 | Full | Must | FR-29 (D); UX-05 (D) | F.1, FR-28 and FR-29 |
| A-12 | Technologies page with languages and tools, icons, and short explanations of purpose | FR-18 | Full | Should | — | F.2, FR-18 |
| A-13 | Interactive learning roadmap: select year 1, 2, or 3 to see what is studied | FR-17 | Full | Must | Placement on Curriculum; Year 1 default (D); roadmap data in JSON (A-20, DR-01) | F.1, FR-17 (criterion 5 comes from A-20/DR-01) |
| A-14 | React with Vite | TC-01 | Full | — | TC-02 TypeScript (D) | F.5, A-14 |
| A-15 | At least 8 reusable custom components | TC-03 | Full | — | Appendix E.2 (non-binding) | F.5, A-15 |
| A-16 | Props for passing data to components | TC-04 | Full | — | — | F.5, A-16 |
| A-17 | `useState` in at least 3 places | TC-05 | Full | — | Appendix E.2 (non-binding) | F.5, A-17 |
| A-18 | `useEffect` at least once | TC-06 | Full | — | Appendix E.2 (non-binding examples) | F.5, A-18 |
| A-19 | Lists rendered with `map()` and `key` | TC-07, DR-02 | Full | — | Stable ids (D); NFR-14 (D) | F.5, A-19 |
| A-20 | Data stored separately in JS or JSON files | TC-08, DR-01 | Full | — | JSON format (D); DR-05 to DR-07, Appendix C.2 (D); DR-03 (R) | F.5, A-20 |
| A-21 | React Router with at least 5 pages | TC-09 | Full | — | FR-10 language routes (D); Appendix B (D); NFR-18 (D) | F.5, A-21 |
| A-22 | A 404 page | FR-05, TC-09 | Full | Must | NFR-18 (D) | F.1, FR-05 |
| A-23 | At least one dynamic route (for example `/news/:id`) | FR-25, TC-09 | Full | Must | NFR-18 (D) | F.1, FR-25 |
| A-24 | At least one validated form | FR-28, TC-10 | Full | Must | UX-05 (D) | F.1, FR-28 |
| A-25 | Responsive layouts for 375 px, 768 px, 1280 px+ | NFR-01 | Full | — | UX-02, UX-03 (D) | F.3, NFR-01 |
| A-26 | Mobile hamburger menu | FR-03 | Full | Must | FR-01 (D); FR-02 (R) | F.1, FR-03 |
| A-27 | CSS, CSS Modules, or Tailwind | TC-11 | Full | — | Regular CSS chosen (D) | F.5, A-27 |
| A-28 | Deployment to Vercel, Netlify, or GitHub Pages | NFR-17, TC-12 | Full | — | Vercel chosen (D); NFR-18 (D) | F.3, NFR-17 and NFR-18 |
| A-29 | No red errors in the browser console | NFR-13 | Full | — | — | F.3, NFR-13 |

**Totals:** 29 items checked against the transcription: **28 Full, 1 Partial (A-08), 0 not covered.** By priority of the covering FRs: 11 items by Must FRs, 5 by Should FRs, 1 (A-08) by a Should and a Must FR, and 12 items by TC, DR or NFR only (no MoSCoW). Coverage of the original PDF cannot be confirmed (TODO-01).

Requirements not in the "Covered by" column are project decisions (D) or recommendations (R), not teacher requirements: FR-01, FR-02, FR-04, FR-06 to FR-12, FR-24, FR-26, FR-29, NFR-02 to NFR-12, NFR-14 to NFR-16, NFR-18 to NFR-22, DR-03 to DR-07, UX-01 to UX-10, TC-02, TC-13, and TC-14.

### G.2 Part 1 instructions (SRS v1)

| Part 1 requirement | Where it is met | Status |
|---|---|---|
| `docs/SRS.md` exists | This document | Done |
| AI interview, 10–15 questions, unknowns "to clarify" | `docs/srs-interview.md` (14 questions) | Done |
| Goal and audience (roles) | Section 1, Appendix A | Done |
| User stories, at least 8, "As a … I want … so that …" | Section 2 (9 stories) | Done |
| Functional requirements, at least 12, FR-01, FR-02, … | Section 3 (29 FRs) | Done |
| NFR: speed, mobile, KG/RU/EN, accessibility | NFR-02, NFR-01, NFR-03, NFR-04 to NFR-11 | Done |
| Sitemap | Section 5, Appendix B | Done |
| Data and content sources | Section 6 | Done |
| Out of scope | Section 7 | Done |
| Commit "SRS v1" | — | **Not found.** On 2026-12-09, `git log --all` and `origin/main` contained no commit "SRS v1"; the latest commit (`035ad35`) holds v1.2. To be done by the team. |

### G.3 Part 2 instructions (SRS v2)

| Part 2 requirement | Where it is met | Status |
|---|---|---|
| Check each FR against 5 criteria | `docs/srs-review.md` (preliminary AI Review) | Done, but the review was **not independent** (same session that wrote v1.3) |
| MoSCoW for each FR, at most half Must | Section 3.0 (14 of 29) | Done |
| Given / When / Then for each Must; error scenario for forms | Appendix F.1 (FR-28 scenarios 3–5) | Done |
| Independent AI Review in a new session | — | **Not done** |
| Peer Review by another team via GitHub Issues | — | **Not done** (skipped so far) |
| `docs/srs-review.md` with 5–10 changes "comment → decision → why" | `docs/srs-review.md` | Done, based on the preliminary review only |
| Commit "SRS v2 after review" | — | To be done by the team |

## Appendix H — Open Questions and TODOs

### H.1 Project and documentation

| ID | Item | Related |
|---|---|---|
| TODO-01 | Add the Final Project assignment PDF (or an exact copy) to `docs/` and check A-01 to A-29 against it. The Part 1/Part 2 instructions are recorded in `docs/srs-interview.md`, question 12. | Appendix G |
| TODO-02 | Confirm the navigation labels in Russian, Kyrgyz and English. | Section 5 |
| TODO-03 | Fix the exact navigation breakpoint for the hamburger menu. | UX-02 |
| TODO-05 | Decide whether to remove the unused template files. | Appendix E.3 |
| TODO-07 | Exact HEX colour codes and element sizes (design system). | UX-08 |
| TODO-08 | Deadlines of Part 1, Part 2, and the Final Project. | Section 3.0 |
| TODO-09 | Number of team members and distribution of roles. The Part 2 criterion "two people in three weeks" is a teacher criterion, not the confirmed team size. | Section 3.0 |
| TODO-41 | Obtain a suitable Inter font file for self-hosting. | NFR-21 |
| TODO-43 | Whether an Apple device (Mac, iPhone or iPad) is available for the Safari check. | NFR-12 |

### H.2 Content to confirm with the college

Items marked **blocking** prevent a user story or the main action from being fully achieved.

| ID | Item | Related |
|---|---|---|
| TODO-10 | Exact official department name in Russian. | FR-13 |
| TODO-11 | Reasons to study at the department. | FR-13 |
| TODO-13 | FAQ questions and answers. | FR-14 |
| TODO-14 | What students study. | FR-15 |
| TODO-15 | Study duration. Do not claim three years or "3 years 10 months" until confirmed. | FR-15, FR-16, FR-17 |
| TODO-16 | Graduate skills. | FR-15 |
| TODO-17 | Curriculum: years, semesters, subjects. | FR-16 |
| TODO-18 | Roadmap content for years 1, 2 and 3. | FR-17 |
| TODO-19 | Programming languages and tools taught, with their purpose. | FR-18 |
| TODO-20 | Teachers: names, subjects, biographies, photos, and publication consent. | FR-19 |
| TODO-21 | Graduate career paths. | FR-20 |
| TODO-22 | Partner companies and permission to show their names and logos. | FR-20 |
| TODO-23 | Internship information. | FR-20 |
| TODO-24 | Student projects, images, confirmed authorship, and permission to publish. | FR-21 |
| TODO-25 | Project categories (currently provisional). | FR-22 |
| TODO-26 | News and events. | FR-23 to FR-25 |
| TODO-27 | **Blocking (US-04).** Address, and phone and email if they should be shown. | FR-27 |
| TODO-28 | **Blocking (A-08, map).** Map location. Until it is confirmed, A-08 is only partially met. | FR-27 |
| TODO-34 | Who at the college confirms information (project supervisor, head of department, or administration). The admission office confirms admission information. | Section 6 |
| TODO-35 | Which official materials are available. | Section 6 |
| TODO-36 | Official address for inquiries and the person responsible for answering them (needed before real form delivery is considered). | FR-29, US-09 |
| TODO-37 | **Blocking (main action, US-02).** Admission information: dates, requirements, documents, steps, budget and paid places, fees, admission office contacts. | FR-26 |
| TODO-38 | Real links to the college's official social-media accounts. | FR-04 |
| TODO-39 | Whether students are admitted after grade 9, grade 11, or both. | Section 1.2 |
| TODO-40 | Share of applicants from Bishkek and the regions; main devices used by visitors. | Section 1.2 |
| TODO-42 | Photos of the college and permission to publish them. | Section 6.1 |

### H.3 Languages and translations

| ID | Item | Related |
|---|---|---|
| TODO-31 | Kyrgyz and English wording of «Информация уточняется», «Пример» and «Перевод пока недоступен». **Temporary rule until confirmed:** the Russian text is shown with `lang="ru"`. | UX-09, UX-10, FR-12 |
| TODO-32 | Who reviews the quality of the Kyrgyz and English translations. | NFR-03 |
| TODO-33 | Official Kyrgyz and English names of the college and the department. **Temporary rule:** "Nexora" + "Software Engineering — Engineering College" in all languages. | FR-13, NFR-03 |

### H.4 Resolved questions

| Question | Decision | Requirements |
|---|---|---|
| Should placeholders be visible? | Yes, as visible neutral placeholders. | UX-09, NFR-16, DR-04 |
| Should provisional project categories be visible? | Yes, as filter options, not called official. | FR-22, DR-04 |
| May several FAQ answers be open at once? | Yes. | FR-14 |
| Where does the admission button lead? (was TODO-12) | To the Admission page `/:lang/admission`. | FR-13, FR-26 |
| What does the form confirmation say? (was TODO-29) | «Форма заполнена корректно. Отправка обращений пока недоступна». The form sends nothing. | FR-29 |
| Which audiences besides applicants and parents? (was TODO-30) | Current students, employers and partners, college teachers and staff (secondary). | Section 1.2 |
| Which browsers? (was TODO-04) | Current stable Chrome, Edge, Firefox, Safari, desktop and mobile. | NFR-12 |
| When does the back-to-top button appear? (was TODO-06) | After scrolling down by more than one viewport height (review R-08). | FR-08 |
| When is the language saved? | Only when selected in the switcher (review R-12). | FR-11 |
| How may lists be demonstrated without real content? | With labelled demo records (review R-03). | DR-07, UX-10 |
| Is the site multilingual? | Yes: RU (default), KG, EN with language URLs. | FR-09 to FR-12, NFR-03 |
| Is the stashed redesign reused? | No. | NFR-20, UX-08, Section 7 |
| Is there a dark theme? | No, light theme only. | NFR-20 |

## Appendix I — Requirement ID Mapping

### I.1 v1.3 → v2.0 (functional requirements)

Review comments R-01 to R-29 in `docs/srs-review.md` use v1.3 IDs.

| v1.3 | v2.0 | v1.3 | v2.0 | v1.3 | v2.0 |
|---|---|---|---|---|---|
| FR-01 | FR-01 | FR-14 | FR-13 | FR-27 | FR-20 |
| FR-02 | FR-02 | FR-15 | FR-13 | FR-28 | FR-21 |
| FR-03 | FR-03 | FR-16 | FR-13 | FR-29 | FR-22 |
| FR-04 | FR-04 | FR-17 | FR-14 | FR-30 | FR-23 |
| FR-05 | FR-05 | FR-18 | FR-15 | FR-31 | FR-24 |
| FR-06 | FR-06 | FR-19 | FR-15 | FR-32 | FR-25 |
| FR-07 | FR-07 | FR-20 | FR-15 | FR-33 | FR-26 |
| FR-08 | FR-08 | FR-21 | FR-16 | FR-34 | FR-26 |
| FR-09 | FR-09 | FR-22 | FR-17 | FR-35 | FR-27 |
| FR-10 | FR-10 | FR-23 | FR-18 | FR-36 | FR-27 |
| FR-11 | FR-10 | FR-24 | FR-19 | FR-37 | FR-28 |
| FR-12 | FR-11 | FR-25 | FR-20 | FR-38 | FR-28 |
| FR-13 | FR-12 | FR-26 | FR-20 | FR-39 | FR-29 |

NFR, DR, UX and TC IDs are unchanged from v1.3. New in v2.0: DR-07, UX-10, US-09, Appendix F.5. US-04 was split into US-04 and US-09. The source tag of UX-02 changed from Mandatory (A) — A-25 to Mandatory (D), related to A-25 (A-25 is covered by NFR-01).

### I.2 v1.2 → v1.3

| v1.2 | v1.3 | v1.2 | v1.3 | v1.2 | v1.3 |
|---|---|---|---|---|---|
| FR-001 | FR-01 | FR-040 | FR-23 | NFR-001 | NFR-01 |
| FR-002 | FR-02 | FR-050 | FR-24 | NFR-002 | NFR-13 |
| FR-003 | FR-03 | FR-060 | FR-25 | NFR-003 | NFR-15 |
| FR-004 | FR-04 | FR-061 | FR-26 | NFR-004 | NFR-16 |
| FR-005 | FR-05 | FR-062 | FR-27 | NFR-005 | NFR-17 |
| FR-006 | FR-06 | FR-070 | FR-28 | NFR-006 | NFR-18 |
| FR-010 | FR-14 | FR-071 | FR-29 | NFR-007 | NFR-14 |
| FR-011 | FR-15 | FR-080 | FR-30 | NFR-010 | NFR-05 |
| FR-012 | FR-16 | FR-081 | FR-32 | NFR-011 | NFR-06 |
| FR-013 | FR-17 | FR-090 | FR-35 | NFR-012 | NFR-07 |
| FR-020 | FR-18 | FR-091 | FR-36 | NFR-013 | NFR-08 |
| FR-021 | FR-19 | FR-092 | FR-37 | NFR-014 | NFR-09 |
| FR-022 | FR-20 | FR-093 | FR-38 | NFR-015 | NFR-10 |
| FR-030 | FR-21 | FR-094 | FR-39 | NFR-016 | NFR-11 |
| FR-031 | FR-22 | | | NFR-020 | NFR-22 |
| | | | | NFR-021 | NFR-12 |

DR-001 to DR-004 → DR-01 to DR-04; UX-001 to UX-009 → UX-01 to UX-09; TC-001 to TC-013 → TC-01 to TC-13.
