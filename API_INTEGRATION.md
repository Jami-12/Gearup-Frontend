# API Integration

| Frontend area | Endpoint | Method |
|---|---|---|
| Authentication | `/api/auth/register`, `/api/auth/login`, `/api/auth/me` | POST, POST, GET/PUT |
| Gear catalogue/details | `/api/gear`, `/api/gear/:id` | GET |
| Provider gear CRUD | `/api/provider`, `/api/provider/:id` | POST, PUT, DELETE |
| Categories | `/api/categories` | GET, POST admin |
| Customer rentals | `/api/rentals`, `/api/rentals/:id` | POST, GET |
| Provider orders | `/api/provider/orders`, `/api/provider/orders/:id` | GET, PATCH |
| Admin operations | `/api/admin/users`, `/api/admin/gear`, `/api/admin/rentals` | GET, PATCH/DELETE |
| Payments | `/api/payments/create` | POST |
| Reviews | `/api/reviews` | POST |

All authenticated calls use the stored JWT `Authorization: Bearer` header. The backend must also permit the frontend origin with credentials.
