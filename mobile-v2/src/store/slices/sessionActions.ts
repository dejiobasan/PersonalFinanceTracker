import { createAction } from "@reduxjs/toolkit";

/**
 * Dispatched on logout and when the refresh token is rejected; resets the
 * whole store. Kept in its own file to avoid an import cycle with baseQuery.
 */
export const sessionEnded = createAction("auth/sessionEnded");
