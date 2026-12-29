# geonumul-portfolio

Personal portfolio site. Static HTML, deployed on Vercel.

- `public/index.html`: the whole page (text, styles, script)
- `public/portrait.jpg`: portrait
- `public/Ko-Geon-CV.pdf`: CV opened by "View CV"
- `public/book/`: page-turning portfolio book, one image pair per page in `pages/`. Rebuild them from a PDF with `python tools/build_book.py book.pdf public/book/pages`
- `public/book-v2/`: second layout of the same book, sharing `public/book/lib`. Rebuild its pages the same way into `public/book-v2/pages`

To preview, run `npx serve public` and open the address it prints.
