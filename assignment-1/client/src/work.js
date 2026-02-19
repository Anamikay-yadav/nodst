import { useState } from "react";
import axios from "axios";

function Work() {
  const [data, setData] = useState("");

  const getMemory = async () => {
    const res = await axios.get("http://localhost:5000/memory");
    setData(JSON.stringify(res.data, null, 2));
  };

  const getUsers = async () => {
    const res = await axios.get("http://localhost:5000/users");
    setData(JSON.stringify(res.data, null, 2));
  };

  const getCPU = async () => {
    const res = await axios.get("http://localhost:5000/cpu");
    setData(JSON.stringify(res.data, null, 2));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Work with Node JS</h2>

      <button onClick={getMemory}>Total & Free Memory</button>
      <button onClick={getUsers}>Users Info</button>
      <button onClick={getCPU}>CPU Architecture</button>

      <pre>{data}</pre>
    </div>
  );
}

export default Work;
