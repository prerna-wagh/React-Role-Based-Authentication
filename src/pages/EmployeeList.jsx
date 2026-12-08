
import Navbar from "../components/Navbar";

function EmployeeList() {

    const employees = [
        {
            id: 1,
            name: "Prerna",
            department: "IT"
        },
        {
            id: 2,
            name: "Rahul",
            department: "HR"
        },
        {
            id: 3,
            name: "Sneha",
            department: "Finance"
        }
    ];

    return (
        <div className="page-container">

            <Navbar />

            <div className="dashboard-content">

                <h1>Employee List</h1>

                <p>View all employees here.</p>

                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Department</th>
                        </tr>
                    </thead>

                    <tbody>
                        {employees.map((emp) => (
                            <tr key={emp.id}>
                                <td>{emp.id}</td>
                                <td>{emp.name}</td>
                                <td>{emp.department}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>

            </div>

        </div>
    );
}

export default EmployeeList;
