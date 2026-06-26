import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [countries, setCountries] = useState([]);
  const [selectedCountry, setSelectedCountry] = useState("Worldwide");
  const [data, setData] = useState({});
  const [topCountries, setTopCountries] = useState([]);

  useEffect(() => {
    fetchCountries();
    fetchWorldwideData();
  }, []);

  const fetchCountries = async () => {
    const response = await fetch(
      "https://disease.sh/v3/covid-19/countries"
    );

    const result = await response.json();

    const sortedCountries = result.sort((a, b) =>
      a.country.localeCompare(b.country)
    );

    setCountries(sortedCountries);

    const top5 = [...result]
      .sort((a, b) => b.cases - a.cases)
      .slice(0, 5);

    setTopCountries(top5);
  };

  const fetchWorldwideData = async () => {
    const response = await fetch(
      "https://disease.sh/v3/covid-19/all"
    );

    const result = await response.json();
    setData(result);
  };

  const handleCountryChange = async (e) => {
    const country = e.target.value;
    setSelectedCountry(country);

    const url =
      country === "Worldwide"
        ? "https://disease.sh/v3/covid-19/all"
        : `https://disease.sh/v3/covid-19/countries/${country}`;

    const response = await fetch(url);
    const result = await response.json();

    setData(result);
  };

  return (
    <div className="container">
      <div className="dashboard">

        <h1>🦠 COVID-19 Health Dashboard</h1>

        <select
          className="dropdown"
          value={selectedCountry}
          onChange={handleCountryChange}
        >
          <option value="Worldwide">
            🌍 Worldwide
          </option>

          {countries.map((country) => (
            <option
              key={country.country}
              value={country.country}
            >
              {country.country}
            </option>
          ))}
        </select>

        {(data.cases > 1000000 ||
          data.active > 100000) && (
          <div className="alert">
            🚨 HIGH RISK COUNTRY ALERT
          </div>
        )}

        {selectedCountry !== "Worldwide" &&
          data.countryInfo && (
            <div className="country-info">
              <img
                src={data.countryInfo.flag}
                alt="flag"
              />
              <h2>{selectedCountry}</h2>
            </div>
          )}

        <div className="cards">

          <div className="card cases">
            <h3>Total Cases</h3>
            <p>{data.cases?.toLocaleString()}</p>
          </div>

          <div className="card recovered">
            <h3>Recovered</h3>
            <p>{data.recovered?.toLocaleString()}</p>
          </div>

          <div className="card active">
            <h3>Active</h3>
            <p>{data.active?.toLocaleString()}</p>
          </div>

          <div className="card deaths">
            <h3>Deaths</h3>
            <p>{data.deaths?.toLocaleString()}</p>
          </div>

        </div>

        <h2 className="section-title">
          📊 Detailed Statistics
        </h2>

        <table className="table">
          <thead>
            <tr>
              <th>Statistic</th>
              <th>Value</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>Total Cases</td>
              <td>{data.cases?.toLocaleString()}</td>
            </tr>

            <tr>
              <td>Recovered</td>
              <td>{data.recovered?.toLocaleString()}</td>
            </tr>

            <tr>
              <td>Active Cases</td>
              <td>{data.active?.toLocaleString()}</td>
            </tr>

            <tr>
              <td>Deaths</td>
              <td>{data.deaths?.toLocaleString()}</td>
            </tr>

            <tr>
              <td>Critical Cases</td>
              <td>{data.critical?.toLocaleString()}</td>
            </tr>
          </tbody>
        </table>

        <h2 className="section-title">
          🚨 Top 5 High-Risk Countries
        </h2>

        <table className="table">
          <thead>
            <tr>
              <th>Country</th>
              <th>Total Cases</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {topCountries.map((country) => (
              <tr key={country.country}>
                <td>{country.country}</td>

                <td>
                  {country.cases.toLocaleString()}
                </td>

                <td className="risk">
                  🔴 HIGH RISK
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <p className="updated">
          Last Updated:
          <br />
          {data.updated
            ? new Date(
                data.updated
              ).toLocaleString()
            : ""}
        </p>

      </div>
    </div>
  );
}

export default App;