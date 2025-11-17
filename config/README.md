# Configuration Directory

This directory contains the configuration file for the BareOS Website.

## Files

- **config.example.json** - Example configuration template (committed to git)
- **config.json** - Your actual configuration (ignored by git)
- **README.md** - This file

## config.json Structure

The `config.json` file stores all customizable settings including:

- **version**: Config file version (currently "1.0.0")
- **lastModified**: ISO timestamp of last export
- **images**: Uploaded images for IMG slots 1-4 (Base64 encoded)
- **teamImages**: Team member profile images 1-3 (Base64 encoded)
- **credits**: Credits entries for the credits page
- **theme**: Current theme preference (light/dark)
- **language**: Current language setting (en/de)

### Image Storage Format

All images are stored as **Base64 encoded data URIs**:

```json
{
  "teamImages": {
    "1": {
      "data": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEA...",
      "name": "team-member-1.jpg"
    }
  }
}
```

**Why Base64?**
- ✅ Images embedded directly in config file
- ✅ No separate image files needed
- ✅ Complete backup in single JSON file
- ✅ Easy transfer between environments
- ⚠️ File size is ~33% larger than original images

## Usage

### Export Configuration
1. Go to `/setup/`
2. Upload images and configure settings
3. Click "Export Configuration"
4. Save the downloaded `config-YYYY-MM-DD.json` file
5. Optionally rename to `config.json` and place in this directory

### Import Configuration
1. Go to `/setup/`
2. Click "Import Configuration"
3. Select your saved `config.json` file
4. All settings and images will be restored
5. Page reloads automatically

### Workflow Example
```bash
# 1. Configure your site in /setup/
# 2. Export configuration
# 3. Save to git (optional)
cp ~/Downloads/config-2025-11-16.json ./config/config.json
git add config/config.json
git commit -m "Update site configuration"

# 4. Deploy to another environment
# 5. Import config via /setup/ page
```

## Important Notes

### Base64 Image Handling
- Images are automatically converted to Base64 when uploaded in `/setup/`
- On import, Base64 data is loaded back into `<img>` elements via `src` attribute
- Browser handles Base64 → image rendering automatically
- No manual Base64 encoding/decoding needed

### File Size
A typical config file with 3 team images (~100KB each):
- Original images: ~300KB
- Base64 encoded: ~400KB
- JSON file: ~400KB + metadata

### Gitignore
The `config.json` file is ignored by git (see `.gitignore`).
Only `config.example.json` is tracked for documentation.

## Manual Editing

You can manually edit the `config.json` file, but ensure:
- Valid JSON format
- Image data is base64 encoded with proper data URI prefix
- Format: `data:image/jpeg;base64,<base64-string>`
- All required fields are present
- No trailing commas

## Backup

**Always keep a backup of your config file before making changes!**

Recommended backup locations:
- Cloud storage (Google Drive, Dropbox)
- Git repository (if private)
- External drive
- Version control system

## Troubleshooting

### Images not showing after import
- Check browser console for errors
- Verify Base64 data starts with `data:image/...`
- Ensure no truncation in Base64 string

### Import fails
- Validate JSON syntax (use JSONLint.com)
- Check that `version` field exists
- Ensure file is valid UTF-8 encoded

### File too large
- Reduce image dimensions before upload (recommended: 400x400px)
- Use JPEG instead of PNG for photos
- Consider compressing images before upload
