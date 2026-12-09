
import React, { useState } from "react";
import "./index.css";

function App() {
    const [name, setName] = useState("");
    const [age, setAge] = useState("");
    const [grade, setGrade] = useState("");
    const [students, setStudents] = useState([]);

    // Handle form submission
    const handleSubmit = (e) => {
        e.preventDefault();

        // Validate fields
        if (!name.trim() || !age || !grade) {
            alert("Please fill in all fields.");
            return;
        }

        if (Number(age) <= 0) {
            alert("Please enter a valid age.");
            return;
        }

        // Create student object
        const newStudent = {
            id: Date.now(),
            name: name.trim(),
            age: Number(age),
            grade: grade,
        };

        // Add student to the list
        setStudents((prevStudents) => [...prevStudents, newStudent]);

        // Reset form fields
        clearForm();
    };

    // Clear form fields
    const clearForm = () => {
        setName("");
        setAge("");
        setGrade("");
    };

    // Remove student
    const removeStudent = (id) => {
        setStudents((prevStudents) =>
            prevStudents.filter((student) => student.id !== id)
        );
    };

    return (
        <div className="app-container">
            <div className="student-card">

                {/* Heading */}
                <div className="form-header">
                    <h1>Student Entry Form</h1>
                    <p>Add students and review the list below.</p>
                </div>

                {/* Student Form */}
                <form onSubmit={handleSubmit}>
                    <div className="form-fields">

                        {/* Name */}
                        <div className="form-group">
                            <label htmlFor="name">Name</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                placeholder="e.g. MS Dhoni"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                            />
                        </div>

                        {/* Age */}
                        <div className="form-group">
                            <label htmlFor="age">Age</label>
                            <input
                                type="number"
                                id="age"
                                name="age"
                                placeholder="e.g. 14"
                                value={age}
                                onChange={(e) => setAge(e.target.value)}
                                min="1"
                                required
                            />
                        </div>

                        {/* Grade */}
                        <div className="form-group">
                            <label htmlFor="grade">Grade</label>
                            <select
                                id="grade"
                                name="grade"
                                value={grade}
                                onChange={(e) => setGrade(e.target.value)}
                                required
                            >
                                <option value="">Select grade</option>
                                {Array.from({ length: 12 }, (_, index) => (
                                    <option key={index + 1} value={`Class ${index + 1}`}>
                                        Class {index + 1}
                                    </option>
                                ))}
                            </select>
                        </div>

                    </div>

                    {/* Buttons */}
                    <div className="form-actions">
                        <button type="submit" className="add-button">
                            Add Student
                        </button>

                        <button
                            type="button"
                            className="clear-button"
                            onClick={clearForm}
                        >
                            Clear
                        </button>
                    </div>
                </form>

                {/* Student List */}
                <div className="student-list">

                    {students.length === 0 ? (
                        <div className="empty-message">
                            No students added yet.
                        </div>
                    ) : (
                        <table>
                            <thead>
                                <tr>
                                    <th>Name</th>
                                    <th>Age</th>
                                    <th>Grade</th>
                                    <th></th>
                                </tr>
                            </thead>

                            <tbody>
                                {students.map((student) => (
                                    <tr key={student.id}>
                                        <td>{student.name}</td>
                                        <td>{student.age}</td>
                                        <td>{student.grade}</td>
                                        <td>
                                            <button
                                                type="button"
                                                className="remove-button"
                                                onClick={() => removeStudent(student.id)}
                                            >
                                                Remove
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}

                </div>

            </div>
        </div>
    );
}

export default App;
