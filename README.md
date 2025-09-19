# Bio Psychosocial History & Assessment Application

A React-based application for conducting and managing Bio Psychosocial History & Assessment forms with local data storage.

## Features

- ✅ Complete digital version of the Bio Psychosocial History & Assessment form
- ✅ Local storage for sensitive data (stored on the employee's computer)
- ✅ Search and edit functionality for past assessments
- ✅ Print-friendly formatting
- ✅ Export/Import capabilities for data backup
- ✅ Responsive design with checkboxes and dropdowns for easy flow

## Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm

### Installation

1. Clone or download this repository
2. Navigate to the project directory:
   ```bash
   cd bio-psychosocial-assessment
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Start the development server:
   ```bash
   npm start
   ```

5. Open [http://localhost:3000](http://localhost:3000) to view it in the browser

### Building for Production

To create a production build:

```bash
npm run build
```

The build folder will contain the production-ready files that can be deployed to Netlify or any static hosting service.

## Data Storage

- All assessment data is stored locally in the browser's localStorage
- No data is sent to external servers, ensuring privacy and security
- Data persists between browser sessions
- Use the Export/Import feature to backup and restore data

## Deployment to Netlify

1. Build the application: `npm run build`
2. Upload the `build` folder to Netlify
3. Or connect your Git repository to Netlify for automatic deployments

## Usage

### Creating a New Assessment
1. Click "New Assessment"
2. Fill out the form sections:
   - Basic Information (Therapist, Date)
   - Client Information (Name, DOB, Age, Phone)
   - Legal Status and Case Management
   - Referral Source
   - Presenting Problem
   - Current Symptoms (checkboxes)
   - Comments
3. Click "Save Assessment"

### Managing Assessments
- **Search**: Use the search box to find assessments by client name, therapist, or presenting problem
- **Edit**: Click "Edit" on any assessment to modify it
- **Delete**: Click "Delete" to remove an assessment (with confirmation)
- **Print**: Use the "Print" button on any form for a printer-friendly version

### Data Backup
- **Export**: Download all assessments as a JSON file
- **Import**: Upload a previously exported JSON file to restore data

## Security Notes

- All data remains on the local device
- No network requests are made with sensitive data
- Regular exports are recommended for data backup
- Data is tied to the specific browser/device

## Support

For issues or questions, contact your system administrator.