import { useEffect, useState } from "react";
import { ListComponents } from "./ListComponents";
export default function App() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  async function fetchData() {
    try {
      setLoading(true);
      setError(false);
      const response = await fetch("https://rickandmortyapi.com/api/character");
      let json = await response.json();
      console.log(json);
      setData(json.results);
    } catch (error) {
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchData();
  }, []);
  return (
    <div>
      <ListComponents data={data} loading={loading} error={error} />
    </div>
  );
}
