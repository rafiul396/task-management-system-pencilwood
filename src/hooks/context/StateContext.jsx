import React, { createContext, useState } from 'react';

export const StateContexts = createContext();

const StateContext = ({ children }) => {
    const [preview, setPreview] = useState();
    const stateInfo = {
         preview,
         setPreview
    }
    console.log(preview);
    
    return (
        <StateContexts value={stateInfo}>
            {children}
        </StateContexts>
    )
};

export default StateContext;