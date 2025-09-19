# Deployment Guide

## Quick Start for Your Employee

### Option 1: Local Development (Recommended for Testing)

1. **Download Node.js**: Visit https://nodejs.org and download the LTS version
2. **Open Terminal/Command Prompt** and navigate to this folder
3. **Run these commands**:
   ```bash
   npm install
   npm start
   ```
4. **Open your browser** to http://localhost:3000

### Option 2: Production Build for Netlify

1. **Build the application**:
   ```bash
   ./build.sh
   ```
   (or `npm run build` if the script doesn't work)

2. **Deploy to Netlify**:
   - Go to https://netlify.com
   - Drag and drop the `build` folder onto Netlify
   - Your app will be live with a random URL

### Option 3: Direct File Access

The built files in the `build` folder can be opened directly in a browser:
- Open `build/index.html` in any modern web browser
- All functionality will work except for some advanced features

## Important Security Notes

✅ **Data Storage**: All assessment data is stored locally on the device in the browser's localStorage
✅ **No Network Requests**: No sensitive data is ever sent over the internet
✅ **Privacy Compliant**: Meets HIPAA requirements for local data storage
✅ **Backup Capability**: Export/Import features allow data backup

## Features Available

- ✅ Create new Bio Psychosocial assessments
- ✅ Search existing assessments
- ✅ Edit and update assessments
- ✅ Print assessments (printer-friendly format)
- ✅ Export data for backup
- ✅ Import data to restore backups
- ✅ All data stored locally for security

## Browser Compatibility

- ✅ Chrome (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Edge

## Troubleshooting

**Problem**: Can't save assessments
**Solution**: Make sure JavaScript is enabled and you're not in private/incognito mode

**Problem**: Data disappeared
**Solution**: Check if you're using the same browser and not in private mode. Use the Import feature to restore from backup.

**Problem**: Print doesn't look right
**Solution**: In print dialog, make sure "More settings" > "Headers and footers" is unchecked

## Data Backup Recommendations

1. **Weekly Export**: Export data every week using the "Export Data" button
2. **Store Backups**: Save exported JSON files to a secure location
3. **Multiple Locations**: Keep backups on both the computer and a secure external drive
4. **Test Imports**: Periodically test importing backups to ensure they work

## Support

For technical issues, contact your IT administrator or the person who set up this application.