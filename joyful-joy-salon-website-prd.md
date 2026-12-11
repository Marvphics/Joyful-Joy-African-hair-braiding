# Joyful Joy African Hair Braiding Salon
## Website & Appointment Booking System — Product Requirements Document

**Product:** Joyful Joy African Hair Braiding Salon Website  
**Version:** 1.2 — MVP  
**Product type:** Responsive business website with integrated appointment booking  
**Design reference:** https://cliental.vercel.app/  
**Booking reference:** https://app.acuityscheduling.com/schedule/a6736e14  
**Status:** MVP specification

---

## 1. Product Overview

### 1.1 Product Vision

Create a visually distinctive, responsive and interactive website for Joyful Joy African Hair Braiding Salon.

The website will showcase the salon's hairstyles, services, prices, customer experiences and social media presence while allowing visitors to schedule appointments online.

A private admin dashboard will enable the salon owner to manage appointments, services, prices, availability, gallery photographs, testimonials and website information.

This is a dedicated website for one salon. It is not a multi-business SaaS product.

### 1.2 Problem Statement

Customers often have to contact salons through WhatsApp, phone calls or social media to ask about hairstyles, prices and appointment availability. This creates unnecessary communication and makes appointment management difficult.

Joyful Joy needs a central online platform where customers can:

- Discover the salon.
- Explore available hairstyles.
- View service descriptions and prices.
- Check appointment availability.
- Book appointments online.
- Read customer testimonials.
- Find the salon's social media profiles and contact details.

The salon owner needs a centralized dashboard for managing bookings and key website content.

### 1.3 Product Objectives

1. Establish a strong online presence for Joyful Joy.
2. Showcase hairstyles through high-quality photography.
3. Make services and prices easy to access.
4. Enable customers to schedule appointments online.
5. Display authentic customer testimonials.
6. Connect the website to the salon's social media accounts.
7. Provide a polished experience across mobile, tablet and desktop.
8. Give the salon owner control over bookings and website content.

### 1.4 Target Users

**Customers:** Visitors who want to explore hairstyles, compare prices and book appointments.

**Salon administrator:** The person responsible for managing services, appointments, availability and website content.

### 1.5 Product Scope

The application is exclusively for Joyful Joy African Hair Braiding Salon. It will have:

- One public salon website.
- One salon business profile.
- One authorized administrator account initially.
- One shared appointment calendar.
- One customer-facing booking experience.
- One private admin dashboard.

There will be no multi-business registration or public business onboarding.

---

## 2. Design Direction

### 2.1 Design Inspiration

Use Cliental as a reference for its clear visual hierarchy, structured page sections, visual storytelling, interactive interface elements and strong calls to action.

Do not reproduce its branding or layout directly. Adapt the quality of its presentation to the beauty and hair-braiding industry.

### 2.2 Design Principles

**Visual-first design**  
Hairstyle photographs should be a major part of the website. Use authentic photographs of the salon's work rather than relying on generic stock or AI-generated hairstyle imagery.

**Clean composition**  
Use well-defined sections, generous spacing, carefully structured typography and consistent alignment.

**Strong visual hierarchy**  
Customers should immediately understand what the salon offers, which hairstyles are available, how much they cost and how to book.

**Consistency**  
Use consistent buttons, image treatments, typography, spacing, navigation and interaction patterns throughout the website.

**Performance**  
Animations and visual effects must not make the website slow or difficult to use.

### 2.3 Suggested Visual Direction

The final palette should be based on the salon's existing brand identity and photography. A possible direction is:

- Warm ivory or cream backgrounds.
- Deep espresso or charcoal typography.
- Muted beige and brown supporting tones.
- One distinctive accent colour.
- High-quality, natural photography.

Avoid excessive gradients, glowing borders, glassmorphism, generic template layouts and unnecessary decorative elements.

---

## 3. Responsive Design Requirements

Responsiveness is a core product requirement, not an optional enhancement. The website must be designed for different screen sizes rather than simply shrinking the desktop layout.

### 3.1 Mobile: 320px–640px

