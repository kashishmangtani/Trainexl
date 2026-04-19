# Trenning — Design System v1.0

> **Product:** Trenning (trenning.app) — Enterprise Learning Management Platform
> **Design Canvas:** 1440 × 1024 px
> **Brand Typeface:** Silka
> **Last Updated:** March 2026

---

## 1. Brand Identity

**Logo:** Stylized "T" mark with angular arrow/cursor motif (indigo/purple). Placed top-left in all layouts at approximately 28×28 px.

**Brand Name Treatment:** "Trenning" — lowercase lettermark displayed beside the logo in navigation contexts. On sidebar-collapsed states, only the icon is shown.

---

## 2. Color System

### 2.1 Primary Palette

| Swatch Name   | Hex       | RGB             | Usage                                                      |
|---------------|-----------|-----------------|-------------------------------------------------------------|
| Blue Lotus    | `#6466E9` | 100, 102, 233   | Primary brand color. Sidebar background, active states, primary buttons, link highlights, selected tabs, project indicators |
| Light Indigo  | `#584CE1` | 88, 76, 225     | Deep variant. Hover/pressed states of primary elements, secondary sidebar tones, card overlays |
| Golden Glow   | `#FFE600` | 241, 225, 143   | Accent / attention. Sparkle icon on upgrade CTA, highlight badges, notification indicators |

### 2.2 Secondary Palette

| Swatch Name   | Hex       | RGB             | Usage                                                      |
|---------------|-----------|-----------------|-------------------------------------------------------------|
| DC Red        | `#DC4838` | 220, 72, 56     | Destructive actions, overdue/failed status dots, urgent priority flags |
| Algae Green   | `#64D990` | 100, 217, 144   | Success states, "Passed" status, completion indicators, checkmarks on upgrade card |
| Amber Orange  | `#F3B33E` | 243, 179, 62    | Warnings, "In Progress" status, calendar/date badges, star ratings |
| Cyan Blue     | `#57A9DC` | 87, 169, 220    | Informational accents, secondary badges, category tags |
| Magenta Pink  | `#CA48A5` | 202, 72, 165    | Decorative / content-type indicators, course category badges |
| Soft Pink     | `#66C1BC` | 102, 193, 188   | Decorative / teal-pink accent (subtle backgrounds, illustration palette) |

### 2.3 Neutral & Surface Palette

| Token                  | Hex / Value              | Usage                                                   |
|------------------------|--------------------------|---------------------------------------------------------|
| Background Primary     | `#FFFFFF`                | Page background, card surfaces, modal backgrounds       |
| Background Secondary   | `#F7F7F8` / `#F9F9FB`   | Page canvas behind cards, sidebar hover states          |
| Border Default         | `#E5E5EA` / `#EBEBF0`   | Card borders, divider lines, table row separators       |
| Border Subtle          | `#F0F0F5`               | Inner card section dividers                             |
| Text Primary           | `#1A1A2E` / `#111827`   | Headings, body copy, table content                      |
| Text Secondary         | `#6B7280` / `#71717A`   | Subtitles, meta text, timestamps, placeholders          |
| Text Tertiary          | `#9CA3AF`               | Disabled text, helper text                              |
| Text On-Primary        | `#FFFFFF`                | Text on Blue Lotus / primary backgrounds                |
| Sidebar Background     | `#FFFFFF`                | Left navigation panel                                   |
| Sidebar Icon Default   | `#9CA3AF`               | Inactive navigation icons                               |
| Sidebar Icon Active    | `#6466E9`               | Active navigation icon + optional background tint       |

### 2.4 Status Colors (Mapped from Reference Screens)

| Status        | Dot/Badge Color | Hex       |
|---------------|-----------------|-----------|
| Passed        | Green           | `#64D990` |
| Failed        | Red             | `#DC4838` |
| Overdue       | Orange          | `#F3B33E` |
| In Progress   | Blue            | `#6466E9` |
| Not Started   | Gray            | `#9CA3AF` |

### 2.5 Content-Type Color Coding

Quick-action buttons on the dashboard each carry a distinct icon-badge color:

| Content Type    | Badge Color | Hex Approx  |
|-----------------|-------------|-------------|
| Course          | Blue        | `#6466E9`   |
| Page            | Orange-Red  | `#DC4838`   |
| Assignment      | Teal-Green  | `#64D990`   |
| Quiz            | Indigo      | `#584CE1`   |
| Learning Path   | Magenta     | `#CA48A5`   |

