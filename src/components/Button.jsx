import React from 'react'

const Button = ({ styling, content }) => {
    return (
        <>
            <button className={`${styling}`}>
                <p>{content}</p>
            </button>
        </>
    )
}

export default Button