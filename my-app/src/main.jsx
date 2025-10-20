import React from 'react';
import { createRoot } from 'react-dom/client'
import './index.css';
import { useState } from 'react'

const myElement = <h1>I Love JSX!</h1>;
const myElement1 = React.createElement('h1', {}, 'I do not use JSX! Just Kidding!');
const myElement2 = <h1>React is {91 + 9} times better with JSX</h1>;
const myElement3 = (
  <ul>
    <h3>These are my favorite fruits:</h3>
    <li>Grapes</li>
    <li>Lychee</li>
    <li>Melon</li>
  </ul>
);
const myElement4 = (
  <div>
    <h3>Example paragraphs using div</h3>
    <p>1st example paragraph</p>
    <p>2nd example paragraph</p>
  </div>
);
const myElement5 = (
  <>
  <h3>Example paragraphs without div</h3>
    <p>I am paragraph 1</p>
    <p>I am paragraph 2</p>
  </>
);
const myElement6 = <input type="text" />;
const myElement7 = <h1 className="myclass">Hello JSX</h1>;
const myElement8 = <h1>Hello {/* GREAT */} World </h1>;

function Car() {
  return (
    <>
      <h2>My Car</h2>
      <p>It is a Honda Civic.</p>
    </>
  );
}

function Car1() {
  const brand = "Honda Civic";
  const model = "RS";
  return (
    <>
      <h2>My Car</h2>
      <p>It is a {brand} {model}.</p>
    </>
  );
}

function Car2() {
  return (
    <>
      <h2>My 1st car</h2>
      <p>has {99 * 99.0} horsepower</p>
    </>
  );
}

function Car3() {
  const hp = 99 * 99.0;
  return (
    <>
      <h2>My 2nd car</h2>
      <p>has {hp} horsepower</p>
    </>
  );
}

function kwtohp(kw) {
  return kw * 1.90;
}

function Car4() {
  return (
    <>
      <h2>My 3rd car</h2>
      <p>has {kwtohp(89)} horsepower</p>
    </>
  );
}

function Car5() {
  const myobj = {
    name: "Rolce Royce",
    model: "300",
    color: "black"
  };
  return (
    <>
      <h1>My car is a {myobj.color} {myobj.name} {myobj.model}</h1>
    </>
  );
}

function Car6() {
  return (
    <h1 className="myclass">Hello World of JSX</h1>
  );
}

function Car7() {
  const x = "myclass";
  return (
    <h1 className={x}>Hello JSX YAHUUU</h1>
  );
}

function Car8() {
  const myfunc = () => {
    alert('Vroom Vroom!');
  };
  return (
    <button onClick={myfunc}>Click me to start</button>
  );
}

function Car9() {
  const mystyles = {
    color: "black",
    fontSize: "50px",
    backgroundColor: "red",
  };

  return (
    <>
      <h1 style={mystyles}>My car</h1>
    </>
  );
}

function Fruit() {
  const x = 5;
  let y = "Banana";
  if (x < 10) {
    y = "Mansanas";
  }

  return (
    <h1>{y}</h1>
  );
}


function FCar() {
  return (
    <h2>Hi, I am a Lightning Mcqueen!</h2>
  );
}

function FCar1(props) {
  return (
    <h2>I am a {props.color} Car!</h2>
  );
}

function FCar2() {
  return (
    <h3>I am a car!</h3>
  );
}

function Garage() {
  return (
    <>
      <h2>Who lives in my Garage?</h2>
      <FCar2 />
    </>
  );
}

function FCar3() {
  return (
    <h2>I am a car!</h2>
  );
}

function Garage1() {
  return (
    <>
      <h1>Who lives in my Garage?</h1>
      <FCar3 />
      <FCar3 />
    </>
  );
}

class CCar extends React.Component {
  constructor() {
    super();
    this.state = {color: "red"};
  }
  render() {
    return <h2>I am a Corvert Car!</h2>;
  }
}

class CCar1 extends React.Component {
  render() {
    return <h2>I am a {this.props.color} Corvet!</h2>;
  }
}

