
import { useState, type ChangeEvent, type FormEvent } from "react";

type Forms = {
    userName: string,
    userMail: string,
    userPhone: string,
    userPassword: string
}

const Form = () => {

    const [formData, setFormData] = useState<Forms>(
        {
            userName: "",
            userMail: "",
            userPhone: "",
            userPassword: ""
        }
    )

    const [errors, setErrors] = useState<Partial<Forms>>({})

    function handleChange(e: ChangeEvent<HTMLInputElement>) {
        const { name, value } = e.target

        setFormData((prev) => ({
            ...prev, [name]: value
        }))


    }
    function validation(): boolean {
        const newErrors: Partial<Forms> = {};
        let isValid = true;

        if (!formData.userName.trim()) {
            newErrors.userName = "Username is Required"
            isValid = false
        } else if (formData.userName.length < 3) {
            newErrors.userName = "Username must be at least 3 characters"
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if (!formData.userMail) {
            newErrors.userMail = "Email is required";
            isValid = false;
        } else if (!emailRegex.test(formData.userMail)) {
            newErrors.userMail = "Invalid email format"
            isValid = false
        }

        const phoneRegex = /^\d{10}$/;
        if (!formData.userPhone) {
            newErrors.userPhone = "Phone number is required";
            isValid = false;
        } else if (!phoneRegex.test(formData.userPhone)) {
            newErrors.userPhone = "Phone number must be 10 digits";
            isValid = false;
        }

        // Password Validation (Min 6 chars)
        if (!formData.userPassword) {
            newErrors.userPassword = "Password is required";
            isValid = false;
        } else if (formData.userPassword.length < 6) {
            newErrors.userPassword = "Password must be at least 6 characters";
            isValid = false;
        }
        setErrors(newErrors)
        return isValid
    }

    function handleSubmit(e: FormEvent) {
        e.preventDefault()
        if (validation()) {

            console.log("Form is Submitted", formData)
            setErrors({})
            setFormData({
                userName: "",
                userMail: "",
                userPhone: "",
                userPassword: ""
            })

        } else {
            console.log(errors)
        }

    }

    return (
        <div className="container">
            <form action="" className="form-container" onSubmit={handleSubmit}>
                <label className="label-name" htmlFor="user">Username</label>
                <input className="input-field" type="text" name="userName" id="user" placeholder="Enter Username" value={formData.userName} onChange={handleChange} />
                {errors.userName && <span className="error">{errors.userName}</span>}

                <label className="label-name" htmlFor="email">Email</label>
                <input className="input-field" type="email" id="email" name="userMail" placeholder="Enter Email" value={formData.userMail} onChange={handleChange} />
                {errors.userMail && <span className="error">{errors.userMail}</span>}

                <label className="label-name" htmlFor="phone">Phone</label>
                <input className="input-field" type="number" id="phone" name="userPhone" placeholder="Phone Number" value={formData.userPhone} onChange={handleChange} />
                {errors.userPhone && <span className="error">{errors.userPhone}</span>}

                <label className="label-name" htmlFor="password">Password</label>
                <input className="input-field" type="password" id="password" name="userPassword" placeholder="password" value={formData.userPassword} onChange={handleChange} />
                {errors.userPassword && <span className="error">{errors.userPassword}</span>}

                <button type="submit">Submit</button>
            </form>
        </div>
    )
}

export default Form
