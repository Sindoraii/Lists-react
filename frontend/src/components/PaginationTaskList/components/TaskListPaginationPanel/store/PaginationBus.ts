import {createContext} from "react";
import type {PaginationCtx} from "./types";
export const PaginationBus = createContext<PaginationCtx | null>(null);