class CCar2 extends React.Component {
  constructor(props) {
    super(props);
  }
  render() {
    return <h2>Vroom said the {this.props.model}!</h2>;
  }
}

class CCar3 extends React.Component {
  render() {
    return <h2>Honda Civic is my Car!</h2>;
  }
}

class Garage2 extends React.Component {
  render() {
    return (
      <div>
      <h1>Who lives in my Garage?</h1>
      <CCar3 />
      </div>
    );
  }
}

function PCar(props) {
  return (
    <h2>I am a {props.brand}!</h2>
  );
}

function PCar1(props) {
  return (
    <h2>I am a {props.color} {props.brand} {props.model}!</h2>
  );
}

function PCar2(props) {
  return (
    <>
      <h2>My {props.carinfo.name} {props.carinfo.model}!</h2>
      <p>It is {props.carinfo.color} and it is from {props.carinfo.year}!</p>
    </>
  );
}

const carInfo = {
  name: "Toyota",
  model: "Land Cruiser",
  color: "Black",
  year: 1969
};


function PCar4(props) {
  return (
    <h2>My car is a {props.carinfo1[0]} {props.carinfo1[1]}!</h2>
  );
}

const carInfo1 = ["Ford", "Mustang"];

function PCar5(props) {
  return (
    <h2>I am a {props.brand}!</h2>
  );
}

function Garage5() {
  return (
    <>
      <h1>Who lives in my garage?</h1>
      <PCar5 brand="Ford" />
    </>
  );
}

function PDCar({color}) {
  return (
    <h2>My car is {color}!</h2>
  );
}


function Son(props) {
  return (
    <div style={{background: 'lightblue'}}>
      <h2>Son</h2>
      <div>{props.children}</div>
    </div>
  );
}

function Daughter(props) {
  const {brand, model} = props;
  return (
    <div style={{background: 'lightpink'}}>
      <h2>Daughter</h2>
      <div>{props.children}</div>
    </div>
  );
}

function Parent() {
  return (
    <div>
      <h1>My two Children</h1>
      <Son>
        <p>
          This was written in the Parent component,
          but displayed as a part of the Son component
        </p>
      </Son>
      <Daughter>
        <p>
          This was written in the Parent component,
          but displayed as a part of the Daughter component
        </p>
      </Daughter>
    </div>
  );
}



function MyForm() {
  return (
    <form>
      <p>Sample Form</p>
      <label>Enter your name:
        <input type="text" />
      </label>
    </form>
  )
}


function MyForm1() {
  const [name, setName] = useState("");

  function handleChange(e) {
    setName(e.target.value);
  }

  return (
    <form>
      <p>Sample Form 1</p>
      <label>Enter your name:
        <input
          type="text" 
          value={name}
          onChange={handleChange}
        />
      </label>
      <p>Current value: {name}</p>
    </form>
  )
}

function MyForm2() {
  const [name, setName] = useState("");

  function handleChange(e) {
    setName(e.target.value);
  }

  function handleSubmit(e) {
    e.preventDefault();
    alert(name);
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>Enter your name:
        <input
          type="text" 
          value={name}
          onChange={handleChange}
        />
      </label>
      <input type="submit" />
    </form>
  )
}

function MyForm3() {
  const [mytxt, setMytxt] = useState("");

  function handleChange(e) {
    setMytxt(e.target.value);
  }

  return (
    <form>
      <p>Sample Form 3</p>
      <label>Write here: 
        <textarea
          value={mytxt}
          onChange={handleChange}
        />
      </label>
      <p>Current value: {mytxt}</p>
    </form>
  )
}

function MyForm4() {
  const [myCar, setMyCar] = useState("Volvo");

  const handleChange = (event) => {
    setMyCar(event.target.value)
  }

  return (
    <form>
      <p>Dropdown:</p>
      <select value={myCar} onChange={handleChange}>
        <option value="Toyota">Toyota</option>
        <option value="Honda">Honda</option>
        <option value="BYD">BYD</option>
      </select>
    </form>
  )
}

