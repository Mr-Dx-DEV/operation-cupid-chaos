# operation-cupid-chaos 💌

A one-page gag website for asking someone on a date — the "no" button dodges away from your cursor, there's a fake $499 confirmation fee, and it ends with an actual date/time/food summary.

No framework, no build step — plain HTML, CSS, and JS.

## Preview

<table>
<tr>
<td><img src="screenshots/ask.png" width="260" alt="the ask screen" /></td>
<td><img src="screenshots/food.png" width="260" alt="food vibe picker" /></td>
</tr>
<tr>
<td><img src="screenshots/accept.png" width="260" alt="acceptance screen" /></td>
<td><img src="screenshots/final.png" width="260" alt="final confirmation" /></td>
</tr>
</table>

## The flow

1. **The ask** — "Will you go on a date with me?" YES button, and a "no" button that jumps to a random spot on the card every time it's hovered or tapped.
2. **The shock** — "WAIT YOU ACTUALLY SAID YES??"
3. **Pick a day and time** — simple date + time form.
4. **Pick the vibe** — Pizza, Sushi, Burgers, Pasta, Tacos, or Ramen.
5. **Accept** — confirms the plan, drops in the chosen time.
6. **The joke fee** — a fake "$499 Date Agreement" payment screen (with a "go back" escape hatch).
7. **Gotcha** — reveals it was a joke, no payment actually happens.
8. **It's a date!** — final summary of the day, time, and food picked.

## Running it locally

It's fully static, so just open `index.html` in a browser. If you'd rather serve it (recommended for consistent behavior across browsers):

```bash
python -m http.server 8934
# then visit http://localhost:8934/index.html
```

## Customizing

- **Photo / name**: edit the `.icon-badge` and `<h1>` text in `index.html` (screen 1).
- **Food options**: edit the `.food-tile` buttons in the `#foodGrid` section of `index.html`.
- **Time slots**: edit the `<option>` list in the `#timeInput` select.
- **Colors**: tweak the CSS custom properties at the top of `style.css`.
