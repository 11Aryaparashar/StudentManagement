import { useEffect, useState } from "react";

function App() {

  const [students, setStudents] = useState([]);

  const [name, setName] = useState("");

  const [course, setCourse] = useState("");

  const fetchStudents = async () => {

    const response =
      await fetch("http://localhost:3000/students");

    const data = await response.json();

    setStudents(data);
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const addStudent = async () => {

    await fetch(
      "http://localhost:3000/students",
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify({
          name,
          course
        })
      }
    );

    fetchStudents();

    setName("");
    setCourse("");
  };

  const deleteStudent = async (id) => {

    await fetch(
      `http://localhost:3000/students/${id}`,
      {
        method: "DELETE"
      }
    );

    fetchStudents();
  };

  return (
    <div>

      <h1>Student Management System</h1>

      <input
        placeholder="Name"
        value={name}
        onChange={(e)=>
          setName(e.target.value)
        }
      />

      <input
        placeholder="Course"
        value={course}
        onChange={(e)=>
          setCourse(e.target.value)
        }
      />

      <button
        onClick={addStudent}
      >
        Add Student
      </button>

      {
        students.map(student=>(
          <div key={student.id}>

            <h3>
              {student.name}
            </h3>

            <p>
              {student.course}
            </p>

            <button
             onClick={()=>
              deleteStudent(student.id)
             }
            >
             Delete
            </button>

          </div>
        ))
      }

    </div>
  );
}

export default App;