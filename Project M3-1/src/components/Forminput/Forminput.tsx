import React from "react";
import s from "./Forminput.module.css"
interface Props {
    description: string,
    type: string,
    name: string,
    placeholder: string,
    bgColor?: string
}

export default function FormInput({description, type, name, placeholder, bgColor}: Props){
    
    const styles = {
        backgroundColor: bgColor === "gray" ? "#f5f5f5" : "white"
    }
    return (
        <label className={s.input}>
        <p>{description}</p>
        < input type={type} name={name} placeholder={placeholder} style={styles}/>
        </label>
    )

}