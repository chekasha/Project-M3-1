import React from "react";
import s from "./Button.module.css"

interface Props {
    btnText: string,
    route: string
}
export default function Button ({btnText, route}: Props) {
    return (
        <Link to={route}>
        <button className={s.btn}>
            {btnText}
        </button>
        </Link>

    )
}