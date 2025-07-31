import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./client/index.html", "./client/src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        card: {
          DEFAULT: "var(--card)",
          foreground: "var(--card-foreground)",
        },
        popover: {
          DEFAULT: "var(--popover)",
          foreground: "var(--popover-foreground)",
        },
        primary: {
          DEFAULT: "var(--primary)",
          foreground: "var(--primary-foreground)",
        },
        secondary: {
          DEFAULT: "var(--secondary)",
          foreground: "var(--secondary-foreground)",
        },
        muted: {
          DEFAULT: "var(--muted)",
          foreground: "var(--muted-foreground)",
        },
        accent: {
          DEFAULT: "var(--accent)",
          foreground: "var(--accent-foreground)",
        },
        destructive: {
          DEFAULT: "var(--destructive)",
          foreground: "var(--destructive-foreground)",
        },
        border: "var(--border)",
        input: "var(--input)",
        ring: "var(--ring)",
        chart: {
          "1": "var(--chart-1)",
          "2": "var(--chart-2)",
          "3": "var(--chart-3)",
          "4": "var(--chart-4)",
          "5": "var(--chart-5)",
        },
        sidebar: {
          DEFAULT: "var(--sidebar-background)",
          foreground: "var(--sidebar-foreground)",
          primary: "var(--sidebar-primary)",
          "primary-foreground": "var(--sidebar-primary-foreground)",
          accent: "var(--sidebar-accent)",
          "accent-foreground": "var(--sidebar-accent-foreground)",
          border: "var(--sidebar-border)",
          ring: "var(--sidebar-ring)",
        },
        // Olive Green Custom Colors
        olive: {
          50: "hsl(90, 25%, 95%)",
          100: "hsl(90, 25%, 85%)",
          200: "hsl(90, 22%, 75%)",
          300: "hsl(90, 20%, 65%)",
          400: "hsl(90, 20%, 55%)",
          500: "hsl(90, 18.9%, 45.5%)", // Primary #6E8A5F
          600: "hsl(90, 20%, 35%)",
          700: "hsl(90, 22%, 25%)",
          800: "hsl(90, 25%, 15%)",
          900: "hsl(90, 30%, 8%)",
        },
        beige: {
          50: "hsl(38.6, 15.8%, 96.5%)", // #FDF9F6
          100: "hsl(38.6, 15.8%, 90%)",
          200: "hsl(38.6, 15%, 80%)",
          300: "hsl(38.6, 15%, 70%)",
          400: "hsl(38.6, 15%, 60%)",
          500: "hsl(38.6, 15%, 50%)",
          600: "hsl(38.6, 15%, 40%)",
          700: "hsl(38.6, 15%, 30%)",
          800: "hsl(38.6, 15%, 20%)",
          900: "hsl(38.6, 15%, 10%)",
        },
        brown: {
          50: "hsl(30, 20%, 95%)",
          100: "hsl(30, 20%, 85%)",
          200: "hsl(30, 20%, 75%)",
          300: "hsl(30, 20%, 65%)",
          400: "hsl(30, 20%, 55%)",
          500: "hsl(30, 20%, 45%)",
          600: "hsl(30, 23.8%, 29.4%)", // #4B3F2F
          700: "hsl(30, 25%, 20%)",
          800: "hsl(30, 25%, 15%)",
          900: "hsl(30, 25%, 8%)",
        },
      },
      keyframes: {
        "accordion-down": {
          from: {
            height: "0",
          },
          to: {
            height: "var(--radix-accordion-content-height)",
          },
        },
        "accordion-up": {
          from: {
            height: "var(--radix-accordion-content-height)",
          },
          to: {
            height: "0",
          },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate"), require("@tailwindcss/typography")],
} satisfies Config;
