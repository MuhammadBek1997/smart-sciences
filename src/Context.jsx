import { createContext, useContext, useState } from "react"



const AppContext = createContext()

const AppProvider = ({children}) =>{

    const [name,setName] = useState('Diyor')
    


    return(
        <AppContext.Provider value={{
            name
        }}>
            {children}
        </AppContext.Provider>
    )

}

export const useGlobalContext = () =>{
    return useContext(AppContext)
}

export default AppProvider