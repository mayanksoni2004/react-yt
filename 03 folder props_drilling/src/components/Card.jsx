import React from 'react'

const Card = (props) => { //we can get properties in the form of object and to trigger the value of props we have to write props.user -> user is the property passed from the parent
    console.log(props);
    return (
        <div className="card">
            <img src={props.img} alt="" />
            <h1>{props.user}</h1>
            <h2>Age is {props.age}</h2>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
            <button>View Profile</button>
        </div>
    )
}

export default Card