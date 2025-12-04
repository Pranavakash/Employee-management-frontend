import React, { useEffect, useState } from "react";
import { createEmployee, getEmployee, updateEmployee } from "../Services/EmployeeService";
import { useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";

const EmployeeComponent = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");

  const { id } = useParams();

  const [errors, setErrors] = useState({
    firstName: '',
    lastName: '',
    email: '' 
  });

  const navigator = useNavigate();

  useEffect(() => {
    // If id is present, fetch employee data and populate the form for editing
    if (id) {
      getEmployee(id).then((response) => {
        const employee = response.data;
        setFirstName(employee.firstName);
        setLastName(employee.lastName);
        setEmail(employee.email);
      }).catch((error) => {
        console.error("There was an error fetching the employee data!", error);
      });
    }
  }, [id]);

  function saveOrUpdateEmployee(e) {
    e.preventDefault();

    if (validateForm()) {

    
    const employee = { firstName, lastName, email };
    console.log(employee);

    if (id) {
      // Update existing employee
      // eslint-disable-next-line no-undef
      updateEmployee(id, employee).then((response) => {
        console.log(response.data);
        navigator("/employees");
      }).catch((error) => {
        console.error("There was an error updating the employee!", error);
      });
    } else {
      // Create new employee



    createEmployee(employee).then((response) => {
      console.log(response.data);
      navigator("/employees");
    }).catch((error) => {
      console.error("There was an error creating the employee!", error);
    });
  }}

  }
  function validateForm() {
    let valid = true;

    const errorCopy = {... errors};
    if (firstName.trim()) {
      errorCopy.firstName = '';
    } else {
      errorCopy.firstName = 'First Name is required';
      valid = false;
    }
    if (lastName.trim()) {
      errorCopy.lastName = '';
    } else {
      errorCopy.lastName = 'Last Name is required';
      valid = false;
    }
    if (email.trim()) {
      errorCopy.email = '';
    } else {
      errorCopy.email = 'Email is required';
      valid = false;
    }
    setErrors(errorCopy);
    return valid;
  }

  function pageTitle() {
    if (id) {
      return <h2 className="text-center">Update Employee</h2>;
    } else {
      return <h2 className="text-center">Add Employee</h2>;
    }
  }

  return (
    <div>
      <div className="container">
        <br /> <br />
        <div className="row">
          <div className="card col-md-6 offset-md-3 offset-md-3">
            {pageTitle()}
            <div className="card-body">
              <form onSubmit={saveOrUpdateEmployee}>
                <div className="form-group mb-2">
                  <label className="form-label">First Name :</label>
                  <input
                    type="text"
                    placeholder="Enter First Name"
                    name="firstName"
                    className={`form-control ${errors.firstName ? 'is-invalid' : ''}`}
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                  />
                  {errors.firstName && <div className="invalid-feedback">{errors.firstName}</div>}
                </div>

                <div className="form-group mb-2">
                  <label className="form-label">Last Name :</label>
                  <input
                    type="text"
                    placeholder="Enter Last Name"
                    name="lastName"
                    className={`form-control ${errors.lastName ? 'is-invalid' : ''}`}
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                  />
                  {errors.lastName && <div className="invalid-feedback">{errors.lastName}</div>}
                </div>

                <div className="form-group mb-2">
                  <label className="form-label">Email :</label>
                  <input
                    type="email"
                    placeholder="Enter Email"
                    name="email"
                    className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                </div>

                <button type="submit" className="btn btn-success" onClick={saveOrUpdateEmployee}>
                  Submit
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeComponent;
