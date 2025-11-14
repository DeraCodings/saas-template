
# Next.js & Supabase SaaS Starter Template

This is a starter template for building a SaaS application using Next.js, Tailwind CSS, and Supabase. It's designed for developers and founders who want to quickly bootstrap their next project with a solid foundation.

## Features

*   **Framework:** [Next.js](https://nextjs.org/) 14 with App Router.
*   **Authentication:** [Supabase Auth](https://supabase.com/docs/guides/auth) for user sign-up, sign-in, and session management.
*   **Styling:** [Tailwind CSS](https://tailwindcss.com/) for utility-first styling.
*   **UI Components:** A set of pre-built components for a landing page and authentication forms.
*   **Database:** [Supabase](https://supabase.com) as the backend and database.
*   **Middleware:** Example middleware for protecting routes.
*   **Landing Page:** A beautiful, responsive landing page with common sections like Hero, Features, Testimonials, and FAQ.

## Getting Started

Follow these steps to get your development environment set up.

### 1. Clone the repository

```bash
git clone https://github.com/your-username/saas-template.git
cd saas-template
```

### 2. Set up your Supabase project

1.  Go to [supabase.com](https://supabase.com) and create a new project.
2.  Go to the **Project Settings** > **API** section.
3.  Find your **Project URL** and **anon (public) key**.

### 3. Configure Environment Variables

Create a `.env.local` file in the root of your project and add your Supabase credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=YOUR_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
```

Replace `YOUR_SUPABASE_URL` and `YOUR_SUPABASE_ANON_KEY` with the values from your Supabase project.

### 4. Install Dependencies and Run the App

```bash
npm install
npm run dev
```

Your app should now be running on [http://localhost:3000](http://localhost:3000).

## Project Structure

*   `app/`: Contains all the routes and pages for the application.
*   `components/`: Shared React components used throughout the application.
*   `hooks/`: Custom React hooks.
*   `lib/`: Utility functions and Supabase client setup.
*   `public/`: Static assets like images and fonts.
*   `middleware.ts`: Next.js middleware for handling protected routes and authentication logic.

## Deployment

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme).

Make sure to set up the environment variables in your Vercel project settings.

## Contributing

Contributions are welcome! Please feel free to submit a pull request.

## License

This project is licensed under the MIT License.
