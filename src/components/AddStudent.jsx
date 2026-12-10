import { useState } from "react"

const initialFormData = {
    fullName: "",
    image: "",
    phone: "",
    email: "",
    program: "",
    graduationYear: 2023,
    graduated: false
}

function AddStudent({ handleAddStudent}) {

  const [formData, setFormData] = useState(initialFormData)
 

  function handleChange(event) {
    const { name, value, type, checked, valueAsNumber } = event.target

    let newValue

    if (type ==="checkbox") {
        newValue = checked
    } else if (type ==="number") {
        newValue = value === "" ? "" : valueAsNumber
    } else {
        newValue = value
    }

    setFormData((prevFormData) => ({
        ...prevFormData,
        [name] : newValue
    }))

  }

  function handleFormSubmit(event) {
    event.preventDefault()

    const newStudent = {...formData}

    handleAddStudent(newStudent)
    setFormData(initialFormData)
  }

    return (
    <form onSubmit={handleFormSubmit}>
      <span>Add a student</span>

       <div>
        <label>
          Full Name
          <input
            name="fullName"
            type="text"
            placeholder="Full Name"
            value={formData.fullName}
            onChange={handleChange}
          />
        </label>

        <label>
          Profile Image
          <input
            name="image"
            type="url"
            placeholder="Profile Image"
            value={formData.image}
            onChange={handleChange}
          />
        </label>

        <label>
          Phone
          <input
            name="phone"
            type="tel"
            placeholder="Phone"
            value={formData.phone}
            onChange={handleChange}
          />
        </label>

        <label>
          Email
          <input
            name="email"
            type="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
          />
        </label>
      </div>

      <div>
        <label>
          Program
          <select
            name="program"
            value={formData.program}
            onChange={handleChange}
          >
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
            value={formData.graduationYear}
            onChange={handleChange}
            min={2023}
            max={2030}
            required
          />
        </label>

        <label>
          Graduated
          <input
            name="graduated"
            type="checkbox"
            checked={formData.graduated}
            onChange={handleChange}
          />
        </label>

        <button type="submit">Add Student</button>
      </div>
    </form>    
    )
}

export default AddStudent