# Software Requirements Specification

**Project:** Nexora — Software Engineering Department Website
**Official description:** Software Engineering — Engineering College
**Document version:** 1.2
**Date:** 2026-12-09
**Status:** Approved by the project team (2026-12-09)

### Revision history

| Version | Date | Changes |
|---|---|---|
| 1.0 | 2026-12-09 | First draft. |
| 1.1 | 2026-12-09 | Corrected assignment references (FR-001 and others); clarified the scope of priority tags; added visible placeholders (UX-009); allowed provisional project categories to be shown without calling them official; confirmed that several FAQ answers may be open at once; split the traceability matrix into assignment coverage and related project decisions. |
| 1.2 | 2026-12-09 | Separated the React `key` warning check from A-29 into NFR-007 (Mandatory (D), related to A-19). NFR-002 now covers only red console errors (A-29). Approved by the project team. |

---

## 1. Introduction

### 1.1 Purpose of this document

This Software Requirements Specification (SRS) defines the requirements for the Nexora website, a public website for the Software Engineering department of Engineering College. It is the reference for implementing, reviewing, and accepting the Final Project.

### 1.2 Source of requirements

The primary source is the teacher's Final Project assignment (PDF). This SRS restates the assignment requirements exactly as provided by the project team and adds only:

- decisions explicitly approved by the project team (marked **Mandatory (D)**), and
- recommendations, which are optional and marked **Recommended**.

No requirement in this document has been invented beyond these sources. Requirements the assignment does not cover, and facts that are not yet known, are listed in Section 14.

> Note: The PDF itself is not stored in this repository. The assignment requirements below were transcribed from the PDF by the project team. [TODO: add the assignment PDF or an exact copy of its text to `docs/` for traceability]

### 1.3 Requirement priority levels

| Priority | Meaning |
|---|---|
| **Mandatory (A)** | Required by the teacher's assignment. Must be implemented for acceptance. |
| **Mandatory (D)** | Required by an approved project-team decision. Must be implemented. |
| **Recommended** | Optional improvement. Not required for acceptance. |

Rules for applying these tags:

1. A requirement's priority tag applies to its core statement (the **Description**).
2. An `A-##` reference after **Mandatory (A)** names the assignment item the core statement comes from.
3. Details in **Expected behaviour** and **Acceptance criteria** that go beyond the assignment wording (for example default selections, ARIA attributes, error-message placement, or the exact placeholder text) are project-team decisions, **Mandatory (D)**, unless they are marked **Recommended**. They are not attributed to the teacher.
4. "Related: A-##" means the requirement supports an assignment item but is not itself required by the assignment.

### 1.4 Conventions

- "shall" means mandatory. "should" means recommended.
- Functional requirements are numbered `FR-###`, non-functional requirements `NFR-###`, data requirements `DR-###`, UI/UX requirements `UX-###`, and technical constraints `TC-###`.
- Assignment requirements are referenced as `A-##` (see Section 12.2).
- `[TODO: confirm with college]` marks any real-world fact that is unknown or unverified. Such facts shall not be presented on the website as confirmed information.

### 1.5 Definitions

| Term | Definition |
|---|---|
| Visitor | Any person viewing the public website. |
| Department | The Software Engineering department of Engineering College. |
| Content data | Website text and lists (teachers, subjects, projects, news, etc.) stored in JSON files. |
| Placeholder | Neutral content used until the college confirms the real content. |
| Roadmap | The interactive learning roadmap on the Curriculum page. |
| SPA | Single-page application. |

---

## 2. Project Purpose and Scope

### 2.1 Purpose

The website shall help prospective students and their parents understand:

- what students of the Software Engineering department learn,
- what skills graduates gain, and
- what careers graduates can pursue.

### 2.2 Scope

In scope:

- A public, read-only, informational website in Russian, branded **Nexora**.
- The 8 mandatory pages listed in the assignment (Home, About, Curriculum, Teachers, Careers, Student Projects, News and Events, Contacts).
- A Technologies page and an interactive learning roadmap (Software Engineering–specific requirements).
- An individual news details page (dynamic route) and a 404 page.
- Category filtering on Student Projects, a FAQ accordion on Home, and a validated question form on Contacts.
- Responsive layouts and deployment to Vercel.

Out-of-scope items are listed in Section 13.

---

## 3. Target Audience

| Audience | Priority | Needs |
|---|---|---|
| Prospective students | Primary | What is studied, which technologies are taught, what careers are possible, how to apply or ask a question. |
| Parents of prospective students | Primary | Clear, trustworthy information about the programme, teachers, outcomes, and how to contact the college. |

[TODO: confirm with college whether other audiences (for example current students or employers) should be addressed]

---

## 4. User Roles and Characteristics

The website has **one user role**: the anonymous **Visitor**.

| Role | Characteristics | Permissions |
|---|---|---|
| Visitor | Not authenticated. May use a phone, tablet, or desktop computer. May have no technical background. Reads Russian. | View all public pages, filter student projects, open news details, expand FAQ items, use the roadmap, fill in the question form. |

There are no student accounts, teacher accounts, administrator accounts, or login of any kind (see Section 13).

---

## 5. Functional Requirements

Each requirement lists its ID, priority, description, expected behaviour, and acceptance criteria.

### 5.1 Global layout and navigation

#### FR-001 — Site header with main navigation
- **Priority:** Mandatory (D). Related: A-26 (the mobile hamburger menu collapses this navigation). The assignment does not itself require a header.
- **Description:** Every page shall display a header containing the Nexora brand and links to all main pages.
- **Expected behaviour:** The header shows the brand "Nexora" (linking to Home) and navigation links to: Home, About, Curriculum, Technologies, Teachers, Careers, Student Projects, News and Events, Contacts. Selecting a link opens the corresponding page without a full page reload.
- **Acceptance criteria:**
  1. The header is visible on every route, including the 404 page.
  2. Each of the 9 navigation links opens the correct route.
  3. Selecting the brand opens `/`.

#### FR-002 — Active navigation state
- **Priority:** Recommended. Related: A-26.
- **Description:** The navigation link of the current page should be visually and programmatically marked as active.
- **Expected behaviour:** The active link has a distinct style and `aria-current="page"`.
- **Acceptance criteria:**
  1. On each main route, exactly one navigation link is marked active.
  2. On `/news/:id`, the News and Events link is marked active.

