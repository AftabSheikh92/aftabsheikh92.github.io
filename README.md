# aftabsheikh92.github.io

[Portfolio](https://aftabsheikh92.github.io/) · [Resume](https://aftabsheikh92.github.io/resume/) · [Admin preview](https://aftabsheikh92.github.io/admin/)

The site runs directly on GitHub Pages. To test locally, run `python3 -m http.server 8765 --bind 127.0.0.1` from this directory and open [localhost](http://127.0.0.1:8765/).

## Updates

Edit the homepage introduction, status and project descriptions in `portfolio.json`. The project list, education and training are in `data.js`. Keep the resume page, PDF and assistant answers in sync when facts change. The profile links to the resume page. A second copy of the PDF keeps earlier bookmarks working.

## Assistant

The assistant ranks example questions locally and uses curated answers from `answers.js`. Speech recognition and playback depend on browser support. The browser may use a speech service when a visitor chooses the microphone.

## Admin preview

Use the five-digit preview PIN shown on the keypad. Scan the QR with Aftab Authenticator on Android, unlock the phone, then enter the six-digit code before the 60-second timer expires. Alternatively, expand **Simulate Companion App** to test approval, rejection and expiry. The one-tap tab simulates a matching code.

This is a public demonstration. The PIN, QR, simulator, and browser session do not prove ownership. No private data, push service, Firestore inbox or write credentials are connected. The Projects editor saves a draft in this tab. To publish, review the exported JSON in GitHub's editor and commit with repository write access. Sign out to clear the draft.

Fonts, icons and the QR encoder are served locally. See [third-party notices](assets/THIRD-PARTY.txt).


<!-- GITDIAGRAM:START -->
## 🏗️ Architecture

```mermaid
flowchart TD

subgraph group_portfolio_page["Portfolio page"]
  node_portfolio_landing["Portfolio landing<br/>[main.js]"]
  node_portfolio_data_and_content["Portfolio data and content<br/>[data.js]"]
  node_sky_background["Sky background<br/>[sky.js]"]
  node_theme_controls["Theme controls<br/>[theme.js]"]
end

subgraph group_assistant["Assistant"]
  node_portfolio_assistant["Portfolio assistant<br/>[assistant.js]"]
  node_curated_answers["Curated answers<br/>[answers.js]"]
end

subgraph group_resume["Resume"]
  node_resume_view["Resume view<br/>[resume.js]"]
end

subgraph group_admin_preview["Admin preview"]
  node_preview_login["Preview login<br/>[login.js]"]
  node_preview_session["Preview session<br/>[session.js]"]
  node_preview_dashboard["Preview dashboard<br/>[dashboard.js]"]
end

node_visitor(("Visitor"))
node_browser_storage[("Browser storage")]

node_visitor -->|"opens portfolio"| node_portfolio_landing
node_portfolio_landing -->|"loads content"| node_portfolio_data_and_content
node_portfolio_landing -.->|"draws background"| node_sky_background
node_portfolio_landing -.->|"applies theme"| node_theme_controls
node_visitor -->|"asks questions"| node_portfolio_assistant
node_portfolio_assistant -->|"matches curated answers"| node_curated_answers
node_portfolio_assistant -->|"stores chat state"| node_browser_storage
node_visitor -->|"views resume"| node_resume_view
node_visitor -->|"enters preview PIN"| node_preview_login
node_preview_login -->|"validates preview"| node_preview_session
node_preview_login -->|"stores preview state"| node_portfolio_data_and_content
node_preview_session -->|"stores session"| node_browser_storage
node_visitor -->|"opens dashboard"| node_preview_dashboard
node_preview_dashboard -->|"checks session"| node_preview_session
node_preview_dashboard -->|"reads portfolio data"| node_portfolio_data_and_content

click node_portfolio_landing "https://github.com/AftabSheikh92/aftabsheikh92.github.io/blob/main/main.js"
click node_portfolio_data_and_content "https://github.com/AftabSheikh92/aftabsheikh92.github.io/blob/main/data.js"
click node_sky_background "https://github.com/AftabSheikh92/aftabsheikh92.github.io/blob/main/sky.js"
click node_theme_controls "https://github.com/AftabSheikh92/aftabsheikh92.github.io/blob/main/theme.js"
click node_portfolio_assistant "https://github.com/AftabSheikh92/aftabsheikh92.github.io/blob/main/assistant.js"
click node_curated_answers "https://github.com/AftabSheikh92/aftabsheikh92.github.io/blob/main/answers.js"
click node_resume_view "https://github.com/AftabSheikh92/aftabsheikh92.github.io/blob/main/resume/resume.js"
click node_preview_login "https://github.com/AftabSheikh92/aftabsheikh92.github.io/blob/main/admin/login.js"
click node_preview_session "https://github.com/AftabSheikh92/aftabsheikh92.github.io/blob/main/admin/session.js"
click node_preview_dashboard "https://github.com/AftabSheikh92/aftabsheikh92.github.io/blob/main/admin/dashboard/dashboard.js"

classDef toneNeutral fill:#f8fafc,stroke:#334155,stroke-width:1.5px,color:#0f172a
classDef toneBlue fill:#dbeafe,stroke:#2563eb,stroke-width:1.5px,color:#172554
classDef toneAmber fill:#fef3c7,stroke:#d97706,stroke-width:1.5px,color:#78350f
classDef toneMint fill:#dcfce7,stroke:#16a34a,stroke-width:1.5px,color:#14532d
classDef toneRose fill:#ffe4e6,stroke:#e11d48,stroke-width:1.5px,color:#881337
classDef toneIndigo fill:#e0e7ff,stroke:#4f46e5,stroke-width:1.5px,color:#312e81
classDef toneTeal fill:#ccfbf1,stroke:#0f766e,stroke-width:1.5px,color:#134e4a
class node_portfolio_landing,node_portfolio_data_and_content,node_sky_background,node_theme_controls toneBlue
class node_portfolio_assistant,node_curated_answers,node_browser_storage toneAmber
class node_resume_view toneMint
class node_preview_login,node_preview_session,node_preview_dashboard toneRose
class node_visitor toneIndigo
```

[Open in GitDiagram](https://gitdiagram.com/AftabSheikh92/aftabsheikh92.github.io)
<!-- GitDiagram source 525693dc6dcb1606ef50a86174dc4a3d71e7a179691d7ae501ef8b8a4634e677 -->
<!-- GITDIAGRAM:END -->
