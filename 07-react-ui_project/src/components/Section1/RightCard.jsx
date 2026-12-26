import RightCardContent from "./RightCardContent.jsx";

const RightCard = (props) => {
    return (
        <div className='h-full overflow-hidden relative shrink-0 w-80 rounded-4xl'>
            <img className='h-full w-full object-cover'
                 src={props.userProfileImg}
                 alt=''/>
            <RightCardContent
                userProfileDetails={props.userProfileDetails}/>
        </div>
    )
}

export default RightCard