#### FR-003 — Mobile hamburger menu
- **Priority:** Mandatory (A) — A-26. Interaction details (closing on link selection or `Escape`, `aria-expanded`, keyboard operation, desktop behaviour) are Mandatory (D).
- **Description:** On small screens, the navigation shall be collapsed behind a hamburger button.
- **Expected behaviour:** Below the navigation breakpoint (see UX-002), the navigation links are hidden and a hamburger button is shown. Activating the button opens the menu. Activating it again, selecting a link, or pressing `Escape` closes the menu.
- **Acceptance criteria:**
  1. At 375 px width, the navigation links are hidden until the hamburger button is activated.
  2. The button has an accessible name (for example "Открыть меню" / "Закрыть меню") and an `aria-expanded` value that matches the menu state.
  3. Selecting a navigation link closes the menu and opens the selected page.
  4. The menu can be opened, navigated, and closed using the keyboard only.
  5. At 1280 px width, the hamburger button is not shown and all navigation links are visible.

#### FR-004 — Site footer
- **Priority:** Recommended
- **Description:** Every page should display a footer with the brand, the official description "Software Engineering — Engineering College", and a link to Contacts.
- **Acceptance criteria:**
  1. The footer is visible on every route.
  2. The Contacts link in the footer opens `/contacts`.

#### FR-005 — 404 page
- **Priority:** Mandatory (A) — A-22
- **Description:** Any URL that does not match a defined route shall display a 404 page.
- **Expected behaviour:** The page states in Russian that the page was not found and provides a link to Home.
- **Acceptance criteria:**
  1. Opening `/this-page-does-not-exist` displays the 404 page inside the common layout.
  2. The link on the 404 page opens `/`.
  3. Opening an unknown URL directly on the deployed Vercel site (not only by in-app navigation) displays the 404 page (see NFR-006).

#### FR-006 — Page title per route
- **Priority:** Recommended. Related: A-18 (one possible use of `useEffect`).
- **Description:** The browser tab title should reflect the current page (for example "Учебный план · Nexora").
- **Acceptance criteria:**
  1. Each route sets a distinct `document.title`.

### 5.2 Home page

#### FR-010 — Department name
- **Priority:** Mandatory (A) — A-01
- **Description:** The Home page shall display the department name.
- **Expected behaviour:** The main heading (`h1`) of the Home page contains the brand "Nexora" and the official description "Software Engineering — Engineering College", or its Russian equivalent once confirmed. [TODO: confirm with college the exact official department name in Russian]
- **Acceptance criteria:**
  1. The Home page has exactly one `h1`, and it contains the department name.

#### FR-011 — Reasons to study here
- **Priority:** Mandatory (A) — A-01
- **Description:** The Home page shall display a list of reasons to study at the department.
- **Expected behaviour:** Reasons are loaded from a JSON data file and rendered as a list of reusable cards (title and short description each).
- **Acceptance criteria:**
  1. At least one reason is displayed. [TODO: confirm with college the actual reasons and their number]
  2. Adding an item to the data file adds a card without code changes.

#### FR-012 — Admission button
- **Priority:** Mandatory (A) — A-01. Target defined by approved decision (D).
- **Description:** The Home page shall display a clearly visible admission button.
- **Expected behaviour:** Activating the button opens the Contacts page (`/contacts`). When the college provides an official admission URL, the target will be replaced. [TODO: confirm with college the official admission URL]
- **Acceptance criteria:**
  1. The button is visible on Home without scrolling at 1280 px width.
  2. Activating the button opens `/contacts`.
  3. The button is reachable and activatable with the keyboard.

#### FR-013 — FAQ accordion
- **Priority:** Mandatory (A) — A-10. Location on Home by approved decision (D).
- **Description:** The Home page shall contain a FAQ section displayed as an accordion.
- **Expected behaviour:**
  - Questions and answers are loaded from a JSON data file.
  - All answers are collapsed on initial load.
  - Activating a question (mouse click, `Enter`, or `Space`) expands its answer. Activating it again collapses it.
  - Several answers may be open at the same time. Opening one answer does not close the others (approved decision).
  - Each question is a `button` with `aria-expanded` reflecting its state and `aria-controls` referencing its answer panel.
- **Acceptance criteria:**
  1. On first load, no answer is visible.
  2. Clicking a question shows its answer. Clicking it again hides it.
  3. The same works using `Tab` + `Enter` and `Tab` + `Space`.
  4. `aria-expanded` changes between `false` and `true` accordingly.
  5. After opening two different questions, both answers are visible at the same time.
  6. FAQ content is not hard-coded in components. [TODO: confirm with college the actual questions and answers]

### 5.3 About page

#### FR-020 — What students study
- **Priority:** Mandatory (A) — A-02
- **Description:** The About page shall describe what students of the department study.
- **Acceptance criteria:**
  1. A section such as «Что изучают студенты» is present, with content loaded from a JSON data file. Until the content is confirmed, it shows the visible placeholder defined in UX-009. [TODO: confirm with college the content]

#### FR-021 — Study duration
- **Priority:** Mandatory (A) — A-02
- **Description:** The About page shall state the study duration.
- **Expected behaviour:** The duration is loaded from a JSON data file. Until confirmed, the value shown is «Информация уточняется» (UX-009), and no specific number of years is stated. [TODO: confirm with college the study duration]
- **Acceptance criteria:**
  1. A study-duration item is displayed on the About page.
  2. The displayed value comes from the data file.
  3. Until confirmed, the displayed value is «Информация уточняется».

#### FR-022 — Graduate skills
- **Priority:** Mandatory (A) — A-02
- **Description:** The About page shall list the skills graduates gain.
- **Acceptance criteria:**
  1. Skills are rendered from a JSON array using `map()` with a stable `key`.
  2. At least one skill is displayed. [TODO: confirm with college the list of graduate skills]

### 5.4 Curriculum page

#### FR-030 — Curriculum by academic years and semesters
- **Priority:** Mandatory (A) — A-03. Year-and-semester structure by approved decision (D).
- **Description:** The Curriculum page shall display subjects grouped by academic year and, within each year, by semester.
- **Expected behaviour:** Data is loaded from a JSON file with the structure year → semesters → subjects. Each subject shows at least its name.
- **Acceptance criteria:**
  1. Subjects are visibly grouped under year headings and semester sub-headings.
  2. The number of years and semesters displayed is determined only by the data file.
  3. The page does not state the total programme length unless it is confirmed. [TODO: confirm with college the number of years, semesters, and subjects]

#### FR-031 — Interactive learning roadmap
- **Priority:** Mandatory (A) — A-13. Placement on the Curriculum page by approved decision (D).
- **Description:** The Curriculum page shall contain an interactive learning roadmap in which the visitor selects academic year 1, 2, or 3 and sees what is studied during that year.
- **Expected behaviour:**
  - Three year selectors are displayed: Year 1, Year 2, Year 3 (in Russian: "1 курс", "2 курс", "3 курс").
  - Year 1 is selected on initial load.
  - Selecting a year displays the learning content for that year only, loaded from a JSON data file.
  - The selected year is visually indicated and exposed to assistive technology (for example `aria-pressed="true"` or `aria-selected="true"`).
  - The roadmap shall not state or imply that the whole programme lasts exactly three years.