function MyForm5() {
  const [inputs, setInputs] = useState({});

  const handleChange = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setInputs(values => ({...values, [name]: value}))
  }

  return (
    <form>
      <p>Multiple Inputs:</p>
      <label>First name:
      <input 
        type="text" 
        name="firstname" 
        value={inputs.firstname} 
        onChange={handleChange}
      />
      </label>
      <label>Last name:
        <input 
          type="text" 
          name="lastname" 
          value={inputs.lastname} 
          onChange={handleChange}
        />
      </label>
      <p>Current values: {inputs.firstname} {inputs.lastname}</p>
    </form>
  )
}

function MyForm6() {
  const [inputs, setInputs] = useState({});

  const handleChange = (e) => {
    const target = e.target;
    const value = target.type === 'checkbox' ? target.checked : target.value;
    const name = target.name;
    setInputs(values => ({...values, [name]: value}))
  }

  const handleSubmit = (event) => {
    let fillings = '';
    if (inputs.tomato) fillings += 'tomato';
    if (inputs.onion) {
      if (inputs.tomato) fillings += ' and ';
      fillings += 'onion';
    }
    if (fillings == '') fillings = 'no fillings';
    alert(`${inputs.firstname} wants a burger with ${fillings}`);
    event.preventDefault();
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>My name is:
      <input 
        type="text" 
        name="firstname" 
        value={inputs.firstname} 
        onChange={handleChange}
      />
      </label>

      <p>I want a burger with:</p>
      <label>Tomato:
      <input 
        type="checkbox" 
        name="tomato" 
        checked={inputs.tomato} 
        onChange={handleChange}
      />
      </label>
      <label>Onion:
        <input 
          type="checkbox" 
          name="onion" 
          checked={inputs.onion} 
          onChange={handleChange}
        />
        </label>
        <button type="submit">Submit</button>
    </form>
  )
}

function MyForm7() {
  const [selectedFruit, setSelectedFruit] = useState('banana');

  const handleChange = (event) => {
    setSelectedFruit(event.target.value);
  };

  const handleSubmit = (event) => {
    alert(`Your favorite fruit is: ${selectedFruit}`);
    event.preventDefault();
  };

  return (
    <form onSubmit={handleSubmit}>
      <p>Select your favorite fruit:</p>
      <label>
        <input 
          type="radio" 
          name="fruit" 
          value="apple" 
          checked={selectedFruit === 'apple'} 
          onChange={handleChange} 
        /> Apple
      </label>
      <br />
      <label>
        <input 
          type="radio" 
          name="fruit" 
          value="banana" 
          checked={selectedFruit === 'banana'} 
          onChange={handleChange} 
        /> Banana
      </label>
      <br />
      <label>
        <input 
          type="radio" 
          name="fruit" 
          value="orange" 
          checked={selectedFruit === 'cherry'} 
          onChange={handleChange} 
        /> Cherry
      </label>
      <br />
      <button type="submit">Submit</button>
    </form>
  );
}


createRoot(document.getElementById('root')).render(
  <>
    {myElement}
    {myElement1}
    {myElement2}
    {myElement3}
    {myElement4}
    {myElement5}
    {myElement6}
    {myElement7}
    {myElement8}
    <Car />  
    <Car1 /> 
    <Car2 /> 
    <Car3 /> 
    <Car4 /> 
    <Car5 /> 
    <Car6 /> 
    <Car7 /> 
    <Car8 /> 
    <Car9 /> 
    <Fruit /> 

    <FCar />  
    <FCar1 color ="blue" />  
    <Garage /> 
    <Garage1 /> 

    <CCar /> 
    <CCar1 color="green" /> 
    <CCar2 model="Mustang" /> 

    <Garage2 /> 

    <PCar brand="Honda" /> 
    <PCar1 color="White" brand="Toyota" model="Land Cruiser" /> 
    <PCar2 carinfo={carInfo} /> 
    <PCar4 carinfo1={carInfo1} /> 
    <Garage5 /> 
    <PDCar brand="Toyota" color="Red"  model="Lexus" year="2021"/> 

    <Parent /> 

    <MyForm /> 
    <MyForm1 /> 
    <MyForm2 />  
    <MyForm3 /> 
    <MyForm4 /> 
    <MyForm5 /> 
    <MyForm6 /> 

    <MyForm7 /> 



  </>
);
