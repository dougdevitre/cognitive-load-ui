# Cognitive Load Reducer UI Kit

**Design system for stressed users**

## The Problem

Court users are under extreme stress. Cognitive overload, technostress, and complex interfaces cause abandonment and errors. When someone is navigating the most difficult moment of their life -- a custody hearing, an eviction, a protection order -- the last thing they need is a confusing interface. Studies show that stress reduces working memory capacity by up to 50%, yet most legal tech interfaces are designed as if users have unlimited attention and patience.

## The Solution

A purpose-built design system that reduces cognitive load at every step. Step-by-step flows break complex processes into manageable pieces. Plain language UI replaces legal jargon with words real people use. Progress tracking with encouragement keeps users moving forward. "Explain like I'm 12" toggles let users choose their complexity level. Calming design patterns reduce anxiety instead of amplifying it.

```mermaid
graph LR
    subgraph "Design Tokens"
        Colors
        Typography
        Spacing
    end

    subgraph "Components"
        StepWizard
        ProgressBar
        PlainLanguageToggle
        CalmAlert
        GuidedFlow
    end

    subgraph "Patterns"
        MultiStepForm["Multi-step Form"]
        HelpOverlay["Help Overlay"]
        ComplexityReducer["Complexity Reducer"]
    end

    Colors --> StepWizard
    Typography --> StepWizard
    Spacing --> StepWizard
    Colors --> ProgressBar
    Colors --> PlainLanguageToggle
    Colors --> CalmAlert
    Colors --> GuidedFlow

    StepWizard --> MultiStepForm
    ProgressBar --> MultiStepForm
    PlainLanguageToggle --> ComplexityReducer
    CalmAlert --> HelpOverlay
    GuidedFlow --> MultiStepForm

    MultiStepForm --> ThemeProvider["Theme Provider"]
    HelpOverlay --> ThemeProvider
    ComplexityReducer --> ThemeProvider
```

## Who This Helps

- **Court users under stress** -- people facing eviction, custody disputes, or criminal charges who need to fill out forms and understand processes
- **Elderly litigants** -- older adults who may struggle with complex digital interfaces
- **Users with cognitive disabilities** -- people who benefit from simplified, step-by-step interactions
- **ESL speakers** -- users who need plain language over legal jargon
- **Justice tech developers** -- teams building court-facing applications who need accessible, stress-tested components

## Features

- Step-by-step wizard components that break complex tasks into small, achievable steps
- Plain language toggle system that lets users switch between legal and everyday language
- Progress tracking with encouragement messages to keep users motivated
- Calming alert and notification patterns that inform without alarming
- WCAG 2.1 AA compliant out of the box
- Storybook documentation with usage examples and accessibility notes

## Quick Start

```bash
npm install @justice-os/cognitive-load-ui
```

```tsx
import { StepWizard, PlainLanguageToggle, CalmAlert } from '@justice-os/cognitive-load-ui';
```

## Development

```bash
git clone https://github.com/dougdevitre/cognitive-load-ui.git
cd cognitive-load-ui
npm install
npm run dev       # Start Storybook on port 6006
npm run test      # Run tests
npm run build     # Build for production
```

## License

MIT -- see [LICENSE](./LICENSE) for details.