- Use single-column layouts where appropriate.
- Provide compact navigation with a functional mobile menu.
- Use full-width or appropriately sized booking buttons.
- Adapt hairstyle cards and gallery layouts for small screens.
- Keep booking forms easy to complete.
- Use touch-friendly controls.
- Scale typography and photographs appropriately.
- Prevent horizontal scrolling.
- Ensure sticky elements do not obstruct content or form controls.

A mobile booking call-to-action may remain accessible at the bottom of the screen, provided it does not obstruct content or form controls.

### 3.2 Tablet: 641px–1023px

- Use adaptive two-column layouts where appropriate.
- Maintain suitable image and text proportions.
- Use responsive service and gallery grids.
- Optimize navigation for intermediate screen widths.
- Keep booking forms comfortable to use.

### 3.3 Desktop: 1024px and Above

- Use spacious multi-column layouts.
- Include large editorial photography.
- Use well-organized service grids.
- Maintain consistent content widths.
- Add subtle hover interactions.
- Use whitespace deliberately.

### 3.4 Responsive Testing

Test the finished website at these viewport widths:

| Device viewport | Width |
|---|---:|
| Small mobile | 360px |
| Standard mobile | 390px |
| Large mobile | 430px |
| Tablet | 768px |
| Small desktop | 1024px |
| Laptop | 1280px |
| Large desktop | 1440px |

Test on mobile and desktop browsers. No component should overflow, become inaccessible or require unnecessary horizontal scrolling.

---

## 4. Motion and Interactive Experience

The website should feel alive and responsive without becoming distracting.

### 4.1 Required Motion

**Navigation**
- Smooth mobile menu transitions.
- Subtle link hover indicators.
- Clear active navigation states.

**Hero section**
- Controlled entrance animation for text and imagery.
- Subtle visual movement where appropriate.
- Responsive image presentation.

**Service cards**
- Gentle image zoom on hover.
- Smooth card transitions.
- Clear interaction feedback.

**Gallery**
- Image hover feedback on desktop.
- Tap-to-expand image viewer.
- Smooth opening and closing transitions.

**Testimonials**
- Swipeable carousel on touch devices.
- Previous and next navigation controls.
- Smooth transitions between reviews.

**Page sections**
- Subtle scroll-triggered entrance animations.
- Smooth scrolling for relevant navigation links.

**Buttons**
- Subtle hover, focus and press interactions.

### 4.2 Motion Rules

- Prefer short, controlled animations.
- Do not animate every element.
- Avoid scroll hijacking and unnecessary parallax.
- Avoid heavy autoplay videos.
- Support reduced-motion preferences.
- Ensure interactions work with touch, keyboard and mouse.
- Use CSS transitions for simple interactions and Motion for React only where more complex animation is justified.

---

## 5. Public Website Structure

### 5.1 Homepage

The homepage is the primary landing page. Recommended structure:

**A. Navigation**
- Salon logo or wordmark.
- Home.
- About.
- Services.
- Gallery.
- Contact.
- Book Appointment button.

**B. Hero section**
- Salon name.
- Main headline.
- Short description.
- Prominent booking button.
- Large authentic hairstyle photograph.

**C. About preview**
- Introduce the salon and its African hair-braiding specialization.

**D. Featured services**
- Show selected popular hairstyles with photographs, names and prices.

**E. Why choose Joyful Joy**
- Communicate genuine service qualities and the customer experience.

**F. Hairstyle gallery preview**
- Showcase selected hairstyles and link to the complete gallery.

**G. Customer testimonials**
- Display authentic customer experiences.

**H. Social media preview**
- Introduce the salon's social channels and invite visitors to follow its work.

**I. Booking call to action**
- Provide a prominent final appointment booking section.

**J. Footer**
- Include navigation, business contact details, business hours and social media links.

### 5.2 About Page

Include:
- Salon introduction.
- Brand story.
- Braiding specialization.
- Service philosophy.
- Authentic salon photographs.

### 5.3 Services Page

Display:
- Service categories.
- Hairstyle photographs.
- Service descriptions.
- Prices.
- Estimated appointment durations.
- Booking instructions.
- Book Now buttons.

Use the existing Acuity booking page as the source for the initial service catalogue. All service names, descriptions and prices must be verified before launch.

### 5.4 Gallery Page

Display salon hairstyle photographs in a responsive grid.

