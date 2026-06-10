# HACKATHON — Implementation Plan

## Completed Phases (✅)
- Phase 0: Compilation Fixes
- Phase 1: API Integration
- Phase 2: Backend Features (basic)
- Phase 3: Frontend Features (basic)
- Phase 4: Code Quality

---

## Phase 5 — 3-Role Marketplace System ✅ Complete

### 5A: Backend Model Changes
| # | Change | Status |
|---|---|---|
| 5.1 | Create `Role` enum (`BUYER`, `SELLER`, `ADMIN`) | ✅ |
| 5.2 | Create `Category` entity (id, name, description, imageUrl) | ✅ |
| 5.3 | Modify `User`: `role` String → `Role` enum, add `storeName`, `storeDescription` | ✅ |
| 5.4 | Modify `Product`: add `@ManyToOne User seller`, `category` String → `@ManyToOne Category` | ✅ |
| 5.5 | Update `UserPrincipal.getAuthorities()` for new Role enum | ✅ |

### 5B: Backend DTOs & Repositories
| # | Change | Status |
|---|---|---|
| 5.6 | Create `CategoryRepository` | ✅ |
| 5.7 | Update `UserDto` — add `role`, `storeName`, `storeDescription` | ✅ |
| 5.8 | Create `SellerDashboardDto`, `AdminDashboardDto`, `BuyerDashboardDto` | ✅ |
| 5.9 | Add `ProductRepository` queries: `findBySellerId()`, `findByCategoryId()` | ✅ |
| 5.10 | Update `OrderRepository` — findByUserId, countByUserId | ✅ |

### 5C: Backend Services
| # | Change | Status |
|---|---|---|
| 5.11 | Update `UserService` — default role `BUYER`, seller registration with storeName | ✅ |
| 5.12 | Update `ProductService` — seller-scoped CRUD, categories | ✅ |
| 5.13 | Update `OrderService` — `getOrdersBySeller()`, `getOrdersByUser()`, revenue | ✅ |
| 5.14 | Create `DashboardService` — buyer dashboard, seller stats, admin stats | ✅ |

### 5D: Backend Controllers
| # | Change | Status |
|---|---|---|
| 5.15 | Update `AuthController.register()` — accept role, storeName/Description | ✅ |
| 5.16 | Create `SellerController` — dashboard, products, orders | ✅ |
| 5.17 | Create `AdminController` — users, products, orders, categories | ✅ |
| 5.18 | Create `BuyerController` — dashboard data | ✅ |

### 5E: Backend Security
| # | Change | Status |
|---|---|---|
| 5.19 | Update `SecurityConfig` — role matchers for `/api/seller/**` and `/api/admin/**` | ✅ |
| 5.20 | Update `ProductController` — POST/PUT/DELETE for sellers, ownership checks | ✅ |

### 5F: Seed Data
| # | Change | Status |
|---|---|---|
| 5.21 | Create `scripts/generate-seed-data.js` — Node.js script | ✅ |
| 5.22 | Generated `seed_data.sql` — 1 admin + 8 sellers + 5 buyers, 8 categories, 905 products, 16 orders | ✅ |
| 5.23 | Configured `application.properties` — `spring.sql.init.mode=always`, `spring.jpa.defer-datasource-initialization=true` | ✅ |

### 5G: Frontend Changes
| # | Change | Status |
|---|---|---|
| 5.24 | Update `api.js` — add all new dashboard/admin API endpoints | ✅ |
| 5.25 | Update `App.js` — add 10 dashboard routes with role protection | ✅ |
| 5.26 | Update `Navbar` — role-based navigation, dashboard link, avatar fix | ✅ |
| 5.27 | Update `RegisterPage` — seller checkbox + store name/description fields | ✅ |
| 5.28 | Create `BuyerDashboard` — order summary, recommendations, stats | ✅ |
| 5.29 | Create `SellerDashboard` — product table, sales stats, orders | ✅ |
| 5.30 | Create `AdminDashboard` — overview, links to user/product/order mgmt | ✅ |
| 5.31 | Create `ProductForm` — reusable create/edit form for sellers | ✅ |
| 5.32 | Create `AdminUsersPage` — user list with role changer (BUYER/SELLER/ADMIN) | ✅ |
| 5.33 | Create `AdminOrdersPage` — all orders with pagination & status management | ✅ |
| 5.34 | Create `AdminProductsPage` — all products across sellers, paginated | ✅ |
| 5.35 | Create `DashboardRedirect` — auto-redirects by role | ✅ |
