import React, { createContext, useState } from "react";

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
    const [isHamOpen, setIsHamOpen] = useState(false);

    const handleCloseBtn = () => {
        setIsHamOpen(false);
    }

    const handleOpenBtn = () => {
        setIsHamOpen(true);
    }

    return (
        <AppContext.Provider value={{ handleCloseBtn, isHamOpen, handleOpenBtn, setIsHamOpen }}>
            {children}
        </AppContext.Provider>
    )
};

