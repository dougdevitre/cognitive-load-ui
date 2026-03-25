# Cognitive Load UI -- Architecture

## System Overview

The Cognitive Load UI kit is a layered design system: design tokens feed into components, components compose into patterns, and patterns are delivered through a theme provider that adapts to user stress levels and accessibility needs.

```mermaid
graph TD
    subgraph "Design Token Layer"
        CT["Color Tokens<br/>(calming palette)"]
        TT["Typography Tokens<br/>(readable scales)"]
        ST["Spacing Tokens<br/>(generous whitespace)"]
        MT["Motion Tokens<br/>(reduced motion safe)"]
    end

    subgraph "Component Layer"
        SW["StepWizard"]
        PB["ProgressBar"]
        PLT["PlainLanguageToggle"]
        CA["CalmAlert"]
        GF["GuidedFlow"]
        HO["HelpOverlay"]
    end

    subgraph "Pattern Layer"
        MSF["Multi-Step Form"]
        CR["Complexity Reducer"]
        ENC["Encouragement Engine"]
    end

    subgraph "Provider Layer"
        TP["ThemeProvider"]
        A11Y["AccessibilityProvider"]
        SP["StressLevelProvider"]
    end

    CT --> SW
    CT --> PB
    CT --> CA
    TT --> SW
    TT --> PLT
    ST --> SW
    ST --> GF
    MT --> SW
    MT --> CA

    SW --> MSF
    PB --> MSF
    GF --> MSF
    PLT --> CR
    HO --> CR
    CA --> ENC
    PB --> ENC

    MSF --> TP
    CR --> TP
    ENC --> TP
    TP --> A11Y
    A11Y --> SP
```

## Data Flow

User interactions flow through the component tree, with state managed at the pattern level and persisted through the save/resume system.

```mermaid
sequenceDiagram
    participant U as User
    participant SW as StepWizard
    participant V as Validator
    participant PS as ProgressStore
    participant EE as EncouragementEngine

    U->>SW: Fills in step fields
    SW->>V: Validate current step
    V-->>SW: Validation result
    alt Validation passes
        SW->>PS: Save step progress
        PS-->>SW: Progress persisted
        SW->>EE: Notify step complete
        EE-->>SW: Encouragement message
        SW->>U: Show next step + encouragement
    else Validation fails
        SW->>U: Show calm inline errors
    end
```

## Theme Provider Architecture

The theme provider wraps the application and injects tokens into all child components via React context. It supports runtime theme switching between normal, high-contrast, and reduced-motion modes.

```mermaid
graph TD
    subgraph "ThemeProvider Context"
        TC["Token Context<br/>(colors, type, spacing)"]
        MC["Mode Context<br/>(normal | high-contrast | reduced-motion)"]
        LC["Language Context<br/>(plain | legal)"]
    end

    subgraph "Consumer Components"
        C1["StepWizard"]
        C2["CalmAlert"]
        C3["PlainLanguageToggle"]
    end

    TC --> C1
    TC --> C2
    TC --> C3
    MC --> C1
    MC --> C2
    LC --> C3
```

## Component Hierarchy

```mermaid
graph TD
    App["Application Root"]
    App --> TP["ThemeProvider"]
    TP --> GF["GuidedFlow"]
    GF --> SW["StepWizard"]
    SW --> Step1["Step: Personal Info"]
    SW --> Step2["Step: Case Details"]
    SW --> Step3["Step: Review & Submit"]
    Step1 --> PB["ProgressBar"]
    Step1 --> PLT["PlainLanguageToggle"]
    Step2 --> CA["CalmAlert"]
    Step2 --> HO["HelpOverlay"]
    Step3 --> PB2["ProgressBar"]
```
