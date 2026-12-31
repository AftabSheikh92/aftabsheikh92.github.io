# aftabsheikh92.github.io

Aftab Sheikh | Portfolio and CV

<!-- GITDIAGRAM:START -->
## 🏗️ Architecture

```mermaid
flowchart TD

subgraph group_portfolio_page["Portfolio page"]
  node_portfolio_landing["Portfolio landing<br/>[index.html]"]
  node_projects_section["Projects section<br/>[index.html]"]
  node_education_and_skills["Education and skills<br/>[index.html]"]
end

subgraph group_page_interactions["Page interactions"]
  node_hash_navigation["Hash navigation<br/>[index.html]"]
  node_menu_control["Menu control<br/>[index.html]"]
  node_theme_control["Theme control<br/>[index.html]"]
  node_theme_preference[("Theme preference<br/>[index.html]")]
  node_guide_panel["Guide panel<br/>[index.html]"]
  node_guide_knowledge["Guide knowledge<br/>[index.html]"]
end

node_visitor(("Visitor"))
node_sanu_project{{"SANU project"}}
node_leetcode_repository{{"LeetCode repository"}}
node_cv_pdf["CV PDF"]
node_linkedin_profile{{"LinkedIn profile"}}

node_visitor -->|"opens portfolio"| node_portfolio_landing
node_visitor -->|"navigates sections"| node_hash_navigation
node_visitor -->|"opens menu"| node_menu_control
node_visitor -->|"changes theme"| node_theme_control
node_visitor -->|"opens guide"| node_guide_panel
node_hash_navigation -->|"selects projects"| node_projects_section
node_hash_navigation -->|"selects education"| node_education_and_skills
node_theme_control -->|"saves preference"| node_theme_preference
node_guide_panel -->|"matches question"| node_guide_knowledge
node_guide_knowledge -->|"links to SANU"| node_sanu_project
node_guide_knowledge -->|"links to solutions"| node_leetcode_repository
node_guide_knowledge -->|"opens CV"| node_cv_pdf
node_guide_knowledge -->|"links to profile"| node_linkedin_profile
node_guide_knowledge -->|"links to education"| node_education_and_skills

click node_portfolio_landing "https://github.com/AftabSheikh92/aftabsheikh92.github.io/blob/main/index.html"
click node_projects_section "https://github.com/AftabSheikh92/aftabsheikh92.github.io/blob/main/index.html"
click node_education_and_skills "https://github.com/AftabSheikh92/aftabsheikh92.github.io/blob/main/index.html"
click node_hash_navigation "https://github.com/AftabSheikh92/aftabsheikh92.github.io/blob/main/index.html"
click node_menu_control "https://github.com/AftabSheikh92/aftabsheikh92.github.io/blob/main/index.html"
click node_theme_control "https://github.com/AftabSheikh92/aftabsheikh92.github.io/blob/main/index.html"
click node_theme_preference "https://github.com/AftabSheikh92/aftabsheikh92.github.io/blob/main/index.html"
click node_guide_panel "https://github.com/AftabSheikh92/aftabsheikh92.github.io/blob/main/index.html"
click node_guide_knowledge "https://github.com/AftabSheikh92/aftabsheikh92.github.io/blob/main/index.html"

classDef toneNeutral fill:#f8fafc,stroke:#334155,stroke-width:1.5px,color:#0f172a
classDef toneBlue fill:#dbeafe,stroke:#2563eb,stroke-width:1.5px,color:#172554
classDef toneAmber fill:#fef3c7,stroke:#d97706,stroke-width:1.5px,color:#78350f
classDef toneMint fill:#dcfce7,stroke:#16a34a,stroke-width:1.5px,color:#14532d
classDef toneRose fill:#ffe4e6,stroke:#e11d48,stroke-width:1.5px,color:#881337
classDef toneIndigo fill:#e0e7ff,stroke:#4f46e5,stroke-width:1.5px,color:#312e81
classDef toneTeal fill:#ccfbf1,stroke:#0f766e,stroke-width:1.5px,color:#134e4a
class node_portfolio_landing,node_projects_section,node_education_and_skills toneBlue
class node_hash_navigation,node_menu_control,node_theme_control,node_theme_preference,node_guide_panel,node_guide_knowledge toneAmber
class node_visitor,node_sanu_project,node_leetcode_repository,node_cv_pdf,node_linkedin_profile toneIndigo
```

[Open in GitDiagram](https://gitdiagram.com/AftabSheikh92/aftabsheikh92.github.io)
<!-- GitDiagram source b5f7ea410097efba9c1eece6fc5606ace58936ee7369cb776cf03ffc49b335ef -->
<!-- GITDIAGRAM:END -->
