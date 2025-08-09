# Dynamic Form Builder

🔗 **Repository**: [https://github.com/iwanturequity/upliance.ai-assignment-](https://github.com/iwanturequity/upliance.ai-assignment-)

A powerful React + TypeScript form builder application with Redux Toolkit state management and Material-UI components. Create dynamic forms with multiple field types, validation rules, and derived fields that auto-calculate based on other field values.

## 🚀 Features

### Field Types
- **Text Input**: Single-line text with validation
- **Number Input**: Numeric fields with validation
- **Textarea**: Multi-line text input
- **Select Dropdown**: Single-choice dropdown with custom options
- **Radio Buttons**: Single-choice radio button groups
- **Checkbox**: Boolean input for yes/no questions
- **Date Picker**: Date selection with built-in validation

### Validation Rules
- **Required**: Mark fields as mandatory
- **Min/Max Length**: Set character limits for text fields
- **Email Format**: Validate email addresses
- **Password Rules**: Custom password validation (8+ chars, 1+ number)

### Derived Fields ✨
Create calculated fields that automatically update based on other field values:
- **Age from DOB**: `Math.floor((Date.now() - new Date(p.dob).getTime()) / (365.25 * 24 * 60 * 60 * 1000))`
- **Full Name**: `(p.firstName || "") + " " + (p.lastName || "")`
- **Total Price**: `(p.quantity || 0) * (p.unitPrice || 0)`

### Persistence
- Forms saved to localStorage with metadata
- No backend required - fully client-side
- Form versioning with created/updated timestamps

## 🛠️ Tech Stack

- **Frontend**: React 18 + TypeScript + Vite
- **State Management**: Redux Toolkit
- **UI Framework**: Material-UI (MUI) v5
- **Routing**: React Router v6
- **Styling**: Emotion (CSS-in-JS)
- **Icons**: Material Icons

## 📦 Installation & Setup

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Quick Start

```bash
# Clone the repository
git clone https://github.com/iwanturequity/upliance.ai-assignment-.git
cd upliance.ai-assignment-

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will open at `http://localhost:5173`

### Build for Production

```bash
# Create production build
npm run build

# Preview production build locally
npm run preview
```

## 🌐 Deployment

### Deploy to Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

## 🎯 Usage Guide

### Creating a Form

1. **Navigate to Create**: Go to `/create` or click "Create" in the header
2. **Add Fields**: Click "Add Field" to open the field editor
3. **Configure Fields**: Set label, type, validation rules, and options
4. **Derived Fields**: Enable "derived" mode and write formulas using `p.fieldId` syntax
5. **Save Form**: Click "Save Form" and provide a name

### Example DOB → Age Formula
To test derived fields:
1. Create a date field with ID "dob"
2. Create a derived number field with this formula:
   ```javascript
   Math.floor((Date.now() - new Date(p.dob).getTime()) / (365.25 * 24 * 60 * 60 * 1000))
   ```

## 🔧 Key Code Examples

### Main Field Interface
```typescript
interface Field {
  id: string;
  type: FieldType;
  label: string;
  required: boolean;
  defaultValue?: any;
  validationRules: ValidationRule[];
  derivedConfig?: DerivedConfig;
  options?: Array<{ label: string; value: string }>;
  order: number;
}
```

### Derived Field Evaluator
```typescript
export const evaluateDerivedField = (
  formula: string,
  parentFields: string[],
  formValues: FormValues
): any => {
  const parentValues: Record<string, any> = {};
  parentFields.forEach(fieldId => {
    parentValues[fieldId] = formValues[fieldId];
  });

  const context = { p: parentValues, Math, Date, /* ... */ };
  const evalFunction = new Function('context', `
    const { p, Math, Date } = context;
    return (${formula});
  `);
  
  return evalFunction(context);
};
```

## 📁 Project Structure

```
src/
├── components/           # Reusable UI components
│   ├── FieldEditor/     # Field configuration modal
│   ├── FieldCard/       # Individual field display
│   ├── FieldList/       # List of form fields
│   ├── FormPreview/     # Form preview renderer
│   ├── Header.tsx       # App navigation
│   └── Shared/          # Common components
├── pages/               # Route components
│   ├── CreatePage/      # Form builder interface
│   ├── PreviewPage/     # Form preview page
│   └── MyFormsPage/     # Saved forms management
├── store/               # Redux state
│   ├── currentFormSlice.ts  # Active form editing
│   └── savedFormsSlice.ts   # Saved forms management
├── types/               # TypeScript definitions
├── utils/               # Helper functions
│   ├── validators.ts    # Field validation
│   ├── derivedEvaluator.ts  # Formula evaluation
│   └── localStorage.ts  # Storage helpers
├── hooks/               # Custom React hooks
└── styles/              # Theme configuration
```

## 🔒 Security Notes

- Derived field formulas run in a restricted context
- Only safe operations (Math, Date, basic JS) are allowed
- No access to global variables or browser APIs
- Formula validation prevents dangerous code execution

## 🧪 Example Forms

The app includes a sample form demonstrating derived fields:
- User Registration Form with age calculation from date of birth
- Load via "Load Example Forms" button on the My Forms page

## 🐛 Troubleshooting

### Common Issues

1. **Forms not saving**: Check browser localStorage settings
2. **Derived fields not calculating**: Verify parent field IDs match formula variables
3. **Build errors**: Ensure all dependencies are installed

### Development

```bash
# Type checking
npm run type-check

# Linting
npm run lint

# Format code
npm run format
```

## 📝 License

MIT License - feel free to use this project for learning or commercial purposes.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📧 Contact

**Rajiv Kumar**  
📩 Email: rajivkumarbth111@gmail.com

---

For questions or issues:
- Check the troubleshooting section above
- Review the code comments for implementation details
- Create an issue for bugs or feature requests
