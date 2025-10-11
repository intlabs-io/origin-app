# Restructured Service

A Python-based FastAPI service for processing PDF, DOCX, and PPTX documents with pagination and transformation capabilities using intelligent redaction and exclusion rules.

## Overview

The Restructured service provides document processing capabilities across three file types:

- **PDF**: Direct processing with pagination and transformation
- **DOCX**: Converts to PDF then applies pagination and transformation
- **PPTX**: Converts to PDF then applies pagination and transformation

Each file type supports two main operations:

- **Paginate**: Splits documents into individual pages for preview purposes
- **Transform**: Applies rule-based redaction and exclusion operations

## API Endpoints

### 1. PDF Endpoints

#### PDF Paginate

**URL**: `POST /restructured-api/pdf/paginate`

Splits a PDF document into individual pages and uploads them to storage.

##### Request Body Structure

```json
{
  "input": {
    "storageType": "S3",
    "dataType": "PDF",
    "reference": {
      "bucket": "my-input-bucket",
      "prefix": "documents/report.pdf",
      "region": "us-east-1"
    },
    "credential": {
      "credentialType": "S3",
      "secrets": {
        "secret": "aws-secret-key"
      },
      "resources": {
        "id": "aws-resource-id"
      }
    }
  },
  "output": {
    "storageType": "S3",
    "dataType": "PDF",
    "reference": {
      "bucket": "my-output-bucket",
      "prefix": "paginated/report",
      "region": "us-east-1"
    },
    "credential": {
      "credentialType": "S3",
      "secrets": {
        "secret": "aws-secret-key"
      },
      "resources": {
        "id": "aws-resource-id"
      }
    }
  }
}
```

##### Expected Response

```json
{
  "message": "Success: 15 pages paginated",
  "totalPages": 15
}
```

##### Output Files Created

For a 15-page PDF, the following files will be created:

- `output/key/pages/1.pdf` - Contains page 1
- `output/key/pages/2.pdf` - Contains page 2
- `output/key/pages/3.pdf` - Contains page 3
- ...and so on

#### PDF Transform

**URL**: `POST /restructured-api/pdf/transform`

Applies transformation rules to a PDF document with support for redaction and exclusion operations.

##### Request Body Structure

```json
{
  "input": {
    "storageType": "S3",
    "dataType": "PDF",
    "reference": {
      "bucket": "my-input-bucket",
      "prefix": "documents/confidential-report.pdf",
      "region": "us-east-1"
    },
    "credential": {
      "credentialType": "S3",
      "secrets": {
        "secret": "aws-secret-key"
      },
      "resources": {
        "id": "aws-resource-id"
      }
    }
  },
  "output": {
    "storageType": "S3", 
    "dataType": "PDF",
    "reference": {
      "bucket": "my-output-bucket",
      "prefix": "processed/redacted-report.pdf",
      "region": "us-east-1"
    },
    "credential": {
      "credentialType": "S3",
      "secrets": {
        "secret": "aws-secret-key"
      },
      "resources": {
        "id": "aws-resource-id"
      }
    }
  },
  "rules": [
    {
      "id": "redact-ssn",
      "action": "REDACT",
      "target": "WORDS",
      "text": "\\d{3}-\\d{2}-\\d{4}",
      "pages": [1, 2, 3]
    },
    {
      "id": "exclude-confidential-pages",
      "action": "EXCLUDE",
      "target": "PAGES",
      "text": "CONFIDENTIAL",
      "pages": []
    }
  ],
  "meta": {
    "pageNumber": 2
  }
}
```

##### Expected Response

```json
{
  "message": "Transform completed successfully",
  "outputReference": {
    "storageType": "S3",
    "dataType": "PDF",
    "reference": {
      "bucket": "my-output-bucket",
      "prefix": "processed/redacted-report.pdf",
      "region": "us-east-1"
    },
    "credential": {
      "credentialType": "S3",
      "secrets": {
        "secret": "aws-secret-key"
      },
      "resources": {
        "id": "aws-resource-id"
      }
    }
  }
}
```

### 2. DOCX Endpoints

#### DOCX Paginate

**URL**: `POST /restructured-api/docx/paginate`

Converts a DOCX document to PDF and then splits it into individual pages.

##### Request Body Structure

