import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";


function CreateStudent({ addStudent,form,updateStudent }) {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");
  const [emailError, setEmailError] = useState("");
 useEffect(()=>{
      if(form){
        setName(form.name),
        setEmail(form.email),
        setAge(form.age)
      }
    },[form])
  function handleSubmit(e) {
    e.preventDefault();
    setEmailError("");
    if (!name || !email || !age) {
      alert("All fields are required");
      return;
    }
    if(age<6 || age>30){
      alert("Please Enter Valid Age")
      return
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setEmailError("Please enter a valid email");
      return;
    }
    const newStudent = {
      id: form ? form.id:Date.now(),
      name,
      email,
      age,
    };
if(form){
updateStudent(newStudent)
}else{
addStudent(newStudent);
}

    setName("");
    setEmail("");
    setAge("");
    setEmailError("");

    navigate("/StudentTable");
  }

  return (
    <div className="bg-blue-200 min-h-screen">
      <button
        className="text-black p-2 rounded-2xl cursor-pointer"
        onClick={() => navigate("/StudentTable")}
      >
        Students Table
      </button>

      <div className="flex justify-center mt-10">
        <form
          onSubmit={handleSubmit}
          noValidate
          className="flex flex-col gap-4 w-80"
        >
          <h1 className="flex justify-center text-3xl text-green-600">
            Student Form
          </h1>

          <label htmlFor="studentName">
            Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="studentName"
            name="studentName"
            placeholder="Enter Your Name"
            className="border p-2 rounded"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <label htmlFor="studentEmail">
            Email <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            id="studentEmail"
            name="studentEmail"
            placeholder="Enter Your Email"
            className="border p-2 rounded"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setEmailError("");
            }}
          />
          {emailError && <p className="text-red-500 text-sm">{emailError}</p>}
          <label htmlFor="studentAge">
            Age <span className="text-red-500">*</span>
          </label>
          <input
            type="number"
            id="studentAge"
            name="studentAge"
            placeholder="Enter Your Age"
            className="border p-2 rounded"
            value={age}
            onChange={(e) => setAge(e.target.value)}
          />

          <button className="bg-blue-900 border p-2 rounded text-white cursor-pointer">
            Add Student
          </button>
        </form>
      </div>
    </div>
  );
}

export default CreateStudent;
