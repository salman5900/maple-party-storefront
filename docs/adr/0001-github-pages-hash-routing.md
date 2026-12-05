# HashRouter and Relative Base Path for GitHub Pages

Static GitHub Pages hosting serves project sites under `/<repo-name>/` without server-side SPA rewrite rules, so refreshing nested `BrowserRouter` routes returns a 404 unless an error-page redirect workaround is maintained. We decided to use `HashRouter` paired with `base: './'` in Vite so deep links, browser refreshes, and static asset URLs resolve identically on localhost, any GitHub Pages repository subpath, or a custom domain with zero repository-name coupling.
