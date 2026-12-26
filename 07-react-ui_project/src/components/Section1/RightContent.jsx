import RightCard from "./RightCard.jsx";

const RightContent=(props)=>{

    console.log(props.users.img);

    return (
        <div id='right' className='h-full p-6 w-2/3 flex
         rounded-4xl gap-10 overflow-x-auto'>
            {/*<RightCard />*/}
            {props.users.map(function(user,index){

                const {img,...rest}=user;
                const remainingUserDetails={
                    ...rest,id:index+1
                };

                return <RightCard
                    key={index}
                    userProfileImg={img} userProfileDetails={remainingUserDetails}/>
            })}
        </div>
    )
}

export default RightContent