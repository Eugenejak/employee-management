import { useState, useEffect } from 'react';

export default function AddEmployee() {
    const [name, setName] = useState('');
    const [position, setPosition] = useState('');
    const [department, setDepartment] = useState('');
    const [yearsAtCompany, setYearsAtCompany] = useState('');
    const [employees, setEmployees] = useState([]);
    const [errorMessage, setErrorMessage] = useState('');

    // fetch employees
    useEffect(() => {
        fetchEmployees();
    }, []);

    // fetch all employees
    const fetchEmployees = async () => {
        try {
            const response = await fetch('https://employees-three.vercel.app/employees');
            if (!response.ok) {
                throw new Error('Failed to fetch employees');
            }
            const data = await response.json();
            setEmployees(data);
        } catch (error) {
            setErrorMessage('Error loading employees: ' + error.message);
        }
    };

    const handleSubmit = async () => {
        setErrorMessage('');

        // validate all fields are filled
        if (!name || !position || !department || !yearsAtCompany) {
            setErrorMessage('All fields are required');
            return;
        }

        // prepare employee data
        const newEmployee = {
            name,
            position,
            department,
            yearsAtCompany: parseInt(yearsAtCompany)
        };

        try {
            const response = await fetch('https://employees-three.vercel.app/employees', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(newEmployee)
            });

            if (!response.ok) {
                const errorText = await response.text();
                throw new Error(`Failed to add employee (${response.status}): ${errorText}`);
            }
            const addedEmployee = await response.json();

            // add new employee
            setEmployees([...employees, addedEmployee]);

            // clear form fields
            setName('');
            setPosition('');
            setDepartment('');
            setYearsAtCompany('');
        } catch (error) {
            setErrorMessage('Error adding employee: ' + error.message);
        }
    };

    return (
        <div>
            <div className="card mb-4">
                <div className="card-body">
                    <h2 className="card-title h4 mb-3">Add New Employee</h2>

                    <div className="mb-3">
                        <label className="form-label">Name</label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="form-control"
                            placeholder="Enter employee name"
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Position</label>
                        <input
                            type="text"
                            value={position}
                            onChange={(e) => setPosition(e.target.value)}
                            className="form-control"
                            placeholder="Enter position"
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Department</label>
                        <input
                            type="text"
                            value={department}
                            onChange={(e) => setDepartment(e.target.value)}
                            className="form-control"
                            placeholder="Enter department"
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Years at Company</label>
                        <input
                            type="number"
                            value={yearsAtCompany}
                            onChange={(e) => setYearsAtCompany(e.target.value)}
                            className="form-control"
                            placeholder="Enter years"
                            min="0"
                        />
                    </div>

                    {errorMessage && (
                        <div className="alert alert-danger" role="alert">
                            {errorMessage}
                        </div>
                    )}

                    <button
                        onClick={handleSubmit}
                        className="btn btn-primary w-100"
                    >
                        Add Employee
                    </button>
                </div>
            </div>

            <div className="card">
                <div className="card-body">
                    <h2 className="card-title h4 mb-3">
                        Employee List <span className="badge bg-secondary">{employees.length}</span>
                    </h2>

                    {employees.length === 0 ? (
                        <p className="text-muted text-center py-4">No employees yet. Add one above!</p>
                    ) : (
                        <div className="list-group">
                            {employees.map((employee, index) => (
                                <div
                                    key={employee.id || index}
                                    className="list-group-item"
                                >
                                    <div className="row">
                                        <div className="col-md-6 mb-2">
                                            <strong className="text-muted">Name:</strong>
                                            <div>{employee.name}</div>
                                        </div>
                                        <div className="col-md-6 mb-2">
                                            <strong className="text-muted">Position:</strong>
                                            <div>{employee.position}</div>
                                        </div>
                                        <div className="col-md-6 mb-2">
                                            <strong className="text-muted">Department:</strong>
                                            <div>{employee.department}</div>
                                        </div>
                                        <div className="col-md-6 mb-2">
                                            <strong className="text-muted">Years at Company:</strong>
                                            <div>{employee.yearsAtCompany}</div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