Features:
- Category filters where useful.
- Image viewer.
- Responsive image loading.
- Optimized image sizes.

### 5.5 Contact Page

Include:
- Salon phone number.
- Email address.
- Physical location.
- Business hours.
- Social media accounts.
- Directions or map where applicable.
- Booking call to action.

### 5.6 Booking Experience

Implement the booking experience as a clean, step-by-step flow. Customers should not need to register or log in.

---

## 6. Customer Testimonials

Customer testimonials should be an important part of the website because they provide social proof.

### 6.1 Display Requirements

The homepage should feature a dedicated testimonial section.

Each testimonial may contain:
- Customer first name or approved display name.
- Written review.
- Star rating, where genuinely provided.
- Service received, where known.
- Optional customer photograph, with permission.

### 6.2 Testimonial Interaction

- Swipeable mobile carousel.
- Previous and next controls.
- Responsive testimonial cards.
- Smooth transitions.
- Accessible keyboard controls.

### 6.3 Admin Requirements

The salon owner should be able to:
- Add testimonials.
- Edit testimonials.
- Remove testimonials.
- Publish or unpublish testimonials.
- Reorder their display.

Only genuine customer feedback should be published, with permission to use the person's name and testimonial. Do not create fictional reviews or ratings.

---

## 7. Social Media Integration

The website should make the salon's social media presence easy to discover.

### 7.1 Supported Social Channels

Optional links for:
- Instagram.
- Facebook.
- TikTok.
- WhatsApp.

Only display platforms the salon actually uses.

### 7.2 Display Locations

**Header:** A compact social link area if it fits the design.

**Homepage:** A social media section showcasing the salon's content and inviting visitors to follow the brand.

**Footer:** Clearly visible social icons and account links.

**Contact page:** Social handles alongside contact details.

### 7.3 Admin Requirements

The administrator should be able to update:
- Platform name.
- Account handle.
- Profile URL.
- Visibility status.

Social links should open the appropriate external profile. A live social feed or automatic social media API integration is not required for the MVP.

---

## 8. Appointment Booking System

Customers should be able to book appointments directly from the website. No customer account or registration should be required.

### 8.1 Customer Information

- Full name.
- Email address.
- Phone number.
- Optional booking notes.

### 8.2 Booking Flow

1. Visit the website.
2. Open the services section.
3. Select a hairstyle.
4. Review price and estimated duration.
5. Select an available date.
6. Select an available time.
7. Enter contact information.
8. Review booking information.
9. Confirm appointment.
10. Receive confirmation.

The system must validate availability on the server before creating an appointment. Bookings should automatically receive confirmed status after successful submission.

---

## 9. Appointment Management

The salon owner should have a private dashboard.

### 9.1 Dashboard Overview

Display:
- Today's appointments.
- Upcoming appointments.
- Total bookings.
- Completed appointments.
- Quick link to the public website.

### 9.2 Appointment Management

Each booking should display:
- Customer name.
- Selected service.
- Appointment date.
- Appointment time.
- Price.
- Phone number.
- Email address.
- Status.

Appointment statuses:
- Confirmed.
- Completed.
- Cancelled.
- No-show.

Admin actions:
- View appointments.
- Filter appointments.
- Open appointment details.
- Cancel appointments.
- Update appointment status.
- Block unavailable dates and times.

A chronological appointment list is sufficient for the MVP.

---

## 10. Service and Website Content Management

The admin dashboard should contain the following management areas.

### 10.1 Services

- Add and edit hairstyles.
- Update descriptions.
- Change prices.
- Set estimated durations.
- Upload service photographs.
- Activate or deactivate services.

### 10.2 Gallery

- Upload photographs.
- Edit image titles.
- Organize images.
- Remove photographs.
- Change display order.

### 10.3 Testimonials

- Add and edit reviews.
- Publish and unpublish reviews.
- Manage display order.

### 10.4 Website Settings

- Edit salon description.
- Update contact details.
- Update address.
- Update business hours.
- Manage social media handles.
- Manage basic website content.

---

## 11. Database Requirements

Use Supabase PostgreSQL.

### 11.1 Admin Users

Authentication should be handled through Supabase Auth. Only authorized salon administrator accounts may access the private dashboard.

### 11.2 Services

