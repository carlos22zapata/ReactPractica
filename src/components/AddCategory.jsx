import { useState } from "react"

export const AddCategory = ({ onNewCategory }) => {

    const [inputValue, setInputValue] = useState('');
    
    const onInputChange = (e) => {
        setInputValue(e.target.value);
    }

    const onSubmit = (e) => {
        e.preventDefault(); //Evita que el formulario se envíe, que se recargue nuevamente
        const newInputValue = inputValue.trim();

        if(newInputValue.length <= 1) return;
        onNewCategory(newInputValue);
        setInputValue('');
    }

    return (
      <form onSubmit={onSubmit}>
        <input
                type="text"
                placeholder="Buscar Gif"
                value={inputValue}
                onChange={(e) => onInputChange(e)}
            />
      </form>    
  )
}

/*Sección 6 - Clase: Componente AddCCategory*/ 