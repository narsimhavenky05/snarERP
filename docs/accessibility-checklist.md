# Accessibility acceptance checklist

snarERP has no user interface yet. This checklist is for the forms, tables, dialogs and navigation that will be added later. A change that adds or edits any of them should pass every item that applies. Each item has a check you can do by hand. Criteria follow [WCAG 2.2](https://www.w3.org/TR/WCAG22/) level AA.

## Keyboard order and operation

- [ ] Every control can be reached and used with the keyboard alone. Check: unplug the mouse and complete the task.
- [ ] Tab order follows the visual order. Check: press Tab from the top of the page and confirm focus moves left to right, top to bottom.
- [ ] No positive `tabindex` values. Check: search the markup for `tabindex="1"` or higher.
- [ ] Nothing traps focus. Check: you can always Tab or Shift+Tab out, except inside an open modal dialog (see Dialogs).

## Visible focus

- [ ] The focused control always has a visible outline. Check: Tab through the page and confirm each stop is easy to see.
- [ ] Focus is not hidden behind sticky headers or footers. Check: Tab to the last row of a long table and confirm the focused cell is not covered.
- [ ] The focus indicator has a contrast ratio of at least 3:1 against the background.

## Labels

- [ ] Every input has a label linked with `for` and `id`, or wraps the input. Check: click the label text and confirm the input gets focus.
- [ ] Placeholder text is never the only label.
- [ ] Required fields are marked in text, not only by color. Example: "Quantity (required)".
- [ ] Related controls are grouped with `fieldset` and `legend`. Example: a group of radio buttons for "Movement type".

## Errors

- [ ] An error message names the field and says how to fix it. Example: "Quantity must be a whole number greater than 0."
- [ ] The message is linked to its field with `aria-describedby`, and the field has `aria-invalid="true"`.
- [ ] After a failed submit, users are told about the errors: move focus to an error summary or to the first invalid field, or announce it in an `aria-live="polite"` region. Check: turn on a screen reader and submit an empty form.
- [ ] Error state is not shown by color alone. Use an icon or text too.

## Tables

- [ ] Data tables use real `table`, `th` and `td` elements with a `caption`. Check: the table has a name a screen reader can read.
- [ ] Header cells use `scope="col"` or `scope="row"`.
- [ ] The current sort column uses `aria-sort="ascending"` or `"descending"`, and the sort control is a button.
- [ ] Wide tables scroll inside a container that can take focus, or reflow on narrow screens. Check: zoom to 400% and confirm no content is cut off, except inside the scroll container.
- [ ] Layout is never built with tables.

## Dialogs

- [ ] A dialog has `role="dialog"` (or uses the `dialog` element), `aria-modal="true"` for modals, and an accessible name from `aria-labelledby`.
- [ ] Focus moves into the dialog when it opens and returns to the control that opened it when it closes.
- [ ] Tab stays inside an open modal dialog, and Escape closes it.
- [ ] Page content behind a modal is not reachable by keyboard or screen reader.

## Navigation

- [ ] A "Skip to main content" link is the first focusable element.
- [ ] Landmarks are used once each where they apply: `header`, `nav`, `main`, `footer`. A second `nav` has its own `aria-label`.
- [ ] The current page link has `aria-current="page"`.
- [ ] Each page has one `h1`, and headings do not skip levels.
- [ ] Link and button text makes sense out of context. Avoid "click here". Example: "Download stock report".

## Color and contrast

- [ ] Body text has a contrast ratio of at least 4.5:1, and large text (24 px, or 19 px bold) at least 3:1. Check: use a contrast checker on each text and background pair.
- [ ] Icons and input borders needed to understand the UI have at least 3:1 contrast.
- [ ] Information is never shown by color alone. Example: a low-stock row is marked with text or an icon as well as red.

## Reduced motion and zoom

- [ ] Animations and transitions stop or become simple fades when `prefers-reduced-motion: reduce` is set. Check: turn on "Reduce motion" in your operating system and reload.
- [ ] Nothing flashes more than three times per second.
- [ ] The page works at 200% text size and at 320 px width with no horizontal scrolling, except for data tables in a scroll container.
- [ ] Touch targets are at least 24 by 24 CSS pixels.

## Assumptions

- This list is a starting point for review, not a full audit. Use it with an automated checker (such as axe) and a quick screen reader pass.
- No code exists yet, so the checks are written for markup and behavior. Adjust them when the first UI framework is chosen.
- No runtime behavior changed, so there are no new automated tests. `npm test` still passes.
