import { useContext } from "react";
import type { Context } from "react";

export const useContextWrapper = <T,>(ctxName: Context<T>) => {
    const context = useContext(ctxName);

    if (!context) {
        throw new Error("Context must be used within Provider");
    }

    return context;
};
