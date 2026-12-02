// Shared by the booking, enquiry and checkout forms: a soft green rounded card holding white rounded
// fields and pill chips, with green for focus and selection. Rules inside the card use `divider`.
export const box = "relative mx-auto w-full max-w-240 rounded-3xl bg-mint p-5 sm:p-8 lg:p-10";
export const divider = "border-line-strong/70";
export const label = "text-12 font-medium tracking-widest text-green uppercase";
export const fieldLabel = "text-14 text-body";
export const chip =
  "flex h-10 cursor-pointer items-center justify-center rounded-full border border-line-strong bg-card text-14 text-ink transition-colors duration-150 ease-brand hover:border-green peer-checked:border-green peer-checked:bg-primary peer-checked:text-on-primary peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-green peer-disabled:cursor-not-allowed peer-disabled:border-line peer-disabled:bg-transparent peer-disabled:text-ink/25 peer-disabled:line-through";
export const input =
  "mt-1.5 block h-11 w-full rounded-xl border border-line-strong bg-card px-3.5 text-16 text-ink transition-colors duration-150 ease-brand hover:border-subtle focus:border-green focus:ring-3 focus:ring-green/15 focus:outline-none aria-[invalid=true]:border-red-600 lg:text-14";
// the input's look, several lines tall and stretchable downward
export const textarea =
  "mt-1.5 block min-h-32 w-full resize-y rounded-xl border border-line-strong bg-card px-3.5 py-2.5 text-16 text-ink transition-colors duration-150 ease-brand hover:border-subtle focus:border-green focus:ring-3 focus:ring-green/15 focus:outline-none aria-[invalid=true]:border-red-600 lg:text-14";
export const errorText = "mt-1.5 text-14 text-red-700";
