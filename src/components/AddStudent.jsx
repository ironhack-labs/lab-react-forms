import { useState } from "react"

  
function AddStudent ({ handleAddStudent }) {
  const [formData, setFormData] = useState({
      fullName: "",
      image: "",
      phone: "",
      email: "",
      program: "",
      graduationYear: 2023,
      graduated: false
  })

  const handleChange = (event) => {
    const name = event.target.name
    const type = event.target.type
    let value

    if (type === "checkbox") {
      value = event.target.checked
    } else if (type === "number") {
      value = event.target.valueAsNumber
    } else {
      value = event.target.value
    }

    setFormData({ ...formData, [name]: value })
  }
  const handleFormSubmit = (event) => {
    event.preventDefault()
    handleAddStudent(formData)
    setFormData({
        fullName: "",
        image: "",
        phone: "",
        email: "",
        program: "",
        graduationYear: 2023,
        graduated: false
    })
}

    return (
      <form onSubmit={handleFormSubmit}>
        <span>Add a Student</span>
        <div>
          <label>
            Full Name
            <input name="fullName" type="text" value={formData.fullName} onChange={handleChange} placeholder="Full Name" />
          </label>

          <label>
            Profile Image
            <input name="image" type="url" value={formData.image} onChange={handleChange} placeholder="Profile Image" />
          </label>

          <label>
            Phone
            <input name="phone" type="tel" value={formData.phone} onChange={handleChange} placeholder="Phone" />
          </label>

          <label>
            Email
            <input name="email" type="email" value={formData.email} onChange={handleChange} placeholder="Email" />
          </label>
        </div>

        <div>
          <label>
            Program
            <select name="program" value={formData.program} onChange={handleChange}>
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
              value={formData.graduationYear} onChange={handleChange}
              placeholder="Graduation Year"
              minLength={4}
              maxLength={4}
              min={2023}
              max={2030}
            />
          </label>

          <label>
            Graduated
            <input name="graduated" type="checkbox" checked={formData.graduated} onChange={handleChange} />
          </label>

          <button type="submit">Add Student</button>
        </div>

      </form>
    )

  }

  export default AddStudent