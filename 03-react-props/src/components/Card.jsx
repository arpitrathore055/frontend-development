const Card=(props)=>{
    console.log(props);
    console.log(props.user);
    console.log(props.age);

    return (
        <div className="card">
            <img
                src={props.img}
                alt=''/>
            <h1>{props.user},{props.age}</h1>
            <p>This card has been created as part of learning an important concept in react which is props.</p>
            <button>View Profile</button>
        </div>
    )
}

export default Card