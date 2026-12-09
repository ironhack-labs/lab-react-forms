import { useState } from 'react'

function AddStudent({handleAddStudent}){

  const [fullName, setFullName] = useState('');

  const [image, setImage] = useState('');

  const [phone, setPhone] = useState('');

  const [email, setEmail] = useState('');

  const [program, setProgram] = useState("");

  const [graduationYear, setGraduationYear] = useState(2023);

  const [graduated, setGraduated] = useState(false);

  const handleInputChange = (e)=>{
    if(e.target.name === 'fullName'){
        setFullName(e.target.value)
    } else if(e.target.name === 'image'){
        setImage(e.target.value)
    } else if(e.target.name === 'phone'){
        setPhone(e.target.value)
    } else if(e.target.name === 'email'){
        setEmail(e.target.value)
    } else if(e.target.name === 'program'){
        setProgram(e.target.value)
    } else if(e.target.name === 'graduationYear'){
        setGraduationYear(e.target.value)
    } else if(e.target.name === 'graduated'){
        setGraduated(e.target.checked)
    }
  }
    const handleFormSubmit = (e) => {e.preventDefault();
    const newStudent = {
      fullName : fullName,
      image : image,
      phone : phone,
      email: email,
      program : program,
      graduationYear : Number(graduationYear),
      graduated : graduated
    };

    handleAddStudent(newStudent);

    setFullName('');
    setImage('');
    setPhone('');
    setEmail('');
    setProgram('');
    setGraduationYear(2023);
    setGraduated(false);
  }

    return(
        <>
    <form onSubmit = {handleFormSubmit}>
        <span>Add a Student</span>
        <div>
          <label>
            Full Name
            <input onChange={handleInputChange} value = {fullName} name="fullName" type="text" placeholder="Full Name" />
          </label>

          <label>
            Profile Image
            <input onChange={handleInputChange} value = {image} name="image" type="url" placeholder="Profile Image" />
          </label>

          <label>
            Phone
            <input onChange={handleInputChange} value = {phone}  name="phone" type="tel" placeholder="Phone" />
          </label>

          <label>
            Email
            <input onChange={handleInputChange} value = {email}  name="email" type="email" placeholder="Email" />
          </label>
        </div>

        <div>
          <label>
            Program
            <select onChange={handleInputChange} value = {program}  name="program">
              <option value="">-- None --</option>
              <option value="Web Dev">Web Dev</option>
              <option value="UXUI">UXUI</option>
              <option value="Data">Data</option>
            </select>
          </label>

          <label>
            Graduation Year
            <input
              onChange={handleInputChange}
              value = {graduationYear} 
              name="graduationYear"
              type="number"
              placeholder="Graduation Year"
              minLength={4}
              maxLength={4}
              min={2023}
              max={2030}
            />
          </label>

          <label>
            Graduated
            <input onChange={handleInputChange} checked = {graduated}  name="graduated" type="checkbox" />
          </label>

          <button type="submit">Add Student</button>
        </div>

      </form>
        </>
    )
}

export default AddStudent