```json
{
  "input": {
    "storageType": "GOOGLEDRIVE",
    "dataType": "DOCX",
    "reference": {
      "id": "1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms",
      "url": "https://docs.google.com/document/d/...",
      "name": "Employee Handbook.docx",
      "type": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "iconUrl": "https://drive.google.com/...",
      "embedUrl": "https://docs.google.com/document/d/.../edit",
      "mimeType": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "serviceId": "googledrive",
      "sizeBytes": 245760,
      "description": "Company employee handbook",
      "lastEditedUtc": 1640995200
    },
    "credential": {
      "credentialType": "GOOGLEDRIVE",
      "authType": "oauth2",
      "name": "Google Drive Access",
      "description": "Access to company Google Drive",
      "id": 123,
      "meta": {},
      "owner": "user@company.com",
      "secrets": {
        "accessToken": "ya29.a0ARrdaM...",
        "refreshToken": "1//04..."
      },
      "resources": {
        "expiresAt": 1640999999
      },
      "uuid": "550e8400-e29b-41d4-a716-446655440000"
    }
  },
  "output": {
    "storageType": "S3",
    "dataType": "PDF",
    "reference": {
      "bucket": "processed-docs",
      "prefix": "handbook-pages",
      "region": "us-east-1"
    },
    "credential": {
      "credentialType": "S3",
      "secrets": {
        "secret": "aws-secret-key"
      },
      "resources": {
        "id": "aws-resource-id"
      }
    }
  }
}
```

##### Expected Response

```json
{
  "message": "Success: 8 pages paginated", 
  "totalPages": 8
}
```

#### DOCX Transform

**URL**: `POST /restructured-api/docx/transform`

Converts a DOCX document to PDF and applies transformation rules.

##### Request Body Structure

```json
{
  "input": {
    "storageType": "ONEDRIVE",
    "dataType": "DOCX",
    "reference": {
      "id": "01BYE5RZ6QN3ZWBTUQOJDK2QJVX6A4XO3T",
      "name": "Financial Report Q4.docx"
    },
    "credential": {
      "credentialType": "ONEDRIVE",
      "authType": "oauth2",
      "name": "OneDrive Business",
      "description": "Access to company OneDrive",
      "id": 456,
      "meta": {},
      "owner": "finance@company.com",
      "secrets": {
        "accessToken": "EwAIA...",
        "refreshToken": "M.C507..."
      },
      "resources": {
        "expiresAt": 1640999999
      },
      "uuid": "550e8400-e29b-41d4-a716-446655440001"
    }
  },
  "output": {
    "storageType": "S3",
    "dataType": "PDF", 
    "reference": {
      "bucket": "secure-docs",
      "prefix": "finance/q4-report-redacted.pdf",
      "region": "us-west-2"
    },
    "credential": {
      "credentialType": "S3",
      "secrets": {
        "secret": "aws-secret-key"
      },
      "resources": {
        "id": "aws-resource-id"
      }
    }
  },
  "rules": [
    {
      "id": "redact-salaries",
      "action": "REDACT",
      "target": "PARAGRAPHS",
      "text": "salary",
      "pages": [2, 3]
    }
  ]
}
```

### 3. PPTX Endpoints

#### PPTX Paginate

**URL**: `POST /restructured-api/pptx/paginate`

Converts a PPTX presentation to PDF and splits it into individual slides.

##### Request Body Structure

```json
{
  "input": {
    "storageType": "S3",
    "dataType": "PPTX",
    "reference": {
      "bucket": "presentations",
      "prefix": "quarterly-review.pptx",
      "region": "us-east-1"
    },
    "credential": {
      "credentialType": "S3",
      "secrets": {
        "secret": "aws-secret-key"
      },
      "resources": {
        "id": "aws-resource-id"
      }
    }
  },
  "output": {
    "storageType": "S3",
    "dataType": "PDF",
    "reference": {
      "bucket": "slide-previews",
      "prefix": "quarterly-slides",
      "region": "us-east-1"
    },
    "credential": {
      "credentialType": "S3",
      "secrets": {
        "secret": "aws-secret-key"
      },
      "resources": {
        "id": "aws-resource-id"
      }
    }
  }
}
```

##### Expected Response

```json
{
  "message": "Success: 12 pages paginated",
  "totalPages": 12
}
```

#### PPTX Transform

**URL**: `POST /restructured-api/pptx/transform`

Converts a PPTX presentation to PDF and applies transformation rules.

##### Request Body Structure

