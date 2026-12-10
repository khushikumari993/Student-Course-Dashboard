function Courses() {
  return (
    <div style={{ padding: "30px" }}>
      <h1>Available Courses</h1>

      <div style={{
        border:"1px solid #ddd",
        padding:"15px",
        marginTop:"15px",
        borderRadius:"10px"
      }}>
        <h3>React JS</h3>
        <p>Frontend Development Course</p>
      </div>

      <div style={{
        border:"1px solid #ddd",
        padding:"15px",
        marginTop:"15px",
        borderRadius:"10px"
      }}>
        <h3>Node JS</h3>
        <p>Backend Development Course</p>
      </div>

      <div style={{
        border:"1px solid #ddd",
        padding:"15px",
        marginTop:"15px",
        borderRadius:"10px"
      }}>
        <h3>MongoDB</h3>
        <p>Database Management Course</p>
      </div>
    </div>
  );
}

export default Courses;