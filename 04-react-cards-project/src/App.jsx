// import {Bookmark} from 'lucide-react'
import Card from './components/Card.jsx'

const App = () => {

    const jobs = [
        {
            id: 1,
            company: "Amazon",
            logo: "https://logoapi.sh/amazon.com.svg",
            posted: "5 days ago",
            position: "Senior UI/UX Designer",
            type: "Part Time",
            level: "Senior Level",
            salary: "$120/hr",
            location: "Mumbai, India"
        },
        {
            id: 2,
            company: "Google",
            logo: "https://logoapi.sh/google.com.svg",
            posted: "2 days ago",
            position: "Frontend Developer",
            type: "Full Time",
            level: "Mid Level",
            salary: "$100/hr",
            location: "Bangalore, India"
        },
        {
            id: 3,
            company: "Microsoft",
            logo: "https://logoapi.sh/microsoft.com.svg",
            posted: "1 day ago",
            position: "React Developer",
            type: "Full Time",
            level: "Senior Level",
            salary: "$90/hr",
            location: "Hyderabad, India"
        },
        {
            id: 4,
            company: "Netflix",
            logo: "https://logoapi.sh/netflix.com.svg",
            posted: "3 days ago",
            position: "Product Designer",
            type: "Remote",
            level: "Senior Level",
            salary: "$110/hr",
            location: "Pune, India"
        },
        {
            id: 5,
            company: "Adobe",
            logo: "https://logoapi.sh/adobe.com.svg",
            posted: "4 days ago",
            position: "Software Engineer",
            type: "Full Time",
            level: "Junior Level",
            salary: "$70/hr",
            location: "Noida, India"
        },
        {
            id: 6,
            company: "Spotify",
            logo: "https://logoapi.sh/spotify.com.svg",
            posted: "6 days ago",
            position: "UX Researcher",
            type: "Part Time",
            level: "Mid Level",
            salary: "$85/hr",
            location: "Delhi, India"
        },
        {
            id: 7,
            company: "Meta",
            logo: "https://logoapi.sh/meta.com.svg",
            posted: "Today",
            position: "Full Stack Developer",
            type: "Full Time",
            level: "Senior Level",
            salary: "$130/hr",
            location: "Bangalore, India"
        },
        {
            id: 8,
            company: "Flipkart",
            logo: "https://logoapi.sh/flipkart.com.svg",
            posted: "2 days ago",
            position: "Backend Developer",
            type: "Remote",
            level: "Mid Level",
            salary: "$80/hr",
            location: "Chennai, India"
        },
        {
            id: 9,
            company: "Adobe",
            logo: "https://logoapi.sh/adobe.com.svg",
            posted: "1 week ago",
            position: "Visual Designer",
            type: "Part Time",
            level: "Junior Level",
            salary: "$60/hr",
            location: "Kolkata, India"
        },
        {
            id: 10,
            company: "Uber",
            logo: "https://logoapi.sh/uber.com.svg",
            posted: "3 days ago",
            position: "Mobile App Developer",
            type: "Full Time",
            level: "Mid Level",
            salary: "$95/hr",
            location: "Gurgaon, India"
        }
    ];

    console.log(jobs);

    return (
        <div className='parent'>
        {jobs.map(job=><Card companyName={job.company} companyId={job.id} companyLogo={job.logo} datePosted={job.posted} openingPosition={job.position} roleType={job.type} roleLevel={job.level} roleSalary={job.salary} jobLocation={job.location} />)}
        </div>
    )
}

export default App