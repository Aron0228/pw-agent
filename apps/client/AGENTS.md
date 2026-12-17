# React client

- Read [the component inventory and notes](COMPONENTS.md) and inspect the existing component source before each UI change. Look for an equivalent component or pattern across features and extend or compose it when it already fits the behavior.
- When a proposed new component substantially overlaps an existing one, show the user the overlap and wait for explicit agreement before creating the new component.
- Keep the inventory and notes current throughout the task. Record reusable components, their paths, responsibilities, accessibility expectations, and significant reuse decisions as they change. Recheck the file against the source before completing each UI task.
- Keep visible UI copy in Hungarian. Use semantic HTML, accessible names, keyboard interaction, and visible status and focus. Anchor browser overlays to the actual scaled image and discard stale annotations.
- Write unit tests for logic and integration tests for every component with React Testing Library. Assert rendered behavior, events, and accessibility. Run acceptance flows in Playwright against the running application and its real infrastructure.
