import Section1 from "./components/Section1/Section1.jsx";
import Section2 from "./components/Section2/Section2.jsx";

const App=()=>{

  const users=[
      {
          img:'https://images.unsplash.com/photo-1773332598413-a6d5279d1ae8?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
          intro:'Great overall experience! The service was smooth, reliable, and exactly what I needed.',
          color: "royalblue",
          tag:'Satisfied'
      },
      {
          img:'https://images.unsplash.com/photo-1773332598414-44a45e364d85?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
          intro:'Finally, a service that understands my needs and makes financial solutions more accessible.',
          color: "mediumseagreen",
          tag:'Underserved'
      },
      {
          img:'https://images.unsplash.com/photo-1773332611612-ffdaa753afb1?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
          intro:'Finally, a service that makes financial solutions more accessible and easier to manage.',
          color: "coral",
          tag:'Undersanked'
      }
  ];

  return (
      <div>
        <Section1 users={users}/>
        <Section2 />
      </div>
  )
}

export default App