```json
{
  "input": {
    "storageType": "S3",
    "dataType": "PPTX",
    "reference": {
      "bucket": "presentations",
      "prefix": "company-strategy.pptx", 
      "region": "us-east-1"
    },
    "credential": {
      "credentialType": "S3",
      "secrets": {
        "secret": "aws-secret-key"
      },
      "resources": {
        "id": "aws-resource-id"
      }
    }
  },
  "output": {
    "storageType": "S3",
    "dataType": "PDF",
    "reference": {
      "bucket": "public-docs",
      "prefix": "strategy-public.pdf",
      "region": "us-east-1"
    },
    "credential": {
      "credentialType": "S3",
      "secrets": {
        "secret": "aws-secret-key"
      },
      "resources": {
        "id": "aws-resource-id"
      }
    }
  },
  "rules": [
    {
      "id": "exclude-internal-slides",
      "action": "EXCLUDE",
      "target": "PAGES",
      "text": "INTERNAL ONLY",
      "pages": []
    }
  ]
}
```

## Transformation Rules System

### Rule Structure

Each transformation rule contains the following fields:

- **`id`**: Unique identifier for the rule
- **`action`**: Action to perform (`"REDACT"` or `"EXCLUDE"`)
- **`target`**: Target object type (`"WORDS"`, `"PARAGRAPHS"`, or `"PAGES"`)
- **`text`**: Text to match (supports exact text and regex patterns)
- **`pages`**: Array of page numbers to limit rule application (empty array = all pages)

### Action Types

#### REDACT

- **WORDS**: Blackout specific words/phrases with dark rectangles
- **PARAGRAPHS**: Blackout entire paragraphs containing the text
- **PAGES**: Replace entire pages with "This page has been redacted" message

#### EXCLUDE

- **WORDS**: Cross out specific words/phrases
- **PARAGRAPHS**: Cross out entire paragraphs containing the text
- **PAGES**: Remove entire pages from the document

### Target Types

#### WORDS

Targets specific words or phrases in the document. Supports:

- **Exact text matching**: `"confidential"`
- **Regex patterns**: `"\\d{3}-\\d{2}-\\d{4}"` (for SSN format)
- **Case-insensitive matching**: Automatically applied

#### PARAGRAPHS

Targets entire paragraphs that contain the specified text. Uses intelligent document parsing to identify paragraph boundaries.

#### PAGES

Targets entire pages that contain the specified text. Useful for removing or redacting complete pages based on content.

### Page Filtering

The `pages` array allows you to limit rule application to specific pages:

- **Empty array `[]`**: Apply rule to all pages
- **Specific pages `[1, 3, 5]`**: Apply rule only to pages 1, 3, and 5
- **Single page `[2]`**: Apply rule only to page 2

### Single Page Mode

Use the `meta.pageNumber` field to process only a specific page:

```json
{
  "meta": {
    "pageNumber": 3
  }
}
```

This processes only page 3, which is useful for preview or selective processing.

## Example Use Cases

### Example 1: Redacting Personal Information

**Request:**

```json
{
  "input": {
    "storageType": "S3",
    "dataType": "PDF",
    "reference": {
      "bucket": "hr-documents",
      "prefix": "employee-records.pdf",
      "region": "us-east-1"
    },
    "credential": {
      "credentialType": "S3",
      "secrets": {
        "secret": "aws-secret"
      },
      "resources": {
        "id": "hr-access"
      }
    }
  },
  "output": {
    "storageType": "S3",
    "dataType": "PDF",
    "reference": {
      "bucket": "public-documents",
      "prefix": "employee-records-redacted.pdf",
      "region": "us-east-1"
    },
    "credential": {
      "credentialType": "S3",
      "secrets": {
        "secret": "aws-secret"
      },
      "resources": {
        "id": "public-access"
      }
    }
  },
  "rules": [
    {
      "id": "redact-ssn",
      "action": "REDACT",
      "target": "WORDS",
      "text": "\\d{3}-\\d{2}-\\d{4}",
      "pages": []
    },
    {
      "id": "redact-phone",
      "action": "REDACT", 
      "target": "WORDS",
      "text": "\\(\\d{3}\\) \\d{3}-\\d{4}",
      "pages": []
    },
    {
      "id": "exclude-salary-info",
      "action": "EXCLUDE",
      "target": "PARAGRAPHS",
      "text": "salary",
      "pages": [2, 3, 4]
    }
  ]
}
```

### Example 2: Converting and Paginating DOCX

**Request:**

