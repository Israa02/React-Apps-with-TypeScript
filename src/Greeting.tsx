
type Greeting = {
    name : string;
};

const Greeting = ({ name } : Greeting) => { 
return <div>Hello, {name}! </div>; };


 export default Greeting;
