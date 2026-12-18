"use client";

export const OPEN_DOCTOR_EVENT = "herbwise:open-doctor";

/** Open the AI doctor chat from anywhere, optionally with a question already sent. */
export function askDoctor(question?: string) {
  window.dispatchEvent(new CustomEvent(OPEN_DOCTOR_EVENT, { detail: question }));
}
