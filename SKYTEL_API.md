# Skytel SMS Gateway Integration Guide

## Skytel SMSGW API Overview

This application integrates with the Skytel SMS Gateway (SMSGW) to send bulk SMS messages.

## Required Configuration

### Account Details

- **Login Name**: 135511
- **SMSGW ID**: 1000718

To update these values:

1. Modify `.env.local` file or
2. Update values in the SMS form UI before sending

## API Endpoints

### 1. Send SMS (Latin Text)

```
https://smsgw.skytel.mn/SMSGW-war/pushsms?id={SMSGW_ID}&src={SENDER_ID}&dest={PHONE_NUMBER}&text={MESSAGE}
```

### 2. Send SMS (Mongolian/Unicode Text)

```
https://smsgw.skytel.mn/SMSGW-war/unicode?id={SMSGW_ID}&src={SENDER_ID}&dest={PHONE_NUMBER}&text={MESSAGE}
```

## Parameters

| Parameter | Description                                    | Example       |
| --------- | ---------------------------------------------- | ------------- |
| `id`      | SMSGW ID (from registration)                   | `1000718`     |
| `src`     | Sender ID (SMS sender number)                  | `135511`      |
| `dest`    | Recipient phone number (8 digits, Skytel only) | `80123456`    |
| `text`    | Message content (max 160 characters)           | `Hello World` |

## SMS Response Codes

### Success

- **OK** - SMS successfully sent

### Error Codes

| Code | Meaning                          | Solution                                      |
| ---- | -------------------------------- | --------------------------------------------- |
| 101  | Insufficient parameter           | Verify all required parameters are provided   |
| 102  | Invalid src phone number         | Check sender ID is correct                    |
| 103  | Invalid dest phone number        | Phone number must be 8 digits                 |
| 201  | Invalid parameter(s)             | Check all parameter values                    |
| 202  | Not authenticated                | Verify ID, IP address whitelist, and password |
| 203  | Account disabled                 | Contact Skytel support                        |
| 206  | Cannot send to other network     | Skytel numbers only                           |
| 207  | Change src parameter not allowed | Sender ID cannot be changed for this account  |

## Restrictions

1. **Phone Number**: Must be 8-digit Skytel numbers only
2. **Message Length**: Maximum 160 characters
3. **Character Support**:
   - Latin characters (ASCII)
   - Mongolian characters (Unicode encoded)
4. **Timeout**: Server must respond within 20 seconds
5. **IP Whitelist**: Your server IP must be registered in Skytel admin panel

## Character Encoding

The application automatically detects the message language:

- **Latin Text** → Uses `pushsms` endpoint
- **Mongolian/Unicode** → Uses `unicode` endpoint

## Configuration in Skytel Admin Panel

### Allowed IP List

Navigate to: Change configurations → Allowed IP List

Add your server IP addresses separated by semicolons (;):

```
203.119.123.45;203.119.123.46
```

## Testing

You can test with these URLs directly:

### Latin Text

```
https://smsgw.skytel.mn/SMSGW-war/pushsms?id=1000718&src=135511&dest=80123456&text=test
```

### Mongolian Text

```
https://smsgw.skytel.mn/SMSGW-war/unicode?id=1000718&src=135511&dest=80123456&text=Туршилт
```

## Bulk SMS Sending Process

1. **Upload Excel File** - Contains phone numbers and messages
2. **Map Columns** - Specify which columns contain numbers and messages
3. **Preview Data** - Review before sending
4. **Configure Sender** - Set sender ID and SMSGW ID
5. **Send** - Click send button to start bulk sending
6. **Monitor** - Watch real-time status updates
7. **Review Results** - Check which messages succeeded/failed

## Error Handling

The application includes built-in error handling:

- Automatic retry on network failures (not on API errors)
- Detailed error messages from Skytel
- Individual message status tracking
- Validation of phone numbers and message length
- Timeout protection (20 seconds per request)

## Performance Notes

- Messages are sent sequentially with 500ms delay between requests
- This prevents server overload
- For large files, expect 1 message per second
- Each message is tracked individually

## Security

- Credentials are configurable via environment variables
- No hardcoded credentials in code
- All API communication uses HTTPS
- Server-side validation of all parameters

## Support & Documentation

- Skytel SMSGW Admin Panel: Available with your account
- Contact Skytel support for account issues
- For application issues, check error logs and error codes above