| Field | Type |
|---|---|
| id | UUID |
| category | TEXT |
| name | TEXT |
| description | TEXT |
| image_url | TEXT |
| price_amount | INTEGER |
| price_type | TEXT |
| currency_code | TEXT |
| duration_minutes | INTEGER |
| booking_notes | TEXT |
| is_active | BOOLEAN |
| created_at | TIMESTAMP |
| updated_at | TIMESTAMP |

### 11.3 Business Hours

| Field | Type |
|---|---|
| id | UUID |
| day_of_week | INTEGER |
| opening_time | TIME |
| closing_time | TIME |
| is_closed | BOOLEAN |

### 11.4 Blocked Times

| Field | Type |
|---|---|
| id | UUID |
| start_at | TIMESTAMP |
| end_at | TIMESTAMP |
| reason | TEXT |
| created_at | TIMESTAMP |

### 11.5 Appointments

| Field | Type |
|---|---|
| id | UUID |
| service_id | UUID |
| customer_name | TEXT |
| customer_email | TEXT |
| customer_phone | TEXT |
| customer_notes | TEXT |
| service_name_snapshot | TEXT |
| price_snapshot | INTEGER |
| currency_snapshot | TEXT |
| start_at | TIMESTAMP |
| end_at | TIMESTAMP |
| status | TEXT |
| created_at | TIMESTAMP |
| updated_at | TIMESTAMP |

The service name and price should be saved as snapshots so historical appointments retain their original details when the salon changes its current prices.

### 11.6 Gallery Images

| Field | Type |
|---|---|
| id | UUID |
| image_url | TEXT |
| title | TEXT |
| category | TEXT |
| display_order | INTEGER |
| created_at | TIMESTAMP |

### 11.7 Testimonials

| Field | Type |
|---|---|
| id | UUID |
| customer_display_name | TEXT |
| testimonial_text | TEXT |
| rating | INTEGER |
| service_name | TEXT |
| image_url | TEXT |
| is_published | BOOLEAN |
| display_order | INTEGER |
| created_at | TIMESTAMP |

### 11.8 Website Settings

| Field | Type |
|---|---|
| id | UUID |
| salon_name | TEXT |
| description | TEXT |
| logo_url | TEXT |
| phone | TEXT |
| email | TEXT |
| address | TEXT |
| timezone | TEXT |
| social_links | JSONB |
| updated_at | TIMESTAMP |

---

## 12. Appointment Availability Logic

Available appointment slots must be calculated using:

1. Salon working hours.
2. Selected service duration.
3. Existing confirmed appointments.
4. Blocked periods.
5. Minimum advance booking notice.
6. Optional appointment buffer.
7. Salon time zone.

The application must prevent overlapping confirmed appointments. Server-side validation and database-level conflict protection are required.

---

## 13. Recommended Technology Stack

**Frontend**
- Next.js.
- TypeScript.
- Tailwind CSS.
- shadcn/ui.

**Motion**
- CSS transitions and animations.
- Motion for React for selected complex interactions.

**Backend**
- Next.js Server Actions.
- Next.js Route Handlers.

**Database**
- Supabase PostgreSQL.

**Authentication**
- Supabase Auth.

**Image storage**
- Supabase Storage.

**Email**
- Resend.

**Hosting**
- Vercel.

The entire website, booking system and admin dashboard should exist in one Next.js application.

---

## 14. Security, Performance and Accessibility

### 14.1 Security

- Protect admin routes.
- Restrict administrative operations to authorized users.
- Apply Supabase Row Level Security.
- Keep customer appointment information private.
- Validate all booking submissions on the server.
- Protect API credentials.
- Prevent conflicting bookings.

### 14.2 Performance

- Optimize images with Next.js Image.
- Lazy-load below-the-fold photographs.
- Avoid unnecessarily large animation libraries or video backgrounds.
- Minimize layout shifts.
- Load fonts efficiently.
- Prioritize the homepage hero image.
- Maintain smooth interactions on mobile devices.

### 14.3 Accessibility

- Use semantic HTML.
- Support keyboard navigation.
- Provide visible focus states.
- Maintain sufficient colour contrast.
- Use descriptive image alt text.
- Provide proper form labels.
- Make carousel controls accessible.
- Support reduced-motion preferences.

