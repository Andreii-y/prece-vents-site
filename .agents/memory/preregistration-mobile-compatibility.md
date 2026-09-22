---
name: 2027 mobile-number compatibility
description: Why mobile numbers are API-required but nullable in the 2027 pre-registration table.
---

Require a mobile number for every new 2027 pre-registration through both client and server validation, but keep the database column nullable for historical records.

**Why:** Existing pre-registration records predate the mobile-number field. Making the column non-null would require deleting or fabricating data for those records.

**How to apply:** New submission paths must provide a non-empty mobile number. Read/reporting paths must tolerate null only for older records.