- **Acceptance criteria:**
  1. Exactly three year options (1, 2, 3) are shown.
  2. On first load, Year 1 content is shown.
  3. Selecting Year 2 replaces the displayed content with Year 2 content. The same applies for Year 3 and back to Year 1.
  4. Year options can be selected with the keyboard.
  5. Roadmap content is stored in a JSON data file. [TODO: confirm with college the roadmap content for each year]

### 5.5 Technologies page

#### FR-040 — Technologies list
- **Priority:** Mandatory (A) — A-12
- **Description:** The website shall have a Technologies page listing programming languages and tools studied in the department, each with an icon and a short explanation of its purpose.
- **Expected behaviour:** Each technology is rendered as a reusable card showing an icon, the name, and a short purpose description. Data is loaded from a JSON file. Technologies may be grouped (for example "Языки программирования" and "Инструменты").
- **Acceptance criteria:**
  1. Every displayed technology shows an icon, a name, and a purpose description.
  2. Icons have appropriate alternative text, or are marked decorative when the name is shown as text next to them (see NFR-011).
  3. At least one programming language and at least one tool are displayed. [TODO: confirm with college the actual technologies taught]
  4. Adding a technology to the data file adds a card without code changes.

### 5.6 Teachers page

#### FR-050 — Teacher cards
- **Priority:** Mandatory (A) — A-04
- **Description:** The Teachers page shall display teacher cards, each with a photo, name, subject, and short biography.
- **Expected behaviour:**
  - Cards are rendered from a JSON data file using a reusable card component that receives data through props.
  - Until real data is provided, every photo is a neutral placeholder image, and the name, subject, and biography fields show visible neutral placeholders (UX-009), for example name «Преподаватель», subject and biography «Информация уточняется». No real or realistic teacher identity is invented (approved decision).
- **Acceptance criteria:**
  1. Each card shows a photo, a name, a subject, and a short biography (real values or visible placeholders).
  2. Each photo has meaningful `alt` text (for example «Фото преподавателя (изображение-заглушка)» for a placeholder).
  3. No card contains an invented real-sounding person's name. [TODO: confirm with college the teacher list, photos, and publication consent]

### 5.7 Careers page

#### FR-060 — Graduate career paths
- **Priority:** Mandatory (A) — A-05
- **Description:** The Careers page shall list career paths available to graduates.
- **Acceptance criteria:**
  1. Career paths are rendered from a JSON array, each with a title and short description. [TODO: confirm with college the career paths to present]

#### FR-061 — Partner companies
- **Priority:** Mandatory (A) — A-05
- **Description:** The Careers page shall include a partner companies section.
- **Expected behaviour:** Partner companies are loaded from a JSON data file. No real company shall be named as a partner until confirmed by the college. Until then, the section shows the visible placeholder «Информация уточняется» (UX-009).
- **Acceptance criteria:**
  1. A partner companies section is present.
  2. No unconfirmed company name or logo is displayed. [TODO: confirm with college the partner companies and permission to display their names and logos]

#### FR-062 — Internships
- **Priority:** Mandatory (A) — A-05
- **Description:** The Careers page shall include information about internships.
- **Acceptance criteria:**
  1. An internships section is present, with content loaded from a JSON data file. [TODO: confirm with college the internship information]

### 5.8 Student Projects page

#### FR-070 — Project gallery
- **Priority:** Mandatory (A) — A-06
- **Description:** The Student Projects page shall display a gallery of student projects.
- **Expected behaviour:** Each project is rendered as a reusable card showing an image, title, category, and short description. Data is loaded from a JSON file.
- **Acceptance criteria:**
  1. All projects in the data file are displayed when no filter is applied.
  2. Each project image has meaningful `alt` text.
  3. The gallery uses a responsive grid (see UX-003). [TODO: confirm with college the real student projects and permission to publish them]

#### FR-071 — Category filtering of projects
- **Priority:** Mandatory (A) — A-09. Applied to Student Projects by approved decision (D).
- **Description:** The visitor shall be able to filter student projects by category.
- **Expected behaviour:**
  - A filter control shows an "All" option ("Все") and one option per category defined in the data file.
  - "All" is selected on initial load.
  - Selecting a category displays only projects of that category. Selecting "All" displays all projects.
  - If a category has no projects, a message such as "Проектов в этой категории пока нет" is shown.
  - Categories are provisional until confirmed by the college and are marked `"provisional": true` in the data file (DR-004).
  - Provisional categories may be shown to visitors as filter options. The website shall not describe them as official, approved, or confirmed by the college (approved decision).
  - Recommended: a short note near the filter, such as «Категории предварительные».
- **Acceptance criteria:**
  1. Selecting a category shows only projects whose `category` matches it.
  2. Selecting "All" restores the full list.
  3. The selected filter option is visually indicated and exposed to assistive technology (for example `aria-pressed`).
  4. Filter options are operable with the keyboard.
  5. The category list is not hard-coded in components. [TODO: confirm with college the project categories]
  6. No page text describes a provisional category as official.

### 5.9 News and Events

#### FR-080 — News and events list
- **Priority:** Mandatory (A) — A-07
- **Description:** The News and Events page (`/news`) shall display a list of news and event items.
- **Expected behaviour:** Each item shows its title, date, a short summary, and a link to its details page. Items are loaded from a JSON data file and sorted by date, newest first.
- **Acceptance criteria:**
  1. All items from the data file are displayed, newest first.
  2. Each item links to `/news/:id` with its own `id`. [TODO: confirm with college the real news and events]

#### FR-081 — News details page (dynamic route)
- **Priority:** Mandatory (A) — A-07, A-23
- **Description:** The website shall provide an individual details page for each news item at the dynamic route `/news/:id`.
- **Expected behaviour:** The page reads `id` from the URL, finds the matching item in the data file, and displays its title, date, and full content, plus a link back to the news list.
- **Acceptance criteria:**
  1. Opening `/news/<existing id>` shows that item's title, date, and full text.
  2. The back link opens `/news`.
  3. Opening `/news/<non-existent id>` shows a "not found" message in Russian with a link to `/news`, and does not crash or produce console errors.
  4. Reloading the browser on `/news/<existing id>` on the deployed site shows the same item (see NFR-006).

### 5.10 Contacts page

