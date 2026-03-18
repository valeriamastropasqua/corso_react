import { useState } from "react";
import { useDispatch } from "react-redux";
import { add } from "../redux/citiesSlice"



function CardForm({addCity}){
  const dispatch = useDispatch();
    const [formData, setFormData] = useState({
      name: '',
      description: '',
      imgURL:'',
      isVisited: false
    });


    const handleSubmit = (e) => {
      e.preventDefault();
      const city = {
        id: Math.random(),
        name: formData.name,
        imgURL:formData.imgURL,
        isVisited: formData.isVisited,
        description: formData.description
      };
      setFormData({
        name:"",
        description:"",
        imgURL:"",
        isVisited: false,
      })
      dispatch(add(city));
    }
    const handleInputChange = (e) =>{
        const {name, value, type, checked} = e.target;
        const inputValue = type == 'checkbox' ? checked : value;
        setFormData({
           ...formData,
           [name]: inputValue
        });
    }

    return (
    <form
      onSubmit={handleSubmit} 
      className="form-container">
        <div className="flex flex-col">
          <label htmlFor="name"> Nome Città </label>
          <input 
          type="text" 
          name="name" 
          value={formData.name} 
          onChange={handleInputChange}></input>
        </div>
         <div 
         className="flex flex-col">
          <label htmlFor="description"> Descrizione </label>
          <input 
          type="textarea" 
          name="description" 
          value={formData.description} 
          onChange={handleInputChange}></input>
        </div>
         <div className="flex flex-col">
          <label> Immagine  </label>
          <input 
          type="text" 
          name="imgURL" 
          value={formData.imgURL} 
          onChange={handleInputChange}></input>
        </div>
          <div className="flex flex-col">
          <label htmlFor="isVisited">Visitata?</label>
          <input type="checkbox" name="isVisited" checked={formData.isVisited} 
          onChange={handleInputChange}>
          </input>
        </div>
        <button type="submit">Aggiungi Card</button>
      </form>
    );
}
export default CardForm;