import React, { useReducer } from "react";

const initialStudents = [
  { id: 1, name: "Akash", status: "Absent" },
  { id: 2, name: "Meera", status: "Absent" },
  { id: 3, name: "Rahul", status: "Absent" }
];

function reducer(state, action) {
  switch (action.type) {
    case "MARK_PRESENT":
      return state.map((stu) =>
        stu.id === action.id ? { ...stu, status: "Present" } : stu
      );

    case "MARK_ABSENT":
      return state.map((stu) =>
        stu.id === action.id ? { ...stu, status: "Absent" } : stu
      );

    case "RESET":
      return initialStudents;

    default:
      return state;
  }
}

export default function AttendanceApp() {
  const [students, dispatch] = useReducer(reducer, initialStudents);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Classroom Attendance</h2>

      {students.map((s) => (
        <div key={s.id} style={{ marginBottom: "10px" }}>
          <b>{s.name}</b> — {s.status}
          <button
            onClick={() => dispatch({ type: "MARK_PRESENT", id: s.id })}
            style={{ marginLeft: "10px" }}
          >
            Present
          </button>
          <button
            onClick={() => dispatch({ type: "MARK_ABSENT", id: s.id })}
            style={{ marginLeft: "10px" }}
          >
            Absent
          </button>
        </div>
      ))}

      <button
        onClick={() => dispatch({ type: "RESET" })}
        style={{ marginTop: "20px" }}
      >
        Reset Attendance
      </button>

      <h3>Final Attendance Table</h3>
      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s.id}>
              <td>{s.id}</td>
              <td>{s.name}</td>
              <td>{s.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
