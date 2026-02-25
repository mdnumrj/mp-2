import { useEffect, useState } from "react";
import Countries from "./components/Countries";

export default function App() {
  const [countries, setCountries] = useState<any[]>([]);

  useEffect(() => {
    async function loadCountries() {
      try {
        const response = await fetch(
          "https://restcountries.com/v3.1/all?fields=name,flags,region,population"
        );
        const data = await response.json();
        setCountries(data);
      } catch (error) {
        console.log(error);
      }
    }

    loadCountries();
  }, []);

  return (
    <div>
      <h1>MP-2: Countries</h1>
      <Countries data={countries} />
    </div>
  );
}