```json
{
  "input": {
    "storageType": "GOOGLEDRIVE",
    "dataType": "DOCX",
    "reference": {
      "id": "1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms",
      "url": "https://docs.google.com/document/d/...",
      "name": "Manual.docx",
      "type": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "mimeType": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "serviceId": "googledrive",
      "sizeBytes": 1048576,
      "description": "User manual",
      "lastEditedUtc": 1640995200
    },
    "credential": {
      "credentialType": "GOOGLEDRIVE",
      "authType": "oauth2",
      "name": "Google Drive",
      "id": 123,
      "owner": "user@company.com",
      "secrets": {
        "accessToken": "ya29.a0ARrdaM...",
        "refreshToken": "1//04..."
      },
      "resources": {
        "expiresAt": 1640999999
      },
      "uuid": "550e8400-e29b-41d4-a716-446655440000"
    }
  },
  "output": {
    "storageType": "S3",
    "dataType": "PDF",
    "reference": {
      "bucket": "manual-pages",
      "prefix": "user-manual",
      "region": "us-west-2"
    },
    "credential": {
      "credentialType": "S3",
      "secrets": {
        "secret": "aws-secret"
      },
      "resources": {
        "id": "aws-resource-id"
      }
    }
  }
}
```

## Request Body Field Descriptions

### Storage Types

- **`"S3"`**: Amazon S3 storage
- **`"GOOGLEDRIVE"`**: Google Drive storage
- **`"ONEDRIVE"`**: Microsoft OneDrive storage

### Data Types

- **`"PDF"`**: Portable Document Format
- **`"DOCX"`**: Microsoft Word documents
- **`"PPTX"`**: Microsoft PowerPoint presentations

### Storage References

#### S3 Reference

- **`bucket`**: S3 bucket name
- **`prefix`**: File path within the bucket
- **`region`**: AWS region (e.g., "us-east-1")

#### Google Drive Reference

- **`id`**: Google Drive file ID
- **`url`**: Direct file URL
- **`name`**: Display name of the file
- **`type`**: File type identifier
- **`iconUrl`**: Icon URL for the file
- **`embedUrl`**: Embed URL for the file
- **`mimeType`**: MIME type of the file
- **`serviceId`**: Service identifier ("googledrive")
- **`sizeBytes`**: File size in bytes
- **`description`**: File description
- **`lastEditedUtc`**: Last edit timestamp

#### OneDrive Reference

- **`id`**: OneDrive file ID
- **`name`**: Display name of the file

### Credentials

#### S3 Credentials

- **`credentialType`**: "S3"
- **`secrets.secret`**: AWS secret access key
- **`resources.id`**: Resource identifier

#### Google Drive Credentials

- **`credentialType`**: "GOOGLEDRIVE"
- **`authType`**: Authentication type (usually "oauth2")
- **`name`**: Credential name
- **`description`**: Credential description
- **`id`**: Numeric credential ID
- **`meta`**: Additional metadata
- **`owner`**: Owner email address
- **`secrets.accessToken`**: OAuth2 access token
- **`secrets.refreshToken`**: OAuth2 refresh token
- **`resources.expiresAt`**: Token expiration timestamp
- **`uuid`**: Unique credential identifier

#### OneDrive Credentials

Similar structure to Google Drive credentials with OneDrive-specific tokens.

### Meta Configuration

- **`pageNumber`**: Optional page number for single page processing (1-based)

## Conversion Process

### DOCX to PDF

DOCX files are converted to PDF using the Gotenberg service before processing. The conversion:

- Preserves formatting and layout
- Maintains text searchability
- Converts embedded images and graphics
- Retains document structure for rule application

### PPTX to PDF

PPTX files are converted to PDF using the Gotenberg service before processing. The conversion:

- Each slide becomes a separate PDF page
- Preserves slide layouts and formatting
- Maintains text and graphic elements
- Enables text-based rule matching

## Error Handling

The service returns appropriate HTTP status codes:

- **200**: Success
- **400**: Bad Request (validation errors, unsupported file types, file size limits)
- **422**: Unprocessable Entity (validation errors with specific field details)
- **500**: Internal Server Error (processing failures, storage errors, conversion errors)

Error responses include detailed error messages and field-specific validation information.

## Limitations

- **Maximum PDF pages**: 10,000 pages per document for pagination
- **File conversion**: Requires Gotenberg service for DOCX/PPTX conversion
- **Text matching**: Case-insensitive by default
- **Regex support**: Basic regex patterns supported for text matching
- **Single page mode**: Only processes specified page when `meta.pageNumber` is set
- **Storage dependencies**: Requires appropriate credentials for each storage type
