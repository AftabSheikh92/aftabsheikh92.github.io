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

node_portfolio_visitor(("Portfolio visitor"))
node_linkedin{{"LinkedIn"}}
node_github{{"GitHub"}}
node_sanu_project_site{{"SANU project site"}}
node_cv_pdf["CV PDF"]

node_portfolio_visitor -->|"opens page"| node_portfolio_landing
node_portfolio_landing -->|"navigates projects"| node_projects_section
node_portfolio_landing -->|"navigates education"| node_education_and_skills
node_portfolio_landing -->|"opens profile"| node_linkedin
node_portfolio_landing -->|"opens profile"| node_github
node_portfolio_landing -->|"opens project"| node_sanu_project_site
node_portfolio_landing -->|"downloads CV"| node_cv_pdf
node_projects_section -->|"visits SANU"| node_sanu_project_site
node_projects_section -->|"browses source"| node_github
node_projects_section -->|"opens CV"| node_cv_pdf
node_education_and_skills -->|"connects"| node_linkedin

click node_portfolio_landing "https://github.com/AftabSheikh92/aftabsheikh92.github.io/blob/main/index.html"
click node_projects_section "https://github.com/AftabSheikh92/aftabsheikh92.github.io/blob/main/index.html"
click node_education_and_skills "https://github.com/AftabSheikh92/aftabsheikh92.github.io/blob/main/index.html"

classDef toneNeutral fill:#f8fafc,stroke:#334155,stroke-width:1.5px,color:#0f172a
classDef toneBlue fill:#dbeafe,stroke:#2563eb,stroke-width:1.5px,color:#172554
classDef toneAmber fill:#fef3c7,stroke:#d97706,stroke-width:1.5px,color:#78350f
classDef toneMint fill:#dcfce7,stroke:#16a34a,stroke-width:1.5px,color:#14532d
classDef toneRose fill:#ffe4e6,stroke:#e11d48,stroke-width:1.5px,color:#881337
classDef toneIndigo fill:#e0e7ff,stroke:#4f46e5,stroke-width:1.5px,color:#312e81
classDef toneTeal fill:#ccfbf1,stroke:#0f766e,stroke-width:1.5px,color:#134e4a
class node_portfolio_landing,node_projects_section,node_education_and_skills toneBlue
class node_portfolio_visitor,node_linkedin,node_github,node_sanu_project_site,node_cv_pdf toneIndigo
```

[Open in GitDiagram](https://gitdiagram.com/AftabSheikh92/aftabsheikh92.github.io)
<!-- GitDiagram source 6d862c729b58d1dc7e3821873c170a7a847f5bec949067342d27ef4ee3d0f519 -->
<!-- GITDIAGRAM:END -->
