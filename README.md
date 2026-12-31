# aftabsheikh92.github.io

Aftab Sheikh | Portfolio and CV

<!-- GITDIAGRAM:START -->
## 🏗️ Architecture

```mermaid
flowchart TD

subgraph group_visitors["Visitors"]
  node_portfolio_visitor(("Portfolio visitor"))
end

subgraph group_portfolio_page["Portfolio page"]
  node_portfolio_page_2["Portfolio page<br/>[index.html]"]
  node_project_showcase["Project showcase<br/>[index.html]"]
  node_education_and_skills["Education and skills<br/>[index.html]"]
  node_cv_pdf["CV PDF"]
  node_headshot_image["Headshot image"]
end

subgraph group_projects["Projects"]
  node_sanu_ai_pendant{{"SANU AI Pendant"}}
  node_leetcode_solutions{{"LeetCode solutions"}}
end

subgraph group_professional_links["Professional links"]
  node_linkedin{{"LinkedIn"}}
  node_github_profile{{"GitHub profile"}}
end

node_portfolio_visitor -->|"opens page"| node_portfolio_page_2
node_portfolio_page_2 -->|"navigates projects"| node_project_showcase
node_portfolio_page_2 -->|"navigates education"| node_education_and_skills
node_portfolio_page_2 -->|"downloads CV"| node_cv_pdf
node_portfolio_page_2 -->|"displays headshot"| node_headshot_image
node_project_showcase -->|"opens demo"| node_sanu_ai_pendant
node_project_showcase -->|"browses solutions"| node_leetcode_solutions
node_education_and_skills -->|"presents education and skills"| node_portfolio_page_2
node_sanu_ai_pendant -->|"no connection"| node_leetcode_solutions
node_portfolio_page_2 -->|"opens profile"| node_linkedin
node_portfolio_page_2 -->|"opens profile"| node_github_profile
node_education_and_skills -->|"no connection"| node_project_showcase

click node_portfolio_page_2 "https://github.com/AftabSheikh92/aftabsheikh92.github.io/blob/main/index.html"
click node_project_showcase "https://github.com/AftabSheikh92/aftabsheikh92.github.io/blob/main/index.html"
click node_education_and_skills "https://github.com/AftabSheikh92/aftabsheikh92.github.io/blob/main/index.html"

classDef toneNeutral fill:#f8fafc,stroke:#334155,stroke-width:1.5px,color:#0f172a
classDef toneBlue fill:#dbeafe,stroke:#2563eb,stroke-width:1.5px,color:#172554
classDef toneAmber fill:#fef3c7,stroke:#d97706,stroke-width:1.5px,color:#78350f
classDef toneMint fill:#dcfce7,stroke:#16a34a,stroke-width:1.5px,color:#14532d
classDef toneRose fill:#ffe4e6,stroke:#e11d48,stroke-width:1.5px,color:#881337
classDef toneIndigo fill:#e0e7ff,stroke:#4f46e5,stroke-width:1.5px,color:#312e81
classDef toneTeal fill:#ccfbf1,stroke:#0f766e,stroke-width:1.5px,color:#134e4a
class node_portfolio_visitor toneBlue
class node_portfolio_page_2,node_project_showcase,node_education_and_skills,node_cv_pdf,node_headshot_image toneAmber
class node_sanu_ai_pendant,node_leetcode_solutions toneMint
class node_linkedin,node_github_profile toneRose
```

[Open in GitDiagram](https://gitdiagram.com/AftabSheikh92/aftabsheikh92.github.io)
<!-- GITDIAGRAM:END -->