#### FR-090 — Address
- **Priority:** Mandatory (A) — A-08
- **Description:** The Contacts page shall display the college address.
- **Expected behaviour:** The address is loaded from a JSON data file. Until verified, the address shows «Информация уточняется» (UX-009) and no real address is invented. [TODO: confirm with college the address]
- **Acceptance criteria:**
  1. An address block is present on the Contacts page.
  2. The value comes from the data file.

#### FR-091 — Embedded map area
- **Priority:** Mandatory (A) — A-08. Placeholder behaviour by approved decision (D).
- **Description:** The Contacts page shall contain an embedded map area.
- **Expected behaviour:** Until the address and location are verified, the map area is a placeholder container with an accessible label and the visible text «Информация уточняется» (UX-009). No map pointing to an unverified location is embedded. After verification, the placeholder is replaced with an embedded map (for example an `iframe`) that has a descriptive `title`. [TODO: confirm with college the map location]
- **Acceptance criteria:**
  1. A map area is present and visible at 375 px, 768 px, and 1280 px widths without horizontal scrolling.
  2. The map area has an accessible name.
  3. Before verification, no real-world location is shown.

#### FR-092 — Question form
- **Priority:** Mandatory (A) — A-08, A-11. Fields by approved decision (D).
- **Description:** The Contacts page shall contain a question form with the fields Name, Email, and Message.
- **Expected behaviour:**
  - Fields: Name ("Имя"), Email ("Email"), Message ("Сообщение").
  - Each field has a visible `label` associated with its input.
  - The form is managed with React state.
- **Acceptance criteria:**
  1. The three fields are present, each with an associated visible label.
  2. All fields are reachable and fillable using the keyboard.

#### FR-093 — Question form validation
- **Priority:** Mandatory (A) — A-11, A-24. Rules by approved decision (D).
- **Description:** The question form shall validate its fields before submission.
- **Expected behaviour:**
  - Name, Email, and Message are required. A value consisting only of spaces counts as empty.
  - Email must match a valid email format (text, `@`, domain with a dot, for example `name@example.com`).
  - Validation runs when the form is submitted. Recommended: errors also update as the visitor corrects a field.
  - For each invalid field, an error message in Russian is shown next to the field, the field is marked `aria-invalid="true"`, and the message is linked to the field with `aria-describedby`.
  - If any field is invalid, the form is not considered submitted and no success message is shown.
- **Acceptance criteria:**
  1. Submitting an empty form shows three error messages and no success message.
  2. Submitting `test@` or `test.example.com` as the email shows an email-format error.
  3. Submitting a name of only spaces shows a required-field error for Name.
  4. Correcting all fields and submitting removes all error messages.
  5. No browser console errors occur during validation.

#### FR-094 — Question form success message
- **Priority:** Mandatory (D). Related: A-11.
- **Description:** After a valid submission, the form shall show a success message that does not claim the data was sent or stored.
- **Expected behaviour:** The page displays a confirmation (with `role="status"` or an equivalent live region) stating that the form was filled in correctly. The message shall not say or imply that the question was sent, delivered, received, or saved. No data leaves the browser and no data is stored. Recommended: the fields are cleared after the success message appears. [TODO: confirm with college the final wording, for example "Спасибо! Форма заполнена корректно. Отправка вопросов будет доступна позже."]
- **Acceptance criteria:**
  1. A valid submission shows the success message.
  2. The message text contains no claim of sending, delivery, or storage.
  3. No network request is made on submission (verifiable in the browser Network tab).
  4. No data is written to `localStorage`, `sessionStorage`, or cookies.

---

## 6. Non-Functional Requirements

### 6.1 Responsiveness

#### NFR-001 — Supported viewport widths
- **Priority:** Mandatory (A) — A-25
- **Description:** All pages shall have responsive layouts for widths of 375 px, 768 px, and 1280 px and above.
- **Acceptance criteria:**
  1. At 375 px, 768 px, and 1280 px widths, no page has horizontal scrolling, and no text or control overlaps or is cut off.
  2. Every page is fully usable at each of these widths.

### 6.2 Quality and reliability

#### NFR-002 — No console errors
- **Priority:** Mandatory (A) — A-29
- **Description:** The website shall produce no red errors in the browser console.
- **Acceptance criteria:**
  1. Visiting every route (including `/news/:id` with valid and invalid ids, and the 404 page) and using every interactive feature produces no red errors in the browser console of the deployed production build.

#### NFR-007 — No React key warnings
- **Priority:** Mandatory (D). Related: A-19.
- **Description:** Lists shall not produce React warnings about missing or duplicate `key` props. This is a project-team quality check. It is separate from the assignment's console requirement (A-29).
- **Acceptance criteria:**
  1. Visiting every route and using every interactive feature in development mode (`npm run dev`) produces no React warning about `key` props in the browser console.

#### NFR-003 — Build without errors
- **Priority:** Mandatory (D)
- **Description:** The production build (`npm run build`, which runs TypeScript checking and the Vite build) shall complete without errors.
- **Acceptance criteria:**
  1. `npm run build` exits with code 0.

#### NFR-004 — No unverified facts presented as fact
- **Priority:** Mandatory (D)
- **Description:** The website shall not present invented or unverified real-world facts (teacher identities, statistics, partner companies, addresses, admission details) as confirmed information.
- **Acceptance criteria:**
  1. Every such value in the data files is either confirmed by the college or a neutral placeholder.
  2. Every unconfirmed value is shown to visitors as a visible neutral placeholder (UX-009), not hidden and not replaced with invented content.
  3. Section 14 lists every outstanding TODO.

### 6.3 Deployment

#### NFR-005 — Deployment to Vercel
- **Priority:** Mandatory (A) — A-28. Platform by approved decision (D).
- **Description:** The website shall be deployed to Vercel and be publicly accessible.
- **Acceptance criteria:**
  1. The website is reachable at a public Vercel URL.
  2. The deployed version matches the submitted source code.

#### NFR-006 — Direct access to client-side routes
- **Priority:** Mandatory (D). Related: A-21, A-22, A-23, A-28 (routes must also work on the deployed site).
- **Description:** Opening or reloading any route URL directly on Vercel shall load the application and display the correct page, not a server error.
- **Expected behaviour:** Vercel is configured (for example with a rewrite rule in `vercel.json`) to serve `index.html` for all application routes.
- **Acceptance criteria:**
  1. Reloading `/curriculum`, `/news/<existing id>`, and an unknown URL on the deployed site shows the Curriculum page, the news item, and the 404 page respectively.

### 6.4 Accessibility

