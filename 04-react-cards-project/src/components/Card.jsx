import {Bookmark} from 'lucide-react'

const Card=(props)=>{
    return (
        <div className="card">
            <div>
                <div className="top">
                    <img
                        src={props.companyLogo}
                        alt=''/>
                    <button>Save <Bookmark size={12} color='#111' strokeWidth={1.25}/></button>
                </div>
                <div className="center">
                    <h3>{props.companyName}<span>{props.datePosted}</span></h3>
                    <h2>{props.openingPosition}</h2>
                    <div className='tag'>
                        <h4>{props.roleType}</h4>
                        <h4>{props.roleLevel}</h4>
                    </div>
                </div>
            </div>
            <div className="bottom">
                <div>
                    <h3>{props.roleSalary}</h3>
                    <p>{props.jobLocation}</p>
                </div>
                <button>Apply Now</button>
            </div>
        </div>
    )
}

export default Card