---
name: upload-proposal
description: Upload a proposal or document to Google Drive, SharePoint, or Dropbox and get a shareable link. Triggers on phrases like "upload proposal", "save document to Drive", "upload to SharePoint", "share proposal link", "upload file to Dropbox", "store proposal in Drive", "upload contract to SharePoint".
license: MIT
compatibility: Designed for Claude Code
---

# /upload-proposal

Upload a proposal, SOW, NDA, or any BD document to Google Drive, SharePoint, or Dropbox — find or create the right deal folder, version the file if needed, get a shareable link, and optionally attach it to a CRM deal.

## Step 1 — Gather Inputs

Ask the user for the following.

**Required:**
- File path to the document to upload (PDF, DOCX, or any file)
- Deal or company name (to find or create the right folder)

**Optional (ask, don't block on):**
- Specific folder path override
- CRM deal ID to link the document to
- Document type: `proposal` / `sow` / `nda` / `contract` / `other` (default: infer from file name)

## Step 2 — Storage Config Discovery

Check for storage configuration in this order:

1. `GOOGLE_DRIVE_CREDENTIALS` env var (path to credentials JSON) → Google Drive
2. `SHAREPOINT_CLIENT_ID` + `SHAREPOINT_CLIENT_SECRET` + `SHAREPOINT_TENANT_ID` → SharePoint / OneDrive
3. `DROPBOX_ACCESS_TOKEN` env var → Dropbox
4. `~/.claude/storage-config.json`
5. Ask the user

Storage config format:
```json
{
  "provider": "gdrive",
  "credentials_path": "~/.config/gdrive-credentials.json",
  "root_folder_id": "1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs",
  "root_folder_name": "BD Deals"
}
```

Supported providers: `gdrive`, `sharepoint`, `dropbox`

If no config found, ask:
| Question | Required | Default |
|---|---|---|
| Provider (gdrive / sharepoint / dropbox) | Yes | — |
| Credentials path or access token | Yes | — |
| Root folder name (where deals live) | No | `BD Deals` |

After collecting, offer to save to `~/.claude/storage-config.json`. Never display credentials or tokens after saving.

## Step 3 — Validate File

Check that the file exists at the provided path:
- If not found: "File not found at {path} — double-check the path and try again"
- Get file name, extension, and size
- If file is >50MB: warn user "File is {size}MB — this may take a moment to upload"
- Infer document type from file name if not specified: "proposal" in name → proposal, "sow" or "statement" → sow, "nda" → nda, "contract" → contract

## Step 4 — Find or Create Deal Folder

### Google Drive

Search for existing folder by company name:
```
GET https://www.googleapis.com/drive/v3/files?q=name+contains+'{company}'+and+mimeType='application/vnd.google-apps.folder'+and+'{root_folder_id}'+in+parents&fields=files(id,name)
Authorization: Bearer {access_token}
```

If folder found: use it. If multiple found: list and ask user to pick.
If not found: create it:
```
POST https://www.googleapis.com/drive/v3/files
{ "name": "{company}", "mimeType": "application/vnd.google-apps.folder", "parents": ["{root_folder_id}"] }
```

### SharePoint / OneDrive

Check if folder exists:
```
GET https://graph.microsoft.com/v1.0/drives/{drive_id}/root:/{root_folder}/{company}
Authorization: Bearer {access_token}
```

If not found, create:
```
POST https://graph.microsoft.com/v1.0/drives/{drive_id}/root:/{root_folder}:/children
{ "name": "{company}", "folder": {}, "@microsoft.graph.conflictBehavior": "rename" }
```

### Dropbox

Check if folder exists:
```
POST https://api.dropboxapi.com/2/files/get_metadata
Dropbox-API-Arg: {"path": "/{root_folder}/{company}"}
```

Create if not found:
```
POST https://api.dropboxapi.com/2/files/create_folder_v2
{ "path": "/{root_folder}/{company}", "autorename": false }
```

## Step 5 — Check for Existing File (Versioning)

Before uploading, check if a file with the same name exists in the folder.

If it exists:
- Append ` v2` to the new filename (or ` v3`, ` v4`, incrementing)
- Example: `Acme Proposal.pdf` → `Acme Proposal v2.pdf`
- Inform user: "A file with this name already exists. Uploading as {new_filename}."

## Step 6 — Upload File

### Google Drive (multipart upload)

```
POST https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart
Authorization: Bearer {access_token}
Content-Type: multipart/related; boundary=boundary

--boundary
Content-Type: application/json
{"name": "{filename}", "parents": ["{folder_id}"]}

--boundary
Content-Type: {file_mime_type}
{file_content}
--boundary--
```

After upload, create a view-only sharing link:
```
POST https://www.googleapis.com/drive/v3/files/{file_id}/permissions
{ "type": "anyone", "role": "reader" }
GET https://www.googleapis.com/drive/v3/files/{file_id}?fields=webViewLink
```

### SharePoint

```
PUT https://graph.microsoft.com/v1.0/drives/{drive_id}/root:/{root_folder}/{company}/{filename}:/content
Authorization: Bearer {access_token}
Content-Type: {file_mime_type}
{file_content}
```

Get sharing link:
```
POST https://graph.microsoft.com/v1.0/drives/{drive_id}/items/{item_id}/createLink
{ "type": "view", "scope": "organization" }
```

### Dropbox

```
POST https://content.dropboxapi.com/2/files/upload
Authorization: Bearer {access_token}
Dropbox-API-Arg: {"path": "/{root_folder}/{company}/{filename}", "mode": "add", "autorename": true}
Content-Type: application/octet-stream
{file_content}
```

Create sharing link:
```
POST https://api.dropboxapi.com/2/sharing/create_shared_link_with_settings
{ "path": "/{root_folder}/{company}/{filename}", "settings": {"requested_visibility": "public"} }
```

## Step 7 — Attach to CRM (optional)

If CRM deal ID provided:

Check for CRM config: `HUBSPOT_API_KEY`, `SALESFORCE_ACCESS_TOKEN`, or `PIPEDRIVE_API_KEY` env vars, then `~/.claude/crm-config.json`.

**HubSpot — attach as note:**
```
POST https://api.hubapi.com/crm/v3/objects/notes
{
  "properties": {
    "hs_note_body": "{doc_type} uploaded: {filename}\nLink: {shareable_url}\nUploaded: {date}",
    "hs_timestamp": "{now_ms}"
  },
  "associations": [{ "to": {"id": "{deal_id}"}, "types": [{"associationCategory": "HUBSPOT_DEFINED", "associationTypeId": 214}] }]
}
```

**Salesforce — attach as ContentDocument link:**
Create a ContentVersion, then link it to the Opportunity via ContentDocumentLink.

**Pipedrive — attach as file note:**
```
POST https://api.pipedrive.com/v1/notes?api_token={api_key}
{ "deal_id": {deal_id}, "content": "{doc_type}: {filename}\nLink: {shareable_url}" }
```

## Step 8 — Save Log and Confirm

Append to `./upload-log.md`:
```
## {timestamp}
- File: {filename}
- Type: {doc_type}
- Company: {company}
- Folder: {folder_path}
- Shareable URL: {url}
- CRM: {deal_id if linked, else "Not linked"}
- Provider: {provider}
```

Confirm to the user:
- File name and destination folder
- Shareable URL
- Versioning note (if applicable)
- CRM update status

## Error Handling

| Error | Action |
|---|---|
| File not found | "File not found at {path} — check the path and try again" |
| No storage config | Ask for provider and credentials; offer to save |
| Auth failure (401) | "Storage credentials invalid — re-enter your credentials" |
| Folder creation fails | Use root folder directly; note "Could not create {company} subfolder" |
| File already exists | Auto-version (v2, v3…); inform user |
| Upload size limit | Warn if >50MB; proceed if user confirms |
| CRM link fails | Continue — file is uploaded; note "CRM link failed — paste URL manually: {url}" |
| Unsupported file type | Proceed anyway; note that some providers may restrict certain file types |