#### NFR-010 — Semantic HTML
- **Priority:** Mandatory (D)
- **Description:** Pages shall use semantic HTML elements.
- **Acceptance criteria:**
  1. Each page uses `header`, `nav`, and `main` landmarks, and a `footer` landmark when the footer (FR-004) is implemented.
  2. Each page has exactly one `h1`, and heading levels do not skip (for example `h2` is not followed directly by `h4`).
  3. Lists of items are marked up as lists. Buttons are `button` elements and navigation links are `a` elements.
  4. The document language is set to Russian (`<html lang="ru">`).

#### NFR-011 — Meaningful image alternative text
- **Priority:** Mandatory (D)
- **Description:** Every informative image shall have meaningful `alt` text. Purely decorative images shall have empty `alt=""` or be hidden from assistive technology.
- **Acceptance criteria:**
  1. No `img` element lacks an `alt` attribute.
  2. Teacher photos, project images, and informative technology icons have descriptive `alt` text.

#### NFR-012 — Keyboard navigation
- **Priority:** Mandatory (D)
- **Description:** All interactive elements shall be operable using the keyboard alone.
- **Acceptance criteria:**
  1. Using only `Tab`, `Shift+Tab`, `Enter`, `Space`, and `Escape`, a visitor can: navigate to every page, open and close the hamburger menu, expand and collapse FAQ items, switch roadmap years, change project filters, open news details, and fill in and submit the form.
  2. Focus order follows the visual order.
  3. No keyboard trap exists.

#### NFR-013 — Visible focus states
- **Priority:** Mandatory (D)
- **Description:** Every focusable element shall have a clearly visible focus indicator.
- **Acceptance criteria:**
  1. Focus outlines are never removed without a visible replacement.
  2. The focus indicator is visible on both light and coloured backgrounds.

#### NFR-014 — Form field labels
- **Priority:** Mandatory (D)
- **Description:** Every form field shall have an associated visible label (see FR-092).
- **Acceptance criteria:**
  1. Each input or textarea is associated with a `label` element through `for`/`id` or nesting.

#### NFR-015 — Colour contrast
- **Priority:** Recommended
- **Description:** Text should meet WCAG 2.1 AA contrast ratios (4.5:1 for normal text, 3:1 for large text and UI components).

#### NFR-016 — Reduced motion
- **Priority:** Recommended
- **Description:** Animations, if used, should be reduced or disabled when the visitor's system requests reduced motion (`prefers-reduced-motion`).

### 6.5 Performance and compatibility

#### NFR-020 — Image optimisation
- **Priority:** Recommended
- **Description:** Images should be appropriately sized and compressed. Images below the first screen should use `loading="lazy"`.

#### NFR-021 — Browser support
- **Priority:** Recommended
- **Description:** The website should work in the current versions of Chrome, Edge, Firefox, and Safari (desktop and mobile). [TODO: confirm whether the assignment requires specific browsers]

---

## 7. Page Specifications

All page text is in Russian. Route paths are in English.

| # | Page | Route | Purpose | Content blocks | Data source | Requirements |
|---|---|---|---|---|---|---|
| 1 | Home | `/` | First impression and entry point | Department name (`h1`); reasons to study; admission button; FAQ accordion | `site.json`, `reasons.json`, `faq.json` | FR-010 to FR-013 |
| 2 | About | `/about` | Explain the programme | What students study; study duration; graduate skills | `about.json` | FR-020 to FR-022 |
| 3 | Curriculum | `/curriculum` | Show subjects and the learning path | Subjects by year and semester; interactive roadmap (years 1–3) | `curriculum.json`, `roadmap.json` | FR-030, FR-031 |
| 4 | Technologies | `/technologies` | Show languages and tools | Technology cards (icon, name, purpose), optionally grouped | `technologies.json` | FR-040 |
| 5 | Teachers | `/teachers` | Introduce teaching staff | Teacher cards (placeholder photo, name, subject, bio) | `teachers.json` | FR-050 |
| 6 | Careers | `/careers` | Show graduate outcomes | Career paths; partner companies; internships | `careers.json` | FR-060 to FR-062 |
| 7 | Student Projects | `/projects` | Showcase student work | Category filter; project gallery | `projects.json` | FR-070, FR-071 |
| 8 | News and Events | `/news` | Department news and events | News and events list | `news.json` | FR-080 |
| 9 | News details | `/news/:id` | Full news or event item | Title, date, full content, back link; not-found state for unknown ids | `news.json` | FR-081 |
| 10 | Contacts | `/contacts` | Contact the department | Address; map area; question form | `contacts.json` | FR-090 to FR-094 |
| 11 | 404 | `*` | Handle unknown URLs | Not-found message; link to Home | none | FR-005 |

Every page includes the common header (FR-001, FR-003) and, if implemented, the footer (FR-004).

---

## 8. Navigation and Routing

### 8.1 Routing technology

- Routing shall use React Router. Mandatory (A) — A-21.
- Routes shall use browser history (clean URLs without `#`). Mandatory (D).
- Vercel shall be configured to serve `index.html` for all routes (NFR-006).

### 8.2 Route table

| Route | Page | Type |
|---|---|---|
| `/` | Home | Static |
| `/about` | About | Static |
| `/curriculum` | Curriculum (includes roadmap) | Static |
| `/technologies` | Technologies | Static |
| `/teachers` | Teachers | Static |
| `/careers` | Careers | Static |
| `/projects` | Student Projects | Static |
| `/news` | News and Events list | Static |
| `/news/:id` | News details | **Dynamic** (A-23) |
| `/contacts` | Contacts | Static |
| `*` | 404 Not Found | Catch-all (A-22) |

This gives 10 page routes plus the 404 route, which exceeds the minimum of 5 (A-21).

### 8.3 Navigation menu order (Russian labels)

1. Главная (`/`)
2. О направлении (`/about`)
3. Учебный план (`/curriculum`)
4. Технологии (`/technologies`)
5. Преподаватели (`/teachers`)
6. Карьера (`/careers`)
7. Проекты студентов (`/projects`)
8. Новости и события (`/news`)
9. Контакты (`/contacts`)

[TODO: confirm final Russian labels with the project team]

### 8.4 Navigation behaviour

- Navigation between routes shall not reload the whole page. Mandatory (D).
- Recommended: on route change, the window scrolls to the top and the mobile menu closes.

---

## 9. Data Requirements

### 9.1 General rules

#### DR-001 — Separate JSON data files
- **Priority:** Mandatory (A) — A-20. JSON format by approved decision (D).
- **Description:** All content data shall be stored in JSON files separate from components (for example in `src/data/`). Components receive this data through props or import it at page level. Content shall not be hard-coded inside reusable components.
- **Acceptance criteria:**
  1. Every list on the website (reasons, skills, subjects, roadmap, technologies, teachers, careers, partners, internships, projects, categories, news, FAQ) is loaded from a `.json` file.