---

## 3. Typography

### 3.1 Typeface

| Property     | Value                                  |
|-------------|----------------------------------------|
| Family       | **Silka** (geometric sans-serif)       |
| Fallback     | `'Silka', 'Inter', 'Helvetica Neue', Arial, sans-serif` |
| Weights Used | Regular (400), Medium (500), Semi-Bold (600), Bold (700) |

### 3.2 Type Scale

| Token            | Size   | Weight    | Line Height | Usage                                              |
|------------------|--------|-----------|-------------|----------------------------------------------------|
| Display          | 28–32px| Bold      | 1.2         | Page greetings ("Good morning, Ricky")             |
| Heading 1        | 20px   | Bold      | 1.3         | Section titles ("Learning Content", "Upgrade to PRO") |
| Heading 2        | 16px   | Semi-Bold | 1.4         | Card titles ("Most issued content", "Assignment")  |
| Heading 3        | 14px   | Semi-Bold | 1.4         | Sub-section labels, table headers ("Quiz title")   |
| Body Large       | 16px   | Regular   | 1.5         | Primary body text, card descriptions               |
| Body Default     | 14px   | Regular   | 1.5         | Standard body, sidebar nav items, table cells      |
| Body Small       | 12px   | Regular   | 1.5         | Meta text, timestamps ("Edited 2h ago"), badges    |
| Caption          | 12px   | Medium    | 1.4         | Labels, status text, filter chips                  |
| Button Label     | 14px   | Semi-Bold | 1.0         | Button text ("Grade Now", "Upgrade", "Upload")     |
| Tab Label        | 14px   | Medium    | 1.0         | Tab navigation ("Folder", "Page", "Course", etc.)  |
| Stat Number      | 32–40px| Bold      | 1.1         | Large stat displays ("16 Issues", "140", "80")     |

### 3.3 Typography Rules

- **Greeting headers** use Display size with a waving-hand emoji inline.
- **Stat numbers** inside cards use oversized bold (32–40px) paired with a smaller unit label.
- **Sidebar items** use Body Default (14px) Medium weight when active, Regular when inactive.
- **Links** use primary Blue Lotus color (`#6466E9`) with no underline by default; underline on hover.
- **Truncation:** Card titles truncate with `…` after 2 lines. Table cell text truncates after 1 line.

---

## 4. Grid & Layout System

### 4.1 Canvas

| Property          | Value        |
|-------------------|-------------|
| Design Width      | 1440 px     |
| Design Height     | 1024 px (min-height, scrollable) |
| Unit              | px          |

### 4.2 Structural Zones

```
┌──────────────────────────────────────────────────────────────────┐
│                        Browser Chrome                            │
├────────┬─────────────────────────────────────────────────────────┤
│        │  Title Bar (84 px height)                               │
│  Nav   ├─────────────────────────────────────────────────────────┤
│  Bar   │  Top Navigation / Tabs (42 px height)                   │
│        ├─────────────────────────────────────────────────────────┤
│ 405 px │                                                         │
│ (max)  │              Body Container                             │
│  60 px │         (12-column grid content)                        │
│ (coll) │                                                         │
│        │                                                         │
└────────┴─────────────────────────────────────────────────────────┘
```

### 4.3 Navigation Bar (Left Sidebar)

| Property               | Value                              |
|------------------------|------------------------------------|
| Expanded Width         | ~240 px (with labels visible)      |
| Collapsed Width        | 60 px (icon-only mode)             |
| Max Width (spec)       | 405 px (includes secondary panel when open) |
| Background             | `#FFFFFF`                          |
| Border Right           | 1px solid `#E5E5EA`               |
| Icon Size              | 20–24 px                           |
| Item Padding           | 12px vertical, 16px horizontal     |
| Active Indicator       | Blue Lotus `#6466E9` icon tint + light purple background pill |
| Collapse Toggle        | Double-chevron icon at top-right of sidebar |

**Sidebar Sections (from R2 — Learning Content screen):**
1. **Navigation Group:** Recents, Shared Content, Archived, Templates
2. **Favorites Group:** Collapsible, shows bookmarked items with colored dot indicators
3. **Projects Group:** Collapsible, shows project names with team avatar + badge

