# Passmark

A static KTU 2024 scheme pass mark calculator for courses assessed as **40 CIE + 60 ESE**. Enter an internal mark from 0 to 40 to see the minimum end semester exam mark needed to meet both requirements:

**Live calculator:** https://abijithka02.github.io/ktu-pass-mark/

- At least **24/60** in the ESE (40%).
- At least **50/100** across CIE and ESE (50%).

The calculation is `max(24, 50 - internal mark)`. The tool does not assess exam eligibility, CIE-only courses, other mark splits, or future regulation changes.

## Run locally

Serve this directory with any static HTTP server, for example:

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000`. No build step or dependencies are needed. Run the calculation tests with `node --test`.

## Publish with GitHub Pages

In the repository's **Settings → Pages**, select **Deploy from a branch**, then `main` and `/ (root)`. The site will be available at `https://<username>.github.io/<repository>/` after Pages finishes publishing. Relative asset paths make it work under the repository URL.

## Sources

- [KTU 2024 scheme passing criteria and examples](https://www.ktubbabca.in/faq/ktu-2024-passing-criteria)
- [KTU B.Tech Academic Regulations 2024, R 7.17](https://me.cet.ac.in/downloads/26-09-2025/B.Tech%20Academic%20Regulations%20KTU%202024%20Scheme.pdf#page=32)

Check the assessment split for your particular course before using the result.
