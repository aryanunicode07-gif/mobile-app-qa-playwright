# API Test Cases — DemoBlaze E-Commerce QA

## 1. Objective
Validate DemoBlaze backend API endpoints (`https://api.demoblaze.com`) using HTTP status codes, response payloads, schema checks, and negative input handling. *(Note: SauceDemo is a client-side mock app without a public backend REST API.)*

## 2. Environment
- **Base URL:** `https://api.demoblaze.com`
- **Tools:** Playwright `request` API context / Postman / cURL

## 3. API Test Case Matrix

| Test ID | Method | Endpoint | Scenario | Request Payload / Params | Expected Status | Expected Response | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `API-01` | `GET` | `/entries` | Fetch all homepage products | None | `200 OK` | JSON contains `Items` array with product `id`, `title`, `price`, `cat` | Ready |
| `API-02` | `POST` | `/bycat` | Filter products by category (`notebook`) | `{"cat": "notebook"}` | `200 OK` | JSON `Items` array contains only laptop entries | Ready |
| `API-03` | `POST` | `/view` | Fetch single product details | `{"id": 1}` | `200 OK` | JSON returns `Samsung galaxy s6` with valid `price` and `desc` | Ready |
| `API-04` | `POST` | `/view` | Invalid / non-existent product ID | `{"id": 999999}` | `200 OK` | Empty or error response without server crash | Ready |
| `API-05` | `POST` | `/addtocart` | Add item to cart with valid cookie | `{"id": "<uuid>", "cookie": "user=<id>", "prod_id": 1, "flag": false}` | `200 OK` | Empty success response; item appears in `/viewcart` | Ready |
| `API-06` | `POST` | `/viewcart` | Retrieve cart items for session cookie | `{"cookie": "user=<id>", "flag": false}` | `200 OK` | JSON `Items` array contains added `prod_id` | Ready |
| `API-07` | `POST` | `/deletecart` | Clear cart after order | `{"cookie": "user=<id>"}` | `200 OK` | Response confirms `Item deleted.` | Ready |
| `API-08` | `POST` | `/login` | Invalid password security check | `{"username": "testuser", "password": "wrong"}` | `200 OK` | JSON returns `{"errorMessage": "Wrong password."}` (no auth token) | Ready |