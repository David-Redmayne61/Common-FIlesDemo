# Common Code Demo – Hotel Date Picker (TypeScript + Playwright)

This repository demonstrates how to keep **common reusable code** in one place and have multiple independent hotel booking flows and Playwright tests use it.

In this example, each hotel has its own booking behaviour, but they all share the same **date-picker logic** for validating the stay dates.

## Structure

- `src/common/datePicker.ts` – shared date-picker helper (`selectDates`) that validates a check-in/check-out range and calculates nights.
- `src/features/featureA.ts` – "Hotel A" booking flow that uses the shared date picker and **throws** on invalid dates.
- `src/features/featureB.ts` – "Hotel B" booking flow that uses the shared date picker and returns an **`'INVALID_DATES'` code** on invalid dates instead of throwing.
- `tests/auth.test.ts` – Playwright tests directly against the shared date-picker helper.
- `tests/featureA.test.ts` – Playwright tests for the Hotel A booking flow, which rely on the shared date-picker logic.
- `tests/featureB.test.ts` – Playwright tests for the Hotel B booking flow, which also rely on the same shared date-picker logic.

The key idea: if the date-picker rules change (e.g. max stay length, validation messages, weekend rules), you only change **`src/common/datePicker.ts`**, and all hotel flows and tests automatically pick up the new behaviour.

## How this hangs together (step‑by‑step)

### 1. Where the common code lives

- Shared code file: `src/common/datePicker.ts`
- It exports two things:
   - `DateRange` – a simple type with `checkIn` and `checkOut` strings.
   - `selectDates(range: DateRange)` – a function that:
      - Validates the dates (check‑out must be after check‑in).
      - Returns an object like `{ success: boolean; nights?: number; message?: string }`.

When any feature or test needs to validate dates, it **imports and calls `selectDates` from this file**.

### 2. How a feature "calls" the common file

Example: [src/features/featureA.ts](src/features/featureA.ts)

```ts
import { selectDates, DateRange } from '../common/datePicker';

export function bookHotelA(range: DateRange, baseRatePerNight: number): number {
   const result = selectDates(range); // <-- call into common code

   if (!result.success || !result.nights) {
      throw new Error(`Hotel A date selection failed: ${result.message}`);
   }

   return result.nights * baseRatePerNight;
}
```

Key points to explain to colleagues:

- The **import path** `../common/datePicker` means: "go up one folder from `features` into `src`, then into `common`, then use `datePicker.ts`."
- `bookHotelA` does **not** re‑implement date logic. It just:
   1. Calls `selectDates` from the common file.
   2. Decides what to do with the result (throw an error if invalid; multiply nights by rate if valid).
- [src/features/featureB.ts](src/features/featureB.ts) follows the **same pattern** (import from `../common/datePicker`) but handles invalid dates differently (returns `'INVALID_DATES'` instead of throwing).

### 3. How tests use the same common code

There are two ways tests use the shared code:

1. **Directly test the common helper**
    - [tests/auth.test.ts](tests/auth.test.ts) imports `selectDates` from `../src/common/datePicker` and checks that:
       - Valid date ranges return `success: true` and the right `nights` value.
       - Invalid date ranges return `success: false` and the expected `message`.

2. **Test the features that depend on the helper**
    - [tests/featureA.test.ts](tests/featureA.test.ts) imports `bookHotelA` from `../src/features/featureA`.
       - When it calls `bookHotelA` with a valid range, the test expects the total price to be correct.
       - When it calls `bookHotelA` with an invalid range, the test expects an error message that ultimately comes from the shared `datePicker.ts`.
    - [tests/featureB.test.ts](tests/featureB.test.ts) does the same for `bookHotelB`, but expects the `'INVALID_DATES'` code instead of an error.

This shows that both the **business logic (features)** and the **tests** are reusing the same date‑validation logic from the `common` folder.

### 4. How to explain this to the team

When presenting this to colleagues, you can say:

1. "All shared logic goes into `src/common`. In this demo, that is the `datePicker.ts` file."
2. "Each feature (Hotel A, Hotel B, etc.) **imports from `src/common`** instead of copying the same logic."
3. "Our tests **also import from the same common file**, so we only need to change validation rules in **one place**."
4. "If we add a new hotel tomorrow, we do **not** touch `datePicker.ts`. We just create a new feature file (e.g. `featureC.ts`), import `selectDates` from `../common/datePicker`, and decide how that hotel should behave on success/failure."

This pattern is what you should reuse in real projects: put shared helpers under a `common` folder, and have both features and tests import them instead of duplicating logic.

## How to run this demo

1. Open a terminal in this folder.
2. Install dependencies:

   ```bash
   npm install
   ```

3. (If you have never used Playwright on this machine) install browsers once:

   ```bash
   npx playwright install
   ```

4. Run all tests with the Playwright test runner:

   ```bash
   npm test
   ```

You can show your colleagues how `featureA` and `featureB` behave differently on failure, *without* duplicating the login logic – they both rely on the shared common code in `src/common/auth.ts`, and the Playwright tests reuse that same logic.