**Sidebar Icon Navigation (from R1 — Dashboard screen, collapsed mode):**
Home, Chat/Messages, Calendar, Clipboard/Content, Documents, Users/Team, Globe/Community, Settings — plus bottom-anchored FAB actions (Create +, Lightning/AI, Link, Settings) and user avatar.

### 4.4 Body Grid

| Property       | Value       |
|----------------|-------------|
| Columns        | 12          |
| Gutter         | 24 px       |
| Margin (sides) | 44 px       |
| Column Width   | Fluid (equal fractions of remaining space) |

### 4.5 Vertical Spacing

| Token         | Value   | Usage                                          |
|---------------|---------|------------------------------------------------|
| Title Bar     | 84 px   | Top bar with page title, breadcrumbs, actions  |
| Top Nav       | 42 px   | Secondary tab navigation row                   |
| Section Gap   | 24 px   | Between card rows / major sections             |
| Card Gap      | 24 px   | Horizontal gap between cards in a row          |
| Inner Padding | 20–24 px| Padding inside cards                           |
| Row Gap       | 16 px   | Between items inside a card list               |

---

## 5. Component Library

### 5.1 Cards

#### Stat Card (e.g., "Most issued content", "Assignment")

| Property         | Value                                    |
|------------------|------------------------------------------|
| Background       | `#FFFFFF`                                |
| Border           | 1px solid `#E5E5EA`                     |
| Border Radius    | 12 px                                    |
| Padding          | 20–24 px                                |
| Shadow           | `0 1px 3px rgba(0,0,0,0.06)`           |
| Min Height       | ~160 px                                  |
| Header           | Title (16px Semi-Bold) + info icon (ℹ️) + optional time filter ("This Week") |
| Content          | Stat number (bold 32–40px) + supporting text/chart |
| Footer           | Text link with chevron ("See all issued contents →") |

#### Content Card (e.g., Learning Path cards in R2)

| Property            | Value                                  |
|---------------------|----------------------------------------|
| Background          | `#FFFFFF`                              |
| Border              | 1px solid `#E5E5EA`                   |
| Border Radius       | 12 px                                  |
| Image Area          | Top section, ~180 px height, fills card width, 12px top border-radius |
| Badge (top-left)    | Pill with count + icon ("21 Assigned ✓"), colored background |
| Title               | 16px Semi-Bold, max 2 lines, truncate with ellipsis |
| Tags                | Row of gray pills ("UI/UX", "Not Urgent") |
| Footer              | "Edited 2h ago · Completed: [progress ring] 50%", with user-assign icon + more-menu (⋯) |
| Progress Ring       | 20px diameter, colored stroke matching completion % |
| Card Hover          | Subtle elevation increase, border color darken |

#### Upgrade / CTA Card

| Property         | Value                                    |
|------------------|------------------------------------------|
| Background       | `#FFF9E6` (warm yellow tint) transitioning to white |
| Border           | 1px solid `#F3B33E` (amber border)     |
| Border Radius    | 12 px                                    |
| Padding          | 24 px                                    |
| Heading          | "Upgrade to PRO" — 20px Bold            |
| Price            | "$140 /month" — 28px Bold + 14px Regular |
| Feature List     | Green checkmarks (`#64D990`) + 14px Regular text |
| CTA Button       | Full-width, Golden Glow background, bold text, lightning icon |

### 5.2 Buttons

#### Primary Button

| Property         | Value                                    |
|------------------|------------------------------------------|
| Background       | `#6466E9` (Blue Lotus)                  |
| Text Color       | `#FFFFFF`                                |
| Font             | 14px Semi-Bold                           |
| Padding          | 10px 20px                                |
| Border Radius    | 8 px                                     |
| Height           | 40 px                                    |
| Hover            | Darken to `#584CE1`                     |
| Active           | Scale 0.98                               |
| Icon Position    | Left of text, 8px gap (e.g., "+ New Content") |

#### Secondary / Outline Button

| Property         | Value                                    |
|------------------|------------------------------------------|
| Background       | `#FFFFFF`                                |
| Border           | 1px solid `#E5E5EA`                     |
| Text Color       | `#1A1A2E`                                |
| Font             | 14px Medium                              |
| Padding          | 10px 20px                                |
| Border Radius    | 8 px                                     |
| Height           | 40 px                                    |
| Hover            | Background `#F7F7F8`, border darken     |
| Example          | "Upload" button in R2                    |

