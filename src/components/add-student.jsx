import { useState } from "react";

function AddStudent ({students, handleAddStudent}) {

  const defaultStudent = {
    fullName: "",
    email: "",
    phone: "",
    program: "",
    image: "",
    graduationYear: "",
    graduated: false,
  }
  const [studentData, setStudentData] = useState(defaultStudent)

  const handleFunction = (event) => {
    setStudentData({
        ...studentData, 
        [event.target.name]: event.type === "checkbox" ? event.target.checked : event.target.value
    })
  }

  const handleSubmit = (event) => {
        event.preventDefault()

        const newStudent = {
            fullName: studentData.fullName,
            email: studentData.email,
            phone: studentData.phone,
            program: studentData.program,
            image: studentData.image,
            graduationYear: studentData.graduationYear,
            graduated: studentData.graduated
        }

        handleAddStudent([...students, newStudent])
        setStudentData(defaultStudent)
    }
  
    return <>
        {/* FORM */}
          <form>
            <span>Add a Student</span>
            <div>
              <label>
                Full Name
                <input name="fullName" type="text" placeholder="Full Name" value={studentData.fullName} onChange={
                  (event) => {handleFunction(event)}} />
              </label>
    
              <label>
                Profile Image
                <input name="image" type="url" placeholder="Profile Image" value={studentData.image} onChange={
                  (event) => {handleFunction(event)}} />
              </label>
    
              <label>
                Phone
                <input name="phone" type="tel" placeholder="Phone" value={studentData.phone} onChange={
                  (event) => {handleFunction(event)}} />
              </label>
    
              <label>
                Email
                <input name="email" type="email" placeholder="Email" value={studentData.email} onChange={
                  (event) => {handleFunction(event)}} />
              </label>
            </div>
    
            <div>
              <label>
                Program
                <select name="program" value={studentData.program} onChange={
                  (event) => {handleFunction(event)}} >
                  <option value="">-- None --</option>
                  <option value="Web Dev">Web Dev</option>
                  <option value="UXUI">UXUI</option>
                  <option value="Data">Data</option>
                </select>
              </label>
    
              <label>
                Graduation Year
                <input
                  name="graduationYear"
                  type="number"
                  placeholder="Graduation Year"
                  minLength={4}
                  maxLength={4}
                  min={2023}
                  max={2030}
                  value={studentData.graduationYear} 
                  onChange={
                  (event) => {handleFunction(event)}} 
                  />
              </label>
    
              <label>
                Graduated
                <input name="graduated" type="checkbox" value={studentData.graduated} onChange={
                  (event) => {handleFunction(event)}} />
              </label>
    
              <button type="submit" onClick={handleSubmit}>Add Student</button>
            </div>
    
          </form>
          {/* FORM END */}
    </>
}

export default AddStudent