# Change Log

## Variable Renames
- `tmp` → `newConfession`: makes the created confession object explicit.
- `handler` → `confessionIndex`: clarifies that this variable stores a found array index.
- `stuff` → `categoryConfessions`: explains the filtered confession list by category.
- `info` → `foundConfession`: makes it clear this is the matched confession record.
- `cat` → `requestedCategory`: clarifies this is the requested category parameter.
- `cats` → `validCategories`: clarifies this array is the valid category list.

## Function Splits
- Extracted `validateConfession` into `services/confessionService.js` to isolate input validation logic.
- Extracted `createConfession` into `services/confessionService.js` to centralize data mutations.
- Extracted `getAllConfessions`, `getConfessionById`, `getConfessionsByCategory`, and `deleteConfession` into service methods to isolate business behavior.
- Added `controllers/confessionsController.js` so controllers handle request parsing and response formatting only.
- Added `routes/confessions.js` so routes only map HTTP paths to controller handlers.