#### DR-002 — Unique identifiers
- **Priority:** Mandatory (A) — A-19 (lists rendered with `map()` and `key`). The use of a stable `id` instead of an array index is Mandatory (D).
- **Description:** Every item rendered in a list shall have a `key`. Data items shall have a unique, stable `id` used as that key. Array indexes shall not be used as keys for data items.

#### DR-003 — TypeScript types for data
- **Priority:** Recommended
- **Description:** Each JSON file should have a matching TypeScript type or interface, so that data shape errors are caught by `npm run build`.

#### DR-004 — Marking placeholder data
- **Priority:** Mandatory (D)
- **Description:** Unconfirmed values in data files shall be neutral, visible placeholders (UX-009), for example the text «Информация уточняется», and shall be traceable to a TODO in Section 14. Provisional project categories shall be marked `"provisional": true` in the data file.

### 9.2 Data entities

**Priority:** Mandatory (D). The file names and fields below are a project-team design. The assignment only requires that data is stored separately (A-20). Field lists are the minimum required. All real values are [TODO: confirm with college].

| File | Entity | Required fields |
|---|---|---|
| `site.json` | Site info | `brand` ("Nexora"), `description` ("Software Engineering — Engineering College"), `departmentName`, `admissionPath` (`/contacts` until an official URL is provided) |
| `reasons.json` | Reason to study | `id`, `title`, `description` |
| `about.json` | About content | `whatStudentsStudy` (array of `{ id, title, description }`), `studyDuration` (string, placeholder until confirmed), `graduateSkills` (array of `{ id, title, description }`) |
| `curriculum.json` | Academic year | `id`, `year` (number), `semesters` (array of `{ id, number, subjects: [{ id, name, description? }] }`) |
| `roadmap.json` | Roadmap year | `id`, `year` (1, 2 or 3), `title`, `items` (array of `{ id, title, description }`) |
| `technologies.json` | Technology | `id`, `name`, `type` (`"language"` or `"tool"`), `icon` (path to a local image), `iconAlt`, `purpose` |
| `teachers.json` | Teacher | `id`, `name`, `subject`, `bio`, `photo` (path to a placeholder image), `photoAlt` |
| `careers.json` | Careers content | `paths` (array of `{ id, title, description }`), `partners` (array of `{ id, name, logo?, logoAlt? }`, empty until confirmed), `internships` (array of `{ id, title, description }`) |
| `projects.json` | Student project | `categories` (array of `{ id, name, provisional }`), `projects` (array of `{ id, title, description, categoryId, image, imageAlt }`) |
| `news.json` | News or event | `id` (URL-safe string), `title`, `date` (ISO 8601, `YYYY-MM-DD`), `summary`, `content`, `image?`, `imageAlt?` |
| `faq.json` | FAQ item | `id`, `question`, `answer` |
| `contacts.json` | Contacts | `address`, `phone?`, `email?`, `map` (`{ verified: boolean, embedUrl?: string, title: string }`) |

### 9.3 Images and icons

- Teacher photos shall be neutral placeholder images until real photos and publication consent are provided.
- Project images may be placeholders until real projects are provided.
- Technology icons should be stored locally (for example in `public/icons/`). Recommended: use only icons whose licence permits use on this website, and record the source.

### 9.4 Personal data

The website shall not collect, transmit, or store personal data. Form input stays in component state only (FR-094).

---

## 10. UI/UX Requirements

#### UX-001 — Consistent layout
- **Priority:** Mandatory (D)
- **Description:** All pages shall share the same header, content width, spacing scale, and typography, and the same footer when FR-004 is implemented.

#### UX-002 — Breakpoints
- **Priority:** Mandatory (A) — A-25
- **Description:** The layout shall adapt at defined breakpoints that cover 375 px (mobile), 768 px (tablet), and 1280 px+ (desktop). The hamburger menu (FR-003) is shown below the navigation breakpoint. [TODO: project team to fix the exact navigation breakpoint during design]

#### UX-003 — Responsive grids
- **Priority:** Mandatory (D). Related: A-25.
- **Description:** Card lists (reasons, technologies, teachers, projects, news) shall use grids that reduce their column count on smaller screens. At 375 px they shall show one column.

#### UX-004 — Interactive states
- **Priority:** Mandatory (D)
- **Description:** Buttons, links, filter options, roadmap year options, and FAQ questions shall have distinct hover (where applicable), focus (NFR-013), active, and selected states.

#### UX-005 — Form feedback
- **Priority:** Mandatory (D). Related: A-11, A-24.
- **Description:** Validation errors shall appear next to the related field, in a colour that differs from normal text together with a text message (not colour alone). The success message (FR-094) shall be clearly distinguishable from errors.

#### UX-006 — Empty and not-found states
- **Priority:** Mandatory (D)
- **Description:** An empty project category (FR-071), an unknown news id (FR-081), and the 404 page (FR-005) shall show a clear message and a way to continue.

#### UX-007 — Language and tone
- **Priority:** Mandatory (D)
- **Description:** All visible interface text shall be in Russian, clear and suitable for prospective students and parents. Technical terms (for example technology names) may remain in their original form.

#### UX-008 — Visual style
- **Priority:** Recommended
- **Description:** The visual design should be clean and modern. Reusing suitable elements from the stashed redesign (see Section 11.3) is allowed. Decorative emoji should not be used as icons.

#### UX-009 — Visible neutral placeholders
- **Priority:** Mandatory (D)
- **Description:** Wherever a real-world fact is not yet confirmed by the college, the website shall show a visible, neutral placeholder instead of invented content.
- **Expected behaviour:**
  - The standard placeholder text is «Информация уточняется».
  - Placeholder images (teacher photos, project images) are neutral graphics without real people, logos, or identifiable places, and their `alt` text states that they are placeholders.
  - Placeholders are styled as normal secondary text. They are not shown as errors.
- **Acceptance criteria:**
  1. Every field linked to an open item in Section 14.2 shows either confirmed content or a visible placeholder.
  2. No placeholder imitates real data (for example a made-up name, address, statistic, or company).

---

## 11. Technical Constraints

### 11.1 Mandatory technical requirements

