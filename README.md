![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue.svg)
![Contributions Welcome](https://img.shields.io/badge/contributions-welcome-brightgreen.svg)
![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)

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

function CourtFilingForm() {
  const steps = [
    {
      title: 'About You',
      description: 'Basic contact information (2 fields)',
      content: <PersonalInfoFields />,
    },
    {
      title: 'What Happened',
      description: 'Tell us about your case',
      content: <CaseDetailsFields />,
    },
    {
      title: 'Review & Submit',
      description: 'Check everything before filing',
      content: <ReviewSummary />,
    },
  ];

  return (
    <StepWizard
      steps={steps}
      onComplete={() => console.log('Filed!')}
      allowSaveProgress={true}
    />
  );
}
```

See [`examples/step-wizard-demo.tsx`](./examples/step-wizard-demo.tsx) for a full working example.

## Development

```bash
git clone https://github.com/dougdevitre/cognitive-load-ui.git
cd cognitive-load-ui
npm install
npm run dev       # Start Storybook on port 6006
npm run test      # Run tests
npm run build     # Build for production
```

## Roadmap

| Feature | Status |
|---------|--------|
| StepWizard component with progress tracking | Done |
| Calming color token system (WCAG AA) | Done |
| PlainLanguageToggle for jargon/plain switching | In Progress |
| CalmAlert notification patterns | In Progress |
| Storybook documentation site | Planned |
| Dark mode / high-contrast theme | Planned |

## License

MIT -- see [LICENSE](./LICENSE) for details.

---

## Justice OS Ecosystem

This repository is part of the **Justice OS** open-source ecosystem — 32 interconnected projects building the infrastructure for accessible justice technology.

### Core System Layer
| Repository | Description |
|-----------|-------------|
| [justice-os](https://github.com/dougdevitre/justice-os) | Core modular platform — the foundation |
| [justice-api-gateway](https://github.com/dougdevitre/justice-api-gateway) | Interoperability layer for courts |
| [legal-identity-layer](https://github.com/dougdevitre/legal-identity-layer) | Universal legal identity and auth |
| [case-continuity-engine](https://github.com/dougdevitre/case-continuity-engine) | Never lose case history across systems |
| [offline-justice-sync](https://github.com/dougdevitre/offline-justice-sync) | Works without internet — local-first sync |

### User Experience Layer
| Repository | Description |
|-----------|-------------|
| [justice-navigator](https://github.com/dougdevitre/justice-navigator) | Google Maps for legal problems |
| [mobile-court-access](https://github.com/dougdevitre/mobile-court-access) | Mobile-first court access kit |
| [cognitive-load-ui](https://github.com/dougdevitre/cognitive-load-ui) | Design system for stressed users |
| [multilingual-justice](https://github.com/dougdevitre/multilingual-justice) | Real-time legal translation |
| [voice-legal-interface](https://github.com/dougdevitre/voice-legal-interface) | Justice without reading or typing |
| [legal-plain-language](https://github.com/dougdevitre/legal-plain-language) | Turn legalese into human language |

### AI + Intelligence Layer
| Repository | Description |
|-----------|-------------|
| [vetted-legal-ai](https://github.com/dougdevitre/vetted-legal-ai) | RAG engine with citation validation |
| [justice-knowledge-graph](https://github.com/dougdevitre/justice-knowledge-graph) | Open data layer for laws and procedures |
| [legal-ai-guardrails](https://github.com/dougdevitre/legal-ai-guardrails) | AI safety SDK for justice use |
| [emotional-intelligence-ai](https://github.com/dougdevitre/emotional-intelligence-ai) | Reduce conflict, improve outcomes |
| [ai-reasoning-engine](https://github.com/dougdevitre/ai-reasoning-engine) | Show your work for AI decisions |

### Infrastructure + Trust Layer
| Repository | Description |
|-----------|-------------|
| [evidence-vault](https://github.com/dougdevitre/evidence-vault) | Privacy-first secure evidence storage |
| [court-notification-engine](https://github.com/dougdevitre/court-notification-engine) | Smart deadline and hearing alerts |
| [justice-analytics](https://github.com/dougdevitre/justice-analytics) | Bias detection and disparity dashboards |
| [evidence-timeline](https://github.com/dougdevitre/evidence-timeline) | Evidence timeline builder |

### Tools + Automation Layer
| Repository | Description |
|-----------|-------------|
| [court-doc-engine](https://github.com/dougdevitre/court-doc-engine) | TurboTax for legal filings |
| [justice-workflow-engine](https://github.com/dougdevitre/justice-workflow-engine) | Zapier for legal processes |
| [pro-se-toolkit](https://github.com/dougdevitre/pro-se-toolkit) | Self-represented litigant tools |
| [justice-score-engine](https://github.com/dougdevitre/justice-score-engine) | Access-to-justice measurement |
| [justice-app-generator](https://github.com/dougdevitre/justice-app-generator) | No-code builder for justice tools |

### Quality + Testing Layer
| Repository | Description |
|-----------|-------------|
| [justice-persona-simulator](https://github.com/dougdevitre/justice-persona-simulator) | Test products against real human realities |
| [justice-experiment-lab](https://github.com/dougdevitre/justice-experiment-lab) | A/B testing for justice outcomes |

### Adoption Layer
| Repository | Description |
|-----------|-------------|
| [digital-literacy-sim](https://github.com/dougdevitre/digital-literacy-sim) | Digital literacy simulator |
| [legal-resource-discovery](https://github.com/dougdevitre/legal-resource-discovery) | Find the right help instantly |
| [court-simulation-sandbox](https://github.com/dougdevitre/court-simulation-sandbox) | Practice before the real thing |
| [justice-components](https://github.com/dougdevitre/justice-components) | Reusable component library |
| [justice-dev-starter-kit](https://github.com/dougdevitre/justice-dev-starter-kit) | Ultimate boilerplate for justice tech builders |

> Built with purpose. Open by design. Justice for all.


---

### ⚠️ Disclaimer

This project is provided for **informational and educational purposes only** and does **not** constitute legal advice, legal representation, or an attorney-client relationship. No warranty is made regarding accuracy, completeness, or fitness for any particular legal matter. **Always consult a licensed attorney** in your jurisdiction before making legal decisions. Use of this software does not create any professional-client relationship.

---

### Built by Doug Devitre

I build AI-powered platforms that solve real problems. I also speak about it.

**[CoTrackPro](https://cotrackpro.com)** · admin@cotrackpro.com

→ **Hire me:** AI platform development · Strategic consulting · Keynote speaking

> *AWS AI/Cloud/Dev Certified · UX Certified (NNg) · Certified Speaking Professional (NSA)*
> *Author of Screen to Screen Selling (McGraw Hill) · 100,000+ professionals trained*