---

## 15. MVP Exclusions

The following are not required for the initial release:

- Multi-business registration.
- Customer accounts.
- Online payments.
- Staff scheduling.
- Individual braider selection.
- Automated WhatsApp messaging.
- SMS notifications.
- Google Calendar integration.
- Customer loyalty programmes.
- Coupon systems.
- Inventory management.
- Mobile applications.
- Live social media API feeds.
- Advanced analytics.

---

## 16. Implementation Plan

### Phase 1 — Foundation

- Initialize Next.js.
- Configure Supabase.
- Create database tables.
- Implement admin authentication.
- Configure file storage.
- Set up Vercel.

**Deliverable:** Working application foundation and secure admin login.

### Phase 2 — Visual Design and Public Website

- Establish visual direction.
- Create typography and spacing systems.
- Build responsive navigation.
- Develop homepage.
- Develop About page.
- Develop Services page.
- Develop Gallery page.
- Develop Contact page.
- Add testimonials section.
- Add social media links.

**Deliverable:** Complete responsive public salon website.

### Phase 3 — Admin Dashboard

- Build dashboard overview.
- Build appointment management.
- Build services management.
- Build gallery management.
- Build testimonial management.
- Build website settings.
- Build availability management.

**Deliverable:** Functional private salon management dashboard.

### Phase 4 — Booking System

- Implement service selection.
- Implement date selection.
- Calculate available time slots.
- Implement customer details form.
- Implement appointment creation.
- Prevent conflicting bookings.
- Build confirmation page.

**Deliverable:** Customers can book appointments through the website.

### Phase 5 — Notifications

- Configure Resend.
- Create customer confirmation email.
- Create salon booking notification.

**Deliverable:** Working transactional email notifications.

### Phase 6 — Content Integration

- Import the existing Acuity services.
- Verify all prices.
- Add service descriptions and durations.
- Add authentic hairstyle photographs.
- Add genuine customer testimonials.
- Add approved social media handles.
- Configure business information and operating hours.

**Deliverable:** Website populated with verified salon content.

### Phase 7 — Testing and Launch

- Test all supported screen widths.
- Test mobile and desktop navigation.
- Test animations.
- Test gallery interactions.
- Test testimonial carousel.
- Test social links.
- Test service management.
- Test booking flow.
- Test appointment conflict protection.
- Test admin security.
- Test email notifications.
- Test accessibility and performance.

**Deliverable:** Production-ready Joyful Joy website.

---

## 17. MVP Acceptance Criteria

The website is ready to launch when:

1. The public website is fully responsive.
2. The visual design is consistent across screen sizes.
3. Navigation works on mobile, tablet and desktop.
4. Animations work smoothly without obstructing usability.
5. Customers can view authentic hairstyle photographs.
6. Customers can explore services and prices.
7. The website displays genuine customer testimonials.
8. Social media links work correctly.
9. Customers can book appointments without creating accounts.
10. The system prevents overlapping bookings.
11. Customers receive booking confirmations.
12. The owner can manage all appointments.
13. The owner can update services and prices.
14. The owner can manage gallery images.
15. The owner can manage testimonials.
16. The owner can update social media links.
17. The admin dashboard is protected.
18. Customer information remains private.

---

## 18. Final Product Definition

The final product is a dedicated website for Joyful Joy African Hair Braiding Salon.

It combines two integrated experiences:

### Public Website

- Brand presentation.
- Hairstyle showcase.
- Service catalogue.
- Pricing.
- Gallery.
- Testimonials.
- Social media presence.
- Online appointment booking.

### Private Admin Dashboard

- Appointment management.
- Service management.
- Pricing management.
- Gallery management.
- Testimonial management.
- Availability management.
- Website content settings.

### Product Quality Standard

The website must feel intentionally designed, visually engaging and professionally developed. It should not look like a generic AI-generated template.

Its visual identity should come from the salon's own branding, photography, content and customer experiences.

The booking process must remain simple, and the website must be equally usable on mobile, tablet and desktop.

**The goal is not simply to put Joyful Joy online. It is to build a professional digital storefront that showcases the salon's work and turns website visitors into booked appointments.**