| ID | Constraint | Priority | Source |
|---|---|---|---|
| TC-001 | The application shall be built with React and Vite. | Mandatory (A) | A-14 |
| TC-002 | The application code shall be written in TypeScript (`.tsx`/`.ts`). | Mandatory (D) | Decision 3 |
| TC-003 | The application shall contain at least 8 reusable custom components. | Mandatory (A) | A-15 |
| TC-004 | Components shall receive data through props. | Mandatory (A) | A-16 |
| TC-005 | `useState` shall be used in at least 3 places. | Mandatory (A) | A-17 |
| TC-006 | `useEffect` shall be used at least once. | Mandatory (A) | A-18 |
| TC-007 | Lists shall be rendered with `map()` and a unique `key` (DR-002). | Mandatory (A) | A-19 |
| TC-008 | Content data shall be stored separately in JSON files (DR-001). | Mandatory (A) + (D) | A-20, Decision 3 |
| TC-009 | Routing shall use React Router with at least 5 pages, a 404 page, and at least one dynamic route. | Mandatory (A) | A-21, A-22, A-23 |
| TC-010 | At least one form shall be validated (FR-093). | Mandatory (A) | A-24 |
| TC-011 | Styling shall use regular CSS (no CSS Modules, no Tailwind). | Mandatory (A) + (D) | A-27, Decision 5 |
| TC-012 | The website shall be deployed to Vercel. | Mandatory (A) + (D) | A-28, Decision 4 |
| TC-013 | The website shall have no backend, database, or server-side code. | Mandatory (D) | Section 13 |

### 11.2 Expected implementation (non-binding guidance)

These examples show how TC-003 to TC-006 can be met. They are not additional requirements.

- **Candidate reusable components (at least 8):** `Header`, `Footer`, `MobileMenu`, `PageHeader`, `Card` (or `TeacherCard`, `ProjectCard`, `TechnologyCard`, `NewsCard`), `FaqAccordion`, `CategoryFilter`, `RoadmapSelector`, `QuestionForm`, `FormField`, `MapArea`.
- **Candidate `useState` uses (at least 3):** hamburger menu open state; FAQ expanded items; selected roadmap year; selected project category; form values, errors, and success state.
- **Candidate `useEffect` uses (at least 1):** updating `document.title` per route (FR-006); closing the mobile menu and scrolling to the top on route change; closing the menu on `Escape`.

### 11.3 Current repository baseline and conflicts

| # | Finding | Impact | Resolution |
|---|---|---|---|
| 1 | The committed application (`src/App.tsx`) is a single landing page with in-page anchor links and no routing. | Meets only A-14 (React with Vite), A-19 (`map()` with `key`), and A-27 (CSS). A-25 and A-29 have not been verified. All other assignment items are not met. | Replace it with the routed multi-page site defined in this SRS. |
| 2 | An unfinished LMS-style redesign ("Nexora Campus": student dashboard, courses, assignments, grades-like progress) was created earlier. | Conflicts with the project purpose (a public department website, not an LMS). | Preserved in `git stash` as `stash@{0}` ("WIP: Nexora Campus LMS redesign"). LMS features are out of scope. Visual elements may be reused later. |
| 3 | React Router is not installed. | A-21 to A-23 cannot be met. | Add React Router during implementation. |
| 4 | No JSON data files exist. Content is hard-coded in `App.tsx`. | Does not meet A-20. | Move all content to JSON files (DR-001). |
| 5 | The project is TypeScript. | Allowed by decision 3 (React with Vite is still met). | Keep TypeScript and use JSON for data. |
| 6 | `src/main.ts`, `src/counter.ts`, and `src/assets/*` are unused Vite template files. | They are type-checked by `tsc`, but not part of the site. | Recommended: remove them during implementation, after confirmation. |
| 7 | No Vercel configuration exists. | Direct route access would fail on Vercel (NFR-006). | Add `vercel.json` with an SPA rewrite during implementation. |
| 8 | The original assignment PDF is not in the repository. | Traceability depends on the team's transcription. | See TODO-01. |

---

## 12. Acceptance Criteria

### 12.1 Overall acceptance

The project is accepted when all of the following are true:

1. Every **Mandatory (A)** and **Mandatory (D)** requirement in Sections 5, 6, 9, 10, and 11 meets its acceptance criteria.
2. Every assignment requirement in Table 12.2 is covered and verified.
3. `npm run build` completes without errors (NFR-003).
4. The deployed Vercel site works at 375 px, 768 px, and 1280 px widths (NFR-001) with no console errors (NFR-002).
5. No invented real-world fact is presented as confirmed (NFR-004), and all open TODOs are listed in Section 14.

### 12.2 Traceability matrix

The "Covered by" column lists only requirements whose core statement comes from the assignment item (tagged Mandatory (A) with that `A-##`). The "Related project decisions and recommendations" column lists requirements that support the item but are not required by the teacher.

| Assignment ID | Assignment requirement (as provided) | Covered by | Related project decisions (D) and recommendations (R) | Verification method |
|---|---|---|---|---|
| A-01 | Home — department name, reasons to study here, admission button | FR-010, FR-011, FR-012 | FR-012 target `/contacts` (D); UX-009 (D) | Manual check of `/` |
| A-02 | About — what students study, study duration, graduate skills | FR-020, FR-021, FR-022 | UX-009 (D) | Manual check of `/about` |
| A-03 | Curriculum — subjects organized by academic years or semesters | FR-030 | Year-and-semester structure in FR-030 (D) | Manual check of `/curriculum` |
| A-04 | Teachers — teacher cards with photo, name, subject, short biography | FR-050 | Placeholder photos and data in FR-050 (D); UX-009 (D) | Manual check of `/teachers` |
| A-05 | Careers — graduate career paths, partner companies, internships | FR-060, FR-061, FR-062 | UX-009 (D) | Manual check of `/careers` |
| A-06 | Student Projects — project gallery | FR-070 | UX-003 (D) | Manual check of `/projects` |
| A-07 | News and Events — news list and individual news details page | FR-080, FR-081 | Unknown-id state in FR-081 (D); NFR-006 (D) | Manual check of `/news` and `/news/:id` |
| A-08 | Contacts — address, map, question form | FR-090, FR-091, FR-092 | Map placeholder in FR-091 (D); UX-009 (D) | Manual check of `/contacts` |
| A-09 | Category filtering for projects or news | FR-071 | Applied to projects; provisional categories (D) | Functional test of project filter |
| A-10 | FAQ accordion | FR-013 | Placement on Home; several answers open at once (D) | Mouse and keyboard test on `/` |
| A-11 | Question form with field validation | FR-092, FR-093 | Fields and rules (D); FR-094 (D); UX-005 (D) | Functional tests from FR-093 and FR-094 |
| A-12 | Technologies page with languages and tools, icons, and short explanations of purpose | FR-040 | — | Manual check of `/technologies` |
| A-13 | Interactive learning roadmap: select year 1, 2, or 3 to see what is studied | FR-031 | Placement on Curriculum; Year 1 default (D) | Functional test on `/curriculum` |
| A-14 | React with Vite | TC-001 | TC-002 TypeScript (D) | Review of `package.json` and build |
| A-15 | At least 8 reusable custom components | TC-003 | Section 11.2 (non-binding guidance) | Code review: count components |
| A-16 | Props for passing data to components | TC-004 | — | Code review |
| A-17 | `useState` in at least 3 places | TC-005 | Section 11.2 (non-binding guidance) | Code review: search for `useState` |
| A-18 | `useEffect` at least once | TC-006 | FR-006 (R) | Code review: search for `useEffect` |
| A-19 | Lists rendered with `map()` and `key` | TC-007, DR-002 | Stable ids instead of indexes in DR-002 (D); NFR-007 (D) | Code review: lists use `map()` with `key` |
| A-20 | Data stored separately in JS or JSON files | TC-008, DR-001 | JSON format (D); Section 9.2 (D); DR-003 (R) | Review of `src/data/*.json` |
| A-21 | React Router with at least 5 pages | TC-009 | Section 8 route table and browser history (D); NFR-006 (D) | Review of route configuration |
| A-22 | A 404 page | FR-005, TC-009 | NFR-006 (D) | Open an unknown URL |
| A-23 | At least one dynamic route (for example `/news/:id`) | FR-081, TC-009 | NFR-006 (D) | Open `/news/<id>` |
| A-24 | At least one validated form | FR-093, TC-010 | UX-005 (D) | Functional tests from FR-093 |
| A-25 | Responsive layouts for 375 px, 768 px, 1280 px+ | NFR-001, UX-002 | UX-003 (D) | Browser device toolbar at each width |
| A-26 | Mobile hamburger menu | FR-003 | FR-001 (D); FR-002 (R) | Test at 375 px |
| A-27 | CSS, CSS Modules, or Tailwind | TC-011 | Regular CSS chosen (D) | Code review |
| A-28 | Deployment to Vercel, Netlify, or GitHub Pages | NFR-005, TC-012 | Vercel chosen (D); NFR-006 (D) | Open the public URL; reload deep links |
| A-29 | No red errors in the browser console | NFR-002 | — | Console check on all routes of the deployed site |

