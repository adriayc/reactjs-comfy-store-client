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
        + Axios
            $ npm install axios
        + Day.js
            $ npm install dayjs
        + React Icons
            $ npm install react-icons --save
        + React Router Dom
            $ npm i react-router-dom
        + React Toastify
            $ npm i --save react-toastify
        + Redux Toolkit
            $ npm install @reduxjs/toolkit react-redux
        + React Query
            $ npm i @tanstack/react-query
            $ npm i @tanstack/react-query-devtools

    - Uninstall dependencies
        $ npm uninstall {{PACKAGE_NAME}}

* Back-End
    - API Documentation: https://documenter.getpostman.com/view/18152321/2s9Xy5KpTi#ac5756ba-a31f-48f6-9f22-4b7f534599e4
    - Base URL: https://strapi-store-server.onrender.com/api