# Component inventory and notes

| Component | Source | Responsibility and accessibility |
| --- | --- | --- |
| App | `src/App.tsx` | Responsive workspace shell with named browser and chat sections. Announces API connectivity through a status region. |

The initial shell keeps both sections in `App`. Extract named components as the browser and chat gain distinct behavior. Review existing sections and update this inventory during each UI change.
