# Design Guidelines: AI-Powered Malnutrition Detection System

## Design Approach

**Selected System**: Material Design 3 with healthcare-focused adaptations

**Justification**: Medical dashboard requiring data density, clear information hierarchy, professional credibility, and excellent data visualization capabilities. Material Design provides robust component patterns for complex health data while maintaining accessibility and trustworthiness.

**Key Principles**:
- Clinical precision with approachable aesthetics
- Data-first hierarchy emphasizing critical health indicators
- Professional trust through consistent, familiar patterns
- Accessibility for diverse healthcare environments

## Core Design Elements

### A. Color Palette

**Light Mode**:
- Primary (Trust Blue): 210 95% 45%
- Background: 210 20% 98%
- Surface: 0 0% 100%
- Surface Variant: 210 15% 95%
- Text Primary: 220 15% 20%
- Text Secondary: 220 10% 45%

**Dark Mode**:
- Primary (Trust Blue): 210 85% 65%
- Background: 220 18% 12%
- Surface: 220 15% 16%
- Surface Variant: 220 12% 20%
- Text Primary: 210 15% 95%
- Text Secondary: 210 10% 70%

**Severity Indicators** (consistent across modes):
- Critical/Severe: 0 85% 55% (Red)
- Warning/Moderate: 35 90% 50% (Amber)
- Caution/Mild: 45 95% 50% (Yellow-Orange)
- Healthy/Normal: 145 65% 45% (Green)
- Info/Neutral: 210 85% 55% (Blue)

### B. Typography

**Font Family**: Inter (Google Fonts) for body/UI, JetBrains Mono for data/metrics

**Hierarchy**:
- Page Headers: text-3xl font-semibold (30px)
- Section Headers: text-xl font-semibold (20px)
- Card Titles: text-lg font-medium (18px)
- Body Text: text-base (16px)
- Labels/Captions: text-sm font-medium (14px)
- Data Values: text-2xl font-mono font-bold (24px, JetBrains Mono)
- Small Metrics: text-sm font-mono (14px, JetBrains Mono)

### C. Layout System

**Spacing Primitives**: Tailwind units of 2, 4, 6, 8, 12, 16 for consistency

**Grid System**:
- Main dashboard: 12-column grid (lg:grid-cols-12)
- Patient cards: 3-column on desktop (lg:grid-cols-3), stack on mobile
- Data panels: 2-column splits (lg:grid-cols-2)
- Sidebar navigation: Fixed 64px (collapsed) or 240px (expanded)

**Container Widths**:
- Full dashboard: max-w-full with px-6
- Content sections: Fluid within dashboard grid
- Modal/Detail views: max-w-4xl
- Forms: max-w-2xl

### D. Component Library

**Navigation**:
- Fixed left sidebar with icon-only collapsed state (w-16) and expanded state (w-60)
- Top app bar with breadcrumbs, search, notifications, and user profile
- Tabs for switching between patient views/data categories

**Data Display**:
- **Patient Cards**: Elevated cards (shadow-md) with status badges, key metrics, and quick actions
- **Health Metrics Panel**: Grid of stat cards showing BMI, weight, deficiency indicators with trend arrows
- **Timeline Visualization**: Horizontal timeline showing nutritional status progression with color-coded milestones
- **Alert Cards**: Prominent red-bordered cards for critical cases with dismiss/acknowledge actions
- **Data Tables**: Striped rows, sortable columns, pagination for patient lists and records

**Input Forms**:
- **Image Upload**: Drag-and-drop zones with preview thumbnails and analysis triggers
- **Health Record Entry**: Structured forms with date pickers, numeric inputs with units, multi-select for symptoms
- **Biometric Input**: Specialized numeric inputs with measurement unit dropdowns

**Analysis & Results**:
- **AI Detection Results**: Large card with confidence scores, detected indicators, and severity classifications
- **Recommendation Cards**: Collapsible sections with personalized nutrition plans, supplement suggestions, dietary guidance
- **Risk Score Display**: Circular progress indicators showing risk levels (0-100 scale)

**Charts & Visualizations**:
- Line charts for weight/BMI trends over time
- Bar charts for nutrient deficiency comparisons
- Donut charts for macronutrient distribution
- Heatmaps for population risk assessment
- Use Recharts library with Material Design color palette

**Alerts & Notifications**:
- Toast notifications for system alerts (top-right)
- Inline alert banners with severity color coding
- Badge indicators on navigation items for pending cases

**Modals & Overlays**:
- Patient detail modal: Full-screen on mobile, centered max-w-4xl on desktop
- Confirmation dialogs: Centered, max-w-sm
- Image viewer: Full-screen with zoom controls

### E. Visual Enhancements

**Elevation & Depth**: Use shadow-sm for cards, shadow-md for elevated panels, shadow-lg for modals

**Status Indicators**: 
- Color-coded dots (h-3 w-3) next to patient names
- Progress bars showing recovery trajectories
- Badge components for severity levels

**Micro-interactions**:
- Subtle scale on card hover (hover:scale-[1.02])
- Loading skeletons for data fetching
- Smooth transitions for tab switching (transition-all duration-200)

**Accessibility**:
- High contrast ratios (4.5:1 minimum)
- Clear focus states with visible outlines
- ARIA labels for screen readers
- Keyboard navigation support throughout

**Professional Polish**:
- Consistent 16px border radius (rounded-2xl for cards, rounded-lg for buttons)
- Subtle border treatments (border border-gray-200 dark:border-gray-700)
- Strategic use of dividers to separate content sections
- Professional iconography from Heroicons (outline style)