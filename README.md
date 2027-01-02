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
  node_visitor(("Visitor"))
  node_portfolio_landing["Portfolio landing<br/>[main.js]"]
  node_site_data_and_content["Site data and content<br/>[data.js]"]
  node_sky_background["Sky background<br/>[sky.js]"]
end

subgraph group_assistant["Assistant"]
  node_chat_assistant["Chat assistant<br/>[assistant.js]"]
  node_curated_answers["Curated answers<br/>[answers.js]"]
end

subgraph group_admin_preview["Admin preview"]
  node_preview_login["Preview login<br/>[login.js]"]
  node_admin_session["Admin session<br/>[session.js]"]
  node_admin_dashboard["Admin dashboard<br/>[dashboard.js]"]
end

subgraph group_resume["Resume"]
  node_resume_page["Resume page<br/>[resume.js]"]
end

node_visitor -->|"opens page"| node_portfolio_landing
node_portfolio_landing -->|"loads content"| node_site_data_and_content
node_portfolio_landing -.->|"draws sky"| node_sky_background
node_chat_assistant -->|"ranks answers"| node_curated_answers
node_chat_assistant -->|"reads data"| node_site_data_and_content
node_visitor -->|"asks question"| node_chat_assistant
node_preview_login -->|"saves session"| node_admin_session
node_preview_login -->|"loads data"| node_site_data_and_content
node_admin_dashboard -->|"verifies session"| node_admin_session
node_admin_dashboard -->|"applies text"| node_site_data_and_content
node_visitor -->|"views resume"| node_resume_page

click node_portfolio_landing "https://github.com/AftabSheikh92/aftabsheikh92.github.io/blob/main/main.js"
click node_site_data_and_content "https://github.com/AftabSheikh92/aftabsheikh92.github.io/blob/main/data.js"
click node_sky_background "https://github.com/AftabSheikh92/aftabsheikh92.github.io/blob/main/sky.js"
click node_chat_assistant "https://github.com/AftabSheikh92/aftabsheikh92.github.io/blob/main/assistant.js"
click node_curated_answers "https://github.com/AftabSheikh92/aftabsheikh92.github.io/blob/main/answers.js"
click node_preview_login "https://github.com/AftabSheikh92/aftabsheikh92.github.io/blob/main/admin/login.js"
click node_admin_session "https://github.com/AftabSheikh92/aftabsheikh92.github.io/blob/main/admin/session.js"
click node_admin_dashboard "https://github.com/AftabSheikh92/aftabsheikh92.github.io/blob/main/admin/dashboard/dashboard.js"
click node_resume_page "https://github.com/AftabSheikh92/aftabsheikh92.github.io/blob/main/resume/resume.js"

classDef toneNeutral fill:#f8fafc,stroke:#334155,stroke-width:1.5px,color:#0f172a
classDef toneBlue fill:#dbeafe,stroke:#2563eb,stroke-width:1.5px,color:#172554
classDef toneAmber fill:#fef3c7,stroke:#d97706,stroke-width:1.5px,color:#78350f
classDef toneMint fill:#dcfce7,stroke:#16a34a,stroke-width:1.5px,color:#14532d
classDef toneRose fill:#ffe4e6,stroke:#e11d48,stroke-width:1.5px,color:#881337
classDef toneIndigo fill:#e0e7ff,stroke:#4f46e5,stroke-width:1.5px,color:#312e81
classDef toneTeal fill:#ccfbf1,stroke:#0f766e,stroke-width:1.5px,color:#134e4a
class node_visitor,node_portfolio_landing,node_site_data_and_content,node_sky_background toneBlue
class node_chat_assistant,node_curated_answers toneAmber
class node_preview_login,node_admin_session,node_admin_dashboard toneMint
class node_resume_page toneRose
```

[Open in GitDiagram](https://gitdiagram.com/AftabSheikh92/aftabsheikh92.github.io)
<!-- GitDiagram source d9495d3ad5736d9e25fde87917279b0462d4f1cbc3aca86bb5b08cac8243b49b -->
<!-- GITDIAGRAM:END -->