#### Action Button (Grade Now)

| Property         | Value                                    |
|------------------|------------------------------------------|
| Background       | `#FFFFFF`                                |
| Border           | 1px solid `#1A1A2E`                     |
| Text Color       | `#1A1A2E`                                |
| Font             | 13px Semi-Bold                           |
| Padding          | 8px 16px                                 |
| Border Radius    | 8 px                                     |
| Height           | 36 px                                    |
| Hover            | Background `#1A1A2E`, text `#FFFFFF`    |

#### CTA / Upgrade Button

| Property         | Value                                    |
|------------------|------------------------------------------|
| Background       | `#DC4838` (red) or `#FFE600` (golden)   |
| Text Color       | `#FFFFFF` or `#1A1A2E`                   |
| Font             | 14px Bold                                |
| Padding          | 12px 24px                                |
| Border Radius    | 8 px                                     |
| Full Width       | Yes (within card)                        |
| Icon             | Lightning bolt ⚡ left of text           |

#### Quick-Action Chip Buttons (Dashboard)

| Property         | Value                                    |
|------------------|------------------------------------------|
| Background       | `#FFFFFF`                                |
| Border           | 1px solid `#E5E5EA`                     |
| Border Radius    | 10 px                                    |
| Padding          | 8px 16px                                 |
| Height           | 40 px                                    |
| Layout           | [Color icon] [Label] [+ icon]           |
| Icon             | 20px, filled, content-type color-coded   |
| Text             | 14px Medium, `#1A1A2E`                  |
| "+" Sign         | 14px, `#6B7280`                          |
| Hover            | Light fill matching icon color at ~8% opacity |

### 5.3 Navigation Tabs

#### Top Tab Bar (R2 — "Folder | Page | Course | Quiz | Assignment | Learning Path | Wiki")

| Property            | Value                                  |
|---------------------|----------------------------------------|
| Height              | 42 px                                  |
| Background          | Transparent (inherits page background) |
| Tab Font            | 14px Medium                            |
| Tab Color Default   | `#6B7280`                              |
| Tab Color Active    | `#1A1A2E`                              |
| Active Indicator    | 2px bottom border, `#6466E9`          |
| Tab Padding         | 0 16px                                 |
| Tab Gap             | 0 (flush, separated by padding)       |
| Hover               | Text color darkens to `#1A1A2E`       |

### 5.4 Filter Chips / Tags

#### Active Filter Chip

| Property         | Value                                    |
|------------------|------------------------------------------|
| Background       | `#EEF0FF` (light indigo tint)           |
| Border           | 1px solid `#6466E9`                     |
| Border Radius    | 20 px (full pill)                        |
| Padding          | 6px 12px                                 |
| Text             | 12–13px Medium, `#6466E9`              |
| Close Icon       | "×" at right, 12px                      |

#### Tag Pill (on content cards)

| Property         | Value                                    |
|------------------|------------------------------------------|
| Background       | `#F3F4F6`                                |
| Border           | None                                     |
| Border Radius    | 6 px                                     |
| Padding          | 4px 8px                                  |
| Text             | 12px Regular, `#6B7280`                 |

### 5.5 Tables

#### Data Table (Ungraded Quiz)

