# Logging Middleware

A shared logging middleware component for the notification system.

## Usage

```javascript
import { Log } from '@app/logging-middleware';

await Log('backend', 'info', 'service', 'Notification processed');
```

## Stack Options

- `backend` - Backend services
- `frontend` - Frontend clients

## Level Options

- `debug`
- `info`
- `warn`
- `error`
- `fatal`

## Valid Packages

- **Backend**: cache, controller, cron_job, db, domain, handler, repository, route, service
- **Frontend**: api, component, hook, page, state, style
- **Shared**: auth, config, middleware, utils
