# Configuration Directory

This directory contains the configuration file for the BareOS Website.

## config.json

The `config.json` file stores all customizable settings including:

- **images**: Uploaded images for IMG slots 1-4
- **teamImages**: Team member profile images (1-3)
- **credits**: Credits entries for the credits page
- **theme**: Current theme preference (light/dark)
- **language**: Current language setting (en/de)

## Usage

### Automatic Saving
All changes made in the Setup page (`/setup/`) are automatically saved to localStorage and can be exported to this config file.

### Export Configuration
1. Go to `/setup/`
2. Click "Export Configuration"
3. Save the downloaded `config.json` file to this directory

### Import Configuration
1. Place your `config.json` file in this directory
2. Go to `/setup/`
3. Click "Import Configuration"
4. Select the `config.json` file

### Manual Editing
You can manually edit the `config.json` file, but ensure:
- Valid JSON format
- Image data is base64 encoded
- All required fields are present

## Backup
Always keep a backup of your config file before making changes.
