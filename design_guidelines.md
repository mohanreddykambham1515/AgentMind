# AI Agent Assistant - Design Guidelines

## Design Approach: Hybrid System-Reference
**Primary Inspiration**: ChatGPT, Claude, Perplexity (conversational AI interfaces)  
**Supporting System**: Material Design 3 (for task execution visualizations and feedback)

**Rationale**: This utility-focused AI agent requires clarity and efficiency while maintaining the approachable feel of modern AI assistants. The design balances conversational simplicity with robust task execution feedback.

---

## Core Design Elements

### A. Color Palette

**Dark Mode (Primary)**
- Background: 217 33% 8% (deep blue-gray)
- Surface: 217 30% 12% (elevated panels)
- Surface Variant: 217 25% 16% (cards, inputs)
- Primary: 217 91% 60% (vivid blue - AI accent)
- Primary Hover: 217 91% 65%
- Success: 142 76% 36% (task complete)
- Warning: 38 92% 50% (processing)
- Error: 0 72% 51% (task failed)
- Text Primary: 217 20% 95%
- Text Secondary: 217 15% 70%
- Border: 217 20% 24%

**Light Mode**
- Background: 0 0% 100%
- Surface: 217 25% 97%
- Surface Variant: 217 20% 93%
- Primary: 217 91% 50%
- Text Primary: 217 33% 12%
- Text Secondary: 217 15% 40%

### B. Typography

**Fonts**: 
- Primary: Inter (Google Fonts) - UI, body text
- Monospace: JetBrains Mono - code, commands

**Hierarchy**:
- Hero Title: text-4xl font-bold (homepage)
- Chat Messages: text-base leading-relaxed
- Task Status: text-sm font-medium
- Input Field: text-base
- Timestamps: text-xs text-secondary
- Command Preview: text-sm font-mono

### C. Layout System

**Spacing Primitives**: Tailwind units of 2, 4, 6, 8, 12, 16, 24
- Component padding: p-4, p-6
- Section spacing: mb-8, gap-6
- Message spacing: space-y-4
- Task cards: p-6, gap-4

**Breakpoints**:
- Mobile: Full-width, single column
- Desktop: max-w-4xl centered chat area, with sidebar for task history

### D. Component Library

**1. Chat Interface**
- Clean message bubbles with subtle shadows
- User messages: aligned right, primary blue background
- AI responses: aligned left, surface variant background
- Streaming text animation with cursor
- Code blocks with syntax highlighting
- Timestamp on hover

**2. Voice Input Component**
- Floating circular button (bottom-right)
- Pulsing animation when listening (use bg-primary with opacity animation)
- Waveform visualization during speech
- Visual feedback: idle → listening → processing → response

**3. Task Execution Display**
- Card-based task viewers showing:
  - Task icon (from Heroicons)
  - Task name and status
  - Progress indicator (linear progress bar)
  - Action buttons (expand, cancel, retry)
- Real-time status updates with smooth transitions
- Collapsible task details panel

**4. Input Area**
- Multi-line textarea with auto-resize
- Voice button integrated in input (microphone icon)
- Send button with loading state
- Placeholder: "Type a command or click the mic to speak..."
- Character counter for long inputs

**5. Navigation & Header**
- Minimal top bar with app logo and settings
- Sidebar toggle (mobile: hamburger, desktop: persistent)
- New chat button prominently placed
- Settings dropdown (theme, voice settings, API keys)

**6. Task History Sidebar**
- Chronological list of executed tasks
- Filter by status (all, running, completed, failed)
- Quick actions: re-run, view details, delete
- Empty state with helpful suggestions

**7. Landing/Home Page** (when no active chat)
- Hero with gradient background (217 91% 60% to 270 70% 50%)
- Large heading: "Your AI Agent Assistant"
- Subheading: "Execute tasks with voice or text commands"
- 4-6 example command cards in 2-column grid:
  - "Open YouTube and play music"
  - "Search for restaurants nearby"
  - "Set a reminder for 3pm"
  - "Analyze this data file"
- Quick start CTA button (primary)
- Features section (2-column: icons + descriptions)

### E. Interactions & Animations

**Minimal, Purposeful Animations**:
- Message fade-in: 200ms ease
- Task card expand: 300ms ease-out
- Voice pulse: 1s infinite ease-in-out (only when active)
- Loading spinner: rotate animation
- Button hover: 150ms ease (slight scale/brightness)

**Voice States**:
- Idle: Static microphone icon
- Listening: Pulsing blue glow + waveform
- Processing: Spinner overlay
- Error: Red pulse once, then return to idle

---

## AI Model Recommendation

**Primary**: OpenAI GPT-4 or Anthropic Claude
- Superior natural language understanding
- Function calling capabilities for task execution
- Handles complex, multi-step commands

**Voice**: Web Speech API (browser native)
- Speech-to-text: Built-in browser support
- Text-to-speech: Optional for responses
- Fallback: Google Cloud Speech-to-Text for better accuracy

---

## Images

**Hero Image**: 
- Placement: Landing page background (gradient overlay)
- Style: Abstract AI/tech visualization (neural network, data streams)
- Treatment: 40% opacity, blur-sm, with gradient overlay (dark to transparent)

**Task Icons**:
- Use Heroicons library (outline style)
- Consistent 24px size in task cards
- Primary color on dark backgrounds

**Empty States**:
- Friendly illustration when no tasks/chats
- Centered, max-w-md
- Muted colors to avoid distraction

---

## Accessibility & Dark Mode

- WCAG AA contrast ratios for all text
- Focus rings: ring-2 ring-primary ring-offset-2
- Keyboard navigation throughout
- Dark mode as default (matches AI assistant conventions)
- Voice feedback for screen readers
- Skip to main content link