import { useState } from "react"

  
  function AddStudent ({ handleFormSubmit }) {
    const [fullName, setFullName] = useState("")
    const [image, setImage] = useState("")
    const [phone, setPhone] = useState("")
    const [email, setEmail] = useState("")
    const [program, setProgram] = useState("")
    const [graduationYear, setGraduationYear] = useState(2023)
    const [graduated, setGraduated] = useState(false)

    return (
      <form>
        <span>Add a Student</span>
        <div>
          <label>
            Full Name
            <input name="fullName" type="text" value={fullName} onChange={(event) => setFullName(event.target.value)} placeholder="Full Name" />
          </label>

          <label>
            Profile Image
            <input name="image" type="url" value={image} onChange={(event) => setImage(event.target.value)} placeholder="Profile Image" />
          </label>

          <label>
            Phone
            <input name="phone" type="tel" value={phone} onChange={(event) => setPhone(event.target.value)} placeholder="Phone" />
          </label>

          <label>
            Email
            <input name="email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Email" />
          </label>
        </div>

        <div>
          <label>
            Program
            <select name="program" value={program} onChange={(event) => setProgram(event.target.value)}>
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
              value={graduationYear} onChange={(event) => setGraduationYear(event.target.valueAsNumber)}
              placeholder="Graduation Year"
              minLength={4}
              maxLength={4}
              min={2023}
              max={2030}
            />
          </label>

          <label>
            Graduated
            <input name="graduated" type="checkbox" value={graduated} onChange={(event) => setGraduated(event.target.checked)} />
          </label>

          <button type="submit" onSubmit={handleFormSubmit}>Add Student</button>
        </div>

      </form>
    )

  }

  export default AddStudent