Requirements that do not appear in the "Covered by" column are not teacher requirements. They are project decisions (D) or recommendations (R): FR-001, FR-002, FR-004, FR-006, FR-094, NFR-003, NFR-004, NFR-006, NFR-007, NFR-010 to NFR-016, NFR-020, NFR-021, DR-003, DR-004, UX-001, UX-003 to UX-009, TC-002, and TC-013.


---

## 13. Out of Scope

The following are explicitly **not** part of this project:

1. Student accounts, teacher accounts, administrator accounts, and any login or registration.
2. Admin panel, content management system, or any in-browser content editing.
3. Grades, course enrollment, assignments, schedules, dashboards, or any other learning management system (LMS) features, including those in the stashed redesign.
4. Online admission applications or document uploads.
5. Backend services, databases, APIs, or server-side code.
6. Actually sending, delivering, or storing question-form submissions (email, database, third-party form services).
7. Search across the website.
8. Multiple languages. The website is Russian only.
9. Analytics, cookies, or tracking.
10. Publishing any real teacher, project, partner, or news information that has not been confirmed by the college.

---

## 14. Open Questions and TODOs

### 14.1 Project and documentation

| ID | Item | Owner |
|---|---|---|
| TODO-01 | Add the assignment PDF (or an exact copy of its text) to `docs/` and check this SRS against it word by word. | Project team |
| TODO-02 | Confirm the final Russian navigation labels (Section 8.3). | Project team |
| TODO-03 | Fix the exact navigation breakpoint for the hamburger menu (UX-002). | Project team |
| TODO-04 | Confirm whether the assignment requires specific browsers (NFR-021). | Project team |
| TODO-05 | Decide whether to remove the unused template files (`src/main.ts`, `src/counter.ts`, `src/assets/*`). | Project team |

### 14.2 Content to confirm with the college

| ID | Item | Related requirements |
|---|---|---|
| TODO-10 | [TODO: confirm with college] Exact official department name in Russian. | FR-010 |
| TODO-11 | [TODO: confirm with college] Reasons to study at the department. | FR-011 |
| TODO-12 | [TODO: confirm with college] Official admission URL (the button opens `/contacts` until then). | FR-012 |
| TODO-13 | [TODO: confirm with college] FAQ questions and answers. | FR-013 |
| TODO-14 | [TODO: confirm with college] Description of what students study. | FR-020 |
| TODO-15 | [TODO: confirm with college] Study duration. Do not claim the programme lasts exactly three years until confirmed. | FR-021, FR-031 |
| TODO-16 | [TODO: confirm with college] Graduate skills. | FR-022 |
| TODO-17 | [TODO: confirm with college] Curriculum: number of years and semesters, and the subjects in each. | FR-030 |
| TODO-18 | [TODO: confirm with college] Roadmap content for years 1, 2, and 3. | FR-031 |
| TODO-19 | [TODO: confirm with college] Programming languages and tools taught, with their purpose. | FR-040 |
| TODO-20 | [TODO: confirm with college] Teachers: names, subjects, biographies, photos, and publication consent. Placeholders are used until then. | FR-050 |
| TODO-21 | [TODO: confirm with college] Graduate career paths. | FR-060 |
| TODO-22 | [TODO: confirm with college] Partner companies and permission to show their names and logos. | FR-061 |
| TODO-23 | [TODO: confirm with college] Internship information. | FR-062 |
| TODO-24 | [TODO: confirm with college] Student projects, images, and permission to publish them. | FR-070 |
| TODO-25 | [TODO: confirm with college] Project categories (currently provisional). | FR-071 |
| TODO-26 | [TODO: confirm with college] News and events. | FR-080, FR-081 |
| TODO-27 | [TODO: confirm with college] Address, and phone and email if they should be shown. | FR-090 |
| TODO-28 | [TODO: confirm with college] Map location for the embedded map. | FR-091 |
| TODO-29 | [TODO: confirm with college] Final wording of the form success message. | FR-094 |
| TODO-30 | [TODO: confirm with college] Whether audiences other than prospective students and parents should be addressed. | Section 3 |

### 14.3 Resolved questions

| Question | Decision | Requirements |
|---|---|---|
| Should placeholders be visible to visitors? | Yes. Unconfirmed content shows visible neutral placeholders such as «Информация уточняется». | UX-009, NFR-004, DR-004 |
| Should provisional project categories be visible? | Yes, as filter options. They shall not be called official. A note such as «Категории предварительные» is recommended. | FR-071, DR-004 |
| May several FAQ answers be open at once? | Yes. | FR-013 |
