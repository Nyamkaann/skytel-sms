# Skytel SMS - Bulk SMS Sender

A Next.js application for marketing teams that reads recipient data from Excel files and sends bulk SMS messages using the Skytel SMS API.

## Features

- 📁 Upload Excel files (drag & drop supported)
- 📥 Download a sample template
- 🗂️ Smart column mapping (select phone and message columns)
- 📊 Data preview before sending
- 📱 Integrated with Skytel SMS API
- 🌍 Mongolian and other language support
- 💬 Real-time status tracking
- 🎨 Modern UI built with Tailwind CSS
- ⚡ Next.js 14 and React 18
- 🔧 TypeScript for type safety
- 🌐 Server-side file processing

## Key Capabilities

### 1. Excel Parsing

- Supports XLSX, XLS, and CSV formats
- Automatically reads and displays data

### 2. Column Mapping

- Choose the column for phone numbers
- Choose the column for messages
- Data validation and filtering

### 3. Data Preview

- Review all data before sending
- Shows row number, phone number, and message
- Status display per row

### 4. Bulk SMS Sending

- Integrated with Skytel SMSGW API
- Send multiple messages in sequence
- Real-time status updates
- Supports Mongolian (Unicode) and Latin text

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Skytel SMS account (ID and password)

### Install

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

### Development

Run the development server:

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

### Production Build

Build the application:

```bash
npm run build
```

Start the production server:

```bash
npm start
```

## Project Structure

```
skytel-sms/
├── app/
│   ├── api/
│   │   ├── parse/
│   │   │   └── route.ts          # Excel parsing endpoint
│   │   └── send-sms/
│   │       └── route.ts          # SMS sending endpoint
│   ├── components/
│   │   ├── SmsForm.tsx           # SMS form component
│   │   └── SmsPreview.tsx        # Preview component
│   ├── types/
│   │   └── index.ts              # TypeScript types
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Home page
├── public/                        # Static files
├── package.json                  # Dependencies
├── tsconfig.json                 # TypeScript config
├── tailwind.config.ts            # Tailwind CSS config
└── next.config.js                # Next.js config
```

## How to Use

### 1. Upload File

- Upload an Excel file (.xlsx, .xls, .csv) or drag & drop it onto the page.

### 2. Map Columns

- Select the column for phone numbers
- Select the column for messages
- Click the button to map columns

### 3. Preview Data

- Confirm the data to be sent
- Re-upload if needed

### 4. SMS Settings

- Sender ID (default: 135511)
- SMSGW ID (default: 1000718)
- These values can be changed in your Skytel account settings

### 5. Send

- Click the "Send SMS" button
- Monitor status in real time
- Review results after completion

## API Endpoints

### POST `/api/parse`

Parse an Excel file

```
Content-Type: multipart/form-data
file: (binary)
```

Response example:

```json
{
  "headers": ["Column1", "Column2"],
  "rows": [["value1", "value2"]],
  "total": 1
}
```

### POST `/api/send-sms`

Send an SMS

Request example:

```json
{
  "phoneNumber": "80123456",
  "message": "Your message",
  "senderId": "135511",
  "smsgwId": "1000718"
}
```

Response example:

```json
{
  "success": true,
  "message": "SMS successfully sent",
  "response": "OK"
}
```

## Error Codes

Common Skytel SMS error codes:

- `ERROR: 101` - Missing parameters
- `ERROR: 102` - Invalid sender phone number
- `ERROR: 103` - Invalid recipient phone number
- `ERROR: 201` - Invalid parameters
- `ERROR: 202` - Authentication failed (IP or ID incorrect)
- `ERROR: 203` - Account disabled
- `ERROR: 206` - No permission to send to other carriers
- `ERROR: 207` - Sender parameter changes not allowed

## Tech Stack

Next.js 14, React 18, TypeScript, Tailwind CSS