| Property             | Value                                  |
|----------------------|----------------------------------------|
| Background           | `#FFFFFF` (within parent card)        |
| Header Row BG        | `#F9FAFB`                              |
| Header Font          | 13px Semi-Bold, `#6B7280`            |
| Row Height           | 56 px                                  |
| Row Border           | 1px solid `#F0F0F5` bottom            |
| Cell Font            | 14px Regular, `#1A1A2E`              |
| Row Number           | 14px Regular, `#9CA3AF`              |
| Row Hover            | Background `#F9FAFB`                  |
| Columns Example      | [#] [Quiz title] [Questions] [Learner] [Action] |
| Learner Cell         | Avatar (32px) + Name                   |
| Action Cell          | "Grade Now" button right-aligned       |

### 5.6 Charts & Data Visualization

#### Donut Chart (Learning Content)

| Property          | Value                                   |
|-------------------|-----------------------------------------|
| Outer Diameter    | ~140 px                                  |
| Inner Diameter    | ~90 px (thick ring)                      |
| Center Label      | "Contents" caption + "140" stat number   |
| Segments          | 5 colored arcs matching status colors    |
| Legend             | Right-aligned, vertical list: [dot] [label] [percentage] |
| Legend Dot         | 8px circle, matching segment color       |
| Legend Font        | 13px Regular                             |

#### Mini Sparkline (Most Issued Content Card)

| Property         | Value                                    |
|------------------|------------------------------------------|
| Type             | Area/line chart, ~80 × 40 px            |
| Stroke           | `#64D990` (green)                       |
| Fill             | Green gradient, 20% → 0% opacity        |
| Data Points      | ~5–7 points showing trend               |

#### Progress Bar (Assignment Card)

| Property         | Value                                    |
|------------------|------------------------------------------|
| Track Background | `#E5E5EA`                                |
| Fill Color       | Gradient from `#6466E9` → `#64D990`    |
| Height           | 8 px                                     |
| Border Radius    | 4 px (full round)                        |
| Label Above      | "80 submitted" (bold) + "100 remaining"  |
| Label Below      | "40 Assignment"                          |

#### Circular Progress Ring (Content Cards)

| Property         | Value                                    |
|------------------|------------------------------------------|
| Diameter         | 20 px                                    |
| Stroke Width     | 3 px                                     |
| Track            | `#E5E5EA`                                |
| Fill             | `#64D990` (green) proportional to %     |
| Label            | "50%" next to ring, 12px Regular        |

### 5.7 Avatars

| Variant        | Size   | Shape          | Usage                               |
|----------------|--------|----------------|--------------------------------------|
| User Avatar    | 40 px  | Circle         | Top Learner list, table rows         |
| Small Avatar   | 32 px  | Circle         | Table cells, inline mentions         |
| Team Stack     | 28 px  | Circle, overlapping (-8px) | Workspace header ("Fikri Studio") |
| Initials       | 32 px  | Circle, colored BG | When no photo available (e.g., "AI" in blue) |
| Sidebar Avatar | 32 px  | Circle         | Bottom of sidebar, current user      |

### 5.8 To-Do List / Checklist

| Property          | Value                                   |
|-------------------|-----------------------------------------|
| Container         | Card with standard card styling         |
| Header            | "To Do List" + info icon                |
| Add Row           | "+ Add new task to do…" placeholder, 14px Regular `#9CA3AF` |
| Item Layout       | [Circle checkbox] [Content block]       |
| Checkbox          | 20px outlined circle, `#E5E5EA` border |
| Checkbox Complete | Filled with `#6466E9`, white checkmark  |
| Title             | 14px Medium, `#1A1A2E`                 |
| Description       | 13px Regular, `#6B7280`                |
| Priority Flag     | 🚩 inline icon, colored                |
| Due Date Badge    | Pill: colored background + white text ("Tomorrow" in red, "Today" in green) |
| Item Spacing      | 16px between items                      |

### 5.9 Leaderboard / Ranked List

| Property         | Value                                    |
|------------------|------------------------------------------|
| Rank Number      | `#1`, `#2`, `#3` — 14px Bold, `#6B7280`|
| Avatar           | 40px circle                              |
| Name             | 14px Semi-Bold, `#1A1A2E`              |
| Subtitle         | 12px Regular, `#6B7280` (role/title)    |
| Points           | Right-aligned, "100pts" with trophy/gem icon |
| Points Icon      | Small red gem icon, ~14 px               |
| Row Spacing      | 16 px                                    |
| Footer Link      | "View all →" in Blue Lotus              |

### 5.10 Sidebar Promo Card (AI Upsell)

| Property         | Value                                    |
|------------------|------------------------------------------|
| Position         | Bottom of left sidebar                   |
| Background       | `#F7F7F8`                                |
| Border Radius    | 12 px                                    |
| Padding          | 16 px                                    |
| Icon             | 40px illustration/logo                   |
| Heading          | 14px Semi-Bold ("Get Trenning AI")      |
| Body             | 12px Regular, `#6B7280`                 |
| CTA              | Small outline button "Try it now →"      |

### 5.11 FAB / Floating Action Buttons

| Property         | Value                                    |
|------------------|------------------------------------------|
| Position         | Bottom-left of sidebar, vertically stacked |
| Size             | 40 px circle                             |
| Primary FAB      | `#6466E9` background, white "+" icon    |
| Secondary FABs   | White background, colored icons (green lightning, blue link, gray gear) |
| Shadow           | `0 2px 8px rgba(0,0,0,0.12)`           |
| Spacing           | 8 px between stacked FABs              |

### 5.12 Help / Support Widget

| Property         | Value                                    |
|------------------|------------------------------------------|
| Position         | Fixed bottom-right, 24px from edges     |
| Size             | 48 px circle                             |
| Background       | `#1A1A2E` (dark)                        |
| Icon             | White "?" mark                           |
| Shadow           | `0 4px 12px rgba(0,0,0,0.15)`          |
| Hover            | Scale 1.05                               |

### 5.13 Search Bar

| Property         | Value                                    |
|------------------|------------------------------------------|
| Height           | 40 px                                    |
| Background       | `#FFFFFF`                                |
| Border           | 1px solid `#E5E5EA`                     |
| Border Radius    | 8 px                                     |
| Icon             | Search (magnifying glass), 16px, `#9CA3AF`, left-aligned |
| Placeholder      | "Search…" — 14px Regular `#9CA3AF`     |
| Padding          | 10px 12px 10px 36px (icon offset)       |

### 5.14 View Toggle (Grid / List)

| Property         | Value                                    |
|------------------|------------------------------------------|
| Container        | 2-button group, joined                   |
| Size             | 36 × 36 px per button                   |
| Border           | 1px solid `#E5E5EA`                     |
| Border Radius    | 8px outer, 0 inner joins                |
| Active State     | Background `#F3F4F6`, icon `#1A1A2E`   |
| Inactive State   | Background `#FFFFFF`, icon `#9CA3AF`    |
| Icons            | Grid (4-square) / List (3-line)          |

### 5.15 Sort Dropdown

| Property         | Value                                    |
|------------------|------------------------------------------|
| Trigger          | Text link "Date Created" + sort icon     |
| Font             | 14px Medium, `#1A1A2E`                 |
| Icon             | Arrow-sort, 16px, `#6B7280`            |
| Hover            | Underline                                |

### 5.16 Badge / Assigned Counter

| Property         | Value                                    |
|------------------|------------------------------------------|
| Position         | Top-left of content card image          |
| Background       | Semi-transparent dark (`rgba(0,0,0,0.5)`) or colored |
| Border Radius    | 6 px                                     |
| Padding          | 4px 8px                                  |
| Text             | 12px Semi-Bold, `#FFFFFF`               |
| Icon             | Small check circle, 12px                 |
| Variants         | Green BG for high count, blue for medium, purple for lower |

---

## 6. Iconography

### 6.1 Icon System

| Property         | Value                                    |
|------------------|------------------------------------------|
| Style            | Outlined (default), Filled (active/sidebar selected states) |
| Base Size        | 20 px (sidebar, inline), 24 px (actions)|
| Stroke Width     | 1.5–2 px                                 |
| Color Default    | `#9CA3AF`                                |
| Color Active     | `#6466E9`                                |
| Color On-Dark    | `#FFFFFF`                                |

### 6.2 Icon Inventory (from reference screens)

**Sidebar Navigation:** Home, Chat/Message, Calendar/Schedule, Clipboard/Content, Document/Notes, Users/Team, Globe/Discover, Target/Goals, Settings/Gear

**Content Actions:** Plus/Add, Upload (arrow-up), Search, Filter, More (⋯ three-dot), External Link (arrow-top-right), Chevron (right/down), Close (×)

**Content Types:** Course (book), Page (document), Quiz (question-square), Assignment (clipboard-check), Learning Path (route/path), Wiki (globe-book), Folder (folder)

**Status/Feedback:** Info (ℹ️ circle), Checkmark (✓), Flag (🚩), Star/Gem (points), Lightning (⚡ upgrade/AI), Trophy

---

## 7. Spacing & Sizing Tokens

| Token          | Value  | Usage                                           |
|----------------|--------|-------------------------------------------------|
| `space-2`      | 4 px   | Tight inner gaps (icon-to-text in tiny badges)  |
| `space-4`      | 8 px   | Between stacked FABs, small internal gaps       |
| `space-6`      | 12 px  | Sidebar item vertical padding, chip padding     |
| `space-8`      | 16 px  | Between list items, card internal row gaps       |
| `space-10`     | 20 px  | Card padding (compact)                           |
| `space-12`     | 24 px  | Card padding (default), grid gutter, section gap |
| `space-16`     | 32 px  | Between major page sections                      |
| `space-20`     | 40 px  | Top-of-page margin (below title bar)            |
| `space-24`     | 44 px  | Grid margin (left/right of body container)       |

---

## 8. Border Radius Tokens

| Token          | Value  | Usage                                           |
|----------------|--------|-------------------------------------------------|
| `radius-sm`    | 4 px   | Progress bars, mini elements                     |
| `radius-md`    | 6 px   | Tag pills, small badges                         |
| `radius-lg`    | 8 px   | Buttons, inputs, search bar, view toggles       |
| `radius-xl`    | 12 px  | Cards, modals, sidebar promo card, dropdowns    |
| `radius-2xl`   | 16 px  | Large cards, hero sections                       |
| `radius-full`  | 9999 px| Avatars, filter chips, circular FABs, dots       |

---

## 9. Elevation / Shadow Tokens

| Token          | Value                                  | Usage                         |
|----------------|----------------------------------------|-------------------------------|
| `shadow-sm`    | `0 1px 2px rgba(0,0,0,0.04)`         | Subtle card resting state     |
| `shadow-md`    | `0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)` | Default cards |
| `shadow-lg`    | `0 4px 12px rgba(0,0,0,0.08)`        | Elevated cards, dropdowns     |
| `shadow-xl`    | `0 8px 24px rgba(0,0,0,0.12)`        | Modals, popovers              |
| `shadow-fab`   | `0 2px 8px rgba(0,0,0,0.12)`         | Floating action buttons       |
| `shadow-help`  | `0 4px 12px rgba(0,0,0,0.15)`        | Help widget                   |

---

## 10. Motion & Animation

| Property               | Value                           | Usage                         |
|------------------------|---------------------------------|-------------------------------|
| Transition Default     | `150ms ease`                   | Button hover, color changes   |
| Transition Smooth      | `200ms ease-in-out`            | Sidebar expand/collapse       |
| Transition Slow        | `300ms ease-in-out`            | Card enter, modal open        |
| Hover Scale (buttons)  | `transform: scale(0.98)`       | Button press feedback         |
| Hover Scale (FAB)      | `transform: scale(1.05)`       | FAB hover                     |
| Sidebar Collapse       | Width transition `200ms ease`  | Nav bar width change          |
| Progress Bar Fill      | `width transition 500ms ease`  | Loading/progress animations   |
| Donut Chart Draw       | `stroke-dashoffset` animation  | Chart segment reveal          |

---

## 11. Responsive Behavior Notes

| Breakpoint     | Sidebar Behavior          | Grid Columns | Notes                        |
|----------------|---------------------------|-------------|-------------------------------|
| ≥ 1440 px      | Expanded (240px)          | 12          | Full design spec              |
| 1024–1439 px   | Collapsed (60px)          | 12          | More body space               |
| 768–1023 px    | Hidden (overlay on toggle)| 8           | Tablet layout                 |
| < 768 px       | Hidden (hamburger menu)   | 4           | Mobile stacked layout         |

---

## 12. Page Layout Templates

### 12.1 Dashboard Layout (R1)

```
┌────────┬────────────────────────────────────┬──────────────┐
│Sidebar │  Greeting Header (full width)       │              │
│ (icon  ├──────────────┬─────────────────────┤  To-Do List  │
│  mode) │  Stat Card 1 │  Stat Card 2        │  Card        │
│        ├──────────────┴─────────────────────┤              │
│        │  Quick Action Chips Row             │              │
│        ├──────────────┬─────────────────────┤──────────────┤
│        │  Donut Chart │  Leaderboard        │  Upgrade     │
│        │  Card        │  Card               │  CTA Card    │
│        ├──────────────┴─────────────────────┤              │
│        │  Table Card (Ungraded Quiz)         │              │
└────────┴─────────────────────────────────────┴──────────────┘
```

**Grid allocation:** Main content = ~8 columns, Right sidebar cards = ~4 columns.

### 12.2 Content Browse Layout (R2)

```
┌────────┬──────────────────────────────────────────────────┐
│Sidebar │  Title Bar: Workspace name + avatars + actions   │
│(expand)├──────────────────────────────────────────────────┤
│Recents │  Tab Navigation Row                              │
│Shared  ├──────────────────────────────────────────────────┤
│Archive │  Filter Row: Chips + Add Filter + Sort + View    │
│Templat ├──────────────────────────────────────────────────┤
│────────│  Content Count + Search                          │
│Favorit ├─────────┬──────────┬─────────────────────────────┤
│────────│  Card 1 │  Card 2  │  Card 3                     │
│Project │         │          │                              │
│────────│         │          │                              │
│AI Promo├─────────┴──────────┴─────────────────────────────┤
└────────┴──────────────────────────────────────────────────┘
```

**Grid allocation:** Sidebar = ~3 columns, Content area = ~9 columns. Cards in a 3-per-row grid within the content area.

---

## 13. Accessibility Notes

| Concern              | Guideline                                              |
|----------------------|--------------------------------------------------------|
| Color Contrast       | All text meets WCAG 2.1 AA (4.5:1 for body, 3:1 for large text). Golden Glow `#FFE600` on white fails — use only on dark backgrounds or as decorative element. |
| Focus Indicators     | 2px outline in `#6466E9` with 2px offset on all interactive elements |
| Touch Targets        | Minimum 44 × 44 px for all clickable elements (mobile) |
| Icon + Text          | Sidebar icons always paired with tooltip on collapsed state |
| Status Communication | Never rely on color alone — pair status dots with text labels and percentages |
| Motion Preference    | Respect `prefers-reduced-motion` — disable chart animations and transitions |

---

## 14. CSS Custom Properties (Implementation Reference)

```css
:root {
  /* Primary */
  --color-primary:         #6466E9;
  --color-primary-dark:    #584CE1;
  --color-primary-light:   #EEF0FF;

  /* Secondary */
  --color-red:             #DC4838;
  --color-green:           #64D990;
  --color-amber:           #F3B33E;
  --color-cyan:            #57A9DC;
  --color-magenta:         #CA48A5;
  --color-yellow:          #FFE600;
  --color-teal-pink:       #66C1BC;

  /* Neutrals */
  --color-bg-primary:      #FFFFFF;
  --color-bg-secondary:    #F7F7F8;
  --color-bg-tertiary:     #F3F4F6;
  --color-border:          #E5E5EA;
  --color-border-subtle:   #F0F0F5;
  --color-text-primary:    #1A1A2E;
  --color-text-secondary:  #6B7280;
  --color-text-tertiary:   #9CA3AF;
  --color-text-on-primary: #FFFFFF;

  /* Typography */
  --font-family:           'Silka', 'Inter', 'Helvetica Neue', Arial, sans-serif;
  --font-size-xs:          12px;
  --font-size-sm:          13px;
  --font-size-base:        14px;
  --font-size-lg:          16px;
  --font-size-xl:          20px;
  --font-size-2xl:         28px;
  --font-size-3xl:         32px;
  --font-size-stat:        40px;
  --font-weight-regular:   400;
  --font-weight-medium:    500;
  --font-weight-semibold:  600;
  --font-weight-bold:      700;
  --line-height-tight:     1.2;
  --line-height-snug:      1.3;
  --line-height-normal:    1.4;
  --line-height-relaxed:   1.5;

  /* Spacing */
  --space-1:   4px;
  --space-2:   8px;
  --space-3:   12px;
  --space-4:   16px;
  --space-5:   20px;
  --space-6:   24px;
  --space-8:   32px;
  --space-10:  40px;
  --space-11:  44px;

  /* Radii */
  --radius-sm:    4px;
  --radius-md:    6px;
  --radius-lg:    8px;
  --radius-xl:    12px;
  --radius-2xl:   16px;
  --radius-full:  9999px;

  /* Shadows */
  --shadow-sm:  0 1px 2px rgba(0,0,0,0.04);
  --shadow-md:  0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04);
  --shadow-lg:  0 4px 12px rgba(0,0,0,0.08);
  --shadow-xl:  0 8px 24px rgba(0,0,0,0.12);

  /* Layout */
  --sidebar-width:          240px;
  --sidebar-collapsed:      60px;
  --sidebar-max:            405px;
  --grid-columns:           12;
  --grid-gutter:            24px;
  --grid-margin:            44px;
  --titlebar-height:        84px;
  --topnav-height:          42px;

  /* Motion */
  --transition-fast:    150ms ease;
  --transition-default: 200ms ease-in-out;
  --transition-slow:    300ms ease-in-out;
}
```

---

*End of Design System — Trenning v1.0*
