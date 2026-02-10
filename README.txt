COMFY STORE (React + Vite, React Router, RTK, Axios and React Query)

* Start and configure the app (Front-end)
    - Install the app with Vite (URL: https://vite.dev/guide/)
        $ npm create vite@latest my-vue-app -- --template react
            > Ok to proceed? (y) y
            > Use Vite 8 beta (Experimental)?: No
            > Install with npm and start now? Yes

        $ npm install   // Install dependencies
        $ npm run dev   // Run app

    - Install dependencies
        + TailwindCSS
            $ npm install -D tailwindcss@3 postcss autoprefixer
            $ npx tailwindcss init
        + DaisyUI + TailwindCSS Typography
            $ npm i -D daisyui@v4
            $ npm install -D @tailwindcss/typography

    - Uninstall dependencies
        $ npm uninstall {{PACKAGE_NAME}}